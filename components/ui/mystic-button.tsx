import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

type MysticButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  children?: ReactNode;
  variant?: "primary" | "ghost";
  full?: boolean;
};

export function MysticButton({
  children,
  className,
  variant = "primary",
  full = false,
  ...props
}: MysticButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm tracking-[0.08em] transition duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        full && "w-full",
        variant === "primary" &&
          "border-amber-200/45 bg-gradient-to-b from-amber-100/22 to-amber-400/8 text-amber-50 shadow-[0_0_30px_rgba(217,174,97,0.24)] hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(217,174,97,0.35)]",
        variant === "ghost" &&
          "border-indigo-200/20 bg-indigo-100/5 text-indigo-100 hover:border-amber-200/45 hover:bg-amber-100/10",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
