import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('12345678', 10);

    // Create Professional
    const doctor = await prisma.user.upsert({
        where: { email: 'doutor@exemplo.com' },
        update: {},
        create: {
            email: 'doutor@exemplo.com',
            name: 'Dr. House',
            password: hashedPassword,
            role: 'PROFESSIONAL',
            professionalProfile: {
                create: {
                    licenseNumber: 'CRM-12345',
                    specialization: 'Neurologista',
                },
            },
        },
    });

    // Create Parent
    const parent = await prisma.user.upsert({
        where: { email: 'pai@exemplo.com' },
        update: {},
        create: {
            email: 'pai@exemplo.com',
            name: 'Sr. Silva',
            password: hashedPassword,
            role: 'PARENT',
            parentProfile: {
                create: {
                    phone: '11999999999',
                },
            },
        },
    });

    console.log({ doctor, parent });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
