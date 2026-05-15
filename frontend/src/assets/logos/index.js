import { Heading } from "@/shared/components/ui/headings";
import Link from "next/link";
import { Infinity } from "lucide-react";

export const Logo = () => {
  return (
    <Link href={"/"} className="flex-1">
      <Heading
        size="h5"
        className={"flex place-items-center gap-2 font-medium"}
      >
        <Infinity className="size-10 text-primary" /> DevHub
      </Heading>
    </Link>
  );
};
