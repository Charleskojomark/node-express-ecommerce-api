// prisma/seed.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'adminpassword';
  const hashed = await bcrypt.hash(adminPassword, saltRounds);

  // create admin user
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@example.com',
      password: hashed,
      role: 'admin',
    },
  });

  // sample products
  const products = [
    { title: 'T-shirt', description: 'Comfort tee', priceCents: 1999, inventory: 100, sku: 'TS-001' },
    { title: 'Mug', description: 'Ceramic mug', priceCents: 1299, inventory: 50, sku: 'MG-001' },
    { title: 'Sticker', description: 'Logo sticker', priceCents: 199, inventory: 500, sku: 'ST-001' },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { sku: p.sku },
      update: {},
      create: p,
    });
  }

  console.log('Seed finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
