import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Smartphone, CreditCard, Landmark, Lock } from 'lucide-react'
import Button from '../common/Button'
import { saveTransaction } from '../../data/mockData'

const paymentMethods = [
  {
    id: 'UPI',
    label: 'UPI',
    description: 'Google Pay, PhonePe, Paytm',
    icon: Smartphone,
  },
  {
    id: 'Credit/Debit Card',
    label: 'Credit/Debit Card',
    description: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
  },
  {
    id: 'Net Banking',
    label: 'Net Banking',
    description: 'All major Indian banks',
    icon: Landmark,
  },
]

export default function PaymentForm() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    amount: '',
    paymentMethod: 'UPI',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleMethodSelect = (methodId) => {
    setFormData((prev) => ({ ...prev, paymentMethod: methodId }))

    if (errors.paymentMethod) {
      setErrors((prev) => ({ ...prev, paymentMethod: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'Customer name is required.'
    }

    if (!formData.customerEmail.trim()) {
      nextErrors.customerEmail = 'Customer email is required.'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.customerEmail.trim())) {
      nextErrors.customerEmail = 'Please enter a valid email address.'
    }

    const numericAmount = Number(formData.amount)
    if (!formData.amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Please enter an amount greater than 0.'
    }

    if (!formData.paymentMethod) {
      nextErrors.paymentMethod = 'Please select a payment method.'
    }

    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const isSuccess = Math.random() >= 0.5
    const uniqueSuffix = Math.random().toString(36).slice(2, 6).toUpperCase()
    const transactionId = `pay_PF${Date.now().toString(36).toUpperCase()}${uniqueSuffix}`
    const formattedAmount = `₹${Number(formData.amount).toLocaleString('en-IN')}`
    const formattedDate = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

    const transactionRecord = {
      id: transactionId,
      customerName: formData.customerName.trim(),
      customerEmail: formData.customerEmail.trim(),
      amount: formattedAmount,
      paymentMethod: formData.paymentMethod,
      status: isSuccess ? 'Success' : 'Failed',
      date: formattedDate,
    }

    saveTransaction(transactionRecord)

    navigate(isSuccess ? '/success' : '/failed', {
      state: transactionRecord,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="customerName"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Customer Name
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="e.g Manish Kumar"
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none ${errors.customerName
              ? 'border-red-300 focus:border-red-500'
              : 'border-slate-200 focus:border-blue-600'
              }`}
          />
          {errors.customerName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="customerEmail"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Customer Email
          </label>
          <input
            id="customerEmail"
            name="customerEmail"
            type="email"
            value={formData.customerEmail}
            onChange={handleChange}
            placeholder="e.g. manish@example.com"
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none ${errors.customerEmail
              ? 'border-red-300 focus:border-red-500'
              : 'border-slate-200 focus:border-blue-600'
              }`}
          />
          {errors.customerEmail && (
            <p className="mt-1.5 text-xs text-red-600">{errors.customerEmail}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="amount"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Amount
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-medium text-slate-500">
              ₹
            </span>
            <input
              id="amount"
              name="amount"
              type="number"
              min="1"
              step="any"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              className={`w-full rounded-lg border bg-white py-2.5 pr-3.5 pl-8 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none ${errors.amount
                ? 'border-red-300 focus:border-red-500'
                : 'border-slate-200 focus:border-blue-600'
                }`}
            />
          </div>
          {errors.amount && (
            <p className="mt-1.5 text-xs text-red-600">{errors.amount}</p>
          )}
        </div>

        <div>
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Payment Method
          </span>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon
              const isSelected = formData.paymentMethod === method.id

              return (
                <label
                  key={method.id}
                  className={`flex cursor-pointer flex-col rounded-lg border p-3.5 ${isSelected
                    ? 'border-blue-600 bg-blue-50/60 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={isSelected}
                    onChange={() => handleMethodSelect(method.id)}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-blue-600' : 'text-slate-500'
                        }`}
                    />
                    <span className="text-sm font-medium">{method.label}</span>
                  </div>
                  <span className="mt-1 text-xs text-slate-500">
                    {method.description}
                  </span>
                </label>
              )
            })}
          </div>
          {errors.paymentMethod && (
            <p className="mt-1.5 text-xs text-red-600">{errors.paymentMethod}</p>
          )}
        </div>

        <div className="border-t border-slate-200 pt-5">
          <Button type="submit" className="w-full">
            <Lock className="h-4 w-4" />
            Pay Now
          </Button>
          <p className="mt-2.5 text-center text-xs text-slate-500">
            Simulated checkout in Test Mode. No real payment or card details are processed.
          </p>
        </div>
      </div>
    </form>
  )
}
