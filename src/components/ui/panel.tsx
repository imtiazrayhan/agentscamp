import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Unified surface primitive for AgentsCamp's editorial paper-and-ink system:
 *   raised       Crisp white sheet above the warm alabaster page with subtle depth
 *   interactive  Tactile card surface with crisp border + elevated hover response
 *   recessed     Soft linen structural well with subtle hairline containment
 *   quiet        Dashed outline for empty states
 */
const panelVariants = cva("rounded-lg", {
  variants: {
    variant: {
      raised: "border border-border bg-card shadow-card",
      interactive:
        "border border-border bg-card shadow-card transition-[border-color,box-shadow,transform] duration-150 hover:border-border-strong hover:shadow-raised",
      recessed: "border border-border bg-secondary",
      quiet: "border border-dashed border-border bg-card",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-6",
    },
  },
  defaultVariants: { variant: "raised", padding: "md" },
});

export interface PanelProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof panelVariants> {
  /** Render as the child element when the entire surface is a link. */
  asChild?: boolean;
}

export function Panel({
  className,
  variant,
  padding,
  asChild = false,
  ...props
}: PanelProps) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      className={cn(panelVariants({ variant, padding }), className)}
      {...props}
    />
  );
}

export { panelVariants };
