"use client"

import { useEffect, useState } from "react"
import toast, { Toaster } from "react-hot-toast"

export default function Home() {
  const [products, setProducts] = useState<any[]>([])

  async function fetchProducts() {
    const res = await fetch("/api/products")
    const data = await res.json()

    setProducts(data)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  async function reserve(item: any) {
    const res = await fetch(
      "/api/reservations",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          productId: item.productId,
          warehouseId: item.warehouseId,
          quantity: 1,
        }),
      }
    )

    if (res.status === 409) {
      toast.error("Out of stock")
      return
    }

    toast.success("Reserved!")

    fetchProducts()
  }

  return (
    <main className="p-10">
      <Toaster />

      <h1 className="text-4xl font-bold mb-8">
        Inventory System
      </h1>

      <div className="space-y-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded-lg"
          >
            <h2 className="font-bold text-xl">
              {item.product}
            </h2>

            <p>{item.warehouse}</p>

            <p>
              Available Stock:
              {item.available}
            </p>

            <button
              onClick={() => reserve(item)}
              className="bg-black text-white px-4 py-2 rounded mt-3"
            >
              Reserve
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}