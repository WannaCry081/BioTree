"use client";

import { ProfileCard } from "@/components/profile-card";
import { LinkButton } from "@/components/link-button";
import { useProfile } from "@/hooks/use-profile";
import { useLinks } from "@/hooks/use-links";
import { SOCIAL_ICONS } from "@/constants/social-icons";
import { partitionProfileLinks } from "@/lib/profile-links";
import { Iphone } from "../ui/iphone";
import { Tabs, TabsList, TabsContent, TabsTrigger } from "../ui/tabs";
import { Android } from "../ui/android";

export const ProfilePreview = ({ appURL }: { appURL: string }) => {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: links, isLoading: linksLoading } = useLinks();

  const isLoading = profileLoading || linksLoading;
  const { buttonGroups, iconLinks } = partitionProfileLinks(links);

  const phoneDisplay = (option: "ios" | "android") => {
    const styles = {
      ["ios"]: {},
      ["android"]: {},
    };

    return (
      <div
        className="relative min-h-full overflow-y-auto"
        style={
          profile?.background_url
            ? {
                backgroundImage: `url(${profile.background_url})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {profile?.background_url ? (
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
        ) : null}

        <div className="relative z-10 px-4 py-8">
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

              {buttonGroups.length === 0 && iconLinks.length === 0 ? (
                <p className="text-center text-xs text-muted-foreground">
                  No links yet
                </p>
              ) : null}

              {iconLinks.length > 0 ? (
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  {iconLinks.map((link) => {
                    const definition = link.icon
                      ? SOCIAL_ICONS[link.icon]
                      : null;

                    if (!definition) {
                      return null;
                    }

                    const Icon = definition.icon;

                    return (
                      <div
                        key={link.id}
                        className="flex h-8 w-8 items-center justify-center rounded-full border bg-background"
                        title={link.title}
                      >
                        <Icon className="h-4 w-4" />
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
  };

  return (
    <Tabs defaultValue="account">
      <div className="flex flex-col gap-3 flex-1">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground inline-flex justify-between items-center mb-4">
          Preview
          <TabsList>
            <TabsTrigger value="ios">iOS</TabsTrigger>
            <TabsTrigger value="android">Android</TabsTrigger>
          </TabsList>
        </p>

        <div className="relative">
          <TabsContent value="ios">
            <Iphone className="mx-auto" screenClassName="bg-background">
              {phoneDisplay("ios")}
            </Iphone>
          </TabsContent>
          <TabsContent value="android">
            <Android className="mx-auto" screenClassName="bg-background">
              {phoneDisplay("android")}
            </Android>
          </TabsContent>
        </div>

        {profile?.username ? (
          <p className="text-center text-xs text-muted-foreground">
            {appURL}/
            <span className="font-medium text-foreground">
              {profile.username}
            </span>
          </p>
        ) : null}
      </div>
    </Tabs>
  );
};
