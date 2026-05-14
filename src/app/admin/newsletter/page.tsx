import { prisma } from "@/lib/prisma";

export default async function AdminNewsletterPage() {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { subscribedAt: "desc" },
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Newsletter</h1>
        <p className="text-stone-500">{subscribers.length} subscribers</p>
      </div>

      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="text-left p-4 font-medium">Email</th>
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-left p-4 font-medium">Subscribed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {subscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-stone-50">
                  <td className="p-4 text-stone-900">{sub.email}</td>
                  <td className="p-4 text-stone-600">{sub.name || "\u2014"}</td>
                  <td className="p-4">
                    {sub.isActive ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Active</span>
                    ) : (
                      <span className="px-2 py-1 bg-stone-100 text-stone-500 rounded-full text-xs font-medium">Unsubscribed</span>
                    )}
                  </td>
                  <td className="p-4 text-stone-400 text-xs">
                    {new Date(sub.subscribedAt).toLocaleDateString()}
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
