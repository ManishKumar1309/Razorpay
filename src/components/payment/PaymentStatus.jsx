import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, XCircle, RotateCcw, ArrowLeftRight } from 'lucide-react'
import Button from '../common/Button'
import { getTransactions } from '../../data/mockData'

export default function PaymentStatus({ variant }) {
  const isSuccess = variant === 'success'
  const expectedStatus = isSuccess ? 'Success' : 'Failed'
  const { state } = useLocation()
  const navigate = useNavigate()

  const transaction =
    state ||
    getTransactions().find((txn) => txn.status === expectedStatus) ||
    null

  return (
    <div className="max-w-lg rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
            isSuccess ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <XCircle className="h-6 w-6" />
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {isSuccess ? 'Payment Successful' : 'Payment Failed'}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {isSuccess
              ? 'Your simulated payment has been completed and recorded.'
              : 'Your simulated payment could not be completed. No money was deducted.'}
          </p>
        </div>
      </div>

      {transaction ? (
        <div className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50/50">
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="text-slate-500">Transaction ID</span>
            <span className="font-mono text-xs font-medium text-slate-900">
              {transaction.id}
            </span>
          </div>

          {transaction.customerName && (
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <span className="text-slate-500">Customer Name</span>
              <span className="font-medium text-slate-900">
                {transaction.customerName}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="text-slate-500">Amount</span>
            <span className="font-semibold text-slate-900">
              {transaction.amount}
            </span>
          </div>

          {transaction.paymentMethod && (
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-medium text-slate-900">
                {transaction.paymentMethod}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="text-slate-500">Date</span>
            <span className="text-slate-700">{transaction.date}</span>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="text-slate-500">Status</span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                isSuccess
                  ? 'border-green-200 bg-green-50 text-green-700'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {transaction.status}
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          No recent transaction details found.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          onClick={() => navigate('/payment')}
          className="w-full sm:w-auto"
        >
          {!isSuccess && <RotateCcw className="h-4 w-4" />}
          {isSuccess ? 'Make Another Payment' : 'Try Again'}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate('/transactions')}
          className="w-full sm:w-auto"
        >
          <ArrowLeftRight className="h-4 w-4" />
          View Transactions
        </Button>
      </div>
    </div>
  )
}
