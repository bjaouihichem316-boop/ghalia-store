import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Plus, Edit, Eye } from "lucide-react";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      category: true,
      _count: { select: { orderItems: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Products</h1>
          <p className="text-stone-500">{products.length} total products</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors"
        >
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="text-left p-4 font-medium">Product</th>
                <th className="text-left p-4 font-medium">SKU</th>
                <th className="text-left p-4 font-medium">Category</th>
                <th className="text-left p-4 font-medium">Price</th>
                <th className="text-left p-4 font-medium">Stock</th>
                <th className="text-left p-4 font-medium">Sales</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-right p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-stone-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-stone-100 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-stone-900">{product.name}</p>
                        <p className="text-xs text-stone-400">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-stone-600">{product.sku || "\u2014"}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-stone-100 rounded text-xs text-stone-600">
                      {product.category.name}
                    </span>
                  </td>
                  <td className="p-4 font-medium">{formatPrice(Number(product.price))}</td>
                  <td className="p-4">
                    <span className={product.stock <= 5 ? "text-red-600 font-medium" : "text-stone-600"}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4 text-stone-600">{product._count.orderItems}</td>
                  <td className="p-4">
                    {product.isActive ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Active</span>
                    ) : (
                      <span className="px-2 py-1 bg-stone-100 text-stone-500 rounded-full text-xs font-medium">Inactive</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/product/${product.slug}`} className="p-1.5 text-stone-400 hover:text-amber-600 transition-colors">
                        <Eye size={16} />
                      </Link>
                      <Link href={`/admin/products/${product.id}/edit`} className="p-1.5 text-stone-400 hover:text-amber-600 transition-colors">
                        <Edit size={16} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
