import { getVariant } from "@/content/copy/variants";
import { VariantProvider } from "@/components/variant-context";
import PageContent from "@/components/page-content";

export default function Page() {
  return (
    <VariantProvider variant={getVariant(2)}>
      <PageContent />
    </VariantProvider>
  );
}
