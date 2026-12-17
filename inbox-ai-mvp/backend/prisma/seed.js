import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  const clinic = await prisma.clinic.create({
    data: {
      name: "Dr. Sharma's Clinic",
      phone: '+919876543210',
      address: '123 Main St, Guwahati',
      whatsappPhone: '+919876543210',
      aiEnabled: true,
      appointmentAutoCapture: true,
    },
  });

  const teamMember = await prisma.teamMember.create({
    data: {
      clinicId: clinic.id,
      email: 'demo@clinic.com',
      password: hashedPassword,
      name: 'Demo User',
      role: 'admin',
    },
  });

  console.log('✅ Database seeded!');
  console.log('Test credentials:');
  console.log('  Email: demo@clinic.com');
  console.log('  Password: password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
