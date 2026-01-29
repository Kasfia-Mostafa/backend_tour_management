import { envVars } from "../config/env";
import { IAuthProvider, IUser, Role } from "../modules/users/user.interface";
import { User } from "../modules/users/user.model";
import bcrypt from "bcryptjs";

export const seedSuperAdmin = async () => {
  // Function implementation to seed a super admin user
  try {
    const isSuperAdminExist = await User.findOne({
      email: envVars.SUPER_ADMIN_EMAIL,
    });
    if (isSuperAdminExist) {
      console.log("Super Admin already exists");
      return;
    }

    console.log("Seeding Super Admin...");

    const hashedPassword = await bcrypt.hash(
      envVars.SUPER_ADMIN_PASSWORD,
      Number(envVars.BCRYPT_SALT_ROUNDS),
    );

    const authProvider: IAuthProvider = {
      provider: "credentials",
      providerId: envVars.SUPER_ADMIN_EMAIL,
    };

    const payload: IUser = {
      name: "Super Admin",
      email: envVars.SUPER_ADMIN_EMAIL,
      password: hashedPassword,
      role: Role.SUPER_ADMIN,
      isVerified: true,
      auths: [authProvider],
    };

    const superAdmin = await User.create(payload);
    console.log("Super Admin seeded successfully", superAdmin);
  } catch (error) {
    console.log("Error seeding super admin:", error);
  }
};
