import { User } from "../../../domain/user.model";

export interface GetAllUsersUseCasePort {
  execute(requesterRole: string): Promise<User[]>;
}

export default GetAllUsersUseCasePort;