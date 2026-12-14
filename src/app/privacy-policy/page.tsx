import { PageMain } from "@/components/layout/page-main";
import { LegalPage } from "@/components/sections/shared/legal-page";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Aptli collects, uses and protects your information when you use the website and services: data we collect, sharing, security and your rights.",
  path: "/privacy-policy/",
});

export default function Page() {
  return (
    <PageMain>
      <LegalPage doc={privacy} path="/privacy-policy/" />
    </PageMain>
  );
}
