import { createFileRoute } from "@tanstack/react-router";
import {
  Ship,
  FileText,
  ClipboardList,
  Receipt,
  TrendingUp,
  Calendar,
  type LucideIcon,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble de votre activité</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Locations"
          value="12"
          subtitle="ce mois"
          icon={Ship}
          color="text-blue-600"
          bgColor="bg-blue-50"
        />
        <StatCard
          title="Contrats"
          value="8"
          subtitle="en attente"
          icon={FileText}
          color="text-orange-600"
          bgColor="bg-orange-50"
        />
        <StatCard
          title="États des lieux"
          value="5"
          subtitle="à faire"
          icon={ClipboardList}
          color="text-green-600"
          bgColor="bg-green-50"
        />
        <StatCard
          title="Factures"
          value="3 450 €"
          subtitle="ce mois"
          icon={Receipt}
          color="text-purple-600"
          bgColor="bg-purple-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Activités récentes</h2>
          </div>
          <div className="space-y-4">
            <ActivityItem text="Nouvelle location confirmée" date="Il y a 2 heures" />
            <ActivityItem text="Contrat signé" date="Hier" />
            <ActivityItem text="Facture payée" date="Il y a 3 jours" />
            <ActivityItem text="État des lieux complété" date="Il y a 5 jours" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-50 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Prochaines locations</h2>
          </div>
          <div className="space-y-4">
            <UpcomingRental boat="KEA" dates="15-17 Juin" client="Pierre D." />
            <UpcomingRental boat="KEA" dates="22-24 Juin" client="Marie L." />
            <UpcomingRental boat="KEA" dates="1-3 Juillet" client="Jean M." />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  bgColor,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        <div className={`p-2 rounded-lg ${bgColor}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

function ActivityItem({ text, date }: { text: string; date: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-700">{text}</span>
      <span className="text-xs text-gray-400">{date}</span>
    </div>
  );
}

function UpcomingRental({ boat, dates, client }: { boat: string; dates: string; client: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <Ship className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <p className="font-medium text-gray-900">{boat}</p>
          <p className="text-sm text-gray-500">{client}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-700">{dates}</p>
        <p className="text-xs text-gray-400">Dates</p>
      </div>
    </div>
  );
}
