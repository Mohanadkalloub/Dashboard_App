"use client";

import { IProduct, productsData } from "@/data/data";
import { useState } from "react";

export default function Dashboard() {
  const [products, setProducts] = useState<IProduct[]>(productsData);
  const [input, setInput] = useState("");

  function addProduct() {
    if (!input.trim()) return;

    setProducts([
      ...products,
      {
        id: Date.now(),
        name: input,
        status: "Active",
      },
    ]);

    setInput("");
  }

  function toggleStatus(id: number) {
    setProducts(
      products.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "Active" ? "Inactive" : "Active" }
          : p,
      ),
    );
  }

  const activeCount = products.filter((p) => p.status === "Active").length;

  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-2">Business Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Manage products and track their status in real time.
        </p>
      </div>

      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <StatCard title="Total Products" value={products.length} />
        <StatCard title="Active Products" value={activeCount} />
        <StatCard
          title="Inactive Products"
          value={products.length - activeCount}
        />
      </section>

      <section className="mb-10 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New product name"
          className="flex-1 border rounded-lg px-4 py-2 bg-transparent"
        />
        <button
          onClick={addProduct}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </section>

      <section className="border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-900">
            <tr>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Product
              </th>
              <th className="text-left px-6 py-3 text-sm font-semibold">
                Status
              </th>
              <th className="px-6 py-3" />
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-t hover:bg-gray-50 dark:hover:bg-gray-900 transition"
              >
                <td className="px-6 py-4">{product.name}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => toggleStatus(product.id)}
                    className="text-blue-500 hover:underline text-sm"
                  >
                    Toggle status
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="border rounded-xl p-6">
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
