"use client";
import { cn } from "@/shared/utils/cn";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import React from "react";

const buttonVariants = cva(
  "group/button inline-flex cursor-pointer inline-flex gap-4 font-medium duration-300 shrink-0 items-center active:not-aria-[haspopup]:translate-y-px justify-center whitespace-nowrap cursor-pointer bg-clip-padding text-sm transition-all select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4  disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 outline-none ",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "hover:bg-muted bg-transparent border-2 border-muted hover:border-primary/10 focus-visible:border-primary/40 focus-visible:ring-primary/20",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
      },
      border: {
        default:
          "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 border border-border",
      },
      size: {
        default: "px-4 h-9 gap-2",
        xs: "h-7 gap-1.5 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "px-3 h-8 gap-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 px-5 gap-2 [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9",
        "icon-xs": "size-7 [&_svg]:size-3",
        "icon-sm": "size-8 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-10 [&_svg:not([class*='size-'])]:size-4",
      },
      shadow: {
        default: "shadow-2xl shadow-primary",
      },
      rounded: {
        default: "rounded-full",
        xl: "rounded-xl",
        lg: "rounded-lg",
        md: "rounded-md",
        sm: "rounded-sm",
        "2xl": "rounded-2xl",
        "3xl": "rounded-3xl",
        "4xl": "rounded-4xl",
      },
    },
  },
);

function Button({
  variant = "default",
  size = "default",
  shadow = false,
  rounded = "default",
  border = false,
  asChild = false,
  className,
  type = "button",
  ...props
}) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-shadow={shadow}
      data-rounded={rounded}
      data-border={border}
      className={cn(
        buttonVariants({ variant, size, shadow, rounded, border, className }),
        className,
      )}
      {...props}
    />
  );
}

export default Button;
