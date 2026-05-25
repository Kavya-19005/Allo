import { prisma } from "@/lib/prisma"
import { addMinutes } from "date-fns"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const {
      productId,
      warehouseId,
      quantity,
    } = body

    const inventory =
      await prisma.inventory.findFirst({
        where: {
          productId,
          warehouseId,
        },
      })

    if (!inventory) {
      return NextResponse.json(
        { error: "Inventory not found" },
        { status: 404 }
      )
    }

    const available =
      inventory.totalStock -
      inventory.reservedStock

    if (available < quantity) {
      return NextResponse.json(
        { error: "Out of stock" },
        { status: 409 }
      )
    }

    await prisma.inventory.update({
      where: {
        id: inventory.id,
      },
      data: {
        reservedStock: {
          increment: quantity,
        },
      },
    })

    const reservation =
      await prisma.reservation.create({
        data: {
          productId,
          warehouseId,
          quantity,
          status: "PENDING",
          expiresAt: addMinutes(
            new Date(),
            10
          ),
        },
      })

    return NextResponse.json(reservation)
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    )
  }
}