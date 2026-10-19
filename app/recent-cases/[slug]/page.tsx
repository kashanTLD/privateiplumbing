import { permanentRedirect } from "next/navigation";
import {
  getRecentCaseBySlug,
  getRecentCaseHref,
  getRecentCaseStaticParams,
} from "@/content/cases";

export const dynamicParams = true;

export function generateStaticParams() {
  return getRecentCaseStaticParams();
}

export default async function RecentCaseSlugRedirect({
  params,
}: PageProps<"/recent-cases/[slug]">) {
  const { slug } = await params;
  const item = getRecentCaseBySlug(slug);

  if (!item?.sections?.length) {
    permanentRedirect("/recent-cases");
  }

  permanentRedirect(getRecentCaseHref(item));
}
