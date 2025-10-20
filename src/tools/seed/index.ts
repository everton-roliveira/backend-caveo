import { initializeDataSource } from "../../adapter/config/data-source";
import { UserRoleEnum } from "../../adapter/persistence/entity/enum/user-role.enum";
import { UserEntity } from "../../adapter/persistence/entity/user.entity";

async function run() {
  const ds = await initializeDataSource();

  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@email.com";
  const adminName = process.env.SEED_ADMIN_NAME || "Admin User";

  const userRepo = ds.getRepository(UserEntity);

  const existing = await userRepo.findOne({ where: { email: adminEmail } });
  if (existing) {
    console.log(`Admin already exists: ${adminEmail}`);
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

  await ds.destroy();
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
