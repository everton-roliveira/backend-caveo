import { UserRoleEnum } from "../../domain/enums/user-role.enum";
import { User } from "../../domain/user.model";
import { ErrorCodes } from "../../error/enum/error-code.enum";
import { ForbiddenException } from "../../error/exception/forbidden.exception";
import { GetAllUsersUseCasePort } from "../../ports/inbound/usecase/get-all-users.usecase.port";
import { LoggerPort } from "../../ports/outbound/logger/logger.port";
import UserRepositoryPort from "../../ports/outbound/repository/user.repository.port";

export default class GetAllUsersUseCase implements GetAllUsersUseCasePort {

    // Requer injeção via bean do usecases.
    constructor(
        private repo: UserRepositoryPort,
        private logger: LoggerPort
    ) {
        this.repo = repo;
        this.logger = logger;
        this.logger.setContext(GetAllUsersUseCase.name);
    }

    async execute(requesterRole: string): Promise<User[]> {
        this.logger.log("Buscar todos os usuários");

        if(requesterRole !== UserRoleEnum.ADMIN) {
            this.logger.warn(`Role ${requesterRole} não tem permissão para buscar todos os usuários`);
            throw new ForbiddenException(
                ErrorCodes.NOT_PERMISSIONED.code,
                ErrorCodes.NOT_PERMISSIONED.message,
                [{
                    field: 'role',
                    value: requesterRole,
                    message: `Role ${requesterRole} does not have permission to get all users`,
                }],
            );
        }
        const users = await this.repo.findAll();
        this.logger.log(`Encontrados ${users.length} usuários`);
        return users;
    }
}