import type { DataSource } from 'typeorm';
import UserEntity from './entity/user.entity';
import type { UserModel } from '../../core/domain/user.model';
import type UserRepositoryPort from '../../core/ports/outbound/repository/user.repository.port';
import type { UserMapperRepositoryPort } from './mapper/user.mapper.repository.port';

export class UserRepositoryAdapter implements UserRepositoryPort {
    private initializeDataSource: () => Promise<DataSource>;
    private mapper: UserMapperRepositoryPort;

    // Requer injeção via bean do repositories.
    constructor(
        initializeDataSourceFn: () => Promise<DataSource>,
        mapper: UserMapperRepositoryPort
    ) {
        this.initializeDataSource = initializeDataSourceFn;
        this.mapper = mapper;
    }

    private async repo() {
        const ds = await this.initializeDataSource();
        return ds.getRepository(UserEntity);
    }

    async findByEmail(email: string) {
        const entity = await (await this.repo()).findOne({ where: { email } });
        return entity ? this.mapper.toDomain(entity) : null;
    }

    async create(user: Partial<UserModel>) {
        const repo = await this.repo();
        const entity = repo.create(this.mapper.fromDomain(user) as any);
        const saved = await repo.save(entity as any);
        return this.mapper.toDomain(saved as any);
    }

    async findById(id: string): Promise<UserModel | null> {
        const entity = await (await this.repo()).findOne({ where: { id } });
        return entity ? this.mapper.toDomain(entity) : null;
    }
}

export default UserRepositoryAdapter;
