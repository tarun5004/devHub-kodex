"use client";
import React, { memo, useCallback } from "react";
import Button from "../ui/button";
import { Heading } from "../ui/headings";
import Link from "next/link";
import { useAuth } from "@/features/auth/context/AuthContext";
import { SITE_LINKS } from "@/shared/constants/site-links";
import { AuthDialog } from "@/features/auth/components/auth-dialog";
import { SignInForm } from "@/features/auth/components/sign-in-form";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Skeleton } from "../ui/skeleton";
import { useSignOut } from "@/features/auth/api/useSignOut";
import { Assets } from "@/assets";

function Navbar() {
  const { user, isLoading } = useAuth();

  const { mutate: signOut } = useSignOut();

  const handleSignOut = useCallback(() => signOut(), [signOut]);

  return (
    <div className="flex items-center gap-2 h-20">
      <Assets.logos />
      
      <div className="flex gap-12 items-center justify-center flex-1">
        {SITE_LINKS.map((link, idx) => (
          <Link key={idx} href={link.href}>
            <Heading size="xs" className={"font-medium"} inline>
              <link.icon /> {link.name}
            </Heading>
          </Link>
        ))}
      </div>

      <div className="flex gap-2 items-center justify-end flex-1">
        {isLoading && (
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-20 rounded-full" />
            <Skeleton className="h-10 w-20 rounded-full" />
          </div>
        )}

        {!isLoading && user && (
          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button>Dashboard</Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar>
                  <AvatarImage
                    src={user.profile?.avatar}
                    alt={user.profile?.fullName}
                  />
                  <AvatarFallback className={"uppercase"}>
                    {user?.profile?.fullName[0]}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuItem>
                    Profile
                    <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    Settings
                    <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onSelect={handleSignOut}
                    variant="destructive"
                  >
                    Sign Out
                    <DropdownMenuShortcut>⌘Q</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}

        {!isLoading && !user && (
          <>
            <AuthDialog
              title={"Welcome back"}
              description={
                "Sign in to continue building, collaborating, and connecting with developers."
              }
              trigger={<Button variant="outline">Sign In</Button>}
              Form={SignInForm}
            />
            <AuthDialog
              title={"Join the platform"}
              description={
                "Sign up to start building, collaborating, and connecting with developers."
              }
              trigger={<Button>Get Started</Button>}
              Form={SignUpForm}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default memo(Navbar);
