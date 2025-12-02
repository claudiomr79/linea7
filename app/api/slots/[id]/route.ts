import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PATCH(
  request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const id = parseInt(params.id)
  const body = await request.json()
  const { status } = body

  try {
    const slot = await prisma.slot.update({
      where: { id },
      data: { status },
    })
    return NextResponse.json(slot)
  } catch (error) {
    return NextResponse.json({ error: 'Error updating slot' }, { status: 500 })
  }
}
