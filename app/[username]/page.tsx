import Link from "next/link";
import { notFound } from "next/navigation";

import { ProfileCard } from "@/components/profile-card";
import { LinkButton } from "@/components/link-button";
import { SocialIcon } from "@/components/social-icon";
import { buttonVariants } from "@/components/ui/button";

import { getSocialIcon } from "@/constants/social-icons";
import { cn } from "@/lib/utils";
import { createSupabaseServer } from "@/lib/supabase/server";
import { partitionProfileLinks } from "@/lib/profile-links";

interface PageProps {
  params: Promise<{ username: string }>;
}

export default async function Page({ params }: PageProps) {
  const { username } = await params;

  const supabase = await createSupabaseServer();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .single();

  if (!profile) {
    notFound();
  }

  const { data: links } = await supabase
    .from("links")
    .select("*")
    .eq("user_id", profile.id)
    .order("order_index");

  const { buttonGroups, iconLinks } = partitionProfileLinks(links);

  return (
    <div
      className="relative flex min-h-screen flex-col items-center px-4 py-10"
      style={
        profile.background_url
          ? {
              backgroundImage: `url(${profile.background_url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {profile.background_url && (
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      )}

      <div className="relative z-10 w-full max-w-sm space-y-10 mt-6 sm:mt-10">
        <ProfileCard profile={profile} />

        {buttonGroups.map(({ category, links: groupedLinks }) => (
          <div key={category} className="space-y-2.5">
            {category && (
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {category}
              </p>
            )}
            {groupedLinks.map((link) => (
              <LinkButton key={link.id} link={link} />
            ))}
          </div>
        ))}

        {iconLinks.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            {iconLinks.map((link) => {
              const iconKey = link.icon;
              const def = getSocialIcon(iconKey);
              if (!def || !iconKey) return null;

              return (
                <Link
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.title}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "rounded-full p-4",
                  )}
                >
                  <SocialIcon
                    icon={iconKey}
                    className="size-4 text-foreground"
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
