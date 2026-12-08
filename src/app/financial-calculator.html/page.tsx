import Breadcrumb from "@/components/Breadcrumb";
import Directory from "@/components/DirectoryEntry";
import { pageBreadcrumbs } from "@/lib/breadcrumbs";
import { directorySchema, pageMetadata } from "@/lib/seo";
import { directoryPath, serializeSchema } from "@/lib/site";

// Keep the directory's CSS dependency graph separate from calculator detail pages.
export const metadata = pageMetadata(
  directoryPath,
  "Financial Calculators for Loans, Savings & Retirement",
  "Browse mortgage, loan, investment, retirement, tax and everyday finance calculators with formulas and explicit assumptions.",
);

export default function FinancialDirectoryPage() {
  return (
    <div className="page-wrap directory-page">
      <main id="main">
        <Breadcrumb items={pageBreadcrumbs("Calculators", directoryPath)} />
        <h1>Financial Calculators</h1>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeSchema(directorySchema()) }}
        />
        <Directory />
      </main>
    </div>
  );
}
