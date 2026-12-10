import { LegalDocumentPage } from "../_components/LegalDocumentPage";
import { legalDocuments } from "../_components/legalDocuments";

export const metadata = {
  title: "Terms of Service",
  description: "The basic terms for using the HelpTech community.",
};

export default function TermsPage() {
  return <LegalDocumentPage document={legalDocuments.terms} />;
}
