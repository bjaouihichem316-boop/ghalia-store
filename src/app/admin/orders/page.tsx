import { prisma } from "@/lib/prisma";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Orders</h1>
        <p className="text-stone-500">{orders.length} total orders</p>
      </div>

      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="text-left p-4 font-medium">Order #</th>
                <th className="text-left p-4 font-medium">Customer</th>
                <th className="text-left p-4 font-medium">Email</th>
                <th className="text-left p-4 font-medium">Items</th>
                <th className="text-left p-4 font-medium">Total</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-stone-50">
                  <td className="p-4 font-medium text-stone-900">#{order.orderNumber}</td>
                  <td className="p-4 text-stone-900">{order.shippingName}</td>
                  <td className="p-4 text-stone-600">{order.email}</td>
                  <td className="p-4 text-stone-600">{order.items.length}</td>
                  <td className="p-4 font-medium">${Number(order.total).toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === "DELIVERED" ? "bg-green-100 text-green-700" :
                      order.status === "PROCESSING" ? "bg-blue-100 text-blue-700" :
                      order.status === "SHIPPED" ? "bg-purple-100 text-purple-700" :
                      order.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                      order.status === "REFUNDED" ? "bg-yellow-100 text-yellow-700" :
                      "bg-stone-100 text-stone-600"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-stone-400 text-xs">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-stone-400">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
