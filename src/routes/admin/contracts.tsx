import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Plus, Search, Eye, Edit, Trash2, ArrowLeft, Send, Download } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/contracts")({
  component: ContractsPage,
});

const mockContracts = [
  {
    id: "1",
    number: "CTR-2026-001",
    rental: "KEA - Pierre Dupont",
    tenantEmail: "pierre.dupont@email.com",
    status: "draft",
    createdAt: "10/06/2026",
    startDate: "15/06/2026",
    endDate: "17/06/2026",
    price: "1 500 €",
  },
  {
    id: "2",
    number: "CTR-2026-002",
    rental: "KEA - Marie Leroy",
    tenantEmail: "marie.leroy@email.com",
    status: "signed",
    createdAt: "18/06/2026",
    startDate: "22/06/2026",
    endDate: "24/06/2026",
    price: "1 000 €",
  },
  {
    id: "3",
    number: "CTR-2026-003",
    rental: "KEA - Jean Martin",
    tenantEmail: "jean.martin@email.com",
    status: "draft",
    createdAt: "25/06/2026",
    startDate: "01/07/2026",
    endDate: "03/07/2026",
    price: "1 950 €",
  },
];

const statusColors: Record<string, string> = {
  draft: "bg-yellow-100 text-yellow-700",
  signed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const statusLabels: Record<string, string> = {
  draft: "Brouillon",
  signed: "Signé",
  cancelled: "Annulé",
};

function ContractsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContract, setSelectedContract] = useState<typeof mockContracts[0] | null>(null);

  const filteredContracts = mockContracts.filter(
    (c) =>
      c.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.rental.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (selectedContract) {
    return (
      <ContractDetail
        contract={selectedContract}
        onBack={() => setSelectedContract(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contrats</h1>
          <p className="text-gray-500 mt-1">Gérez vos contrats de location</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          Nouveau contrat
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un contrat..."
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">N° Contrat</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Créé le</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredContracts.map((contract) => (
                <tr key={contract.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <FileText className="w-4 h-4 text-orange-600" />
                      </div>
                      <span className="font-medium text-gray-900">{contract.number}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{contract.rental}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contract.createdAt}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[contract.status]}`}>
                      {statusLabels[contract.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedContract(contract)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Voir"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Modifier">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="Supprimer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredContracts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            Aucun contrat trouvé
          </div>
        )}
      </div>
    </div>
  );
}

function ContractDetail({ contract, onBack }: { contract: typeof mockContracts[0]; onBack: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{contract.number}</h1>
          <p className="text-gray-500 mt-1">{contract.rental}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Détails du contrat</h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Statut</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[contract.status]}`}>
                {statusLabels[contract.status]}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Locataire</span>
              <span className="font-medium text-gray-900">{contract.rental}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Email</span>
              <span className="text-gray-900">{contract.tenantEmail}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Dates</span>
              <span className="font-medium text-gray-900">{contract.startDate} - {contract.endDate}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Montant</span>
              <span className="font-medium text-gray-900">{contract.price}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-500">Créé le</span>
              <span className="text-gray-900">{contract.createdAt}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Send className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">Envoyer pour signature</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">Télécharger PDF</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Edit className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">Modifier</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}