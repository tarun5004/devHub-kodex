"use client";

import { Label as LabelPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "@/shared/utils/cn";

function Label({ htmlFor, required, className, ...props }) {
    return (
        <LabelPrimitive.Root
            htmlFor={htmlFor}
            data-slot="label"
            className={cn(
                "flex items-center max-w-fit cursor-pointer gap-2 text-[13px] font-medium leading-none text-muted-foreground select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                required && "after:content-['*'] after:text-destructive",
                className
            )}
            {...props}
        />
    );
}

export { Label };
