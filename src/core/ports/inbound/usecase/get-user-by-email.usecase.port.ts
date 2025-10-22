import { User } from '../../../domain/user.model';

export interface GetUserByEmailUseCasePort {
  execute(email: string): Promise<User | null>;
}

export default GetUserByEmailUseCasePort;
