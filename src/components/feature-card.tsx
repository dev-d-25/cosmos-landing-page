import { FeatureCardProps } from "@/types/components/feature";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function FeatureCard({
  feature,
}: {
  feature: FeatureCardProps;
}) {
  return (
    <Card
      key={feature.title}
      className="h-96 w-80 max-w-full gap-0 bg-background py-0 rounded-none border-border/30 4xl:h-120 4xl:w-[36rem]"
    >
      <div className="relative flex h-48 shrink-0 items-center justify-center 4xl:h-60">
        {feature.asset ?? (
          feature.icon && <feature.icon size={32} className="4xl:size-12 text-muted-foreground" />
        )}
      </div>
      <CardHeader className="flex h-auto items-center justify-center px-6 pt-4 pb-2 4xl:pt-6 4xl:pb-3">
        <CardTitle className="w-full text-center text-xl leading-tight 4xl:text-4xl uppercase tracking-widest">
          {feature.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 items-start justify-center px-6 pb-8 pt-2 4xl:px-14 4xl:pt-4">
        <CardDescription className="w-full text-center leading-normal opacity-80 4xl:text-2xl">
          {feature.description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
