import { PrismaClient } from '@prisma/client'
import { faker } from '@faker-js/faker'

const prisma = new PrismaClient()

async function main() {
    // Delete existing users
    await prisma.user.deleteMany()

    const users = Array.from({ length: 20 }).map(() => ({
        name: faker.internet.username(),
        authToken: faker.string.uuid(),
        score: Math.floor(Math.random() * 1000),
    }))

    const createdUsers = await prisma.user.createMany({
        data: users,
    })

    console.log('🌱 Seeded 20 users with random scores')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(() => {
        prisma.$disconnect()
    })
