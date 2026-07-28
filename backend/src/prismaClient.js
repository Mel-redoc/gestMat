const { PrismaClient } = require('@prisma/client');

// Instance unique de Prisma (singleton)
const prisma = new PrismaClient();

module.exports = prisma;