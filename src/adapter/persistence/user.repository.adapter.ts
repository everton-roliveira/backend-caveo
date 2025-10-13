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
        const r = await (await this.repo()).findOne({ where: { email } });
        return r ? this.mapper.toDomain(r) : null;
    }

    async create(user: Partial<UserModel>) {
        const repo = await this.repo();
        const ent = repo.create(this.mapper.fromDomain(user) as any);
        const saved = await repo.save(ent as any);
        return this.mapper.toDomain(saved as any);
    }
}

export default UserRepositoryAdapter;
