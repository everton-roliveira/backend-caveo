import { User } from '../../../domain/user.model';

export default interface UpdateUserAccountUseCasePort {
  execute(id: string, patch: Partial<User>, callerIsAdmin?: boolean): Promise<User>;
}
