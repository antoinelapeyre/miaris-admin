import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Ship,
  User,
  Calendar,
  Euro,
  FileText,
  ClipboardList,
  Receipt,
  Send,
  CheckCircle,
  Clock,
  Copy,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/rentals/$id")({
  component: RentalDetailPage,
});

const mockContract = {
  id: "1",
  number: "CTR-2026-001",
  status: "draft",
  signedByTenant: false,
  signedAt: null,
  signingUrl: null,
};

function RentalDetailPage() {
  const [contract, setContract] = useState(mockContract);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateSigningLink = async () => {
    setGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const fakeUrl = `http://localhost:8080/sign/${crypto.randomUUID().slice(0, 8)}`;
    setContract((prev) => ({ ...prev, signingUrl: fakeUrl }));
    setGenerating(false);
  };

  const copyLink = () => {
    if (contract.signingUrl) {
      navigator.clipboard.writeText(contract.signingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sendSigningLink = async () => {
    if (!contract.signingUrl) return;
    alert(`Lien de signature envoyé à pierre.dupont@email.com:\n\n${contract.signingUrl}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/admin/rentals"
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Location #1</h1>
          <p className="text-gray-500 mt-1">KEA - Pierre Dupont</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Détails de la location</h2>
            <div className="grid grid-cols-2 gap-6">
              <InfoCard icon={Ship} label="Bateau" value="KEA - Nuva M8 Cabin" />
              <InfoCard icon={Calendar} label="Dates" value="15/06/2026 - 17/06/2026" />
              <InfoCard icon={User} label="Client" value="Pierre Dupont" />
              <InfoCard icon={Euro} label="Montant" value="1 500 €" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents</h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <FileText className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Contrat de location</p>
                      <p className="text-sm text-gray-500">{contract.number}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      contract.signedByTenant
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {contract.signedByTenant ? "Signé" : "En attente"}
                  </span>
                </div>

                {!contract.signedByTenant && (
                  <div className="space-y-3">
                    {!contract.signingUrl ? (
                      <button
                        onClick={generateSigningLink}
                        disabled={generating}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                      >
                        {generating ? (
                          <>
                            <Clock className="w-4 h-4 animate-spin" />
                            Génération...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Générer lien de signature
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            readOnly
                            value={contract.signingUrl}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
                          />
                          <button
                            onClick={copyLink}
                            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            title="Copier le lien"
                          >
                            <Copy className="w-4 h-4 text-gray-600" />
                          </button>
                          {copied && (
                            <span className="text-xs text-green-600 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> Copié !
                            </span>
                          )}
                        </div>
                        <button
                          onClick={sendSigningLink}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Send className="w-4 h-4" />
                          Envoyer par email au locataire
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {contract.signedByTenant && contract.signedAt && (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    Signé le {new Date(contract.signedAt).toLocaleString("fr-FR")}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
                <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                  <ClipboardList className="w-4 h-4" />
                  État des lieux
                </button>
                <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                  <Receipt className="w-4 h-4" />
                  Créer facture
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Statut</h2>
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-700">
              Confirmée
            </span>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents liés</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <ClipboardList className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">État des lieux</span>
                </div>
                <span className="text-xs text-gray-400">Non généré</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Receipt className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">Facture</span>
                </div>
                <span className="text-xs text-gray-400">Non généré</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="p-3 bg-gray-100 rounded-lg">
        <Icon className="w-5 h-5 text-gray-600" />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}
