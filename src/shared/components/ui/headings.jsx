import { cn } from "@/shared/utils/cn";
import { cva } from "class-variance-authority";

const headingVariants = cva("shrink-0 text-pretty text-center", {
  variants: {
    size: {
      h1: "text-3xl font-bold sm:text-4xl xl:text-5xl max-w-xl",
      h2: "text-2xl font-semibold sm:text-3xl xl:text-4xl max-w-xl",
      h3: "text-xl font-medium sm:text-2xl xl:text-3xl max-w-xl",
      h4: "text-lg font-medium sm:text-xl xl:text-2xl max-w-xl",
      h5: "text-base sm:text-lg xl:text-xl max-w-xl",
      h6: "text-sm sm:text-base xl:text-lg max-w-xl",
      p: "text-sm md:text-base text-muted-foreground max-w-lg xl:max-w-xl",
      xs: "text-sm text-muted-foreground max-w-xl",
      xss: "text-xs md:text-sm text-muted-foreground max-w-xl",
      code: "text-xs font-mono bg-muted px-2 py-1 rounded",
      span: "text-sm text-muted-foreground",
    },
    inline: {
      true: "flex items-center gap-2 [&_svg:not([class*='size-'])]:size-4",
    },
  },
  defaultVariants: {
    size: "h1",
  },
});

export const Heading = ({
  className,
  size = "h1",
  inline = false,
  id,
  children,
  ...props
}) => {
  const Tag =
    size === "p" || size === "sm" || size === "xs" || size === "code" || size === "span"
      ? size === "code"
        ? "code"
        : size === "p"
          ? "p"
          : "span"
      : size;
  return (
    <Tag
      className={cn(headingVariants({ size, inline }), className)}
      id={id}
      {...props}
    >
      {children}
    </Tag>
  );
};
