"use client";

import { toast } from "sonner";
import { Copy } from "lucide-react";
import type { CSSProperties } from "react";

import { ProfileCard } from "@/components/profile-card";
import { SocialIcon } from "@/components/social-icon";
import { LinkButton } from "@/components/link-button";
import { Iphone } from "@/components/ui/iphone";
import { Android } from "@/components/ui/android";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsContent, TabsTrigger } from "@/components/ui/tabs";

import { useProfile } from "@/hooks/use-profile";
import { useLinks } from "@/hooks/use-links";

import { getSocialIcon } from "@/constants/social-icons";

import { partitionProfileLinks } from "@/lib/profile-links";

export const ProfilePreview = ({ appURL }: { appURL: string }) => {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: links, isLoading: linksLoading } = useLinks();

  const isLoading = profileLoading || linksLoading;
  const { buttonGroups, iconLinks } = partitionProfileLinks(links);
  const hasLinks = buttonGroups.length > 0 || iconLinks.length > 0;
  const previewBackgroundStyle = profile?.background_url
    ? {
        backgroundImage: `url(${profile.background_url})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : undefined;
  const contentStyle = {
    paddingTop: "calc(var(--phone-safe-top) + 2.5rem)",
  } satisfies CSSProperties;
  const phoneDisplay = (
    <div
      className="relative min-h-full overflow-y-auto"
      style={previewBackgroundStyle}
    >
      {profile?.background_url ? (
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      ) : null}

      <div className="relative z-10 px-4 pb-10" style={contentStyle}>
        {isLoading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="h-16 w-16 animate-pulse rounded-full bg-muted" />
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
            <div className="h-3 w-32 animate-pulse rounded bg-muted" />
            <div className="mt-4 w-full space-y-2">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-10 w-full animate-pulse rounded-md bg-muted"
                />
              ))}
            </div>
          </div>
        ) : !profile?.name ? (
          <div className="flex flex-col items-center gap-2 pt-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-2xl">
              👤
            </div>
            <p className="text-sm text-muted-foreground">
              Fill in your profile to see a preview
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <ProfileCard profile={profile} />

            {buttonGroups.map(({ category, links: groupedLinks }) => (
              <div key={category} className="space-y-2">
                {category ? (
                  <p className="text-center text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {category}
                  </p>
                ) : null}

                {groupedLinks.map((link) => (
                  <LinkButton key={link.id} link={link} />
                ))}
              </div>
            ))}

            {!hasLinks ? (
              <p className="text-center text-xs text-muted-foreground">
                No links yet
              </p>
            ) : null}

            {iconLinks.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {iconLinks.map((link) => {
                  const iconKey = link.icon;
                  const definition = getSocialIcon(iconKey);

                  if (!definition || !iconKey) {
                    return null;
                  }

                  return (
                    <div
                      key={link.id}
                      className="flex size-8 items-center justify-center rounded-full border bg-background"
                      title={link.title}
                    >
                      <SocialIcon
                        icon={iconKey}
                        className="size-4 text-foreground"
                      />
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Tabs defaultValue="ios">
      <div className="flex flex-col gap-3 flex-1">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Preview
          </p>
          <TabsList>
            <TabsTrigger value="ios">iOS</TabsTrigger>
            <TabsTrigger value="android">Android</TabsTrigger>
          </TabsList>
        </div>

        <div className="relative">
          <TabsContent value="ios">
            <Iphone className="mx-auto" screenClassName="bg-background">
              {phoneDisplay}
            </Iphone>
          </TabsContent>
          <TabsContent value="android">
            <Android className="mx-auto" screenClassName="bg-background">
              {phoneDisplay}
            </Android>
          </TabsContent>
        </div>

        {profile?.username ? (
          <Button
            variant="link"
            size="sm"
            className="gap-2 text-center text-xs text-muted-foreground"
            onClick={() => {
              navigator.clipboard.writeText(`${appURL}/${profile.username}`);
              toast.success("Profile URL copied to clipboard");
            }}
          >
            <span>
              {appURL}/
              <span className="font-medium text-foreground">
                {profile.username}
              </span>
            </span>
            <Copy className="size-3" />
          </Button>
        ) : null}
      </div>
    </Tabs>
  );
};
