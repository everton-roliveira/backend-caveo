import UserModel from "../../../domain/user.model";


export interface UserRepositoryPort {
  findByEmail(email: string): Promise<UserModel | null>;
  create(user: Partial<UserModel>): Promise<UserModel>;
}

export default UserRepositoryPort;
