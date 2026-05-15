"use client";
import React from "react";
import Hero from "./_components/hero";
import { useAuth } from "@/features/auth/context/AuthContext";

function Page() {
  const { user } = useAuth();

  return (
    <div>
      <Hero />
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}

export default Page;
