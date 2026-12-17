import PaymentForm from '../components/payment/PaymentForm'

export default function Payment() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Make a Payment</h2>
        <p className="mt-1 text-sm text-slate-500">
          Enter customer details and select a payment method to simulate checkout.
        </p>
      </div>

      <PaymentForm />
    </div>
  )
}
