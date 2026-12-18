import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clean up existing data
  await prisma.message.deleteMany({});
  await prisma.appointment.deleteMany({});
  await prisma.patient.deleteMany({});
  await prisma.teamMember.deleteMany({});
  await prisma.clinic.deleteMany({});
  await prisma.analyticsEvent.deleteMany({});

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

  // Create sample patients with messages
  const customerNames = ['Rajesh Kumar', 'Priya Sharma', 'Amit Patel'];
  const customerPhones = ['+91 98765 43210', '+91 97654 32109', '+91 96543 21098'];

  for (let i = 0; i < 3; i++) {
    // Create patient
    const patient = await prisma.patient.create({
      data: {
        clinicId: clinic.id,
        name: customerNames[i],
        phone: customerPhones[i],
        email: `${customerNames[i].toLowerCase().replace(' ', '.')}@email.com`,
        status: 'active',
      },
    });

    // Create sample messages for each patient
    await prisma.message.create({
      data: {
        clinicId: clinic.id,
        patientId: patient.id,
        type: 'incoming',
        text: `Hi, I'm looking for ${i === 0 ? 'appointment scheduling' : i === 1 ? 'health consultation' : 'business services'}. Can you help?`,
      },
    });

    await prisma.message.create({
      data: {
        clinicId: clinic.id,
        patientId: patient.id,
        type: 'outgoing',
        text: 'Hello! Yes, I can definitely help you with that. Let me gather some information...',
      },
    });

    await prisma.message.create({
      data: {
        clinicId: clinic.id,
        patientId: patient.id,
        type: 'incoming',
        text: 'Great! What do you need from me?',
      },
    });

    if (i === 0) {
      await prisma.message.create({
        data: {
          clinicId: clinic.id,
          patientId: patient.id,
          type: 'outgoing',
          text: 'Based on our conversation, I recommend scheduling an appointment for next Tuesday at 2 PM.',
          aiSuggestion: 'Schedule appointment for Tuesday 2 PM',
          aiSuggestionUsed: true,
        },
      });
    }
  }

  console.log('✅ Database seeded!');
  console.log('Test credentials:');
  console.log('  Email: demo@clinic.com');
  console.log('  Password: password123');
  console.log('\n📱 Sample patients created:');
  customerNames.forEach((name, i) => {
    console.log(`  - ${name} (${customerPhones[i]})`);
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
