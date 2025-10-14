import type GetUserByIdUseCasePort from '../../ports/inbound/usecase/get-user-by-id.usecase.port';
import type UserRepositoryPort from '../../ports/outbound/repository/user.repository.port';
import type { LoggerPort } from '../../ports/outbound/logger/logger.port';
import { NotFoundException } from '../../error/exception/not-found.exception';
import { ErrorCodes } from '../../error/enum/error-code.enum';

export default class GetUserByIdUseCase implements GetUserByIdUseCasePort {

    // Requer injeção via bean do usecases.
    constructor(private repo: UserRepositoryPort, private logger: LoggerPort) {
        this.repo = repo;
        this.logger = logger;
        this.logger.setContext(GetUserByIdUseCase.name);
    }

    async execute(id: string) {
        this.logger.debug(`Buscar usuario com id=${id}`);
        const user = await this.repo.findById(id);

        if (!user) {
            this.logger.warn(`Usuario com id=${id} não encontrado`);
            throw new NotFoundException(
                ErrorCodes.USER_NOT_FOUND.code,
                ErrorCodes.USER_NOT_FOUND.message,
                [{
                    field: 'id',
                    value: id,
                    message: `User with id ${id} not found`,
                }],
            );
        }

        this.logger.log(`Usuario com id ${id} encontrado`);
        this.logger.debug(`Usuario encontrado: ${JSON.stringify(user)}`);
        return user;
    }
}
