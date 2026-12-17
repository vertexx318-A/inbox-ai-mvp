// backend/src/services/authService.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key';
const JWT_EXPIRY = '7d';

export async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(teamMemberId, clinicId) {
  return jwt.sign(
    { teamMemberId, clinicId },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRY }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

export async function login(email, password) {
  // Find team member by email
  const teamMember = await prisma.teamMember.findUnique({
    where: { email },
    include: { clinic: true },
  });

  if (!teamMember) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const isValid = await comparePassword(password, teamMember.password);
  if (!isValid) {
    throw new Error('Invalid email or password');
  }

  // Generate JWT token
  const token = generateToken(teamMember.id, teamMember.clinicId);

  return {
    token,
    teamMember: {
      id: teamMember.id,
      name: teamMember.name,
      email: teamMember.email,
      role: teamMember.role,
      clinic: {
        id: teamMember.clinic.id,
        name: teamMember.clinic.name,
      },
    },
  };
}

export async function createTeamMember(clinicId, email, password, name, role = 'staff') {
  const hashedPassword = await hashPassword(password);

  return prisma.teamMember.create({
    data: {
      clinicId,
      email,
      password: hashedPassword,
      name,
      role,
    },
  });
}
