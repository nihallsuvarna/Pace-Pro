import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // Create roles
  const roles = await prisma.role.createMany({
    data: [
      { name: "Super Admin", label: "This is Super Admin" },
      { name: "Admin", label: "This is Admin" },
      { name: "Supervise", label: "This is Supervise" },
      { name: "Developer", label: "This is Developer" },
    ],
    skipDuplicates: true,
  });

  console.log(`${roles.count} roles created`);

  // Create users with hashed passwords
  const saltRounds = 10;
  const hashedPassword1 = await bcrypt.hash("password123", saltRounds);
  const hashedPassword2 = await bcrypt.hash("password456", saltRounds);
  
  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@pacepro.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@pacepro.com",
      password: hashedPassword1,
    },
  });

  // Create developer user
  const devUser = await prisma.user.upsert({
    where: { email: "dev@pacepro.com" },
    update: {},
    create: {
      name: "Developer User",
      email: "dev@pacepro.com",
      password: hashedPassword2,
    },
  });

  console.log(`Created users: ${adminUser.name}, ${devUser.name}`);

  // Get role IDs
  const adminRole = await prisma.role.findFirst({
    where: { name: "Admin" },
  });

  const devRole = await prisma.role.findFirst({
    where: { name: "Developer" },
  });

  if (adminRole && devRole) {
    // Create user-role mappings
    await prisma.userRoleMap.createMany({
      data: [
        {
          userId: adminUser.id,
          roleId: adminRole.id,
        },
        {
          userId: devUser.id,
          roleId: devRole.id,
        },
      ],
      skipDuplicates: true,
    });

    console.log("User-role mappings created");
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });