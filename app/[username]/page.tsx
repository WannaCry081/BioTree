import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileCard } from "@/components/profile-card";
import { LinkButton } from "@/components/link-button";
import { SOCIAL_ICONS } from "@/constants/social-icons";
import { partitionProfileLinks } from "@/lib/profile-links";

interface PageProps {
  params: Promise<{ username: string }>;
}

export default async function PublicProfilePage({ params }: PageProps) {
  const { username } = await params;

  const supabase = await createClient();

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
      className="relative flex min-h-screen flex-col items-center px-4 py-12"
      style={
        profile.background_url
          ? { backgroundImage: `url(${profile.background_url})`, backgroundSize: "cover", backgroundPosition: "center" }
          : undefined
      }
    >
      {/* Overlay for readability when background is set */}
      {profile.background_url && (
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      )}

      <div className="relative z-10 w-full max-w-sm space-y-6">
        <ProfileCard profile={profile} />

        {/* Button links grouped by category */}
        {buttonGroups.map(({ category, links: groupedLinks }) => (
          <div key={category} className="space-y-3">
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

        {/* Social icon links row */}
        {iconLinks.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {iconLinks.map((link) => {
              const def = link.icon ? SOCIAL_ICONS[link.icon] : null;
              if (!def) return null;
              const Icon = def.icon;
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.title}
                  className="flex h-10 w-10 items-center justify-center rounded-full border bg-background transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
