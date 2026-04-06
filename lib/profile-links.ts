import type { Link } from "@/types/domain.types";

export interface LinkGroup {
  category: string;
  links: Link[];
}

export function partitionProfileLinks(links: Link[] | null | undefined): {
  buttonGroups: LinkGroup[];
  iconLinks: Link[];
} {
  const groupedLinks = new Map<string, Link[]>();
  const iconLinks: Link[] = [];

  for (const link of links ?? []) {
    if (link.icon) {
      iconLinks.push(link);
      continue;
    }

    const category = link.category ?? "";
    const group = groupedLinks.get(category);

    if (group) {
      group.push(link);
      continue;
    }

    groupedLinks.set(category, [link]);
  }

  return {
    buttonGroups: Array.from(groupedLinks, ([category, grouped]) => ({
      category,
      links: grouped,
    })),
    iconLinks,
  };
}
