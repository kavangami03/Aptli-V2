import { PageMain } from "@/components/layout/page-main";
import { LegalPage } from "@/components/sections/shared/legal-page";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms for using Aptli: use of the service, accounts, availability, data and integrations, payments, liability and termination.",
  path: "/terms-of-service/",
});

export default function Page() {
  return (
    <PageMain>
      <LegalPage doc={terms} path="/terms-of-service/" />
    </PageMain>
  );
}
