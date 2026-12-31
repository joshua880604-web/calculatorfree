import { AmortizationExample } from "./AmortizationExamples";
import CardMinimumExamples from "./CardMinimumExamples";
import BoatLoanExamples from "./BoatLoanExamples";

export default function FinancingExamples({ id }: { id: string }) {
  if (id === "credit-card-minimum-payment") return <CardMinimumExamples />;

  if (id === "amortization") return <AmortizationExample />;

  if (id === "boat-loan") return <BoatLoanExamples />;

  return null;
}
