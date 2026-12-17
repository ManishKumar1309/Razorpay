export const dashboardStats = [
  {
    id: 'total-payments',
    title: 'Total Payments',
    value: '1,250',
    iconName: 'credit-card',
  },
  {
    id: 'total-revenue',
    title: 'Total Revenue',
    value: '₹1,25,000',
    iconName: 'indian-rupee',
  },
  {
    id: 'successful-payments',
    title: 'Successful Payments',
    value: '1,180',
    iconName: 'check-circle',
  },
  {
    id: 'failed-payments',
    title: 'Failed Payments',
    value: '70',
    iconName: 'x-circle',
  },
]

export const recentTransactions = [
  {
    id: 'pay_PF9x2kL8mQ10',
    customerName: 'Aarav Sharma',
    amount: '₹4,500',
    status: 'Success',
    date: '14 Dec 2026',
  },
  {
    id: 'pay_PF8w7nR3vB09',
    customerName: 'Priya Nair',
    amount: '₹12,999',
    status: 'Success',
    date: '14 Dec 2026',
  },
  {
    id: 'pay_PF6t4pK9zM08',
    customerName: 'Rohan Verma',
    amount: '₹2,150',
    status: 'Pending',
    date: '13 Dec 2026',
  },
  {
    id: 'pay_PF5m1cJ7xD07',
    customerName: 'Sneha Iyer',
    amount: '₹8,400',
    status: 'Failed',
    date: '13 Dec 2026',
  },
  {
    id: 'pay_PF3h9bW2nK06',
    customerName: 'Vikram Patel',
    amount: '₹15,000',
    status: 'Success',
    date: '12 Dec 2026',
  },
  {
    id: 'pay_PF1q6yT4sL05',
    customerName: 'Ananya Gupta',
    amount: '₹3,250',
    status: 'Success',
    date: '12 Dec 2026',
  },
]

export const allTransactions = [
  ...recentTransactions,
  {
    id: 'pay_PF0d5aR8wC04',
    customerName: 'Kabir Mehta',
    amount: '₹6,750',
    status: 'Failed',
    date: '11 Dec 2026',
  },
  {
    id: 'pay_PE9z3xN6pV03',
    customerName: 'Meera Krishnan',
    amount: '₹1,890',
    status: 'Success',
    date: '11 Dec 2026',
  },
  {
    id: 'pay_PE8v2mK1tH02',
    customerName: 'Aditya Joshi',
    amount: '₹9,500',
    status: 'Pending',
    date: '10 Dec 2026',
  },
  {
    id: 'pay_PE7r4cB5qF01',
    customerName: 'Divya Reddy',
    amount: '₹5,400',
    status: 'Success',
    date: '10 Dec 2026',
  },
]

const STORAGE_KEY = 'payflow_transactions'

export function getStoredTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function getTransactions() {
  const stored = getStoredTransactions()
  const existingIds = new Set(stored.map((txn) => txn.id))
  const fallbackDummy = allTransactions.filter((txn) => !existingIds.has(txn.id))
  return [...stored, ...fallbackDummy]
}

export function saveTransaction(transaction) {
  const stored = getStoredTransactions()
  const updated = [transaction, ...stored]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}
