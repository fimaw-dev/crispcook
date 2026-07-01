import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";
import { ContentPage } from "@/components/ContentPage";

const title = "About";
const description = `Learn about ${site.name} — a free collection of cooking, baking and nutrition calculators built to help home cooks and health-conscious people every day.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/about",
    images: [{ url: `${site.url}/opengraph-image` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
    images: [`${site.url}/opengraph-image`],
  },
};

export default function AboutPage() {
  return (
    <ContentPage title={`About ${site.name}`} subtitle="Free, accurate tools for everyone who cooks and cares about what they eat.">
      <h2>Our mission</h2>
      <p>
        {site.name} exists to make everyday cooking and healthy eating easier. Recipes rarely come in the units you have on
        hand, home-cooked meals don&apos;t have nutrition labels, and getting baking ratios right can be intimidating. We build
        free, reliable tools that remove that friction so you can spend less time doing math and more time enjoying food.
      </p>

      <h2>What we offer</h2>
      <p>
        We currently provide {tools.length} free calculators and converters across three areas: cooking and baking helpers,
        nutrition and health calculators, and practical kitchen utilities. Every tool runs instantly in your browser, works
        on any device, and requires no account.
      </p>
      <ul>
        <li><strong>Cooking &amp; baking:</strong> recipe scaling, measurement conversion, oven temperatures, pizza dough and more.</li>
        <li><strong>Nutrition &amp; health:</strong> calorie (TDEE), BMI, macros, protein, hydration and body composition.</li>
        <li><strong>Kitchen utilities:</strong> baker&apos;s percentages, yeast and egg conversions, unit pricing and food storage.</li>
      </ul>

      <h2>How we build and review our tools</h2>
      <p>
        Each calculator starts with a narrow, useful problem: convert a recipe, estimate nutrition, compare pan sizes, or
        check a kitchen ratio. We document the formula or rule behind the result, compare it with widely used references, and
        then build the tool so the calculation happens directly in your browser.
      </p>
      <p>
        When a tool depends on a published equation, we follow the standard method used for that category. For example,
        nutrition and body-composition tools rely on commonly used reference formulas, while kitchen tools reflect standard
        culinary conversions and food-safety guidance. We also review reader feedback and corrections before revising content.
      </p>

      <h2>Editorial standards</h2>
      <p>
        We aim to keep every page practical, original, and easy to verify. That means avoiding filler text, labeling estimates
        clearly, and updating pages when we find an error, an unclear explanation, or a better way to present the calculation.
        If a result should not be used as medical or professional advice, we say so explicitly.
      </p>

      <h2>Your privacy</h2>
      <p>
        Our tools run entirely in your browser. The numbers you type — your recipes, your weight, your measurements — are
        never sent to a server or stored by us. Read more in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>Get in touch</h2>
      <p>
        Have an idea for a tool, found a bug, or want to suggest an improvement? We&apos;d love to hear from you on our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </ContentPage>
  );
}
