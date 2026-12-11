import PaymentResult from "../../payment-result";

export const maxDuration = 60;

export default function PaymentFailed({ params }: { params: { transactionId: string } }) {
  return <PaymentResult transactionId={params.transactionId} />;
}
