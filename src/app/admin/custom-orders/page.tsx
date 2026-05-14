import { prisma } from "@/lib/prisma";

export default async function AdminCustomOrdersPage() {
  const orders = await prisma.customOrder.findMany({
    orderBy: { createdAt: "desc" },
  });

  const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    UNDER_REVIEW: "bg-blue-100 text-blue-700",
    ACCEPTED: "bg-green-100 text-green-700",
    IN_PROGRESS: "bg-purple-100 text-purple-700",
    COMPLETED: "bg-emerald-100 text-emerald-700",
    DECLINED: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Custom Orders</h1>
        <p className="text-stone-500">{orders.length} requests</p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl border border-stone-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-stone-900">{order.customerName}</h3>
                <p className="text-sm text-stone-500">{order.email}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || ""}`}>
                {order.status.replace(/_/g, " ")}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <span className="text-stone-400">Product Type:</span>
                <p className="text-stone-700 font-medium">{order.productType}</p>
              </div>
              {order.preferredMaterial && (
                <div>
                  <span className="text-stone-400">Material:</span>
                  <p className="text-stone-700 font-medium">{order.preferredMaterial}</p>
                </div>
              )}
            </div>
            <p className="text-sm text-stone-600 leading-relaxed bg-stone-50 rounded-lg p-4">
              {order.description}
            </p>
            {(order.budgetMin || order.budgetMax) && (
              <p className="text-sm text-stone-500 mt-3">
                Budget: {order.budgetMin ? `$${Number(order.budgetMin).toLocaleString()}` : ""}
                {order.budgetMin && order.budgetMax ? " \u2014 " : ""}
                {order.budgetMax ? `$${Number(order.budgetMax).toLocaleString()}` : ""}
              </p>
            )}
            <p className="text-xs text-stone-400 mt-3">
              Submitted {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
        {orders.length === 0 && (
          <p className="text-center text-stone-400 py-12">No custom order requests yet.</p>
        )}
      </div>
    </div>
  );
}
