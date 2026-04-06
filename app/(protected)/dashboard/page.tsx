"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { AvatarUpload } from "@/components/dashboard/avatar-upload";
import { LinkManager } from "@/components/dashboard/link-manager";
import { AddLinkForm } from "@/components/dashboard/add-link-form";
import { ProfilePreview } from "@/components/dashboard/profile-preview";
import { BackgroundUpload } from "@/components/dashboard/background-upload";
import { ThemeToggle } from "@/components/dashboard/theme-toggle";
import { useSignOut } from "@/hooks/use-sign-out";
import { useProfile } from "@/hooks/use-profile";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Page() {
  const router = useRouter();

  const appURL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const { data: profile } = useProfile();
  const { mutate: signOut, isPending } = useSignOut();

  const handleSignOut = () => {
    signOut(undefined, {
      onSuccess: () => router.push("/login"),
      onError: (err) => toast.error(err.message),
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          {profile?.username && (
            <p className="text-sm text-muted-foreground">/{profile.username}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {profile?.username && (
            <Link
              href={`${appURL}/${profile.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "link" }),
                "text-foreground",
              )}
            >
              View profile
            </Link>
          )}
          <Button
            variant="destructive"
            disabled={isPending}
            onClick={handleSignOut}
          >
            Sign out
          </Button>
          <ThemeToggle />
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Edit forms */}
        <div className="min-w-0 flex-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Avatar</CardTitle>
            </CardHeader>
            <CardContent>
              <AvatarUpload />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Background</CardTitle>
            </CardHeader>
            <CardContent>
              <BackgroundUpload />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <ProfileForm />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <LinkManager />
              <Separator />
              <AddLinkForm />
            </CardContent>
          </Card>
        </div>

        {/* Live preview */}
        <div className="lg:sticky lg:top-8 lg:w-72 lg:shrink-0">
          <ProfilePreview appURL={appURL} />
        </div>
      </div>
    </div>
  );
}
