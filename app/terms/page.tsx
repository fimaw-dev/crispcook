import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";

const title = "Terms of Use";
const description = `The terms and conditions for using ${site.name} and its free cooking and nutrition tools.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default function TermsPage() {
  return (
    <ContentPage title="Terms of Use" updated="June 26, 2026">
      <p>
        These Terms of Use govern your access to and use of {site.name} (the &quot;Service&quot;). By using the Service, you agree to
        these terms. If you do not agree, please do not use the site.
      </p>

      <h2>Use of the Service</h2>
      <p>
        {site.name} provides free informational calculators and converters. You may use the tools for personal,
        non-commercial purposes. You agree not to misuse the Service, attempt to disrupt it, or use automated systems to
        scrape or overload it.
      </p>

      <h2>No professional advice</h2>
      <p>
        The tools and content on this site are provided for general informational purposes only and do not constitute
        medical, nutritional, dietary, financial or professional advice. Results are estimates. Always consult a qualified
        professional before making decisions about your health or diet. See our <Link href="/disclaimer">Disclaimer</Link>{" "}
        for more.
      </p>

      <h2>Accuracy</h2>
      <p>
        We work to keep our formulas and data accurate, but we make no guarantee that results are error-free or suitable for
        your specific situation. You use the tools at your own risk.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The site design, text, and tools are owned by {site.name} or its licensors and are protected by applicable laws. You
        may not copy, reproduce or redistribute substantial portions of the site without permission.
      </p>

      <h2>Third-party links and ads</h2>
      <p>
        The Service may contain advertising and links to third-party websites. We are not responsible for the content,
        policies or practices of third parties.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {site.name} shall not be liable for any indirect, incidental or consequential
        damages arising from your use of, or inability to use, the Service.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms from time to time. Continued use of the Service after changes are posted constitutes
        acceptance of the revised Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </ContentPage>
  );
}
