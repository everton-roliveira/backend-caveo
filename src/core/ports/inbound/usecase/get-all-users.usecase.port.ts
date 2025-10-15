import { User } from "../../../domain/user.model";

export interface GetAllUsersUseCasePort {
  execute(): Promise<User[]>;
}

export default GetAllUsersUseCasePort;