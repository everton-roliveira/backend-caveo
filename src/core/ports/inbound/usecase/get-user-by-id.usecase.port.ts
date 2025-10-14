import UserModel from '../../../domain/user.model';

export interface GetUserByIdUseCasePort {
  execute(id: string): Promise<UserModel | null>;
}

export default GetUserByIdUseCasePort;
