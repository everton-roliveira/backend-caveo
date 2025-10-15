import { User } from "../../domain/user.model";
import GetAllUserUseCasePort, { GetAllUsersUseCasePort } from "../../ports/inbound/usecase/get-all-users.usecase.port";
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

    async execute(): Promise<User[]> {
        this.logger.log("Buscar todos os usuários");
        const users = await this.repo.findAll();
        this.logger.log(`Encontrados ${users.length} usuários`);
        return users;
    }
}