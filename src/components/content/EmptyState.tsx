import { SearchX } from "lucide-react";
import { Panel } from "@/components/ui/panel";

export function EmptyState({
  title = "Nothing here yet",
  description,
  action,
}: {
  title?: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <Panel
      variant="quiet"
      padding="none"
      className="flex flex-col items-center justify-center px-6 py-12 text-center"
    >
      <SearchX className="mb-3 size-8 text-muted-foreground" aria-hidden />
      <p className="text-xl font-semibold tracking-tight text-foreground">{title}</p>
      <p className="measure mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>
    </Panel>
  );
}
