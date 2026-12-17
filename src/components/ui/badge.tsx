import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Unified Swiss index tag / badge primitive. Uses sharp 8px corners to visually
 * distinguish passive metadata from rounded-full interactive pill buttons.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md font-medium transition-colors",
  {
    variants: {
      variant: {
        neutral: "border border-border bg-card text-secondary-foreground",
        subtle: "bg-secondary text-secondary-foreground",
        outline: "border border-border bg-background text-muted-foreground",
        brand: "border border-primary-border bg-primary-soft text-primary",
        code: "border border-primary-border bg-primary-soft font-mono text-primary",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1.5 text-sm",
      },
    },
    defaultVariants: { variant: "neutral", size: "sm" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Topic and role chips are links. */
  asChild?: boolean;
}

function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
