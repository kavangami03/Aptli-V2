import { PageMain } from "@/components/layout/page-main";
import { LegalPage } from "@/components/sections/shared/legal-page";
import { cookies } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "How Aptli uses essential, analytics and marketing cookies, the third-party tools involved, and how you can control cookies.",
  path: "/cookie-policy/",
});

export default function Page() {
  return (
    <PageMain>
      <LegalPage doc={cookies} path="/cookie-policy/" />
    </PageMain>
  );
}
