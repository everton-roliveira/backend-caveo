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

  update(patch: Partial<User>, callerIsAdmin: boolean): User {
    const updated = new User({ ...this });

    // Usuário ADMIN pode alterar nome e role
    if (callerIsAdmin) {
      if (typeof patch.name === 'string' && patch.name.trim() !== '') {
        updated.name = patch.name.trim();
      }

      if (patch.role) {
        updated.role = patch.role;
      }
    } else {
      // Usuário comum não pode mudar role
      if (patch.role && patch.role !== this.role) {
        throw new ForbiddenException(
          ErrorCodes.NOT_PERMISSIONED.code,
          ErrorCodes.NOT_PERMISSIONED.message,
          [{
            field: 'role',
            value: patch.role,
            message: `User cannot change role from ${this.role} to ${patch.role}`,
          }]
        );
      }

      // Usuário comum pode alterar apenas o nome
      if (typeof patch.name === 'string' && patch.name.trim() !== '') {
        const nameChanged = patch.name.trim() !== this.name;
        updated.name = patch.name.trim();

        // Se alterou o nome, marca isOnboarded como true
        if (nameChanged) {
          updated.isOnboarded = true;
        }
      }
    }

    updated.updatedAt = new Date();
    return updated;
  }
}
