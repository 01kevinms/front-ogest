"use client"
import { MetricCards } from "@/src/components/cards/dashboard/metrics"
import { MetricsTopConsumed } from "@/src/components/cards/dashboard/metrics/metricsConsumed"
import { MetricsOrders } from "@/src/components/cards/dashboard/OrdersMetrics"
import { HeaderItem } from "@/src/components/cards/generics/headerItems"
import { GetDashboardhook } from "@/src/hooks/dashboard/getDashboard"
import { CheckCircle2, Clock3, Package } from "lucide-react"


export default function Dashboard(){
    const {data:dash,isLoading} = GetDashboardhook()
    if(isLoading)return <p>carregando...</p>
    if (!dash) return null
    return (
  <main className="min-h-screen grid grid-cols-[3fr_1fr] bg-zinc-100 p-6">
    <section className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-3xl font-bold text-zinc-900">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Visão geral do estoque e das solicitações.
        </p>
      </header>

      {/* Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <HeaderItem
          title="Total de Itens"
          value={dash.stats.totalItems}
          description="Itens cadastrados"
          icon={<Package className="text-blue-600" size={32} />}
          className="bg-blue-100"
          color="text-blue-600"
        />

        <HeaderItem
          title="Pendentes"
          value={dash.stats.pendingRequests}
          description="Aguardando aprovação"
          icon={<Clock3 className="text-yellow-600" size={32} />}
          className="bg-yellow-100"
          color="text-yellow-600"
        />

        <HeaderItem
          title="Aprovados Hoje"
          value={dash.stats.approvedToday}
          description="Solicitações aprovadas"
          icon={<CheckCircle2 className="text-green-600" size={32} />}
          className="bg-green-100"
          color="text-green-600"
        />
      </section>

      {/* Conteúdo */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Gráfico */}
        <div className="lg:col-span-8">
          <MetricCards
            requestMovements={dash.charts.requestMovements}
          />
        </div>

        {/* Ranking */}
        <div className="lg:col-span-4">
          <MetricsTopConsumed
            topConsumedItems={dash.charts.topConsumedItems}
          />
        </div>
      </section>
    </section>
    <section>
      <MetricsOrders
      requestRecents={dash.charts.requestRecents}
      />
    </section>
  </main>
)
}