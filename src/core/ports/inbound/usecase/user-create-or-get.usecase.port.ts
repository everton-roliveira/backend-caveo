import UserModel from "../../../domain/user.model";

export interface UserCreateOrGetUseCasePort {
  execute(name: string, email: string): Promise<UserModel>;
}