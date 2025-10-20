import { User } from "../../../core/domain/user.model";
import UserResponse from "../response/user.response";

export class UserMapperRest {
  static toResponse(user: User): UserResponse {
    return new UserResponse(
      user.id,
      user.name,
      user.email,
      user.role,
      user.isOnboarded,
      user.createdAt?.toISOString(),
      user.updatedAt?.toISOString(),
    );
  }
}