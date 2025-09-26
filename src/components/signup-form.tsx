"use client";

import type React from "react";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import OAuthList from "./auth/OAuthList";
import { signupAction } from "@/actions/auth/signup-actions";
import { Spinner } from "./ui/spinner";
import InputError from "./error/InputError";

export function SignupForm(props: {
  searchParams: { callbackUrl: string | undefined };
  providerMap: { id: string; name: string }[];
}) {
  const [state, formAction, pending] = useActionState(signupAction, undefined);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Card className="w-full max-w-md shadow-lg border-primary/20">
      <CardHeader className="space-y-1 text-center p-4">
        <CardTitle className="text-2xl font-bold text-balance">
          Create your account
        </CardTitle>
        <CardDescription className="text-muted-foreground text-pretty">
          Enter your details below to create your account and get started
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Social Login Buttons */}

        <OAuthList
          providerMap={props.providerMap}
          searchParams={props.searchParams}
        />
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or continue with email
            </span>
          </div>
        </div>

        {/* Email Signup Form */}
        <form className="space-y-4" action={formAction}>
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="h-12"
            />
          </div>
          {state?.errors?.name && <InputError message={state.errors.name} />}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="h-12"
            />
          </div>
          {state?.errors?.email && <InputError message={state.errors.email} />}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleInputChange}
              required
              className="h-12"
            />
          </div>
          {state?.errors?.password && (
            <InputError message={state.errors.password} />
          )}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              className="h-12"
            />
          </div>
          {state?.errors?.confirmPassword && (
            <InputError message={state.errors.confirmPassword} />
          )}

          <Button
            type="submit"
            className="w-full h-12 bg-sky-500 hover:bg-sky-500/90 text-primary-foreground font-medium shadow-md rounded-lg transition-colors cursor-pointer"
            disabled={pending}
          >
            {pending ? <Spinner /> : "Create Account"}
          </Button>
        </form>

        <p className="text-xs text-center text-muted-foreground text-pretty">
          By creating an account, you agree to our{" "}
          <span className="text-primary hover:underline">Terms of Service</span>{" "}
          and{" "}
          <span className="text-primary hover:underline">Privacy Policy</span>
        </p>
      </CardContent>
    </Card>
  );
}
