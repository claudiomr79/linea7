import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding ...')
  
  // San Nicolas 1-20
  for (let i = 1; i <= 20; i++) {
    await prisma.slot.upsert({
      where: { id: i },
      update: {},
      create: {
        id: i,
        number: i,
        side: 'San Nicolas',
        status: 'AVAILABLE',
      },
    })
  }

  // Villa Constitucion 21-40
  for (let i = 21; i <= 40; i++) {
    await prisma.slot.upsert({
      where: { id: i },
      update: {},
      create: {
        id: i,
        number: i,
        side: 'Villa Constitucion',
        status: 'AVAILABLE',
      },
    })
  }
  
  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
