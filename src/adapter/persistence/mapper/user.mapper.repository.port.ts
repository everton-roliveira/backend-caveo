import UserModel from "../../../core/domain/user.model";
import UserEntity from "../entity/user.entity";

export interface UserMapperRepositoryPort {
  toDomain(e: UserEntity): UserModel;
  fromDomain(d: Partial<UserModel>): Partial<UserEntity>;
}