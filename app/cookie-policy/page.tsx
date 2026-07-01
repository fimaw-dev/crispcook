import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";

const title = "Cookie Policy";
const description = `How ${site.name} uses cookies, including advertising cookies from Google AdSense, and how you can control them.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/cookie-policy",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default function CookiePolicyPage() {
  return (
    <ContentPage title="Cookie Policy" updated="June 26, 2026">
      <p>
        This Cookie Policy explains what cookies are, how {site.name} uses them, and the choices you have. It should be read
        alongside our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files placed on your device when you visit a website. They are widely used to make websites
        work, improve efficiency, and provide reporting and advertising.
      </p>

      <h2>How we use cookies</h2>
      <ul>
        <li><strong>Essential cookies</strong> — needed for the site to function and cannot be switched off in our systems.</li>
        <li><strong>Analytics cookies</strong> — may help us understand, in aggregate, how visitors use the site so we can improve it.</li>
        <li><strong>Advertising cookies</strong> — if Google AdSense is enabled, these may be set by Google and its partners to show relevant ads and limit how often you see them.</li>
      </ul>

      <h2>Third-party advertising cookies</h2>
      <p>
        We use Google AdSense to display ads when advertising is enabled on the site. Google and its partners may use cookies
        (such as the DoubleClick cookie) to serve ads based on your visits to this and other sites. You can learn more and
        opt out of personalized advertising at{" "}
        <a href="https://www.google.com/settings/ads" rel="nofollow noopener" target="_blank">Google Ads Settings</a> and{" "}
        <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">aboutads.info/choices</a>.
      </p>

      <h2>Managing cookies</h2>
      <p>
        Most browsers let you refuse or delete cookies through their settings. Blocking some cookies may affect how the site
        works. For instructions, consult your browser&apos;s help pages.
      </p>

      <h2>Updates</h2>
      <p>
        We may update this Cookie Policy as our practices or regulations change. The latest version will always be available
        on this page.
      </p>
    </ContentPage>
  );
}
