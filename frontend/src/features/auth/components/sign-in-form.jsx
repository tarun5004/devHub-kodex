"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "../schemas/sign-in.schema";
import { useSignIn } from "../api/useSignIn";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import Button from "@/shared/components/ui/button";
import Link from "next/link";

export function SignInForm({ onSuccess, setIsOpen }) {
  const { mutate: signIn, isPending } = useSignIn();

  const signInForm = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    const payload = {
      user: {
        email: data.email,
      },
      account: {
        password: data.password,
      },
    };

    signIn(payload, {
      onSuccess,
      onSettled: () => {
        signInForm.reset();
        setIsOpen(false);
      },
    });
  };

  return (
    <form onSubmit={signInForm.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          control={signInForm.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="dummy@example.com"
                {...field}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={signInForm.control}
          name="password"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <FieldLabel className={"hover:text-primary cursor-pointer"}>
                  <Link href={"/forgot-password"}>Forgot password?</Link>
                </FieldLabel>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...field}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button rounded="xl" size="lg" type="submit" disabled={isPending}>
          {isPending ? "Signing in..." : "Continue with Email"}
        </Button>
      </FieldGroup>
    </form>
  );
}
