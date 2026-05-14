import { prisma } from "@/lib/prisma";
import { Package, ShoppingCart, Users, Star, MessageSquare, DollarSign } from "lucide-react";

async function getDashboardStats() {
  const [
    totalProducts,
    totalOrders,
    totalCustomers,
    totalReviews,
    pendingCustomOrders,
    totalRevenue,
    recentOrders,
    lowStockProducts,
  ] = await Promise.all([
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.review.count({ where: { isApproved: false } }),
    prisma.customOrder.count({ where: { status: "PENDING" } }),
    prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { items: { include: { product: true }, take: 3 } },
    }),
    prisma.product.count({ where: { stock: { lte: 5 }, isActive: true } }),
  ]);

  return {
    totalProducts,
    totalOrders,
    totalCustomers,
    pendingReviews: totalReviews,
    pendingCustomOrders,
    totalRevenue: totalRevenue._sum.total || 0,
    recentOrders,
    lowStockProducts,
  };
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package, color: "bg-blue-50 text-blue-600" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingCart, color: "bg-green-50 text-green-600" },
    { label: "Customers", value: stats.totalCustomers, icon: Users, color: "bg-purple-50 text-purple-600" },
    { label: "Revenue", value: `$${Number(stats.totalRevenue).toLocaleString()}`, icon: DollarSign, color: "bg-amber-50 text-amber-600" },
    { label: "Pending Reviews", value: stats.pendingReviews, icon: Star, color: "bg-yellow-50 text-yellow-600" },
    { label: "Custom Orders", value: stats.pendingCustomOrders, icon: MessageSquare, color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
        <p className="text-stone-500">Welcome back! Here&apos;s your store overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center mb-3`}>
              <card.icon size={20} />
            </div>
            <p className="text-2xl font-bold text-stone-900">{card.value}</p>
            <p className="text-xs text-stone-500 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {stats.lowStockProducts > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
              <Package size={20} />
            </div>
            <div>
              <p className="font-medium text-amber-800">Low Stock Alert</p>
              <p className="text-sm text-amber-600">{stats.lowStockProducts} products are running low (&le; 5 in stock)</p>
            </div>
          </div>
        )}
        {stats.pendingCustomOrders > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
              <MessageSquare size={20} />
            </div>
            <div>
              <p className="font-medium text-orange-800">Pending Custom Orders</p>
              <p className="text-sm text-orange-600">{stats.pendingCustomOrders} custom order requests need your attention</p>
            </div>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-stone-200">
        <div className="p-6 border-b border-stone-100">
          <h2 className="text-lg font-semibold text-stone-900">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="text-left p-4 font-medium">Order</th>
                <th className="text-left p-4 font-medium">Customer</th>
                <th className="text-left p-4 font-medium">Items</th>
                <th className="text-left p-4 font-medium">Total</th>
                <th className="text-left p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-stone-50">
                  <td className="p-4 font-medium text-stone-900">#{order.orderNumber}</td>
                  <td className="p-4 text-stone-600">{order.shippingName}</td>
                  <td className="p-4 text-stone-600">{order.items.length} item(s)</td>
                  <td className="p-4 text-stone-900">${Number(order.total).toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === "DELIVERED" ? "bg-green-100 text-green-700" :
                      order.status === "PROCESSING" ? "bg-blue-100 text-blue-700" :
                      order.status === "SHIPPED" ? "bg-purple-100 text-purple-700" :
                      "bg-stone-100 text-stone-600"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {stats.recentOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-stone-400">No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
