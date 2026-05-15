import React from "react";
import { Heading } from "../ui/headings";

function Banner() {
  return (
    <div className="flex items-center justify-center h-10 bg-linear-to-b from-primary to-primary/70">
      <Heading size="sm" className="text-white font-medium">
        Welcome to DevHub - Your Ultimate Developer Resource Hub!
      </Heading>
    </div>
  );
}

export default Banner;
