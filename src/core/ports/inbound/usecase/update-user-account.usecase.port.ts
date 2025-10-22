import { User } from '../../../domain/user.model';

export default interface UpdateUserAccountUseCasePort {
  execute(id: string, email: string, patch: Partial<User>, role: string): Promise<User>;
}
