import {
  AdminCreateUserCommand,
  AdminInitiateAuthCommand,
  AdminInitiateAuthCommandInput,
  AdminSetUserPasswordCommand,
  CognitoIdentityProviderClient,
  AdminGetUserCommand,
  AdminAddUserToGroupCommand,
  AdminUpdateUserAttributesCommand,
  AdminRemoveUserFromGroupCommand,
} from '@aws-sdk/client-cognito-identity-provider';
import type { Auth } from '../../core/domain/auth.model';
import type { CognitoPort } from '../../core/ports/outbound/auth/cognito.port';

// Helper para Secret Hash quando App Client tem secret
import crypto from 'crypto';
import { ErrorCodes } from '../../core/error/enum/error-code.enum';
import { InternalServerErrorException } from '../../core/error/exception/internal-server-error.exception';
import CognitoConfig from '../../core/ports/outbound/auth/cognito-config.model';
import { LoggerPort } from '../../core/ports/outbound/logger/logger.port';
import { UserRoleEnum } from '../../core/domain/enums/user-role.enum';

export class CognitoAdapter implements CognitoPort {
  private client: CognitoIdentityProviderClient;
  private userPoolId: string;
  private clientId: string;
  private clientSecret: string;
  private defaultPassword: string;

  constructor(config: CognitoConfig, private logger: LoggerPort) {
    this.client = new CognitoIdentityProviderClient({ region: config.region });
    this.userPoolId = config.userPoolId;
    this.clientId = config.clientId;
    this.clientSecret = config.clientSecret;
    this.defaultPassword = config.defaultPassword;
    this.logger = logger;

    this.logger.setContext(CognitoAdapter.name);

    if (!this.userPoolId || !this.clientId) {
      this.logger.error("Erro na configuração do cognito: COGNITO_USER_POOL_ID e COGNITO_CLIENT_ID não foram fornecidos");
      throw new InternalServerErrorException(ErrorCodes.INTERNAL_ERROR.code, 'Cognito configuration missing: COGNITO_USER_POOL_ID and COGNITO_CLIENT_ID are required');
    }
  }

  // Cria usuário se não existir e retorna tokens
  async signInOrRegister(email: string, name: string): Promise<Auth> {
    const exists = await this.userExists(email);
    if (!exists) {
      this.logger.log(`Usuário ${email} não existe no cognito, criando...`);
      await this.adminCreateUser(email, name);
      await this.setPermanentPassword(email, this.defaultPassword);
      await this.addUserToDefaultGroup(email);
    }
    this.logger.log(`Usuário ${email} existe no cognito, autenticando...`);
    return this.adminSignIn(email, this.defaultPassword);
  }

  private async userExists(email: string): Promise<boolean> {
    try {
      this.logger.log(`Verificando se o usuário ${email} existe no cognito...`);
      // Usa AdminGetUser com Username=email (nosso fluxo cria usuários com Username=email)
      const cmd = new AdminGetUserCommand({
        UserPoolId: this.userPoolId,
        Username: email,
      });
      await this.client.send(cmd);

      this.logger.log(`userExists(${email}) -> true`);
      return true;
    } catch (err: any) {
      this.logger.error(`Erro ao verificar se o usuário ${email} existe no cognito: ${err?.name || ''} ${err?.message || ''}`);
      if (err?.name === 'UserNotFoundException' || err?.code === 'UserNotFoundException' || err?.$metadata?.httpStatusCode === 404) {
        return false;
      }
      // Outros erros (permissões, rede, etc.)
      throw err;
    }
  }

  private async adminCreateUser(email: string, name: string): Promise<void> {
    const cmd = new AdminCreateUserCommand({
      UserPoolId: this.userPoolId,
      Username: email,
      UserAttributes: [
        { Name: 'email', Value: email },
        { Name: 'email_verified', Value: 'true' },
        { Name: 'name', Value: name },
      ],
      MessageAction: 'SUPPRESS', // não enviar e-mail de convite
    });

    this.logger.log(`Criando usuário ${email} no cognito...`);
    await this.client.send(cmd);
  }

  private async setPermanentPassword(email: string, password: string): Promise<void> {
    const cmd = new AdminSetUserPasswordCommand({
      UserPoolId: this.userPoolId,
      Username: email,
      Password: password,
      Permanent: true,
    });

    this.logger.log(`Definindo senha permanente para o usuário ${email} no cognito...`);
    await this.client.send(cmd);
  }

  private async adminSignIn(email: string, password: string): Promise<Auth> {
    const secretHash = this.computeSecretHash(email, this.clientId, this.clientSecret);

    const input: AdminInitiateAuthCommandInput = {
      AuthFlow: 'ADMIN_NO_SRP_AUTH',
      UserPoolId: this.userPoolId,
      ClientId: this.clientId,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
        SECRET_HASH: secretHash,
      },
    };

    const cmd = new AdminInitiateAuthCommand(input);

    try {
      const res = await this.client.send(cmd);
      const auth = res.AuthenticationResult;
      if (!auth || !auth.AccessToken || !auth.IdToken) {
        this.logger.error("Erro ao autenticar usuário com o cognito: token de acesso, refresh token ou id token não foram fornecidos");
        throw new InternalServerErrorException(ErrorCodes.INTERNAL_ERROR.code, 'Failed to authenticate with Cognito');
      }

      this.logger.log(`Usuário ${email} autenticado com sucesso no cognito`);
      this.logger.debug(`
          { accessToken: ${auth.AccessToken},
          refreshToken: ${auth.RefreshToken ?? ''},
          idToken: ${auth.IdToken},
          expiresIn: ${auth.ExpiresIn ?? 3600} 
          tokenType: ${auth.TokenType ?? 'Bearer'} }`);
      return {
        accessToken: auth.AccessToken,
        refreshToken: auth.RefreshToken ?? '',
        idToken: auth.IdToken,
        expiresIn: auth.ExpiresIn ?? 3600,
        tokenType: auth.TokenType ?? 'Bearer',
      };
    } catch (err: any) {
      // Caso o App Client exija secret e não enviamos SECRET_HASH
      if (err?.name === 'NotAuthorizedException' && /secret/i.test(err?.message || '')) {
        this.logger.error('App Client do Cognito está configurado com secret, mas SECRET_HASH não foi enviado. Configure COGNITO_CLIENT_SECRET ou use um App Client sem secret.');
        throw new InternalServerErrorException(
          ErrorCodes.INTERNAL_ERROR.code,
          'Cognito Client exige SECRET_HASH. Defina COGNITO_CLIENT_SECRET ou use um App Client sem secret.'
        );
      }
      throw err;
    }
  }

  private computeSecretHash(username: string, clientId: string, clientSecret: string): string {
    if (!clientSecret || clientSecret.trim().length === 0) {
      this.logger.log(`SECRET_HASH não será enviado: clientSecret ausente para ${username}`);
      return '';
    }

    this.logger.log(`Computando secret hash para ${username}...`);
    this.logger.debug(`
        clientId: ${clientId},
        clientSecret: ${clientSecret},
        username: ${username}`);
    return crypto
      .createHmac('sha256', clientSecret)
      .update(username + clientId)
      .digest('base64');
  }

  private async addUserToDefaultGroup(email: string): Promise<void> {
    const groupName = process.env.COGNITO_DEFAULT_GROUP;
    this.logger.log(`Adicionando usuário ${email} ao grupo padrão '${groupName}' no Cognito...`);
    const cmd = new AdminAddUserToGroupCommand({
      UserPoolId: this.userPoolId,
      Username: email,
      GroupName: groupName,
    });
    try {
      await this.client.send(cmd);
      this.logger.log(`Usuário ${email} adicionado ao grupo '${groupName}'.`);
      this.logger.debug(`
          { userPoolId: ${this.userPoolId},
          username: ${email},
          groupName: ${groupName} }`);
    } catch (err: any) {
      this.logger.error(`Falha ao adicionar usuário ${email} ao grupo '${groupName}': ${err?.name || ''} ${err?.message || ''}`);
      throw new InternalServerErrorException(ErrorCodes.INTERNAL_ERROR.code, `Failed to add ${email} to group '${groupName}'`)
    }
  }

  async updateUserProfile(email: string, params: { name?: string; role?: UserRoleEnum }): Promise<void> {
    const { name, role } = params;

    this.logger.log(`Atualizando perfil do usuário ${email} no Cognito...`);
    if (name) {
      this.logger.debug(`Atributo 'name' a ser atualizado para ${email}: ${name}`);
      const cmd = new AdminUpdateUserAttributesCommand({
        UserPoolId: this.userPoolId,
        Username: email,
        UserAttributes: [{ Name: 'name', Value: name }],
      });
      this.logger.log(`Atualizando atributo 'name' para ${email} no Cognito...`);
      await this.client.send(cmd);
      this.logger.log(`Atributo 'name' atualizado para ${email} no Cognito.`);
    }

    if (role) {
      await this.setUserRole(email, role);
    }
  }

  private async setUserRole(email: string, role: UserRoleEnum): Promise<void> {
    const desiredGroup = role;
    const removeGroup = role === UserRoleEnum.ADMIN ? UserRoleEnum.USER : UserRoleEnum.ADMIN;

    this.logger.log(`Definindo grupo Cognito de ${email}...`);

    // Remove do grupo oposto
    try {
      const removeCmd = new AdminRemoveUserFromGroupCommand({
        UserPoolId: this.userPoolId,
        Username: email,
        GroupName: removeGroup,
      });
      this.logger.log(`Removendo ${email} do grupo...`);
      this.logger.debug(`groupName: ${removeGroup} }`);
      await this.client.send(removeCmd);
      this.logger.log(`Usuário ${email} removido do grupo`);
    } catch (err: any) {
      this.logger.error(`Falha ao remover ${email} do grupo: ${err?.name || ''} ${err?.message || ''}`);
      throw new InternalServerErrorException(ErrorCodes.INTERNAL_ERROR.code, `Failed to remove ${email} from group`);
    }

    // Adiciona ao grupo desejado
    const addCmd = new AdminAddUserToGroupCommand({
      UserPoolId: this.userPoolId,
      Username: email,
      GroupName: desiredGroup,
    });
    this.logger.log(`Adicionando ${email} ao grupo...`);
    this.logger.debug(`groupName: ${desiredGroup} }`);
    await this.client.send(addCmd);
    this.logger.log(`Usuário ${email} adicionado ao grupo.`);
  }
}

export default CognitoAdapter;