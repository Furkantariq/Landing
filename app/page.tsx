import { LandingPage } from "@/components/landing-page";
import { readSiteLinks } from "@/lib/site-urls";

export default function HomePage() {
  const links = readSiteLinks();

  return <LandingPage links={links} />;
}
