export type UserRole = 'ADMIN' | 'USER';

export interface UserModel {
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  isOnboarded?: boolean;
  isCreatedNow?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export default UserModel;
