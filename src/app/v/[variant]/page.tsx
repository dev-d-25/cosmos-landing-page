import { getVariant } from "@/content/copy/variants";
import { VariantProvider } from "@/components/variant-context";
import PageContent from "@/components/page-content";

export default async function VariantPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  const v = getVariant(variant);
  return (
    <VariantProvider variant={v}>
      <PageContent />
    </VariantProvider>
  );
}
