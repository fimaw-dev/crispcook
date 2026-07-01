import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";

const title = "Disclaimer";
const description = `${site.name} tools provide estimates for general information only and are not a substitute for professional medical, dietary or food-safety advice.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/disclaimer",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default function DisclaimerPage() {
  return (
    <ContentPage title="Disclaimer" updated="June 26, 2026">
      <h2>General information only</h2>
      <p>
        The information and tools on {site.name} are provided for general informational and educational purposes only. While
        we strive for accuracy, all results are estimates and should not be relied upon as a sole basis for any health,
        dietary, financial or food-safety decision.
      </p>

      <h2>Not medical or nutritional advice</h2>
      <p>
        Our nutrition and health calculators (including calorie, BMI, macro, body fat and similar tools) use general formulas
        that may not reflect your individual circumstances. They are not a substitute for advice from a qualified physician,
        registered dietitian or other healthcare professional. Always seek professional guidance before changing your diet,
        exercise or health routine, especially if you have a medical condition.
      </p>

      <h2>Food safety</h2>
      <p>
        Cooking-time, storage and shelf-life tools provide general guidance based on common recommendations. They cannot
        account for your specific equipment, ingredients or conditions. Always use a food thermometer to confirm safe
        internal temperatures and follow local food-safety guidelines. When in doubt, throw it out.
      </p>

      <h2>No guarantee of results</h2>
      <p>
        We make no warranties about the completeness, reliability or accuracy of this information. Any action you take based
        on the information on this site is strictly at your own risk.
      </p>

      <h2>External links</h2>
      <p>
        This site may contain links to external websites. We have no control over the content and nature of these sites and
        are not responsible for them.
      </p>
    </ContentPage>
  );
}
