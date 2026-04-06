"use client";

import { z } from "zod";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { GalleryVerticalEnd, LoaderCircle } from "lucide-react";

import { zodResolver } from "@hookform/resolvers/zod";

import { useSignIn } from "@/hooks/use-sign-in";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Page() {
  const router = useRouter();
  const { mutate: signIn, isPending } = useSignIn();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    signIn(values, {
      onSuccess: () => router.push("/dashboard"),
      onError: (err) => toast.error(err.message),
    });
  };

  const onGoogleSubmit = () => {
    // TODO: Implement Google Sign-In
  };

  const onGitHubSubmit = () => {
    // TODO: Implement GitHub Sign-In
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <Link
              href="/"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">BioTree</span>
            </Link>
            <h1 className="text-xl font-bold">Welcome to BioTree</h1>
            <FieldDescription>
              Don&apos;t have an account? <Link href="/signup">Sign up</Link>
            </FieldDescription>
          </div>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="m@example.com"
                  {...field}
                />
                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <PasswordInput
                  id="password"
                  type="password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your password"
                  {...field}
                />
                {fieldState.error && (
                  <p className="text-sm text-destructive">
                    {fieldState.error.message}
                  </p>
                )}
              </Field>
            )}
          />
          <Field>
            <Button type="submit" disabled={isPending}>
              {isPending && <LoaderCircle className="size-3.5 animate-spin" />}
              Sign In
            </Button>
          </Field>
          <FieldSeparator className="">Or</FieldSeparator>
          <Field className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" type="button" onClick={onGitHubSubmit}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M12 .5C5.648.5.5 5.648.5 12a11.5 11.5 0 0 0 7.863 10.916c.575.106.787-.25.787-.556 0-.275-.01-1.004-.016-1.97-3.2.695-3.877-1.543-3.877-1.543-.524-1.332-1.28-1.687-1.28-1.687-1.046-.715.08-.7.08-.7 1.156.082 1.764 1.187 1.764 1.187 1.028 1.762 2.697 1.253 3.354.958.104-.745.402-1.253.73-1.54-2.554-.29-5.238-1.277-5.238-5.684 0-1.256.45-2.283 1.186-3.087-.12-.29-.514-1.46.112-3.043 0 0 .967-.31 3.17 1.18A10.98 10.98 0 0 1 12 6.09c.972.004 1.95.132 2.864.387 2.201-1.49 3.166-1.18 3.166-1.18.628 1.583.234 2.753.115 3.043.738.804 1.184 1.83 1.184 3.087 0 4.418-2.689 5.39-5.252 5.674.413.355.78 1.058.78 2.133 0 1.54-.014 2.78-.014 3.158 0 .309.208.668.793.555A11.5 11.5 0 0 0 23.5 12C23.5 5.648 18.352.5 12 .5Z"
                />
              </svg>
            </Button>
            <Button variant="outline" type="button" onClick={onGoogleSubmit}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
            </Button>
          </Field>
        </FieldGroup>
      </form>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{" "}
        <Link href="#">Terms of Service</Link> and{" "}
        <Link href="#">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  );
}
