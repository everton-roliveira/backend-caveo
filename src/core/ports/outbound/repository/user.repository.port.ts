import { User } from "../../../domain/user.model";


export interface UserRepositoryPort {
  findByEmail(email: string): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
  findById(id: string): Promise<User | null>;
  update(id: string, patch: Partial<User>): Promise<User>;
  findAll(): Promise<User[]>;
}

export default UserRepositoryPort;
