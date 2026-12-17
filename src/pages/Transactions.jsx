import { useState } from 'react'
import { Search } from 'lucide-react'
import TransactionTable from '../components/dashboard/TransactionTable'
import { getTransactions } from '../data/mockData'

export default function Transactions() {
  const [searchQuery, setSearchQuery] = useState('')
  const transactions = getTransactions()

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredTransactions = transactions.filter((txn) => {
    if (!normalizedQuery) return true
    return (
      txn.id.toLowerCase().includes(normalizedQuery) ||
      txn.customerName.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Transactions</h2>
        <p className="mt-1 text-sm text-slate-500">
          View and search recent customer payment transactions.
        </p>
      </div>

      <div className="relative w-full sm:max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by ID or customer name..."
          aria-label="Search transactions by ID or customer name"
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <TransactionTable
        transactions={filteredTransactions}
        title={null}
        emptyMessage="No transactions match your search."
      />
    </div>
  )
}
