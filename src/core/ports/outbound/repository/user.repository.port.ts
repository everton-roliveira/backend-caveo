import { User } from "../../../domain/user.model";


export interface UserRepositoryPort {
  findByEmail(email: string): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
  findById(id: string): Promise<User | null>;
}

export default UserRepositoryPort;
