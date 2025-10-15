import { User } from '../../../domain/user.model';

export interface GetUserByIdUseCasePort {
  execute(id: string): Promise<User | null>;
}

export default GetUserByIdUseCasePort;
