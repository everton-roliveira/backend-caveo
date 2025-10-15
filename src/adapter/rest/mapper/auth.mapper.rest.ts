import { User } from '../../../core/domain/user.model';
import type UserResponse from '../response/user.response';

export class AuthMapperRest {
  static toUserResponse(u: User): UserResponse {
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      isOnboarded: u.isOnboarded,
      createdAt: u.createdAt?.toISOString(),
      updatedAt: u.updatedAt?.toISOString(),
    };
  }
}

export default AuthMapperRest;
