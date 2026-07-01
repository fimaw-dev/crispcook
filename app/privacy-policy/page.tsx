import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";

const title = "Privacy Policy";
const description = `How ${site.name} handles data, cookies and advertising. Our calculators run in your browser and we do not store the values you enter.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/privacy-policy",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default function PrivacyPage() {
  return (
    <ContentPage title="Privacy Policy" updated="June 26, 2026">
      <p>
        This Privacy Policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) handles information when you use our website and tools. By
        using the site, you agree to the practices described here.
      </p>

      <h2>Information our tools collect</h2>
      <p>
        Our calculators and converters run entirely in your browser. The values you enter — such as ingredient amounts,
        weight, height or recipes — are processed on your device and are <strong>not transmitted to or stored on our
        servers</strong>. We do not require you to create an account.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        We may use cookies and similar technologies to support basic site functionality, understand aggregate traffic, and —
        if enabled in production — serve advertising. You can control cookies through your browser settings. For more detail,
        see our <Link href="/cookie-policy">Cookie Policy</Link>.
      </p>

      <h2>Advertising and Google AdSense</h2>
      <p>
        We may use third-party advertising, including Google AdSense, to keep our tools free. When AdSense is enabled,
        third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this and other
        websites.
      </p>
      <ul>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to our
          site and/or other sites on the Internet.
        </li>
        <li>
          You may opt out of personalized advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" rel="nofollow noopener" target="_blank">Google Ads Settings</a>.
        </li>
        <li>
          You can also opt out of some third-party vendors&apos; use of cookies for personalized advertising at{" "}
          <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">aboutads.info</a>.
        </li>
      </ul>

      <h2>Analytics</h2>
      <p>
        We may measure aggregate site usage to understand which pages and tools are helpful, but this site is designed so the
        calculators themselves run in the browser and do not require us to store the values you enter. If analytics are added
        or changed in production, this page will be updated to reflect that.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        Our site is not directed to children under 13, and we do not knowingly collect personal information from children.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your location, you may have rights regarding your personal data under regulations such as the GDPR or
        CCPA, including the right to access, correct or delete information. Because our tools do not collect personal data on
        our servers, most requests relate to advertising cookies, which you can manage through the links above.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email us at <a href={`mailto:${site.email}`}>{site.email}</a> or use our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </ContentPage>
  );
}
