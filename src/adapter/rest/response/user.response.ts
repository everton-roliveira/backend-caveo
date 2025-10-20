export class UserResponse {
  id: string | undefined;
  name: string;
  email: string;
  role: string;
  isOnboarded: boolean | undefined;
  createdAt: string | undefined;
  updatedAt: string | undefined;

  constructor(
    id: string | undefined,
    name: string,
    email: string,
    role: string,
    isOnboarded: boolean | undefined,
    createdAt: string | undefined,
    updatedAt: string | undefined,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.isOnboarded = isOnboarded;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static create(
    id: string | undefined,
    name: string,
    email: string,
    role: string,
    isOnboarded: boolean | undefined,
    createdAt: string | undefined,
    updatedAt: string | undefined,
  ): UserResponse {
    return new UserResponse(id, name, email, role, isOnboarded, createdAt, updatedAt);
  }
}

export default UserResponse;
