const statusStyles = {
  Success: 'border-green-200 bg-green-50 text-green-700',
  Failed: 'border-red-200 bg-red-50 text-red-700',
  Pending: 'border-yellow-200 bg-yellow-50 text-yellow-800',
}

export default function TransactionTable({
  transactions = [],
  title = 'Recent Transactions',
  emptyMessage = 'No transactions found.',
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {title && (
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3.5">Transaction ID</th>
              <th className="px-6 py-3.5">Customer Name</th>
              <th className="px-6 py-3.5">Amount</th>
              <th className="px-6 py-3.5">Payment Status</th>
              <th className="px-6 py-3.5">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-sm text-slate-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-mono text-xs font-medium text-slate-700">
                    {txn.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
                    {txn.customerName}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
                    {txn.amount}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        statusStyles[txn.status] ||
                        'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {txn.date}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
