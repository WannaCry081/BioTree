"use client";

import { z } from "zod";
import { toast } from "sonner";
import { ChevronDown } from "lucide-react";

import { useAddLink } from "@/hooks/use-links";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  getSocialIcon,
  SOCIAL_ICONS,
  SOCIAL_ICON_KEYS,
} from "@/constants/social-icons";

import { cn } from "@/lib/utils";

const addLinkSchema = z.object({
  title: z.string().min(1, "Title is required").max(60),
  url: z.url("Must be a valid URL"),
  image_url: z.url("Must be a valid URL").optional().or(z.literal("")),
  category: z.string().max(40).optional(),
  icon: z.string().optional(),
});

type AddLinkFormValues = z.infer<typeof addLinkSchema>;

export const AddLinkForm = () => {
  const { mutate: addLink, isPending } = useAddLink();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<AddLinkFormValues>({
    resolver: zodResolver(addLinkSchema),
    defaultValues: { icon: "" },
  });

  const selectedIcon = useWatch({ control, name: "icon" });

  const onSubmit = (values: AddLinkFormValues) => {
    addLink(
      {
        title: values.title,
        url: values.url,
        image_url: values.image_url || undefined,
        category: values.category || undefined,
        icon: values.icon || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Link added");
          reset({ icon: "" });
        },
        onError: (err) => toast.error(err.message),
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="link-title">Title</Label>
          <Input
            id="link-title"
            {...register("title")}
            placeholder="e.g. My Website"
          />
          {errors.title && (
            <p className="text-sm text-destructive">{errors.title.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="link-category">
            Category <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="link-category"
            {...register("category")}
            placeholder="e.g. Social, Work"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="link-url">URL</Label>
        <Input
          id="link-url"
          {...register("url")}
          placeholder="https://example.com"
          type="url"
        />
        {errors.url && (
          <p className="text-sm text-destructive">{errors.url.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="link-image-url">
          Thumbnail image URL{" "}
          <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="link-image-url"
          {...register("image_url")}
          placeholder="https://example.com/image.jpg"
          type="url"
        />
        {errors.image_url && (
          <p className="text-sm text-destructive">{errors.image_url.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>
          Social icon{" "}
          <span className="text-muted-foreground">
            (optional — makes it an icon link)
          </span>
        </Label>
        <div className="relative">
          <select
            {...register("icon")}
            className={cn(
              "flex h-9 w-full appearance-none rounded-md border border-input bg-transparent px-3 py-1 pr-8 text-sm shadow-xs",
              "focus:outline-none focus:ring-1 focus:ring-ring",
              "text-foreground",
            )}
          >
            <option value="">None — show as button</option>
            {SOCIAL_ICON_KEYS.map((key) => (
              <option key={key} value={key}>
                {SOCIAL_ICONS[key].label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        </div>
        {selectedIcon && (
          <p className="text-xs text-muted-foreground">
            This link will appear as a{" "}
            <span className="font-medium">
              {getSocialIcon(selectedIcon)?.label}
            </span>{" "}
            icon at the bottom of your profile.
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? "Adding..." : "Add link"}
        </Button>
      </div>
    </form>
  );
};
