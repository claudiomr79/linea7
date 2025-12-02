import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const slots = await prisma.slot.findMany({
      orderBy: {
        number: 'asc',
      },
    })
    return NextResponse.json(slots)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching slots' }, { status: 500 })
  }
}
