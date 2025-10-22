import type GetUserByIdUseCasePort from '../../ports/inbound/usecase/get-user-by-id.usecase.port';
import type UserRepositoryPort from '../../ports/outbound/repository/user.repository.port';
import type { LoggerPort } from '../../ports/outbound/logger/logger.port';
import { NotFoundException } from '../../error/exception/not-found.exception';
import { ErrorCodes } from '../../error/enum/error-code.enum';
import GetUserByEmailUseCasePort from '../../ports/inbound/usecase/get-user-by-email.usecase.port';

export default class GetUserByEmailUseCase implements GetUserByEmailUseCasePort {

    // Requer injeção via bean do usecases.
    constructor(private repo: UserRepositoryPort, private logger: LoggerPort) {
        this.repo = repo;
        this.logger = logger;
        this.logger.setContext(GetUserByEmailUseCase.name);
    }

    async execute(email: string) {
        this.logger.debug(`Buscar usuario com email=${email}`);
        const user = await this.repo.findByEmail(email);

        if (!user) {
            this.logger.warn(`Usuario com email=${email} não encontrado`);
            throw new NotFoundException(
                ErrorCodes.USER_NOT_FOUND.code,
                ErrorCodes.USER_NOT_FOUND.message,
                [{
                    field: 'email',
                    value: email,
                    message: `User with email ${email} not found`,
                }],
            );
        }

        this.logger.log(`Usuario com email ${email} encontrado`);
        this.logger.debug(`Usuario encontrado: ${JSON.stringify(user)}`);
        return user;
    }
}
