import * as React from "react";

import { cn } from "@/shared/utils/cn";

function Input({
    className,
    type = "text",
    placeholder = "",
    required = false,
    minLength = 2,
    maxLength = 256,
    ...props
}) {
    return (
        <input
            type={type}
            data-slot="input"
            required={required}
            placeholder={placeholder}
            minLength={minLength}
            maxLength={maxLength}
            className={cn(
                "h-10 w-full min-w-fit rounded-xl border text-sm border-input font-medium px-3 py-1 transition-[color,box-shadow,background-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
                className
            )}
            {...props}
        />
    );
}

export { Input };
