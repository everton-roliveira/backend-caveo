import type { UserModel } from '../../../core/domain/user.model';
import UserEntity from '../entity/user.entity';

export class UserMapperRepository {
  static toDomain(e: UserEntity): UserModel {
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

  static fromDomain(d: Partial<UserModel>): Partial<UserEntity> {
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
