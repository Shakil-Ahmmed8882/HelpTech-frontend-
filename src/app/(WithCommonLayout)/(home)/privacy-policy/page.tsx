import { LegalDocumentPage } from "../_components/LegalDocumentPage";
import { legalDocuments } from "../_components/legalDocuments";

export const metadata = {
  title: "Privacy Policy",
  description: "How HelpTech handles account, content, login and payment information.",
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentPage document={legalDocuments["privacy-policy"]} />;
}
