import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import Dashboard from '../pages/Dashboard'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/transactions"
          element={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              Transactions page will be built next.
            </div>
          }
        />
        <Route
          path="/payment"
          element={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              Payments page will be built next.
            </div>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
