import { createFileRoute, Link } from "@tanstack/react-router";
import { Ship, Plus, Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/rentals")({
  component: RentalsPage,
});

const mockRentals = [
  {
    id: "1",
    boat: "KEA",
    client: "Pierre Dupont",
    startDate: "15/06/2026",
    endDate: "17/06/2026",
    status: "confirmed",
    price: "1 500 €",
  },
  {
    id: "2",
    boat: "KEA",
    client: "Marie Leroy",
    startDate: "22/06/2026",
    endDate: "24/06/2026",
    status: "in_progress",
    price: "1 000 €",
  },
  {
    id: "3",
    boat: "KEA",
    client: "Jean Martin",
    startDate: "01/07/2026",
    endDate: "03/07/2026",
    status: "pending",
    price: "1 950 €",
  },
  {
    id: "4",
    boat: "KEA",
    client: "Sophie Bernard",
    startDate: "10/05/2026",
    endDate: "12/05/2026",
    status: "completed",
    price: "1 000 €",
  },
];

const statusColors: Record<string, string> = {
  confirmed: "bg-blue-100 text-blue-700",
  in_progress: "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-700",
  pending: "bg-yellow-100 text-yellow-700",
};

function RentalsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRentals = mockRentals.filter(
    (r) =>
      r.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.boat.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Locations</h1>
          <p className="text-gray-500 mt-1">Gérez vos locations de bateaux</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Nouvelle location
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une location..."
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
                  Bateau
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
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
              {filteredRentals.map((rental) => (
                <tr key={rental.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Ship className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="font-medium text-gray-900">{rental.boat}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {rental.client}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {rental.startDate} - {rental.endDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {rental.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[rental.status]}`}
                    >
                      {rental.status === "in_progress"
                        ? "En cours"
                        : rental.status === "confirmed"
                          ? "Confirmée"
                          : rental.status === "completed"
                            ? "Terminée"
                            : rental.status === "cancelled"
                              ? "Annulée"
                              : "En attente"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to="/admin/rentals/$id"
                        params={{ id: rental.id }}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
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
