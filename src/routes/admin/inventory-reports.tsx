import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList, Plus, Search, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/inventory-reports")({
  component: InventoryReportsPage,
});

const mockReports = [
  {
    id: "1",
    rental: "KEA - Pierre Dupont",
    type: "departure",
    status: "completed",
    date: "15/06/2026",
  },
  { id: "2", rental: "KEA - Marie Leroy", type: "arrival", status: "draft", date: "22/06/2026" },
  {
    id: "3",
    rental: "KEA - Sophie Bernard",
    type: "departure",
    status: "completed",
    date: "10/05/2026",
  },
];

const statusColors: Record<string, string> = {
  draft: "bg-yellow-100 text-yellow-700",
  completed: "bg-green-100 text-green-700",
};

const typeLabels: Record<string, string> = {
  departure: "Départ",
  arrival: "Arrivée",
};

function InventoryReportsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReports = mockReports.filter((r) =>
    r.rental.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">États des lieux</h1>
          <p className="text-gray-500 mt-1">
            Gérez les états des lieux avant et après chaque location
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Nouveau état des lieux
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un état des lieux..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <ClipboardList className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-gray-900">{report.rental}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {typeLabels[report.type]}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {report.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[report.status]}`}
                    >
                      {report.status === "draft" ? "Brouillon" : "Complété"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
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
