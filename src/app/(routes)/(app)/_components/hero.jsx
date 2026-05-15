import { Badge } from "@/shared/components/ui/badge";
import Button from "@/shared/components/ui/button";
import { Heading } from "@/shared/components/ui/headings";
import { ArrowRight, Terminal, Workflow } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/shared/components/ui/avatar";

function Hero() {
  return (
    <div className="flex flex-col gap-6 items-center justify-center py-20">
      <Badge
        variant="secondary"
        className={"text-muted-foreground font-medium hover:border-primary/25"}
      >
        <Terminal /> Introducing the{" "}
        <code className="text-primary font-bold underline decoration-wavy underline-offset-2">
          DevHub
        </code>{" "}
        Platform <ArrowRight />
      </Badge>
      <Heading size="h1">Build. Share. Connect with Developers.</Heading>
      <Heading size="h6">
        A modern platform where developers showcase projects, publish technical
        blogs, build portfolios, and connect with the developer community.
      </Heading>

      <div className="flex items-center gap-2">
        <Button size="lg" variant="secondary">
          Get Started
          <ArrowRight className="group-hover/button:translate-x-0.5 duration-500" />
        </Button>
        <Button size="lg">
          Explore Developers
          <Workflow className="group-hover/button:translate-x-0.5 duration-500" />
        </Button>
      </div>

      <AvatarGroup>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/maxleiter.png"
            alt="@maxleiter"
          />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/harshit-ostwal.png"
            alt="@maxleiter"
          />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/evilrabbit.png"
            alt="@evilrabbit"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+190</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}

export default Hero;
