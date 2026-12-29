
"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import FormField from "@/components/forms/FormField"

export type ClientProduct = {
  id: string
  name: string
}

type ClientProductsProps = {
  clientId: string
  initialProducts: ClientProduct[]
}

export default function ClientProducts({
  clientId,
  initialProducts,
}: ClientProductsProps) {
  const [products, setProducts] =
    useState<ClientProduct[]>(initialProducts)

  const [newProduct, setNewProduct] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [removingId, setRemovingId] =
    useState<string | null>(null)

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  async function handleAddProduct() {
    const productName = newProduct.trim()

    if (isAdding || removingId) {
      return
    }

    setMessage("")
    setError("")

    if (!productName) {
      setError("Please enter a product name.")
      return
    }

    const alreadyExists = products.some(
      (product) =>
        product.name.toLowerCase() ===
        productName.toLowerCase()
    )

    if (alreadyExists) {
      setError("This product is already assigned to the client.")
      return
    }

    setIsAdding(true)

    try {
      const { data, error: insertError } =
        await supabase
          .from("client_products")
          .insert({
            client_id: clientId,
            name: productName,
          })
          .select("id, name")
          .single()

      if (insertError || !data) {
        console.error(insertError)
        setError("Failed to add product.")
        return
      }

      setProducts((currentProducts) => [
        ...currentProducts,
        data,
      ])

      setNewProduct("")
      setMessage("Product added successfully.")
    } catch (unexpectedError) {
      console.error(unexpectedError)
      setError("An unexpected error occurred.")
    } finally {
      setIsAdding(false)
    }
  }

  async function handleRemoveProduct(
    productId: string
  ) {
    if (removingId || isAdding) {
      return
    }

    setRemovingId(productId)
    setMessage("")
    setError("")

    try {
      const { data, error: deleteError } =
        await supabase
          .from("client_products")
          .delete()
          .eq("id", productId)
          .eq("client_id", clientId)
          .select("id")
          .single()

      if (deleteError || !data) {
        console.error(deleteError)
        setError("Failed to remove product.")
        return
      }

      setProducts((currentProducts) =>
        currentProducts.filter(
          (product) => product.id !== productId
        )
      )

      setMessage("Product removed successfully.")
    } catch (unexpectedError) {
      console.error(unexpectedError)
      setError("An unexpected error occurred.")
    } finally {
      setRemovingId(null)
    }
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Products Used
          </h2>

          <p className="mt-1 text-sm text-zinc-600">
            Manage products assigned to this client.
          </p>
        </div>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-800">
          {products.length}{" "}
          {products.length === 1 ? "product" : "products"}
        </span>
      </div>

      {/* Add Product */}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <FormField
            label="Product Name"
            value={newProduct}
            onChange={setNewProduct}
            placeholder="Enter a product name..."
          />
        </div>

        <button
          type="button"
          onClick={handleAddProduct}
          disabled={isAdding || removingId !== null}
          className="rounded-lg bg-zinc-950 px-5 py-3 font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAdding ? "Adding..." : "Add Product"}
        </button>
      </div>

      {/* Feedback Messages */}

      {message && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800"
        >
          {message}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Product List */}

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold text-zinc-800">
          Assigned Products
        </h3>

        {products.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
            <p className="font-medium text-zinc-800">
              No products assigned
            </p>

            <p className="mt-1 text-sm text-zinc-600">
              Add a product to begin tracking this
              client's hair care routine.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4"
              >
                <span className="break-words font-medium text-zinc-900">
                  {product.name}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    handleRemoveProduct(product.id)
                  }
                  disabled={
                    removingId !== null || isAdding
                  }
                  className="rounded-lg px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
                >
                  {removingId === product.id
                    ? "Removing..."
                    : "Remove"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="mt-6 text-xs text-zinc-600">
        Product changes are saved automatically.
      </p>
    </section>
  )
}
