import { CreditCard, IndianRupee, CheckCircle2, XCircle } from 'lucide-react'
import StatCard from '../components/dashboard/StatCard'
import TransactionTable from '../components/dashboard/TransactionTable'
import { dashboardStats, recentTransactions } from '../data/mockData'

const statIconMap = {
  'credit-card': {
    icon: CreditCard,
    iconBgClass: 'bg-blue-50 text-blue-600',
  },
  'indian-rupee': {
    icon: IndianRupee,
    iconBgClass: 'bg-blue-50 text-blue-600',
  },
  'check-circle': {
    icon: CheckCircle2,
    iconBgClass: 'bg-green-50 text-green-600',
  },
  'x-circle': {
    icon: XCircle,
    iconBgClass: 'bg-red-50 text-red-600',
  },
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
        <p className="mt-1 text-sm text-slate-500">
          Monitor payment volume, revenue, and recent transaction activity.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => {
          const iconConfig = statIconMap[stat.iconName] || {}
          return (
            <StatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              icon={iconConfig.icon}
              iconBgClass={iconConfig.iconBgClass}
            />
          )
        })}
      </section>

      <section>
        <TransactionTable transactions={recentTransactions} />
      </section>
    </div>
  )
}
