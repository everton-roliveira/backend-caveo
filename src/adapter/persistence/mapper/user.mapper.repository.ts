import UserEntity from '../entity/user.entity';
import type { UserModel } from '../../../core/domain/user.model';
import { UserMapperRepositoryPort } from './user.mapper.repository.port';

export class UserMapperRepository implements UserMapperRepositoryPort {
  toDomain(e: UserEntity): UserModel {
    return {
      id: e.id,
      name: e.name,
      email: e.email,
      role: e.role as any,
      isOnboarded: e.isOnboarded,
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
      deletedAt: e.deletedAt ?? null,
    };
  }

  fromDomain(d: Partial<UserModel>): Partial<UserEntity> {
    return {
      id: d.id as any,
      name: d.name as any,
      email: d.email as any,
      role: d.role as any,
      isOnboarded: d.isOnboarded as any,
    };
  }
}

export default UserMapperRepository;
