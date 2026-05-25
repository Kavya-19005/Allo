import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(
  req: Request,
  context: any
) {
  const id = context.params.id

  const reservation =
    await prisma.reservation.findUnique({
      where: { id },
    })

  if (!reservation) {
    return NextResponse.json(
      { error: "Reservation not found" },
      { status: 404 }
    )
  }

  if (
    new Date() > reservation.expiresAt
  ) {
    return NextResponse.json(
      { error: "Reservation expired" },
      { status: 410 }
    )
  }

  const inventory =
    await prisma.inventory.findFirst({
      where: {
        productId: reservation.productId,
        warehouseId:
          reservation.warehouseId,
      },
    })

  if (!inventory) {
    return NextResponse.json(
      { error: "Inventory missing" },
      { status: 404 }
    )
  }

  await prisma.inventory.update({
    where: {
      id: inventory.id,
    },
    data: {
      totalStock: {
        decrement:
          reservation.quantity,
      },

      reservedStock: {
        decrement:
          reservation.quantity,
      },
    },
  })

  await prisma.reservation.update({
    where: { id },
    data: {
      status: "CONFIRMED",
    },
  })

  return NextResponse.json({
    success: true,
  })
}