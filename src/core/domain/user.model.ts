import { UserRoleEnum } from "./enums/user-role.enum";
import { ForbiddenException } from "../error/exception/forbidden.exception";
import { ErrorCodes } from "../error/enum/error-code.enum";

export class User {
  id?: string;
  name: string;
  email: string;
  role: UserRoleEnum;
  isOnboarded?: boolean;
  isCreatedNow?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;

  constructor(props: Partial<User>) {
    Object.assign(this, props);
  }

  /**
   * Cria um novo usuário com valores padrão.
   * Sempre define role como USER, marca como recém-criado e inicializa timestamps.
   */
  static create(name: string, email: string): User {
    const now = new Date();
    return new User({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: UserRoleEnum.USER,
      isOnboarded: false,
      isCreatedNow: true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  update(patch: Partial<User>, actorEmail: string, role: string): User {
    const updated = new User({ ...this });

    this.authorizeAccountUpdate(updated.id || '', updated.email, actorEmail, role);

    const isAdmin = role === UserRoleEnum.ADMIN;

    const name = this.normalizeName(patch.name);
    if (name !== undefined) {
      const nameChanged = name !== this.name;
      updated.name = name;
      if (actorEmail === updated.email && nameChanged) {
        updated.isOnboarded = true;
      }
    }

    if (!isAdmin) {
      this.assertRoleUnchanged(patch.role);
    } else if (patch.role) {
      updated.role = patch.role;
    }

    updated.updatedAt = new Date();
    return updated;
  }

  private normalizeName(name?: string): string | undefined {
    if (typeof name !== 'string') return undefined;
    const trimmed = name.trim();
    return trimmed === '' ? undefined : trimmed;
  }

  private assertRoleUnchanged(patchRole?: UserRoleEnum): void {
    if (!patchRole || patchRole === this.role) return;
    throw new ForbiddenException(
      ErrorCodes.NOT_PERMISSIONED.code,
      ErrorCodes.NOT_PERMISSIONED.message,
      [{
        field: 'role',
        value: patchRole,
        message: `User cannot change role from ${this.role} to ${patchRole}`,
      }]
    );
  }

  private authorizeAccountUpdate(
    id: string,
    existingEmail: string,
    actorEmail: string,
    role: string,
  ): void {
    if (existingEmail !== actorEmail && role !== UserRoleEnum.ADMIN) {
      throw new ForbiddenException(
        ErrorCodes.NOT_PERMISSIONED.code,
        ErrorCodes.NOT_PERMISSIONED.message,
        [{
          field: 'id',
          value: id,
          message: `User with id ${id} does not belong to email ${actorEmail}`,
        }],
      );
    }
  }
}
