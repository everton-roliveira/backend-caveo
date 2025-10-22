import { initializeDataSource } from "../../adapter/config/data-source";
import { UserRoleEnum } from "../../adapter/persistence/entity/enum/user-role.enum";
import { UserEntity } from "../../adapter/persistence/entity/user.entity";
import { cognitoAdapter } from "../../adapter/config/beans.adapters";
import { UserRoleEnum as CoreUserRoleEnum } from "../../core/domain/enums/user-role.enum";

async function run() {
  const ds = await initializeDataSource();

  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@email.com";
  const adminName = process.env.SEED_ADMIN_NAME || "Admin User";

  const userRepo = ds.getRepository(UserEntity);

  const existing = await userRepo.findOne({ where: { email: adminEmail } });
  if (existing) {
    console.log(`Admin already exists: ${adminEmail}`);
    // Garante que usuário exista no Cognito e esteja no grupo padrão
    try {
      await cognitoAdapter.signInOrRegister(adminEmail, adminName);
      // Garante que seja ADMIN no Cognito
      await cognitoAdapter.updateUserProfile(adminEmail, { role: CoreUserRoleEnum.ADMIN });
      console.log(`Cognito user ensured for: ${adminEmail} (admin group)`);
    } catch (err) {
      console.error("Failed to ensure Cognito user:", err);
    }
    await ds.destroy();
    return;
  }
  const admin = userRepo.create({
    name: adminName,
    email: adminEmail,
    role: UserRoleEnum.ADMIN,
    isOnboarded: true,
  } as Partial<UserEntity>);

  await userRepo.save(admin);
  console.log(`Created admin user: ${adminEmail}`);

  // Cria/garante usuário no Cognito e força grupo ADMIN
  try {
    await cognitoAdapter.signInOrRegister(adminEmail, adminName);
    await cognitoAdapter.updateUserProfile(adminEmail, { role: CoreUserRoleEnum.ADMIN });
    console.log(`Created/ensured admin in Cognito: ${adminEmail}`);
  } catch (err) {
    console.error("Seed Cognito failed:", err);
    // Opcional: manter falha não-fatal para não impedir startup
  }

  await ds.destroy();
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
