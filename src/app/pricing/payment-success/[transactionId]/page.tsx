import PaymentResult from "../../payment-result";

export const maxDuration = 60;

export default function PaymentSuccess({ params }: { params: { transactionId: string } }) {
  return <PaymentResult transactionId={params.transactionId} />;
}
