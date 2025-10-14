import UserModel from "../../../domain/user.model";


export interface UserRepositoryPort {
  findByEmail(email: string): Promise<UserModel | null>;
  create(user: Partial<UserModel>): Promise<UserModel>;
  findById(id: string): Promise<UserModel | null>;
}

export default UserRepositoryPort;
