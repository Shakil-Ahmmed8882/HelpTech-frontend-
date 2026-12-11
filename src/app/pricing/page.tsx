import PricingPlan from "./pricing-plan";

// HTTP deadlines are shorter so checkout failures can return before Vercel stops it.
export const maxDuration = 60;

export default function PricingPage() {
  return <PricingPlan />;
}
