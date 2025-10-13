export interface UserResponse {
  id: string | undefined;
  name: string;
  email: string;
  role: string;
  isOnboarded: boolean | undefined;
  createdAt: string | undefined;
  updatedAt: string | undefined;
}

export default UserResponse;
