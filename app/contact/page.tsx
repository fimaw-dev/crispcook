import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";

const title = "Contact";
const description = `Contact the ${site.name} team with questions, tool ideas, corrections or feedback.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default function ContactPage() {
  return (
    <ContentPage title="Contact Us" subtitle="Questions, ideas or feedback — we read every message.">
      <p>
        We&apos;re always happy to hear from the people who use our tools. Whether you&apos;ve spotted an error, have an idea for a new
        calculator, or just want to say hello, reach out using the details below.
      </p>

      <h2>Email</h2>
      <p>
        The fastest way to reach us is by email at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. We aim to reply within 2–5 business days.
      </p>

      <h2>Why people contact us</h2>
      <ul>
        <li>If you&apos;re reporting a problem, tell us which tool and what you entered so we can reproduce it.</li>
        <li>If you&apos;re suggesting a tool, describe what it should calculate and who it would help.</li>
        <li>If you&apos;re flagging a correction, a link or source helps us verify and fix it quickly.</li>
      </ul>

      <h2>Corrections, partnerships and advertising</h2>
      <p>
        If you are reporting a factual correction, including a source or reference helps us verify the issue faster. For
        partnership, advertising or media enquiries, email us at the same address with a clear subject line describing your
        request.
      </p>

      <p className="text-sm text-ink-400">
        Please note: we cannot provide personalized medical, dietary or nutritional advice. Our tools are for general
        informational purposes only.
      </p>
    </ContentPage>
  );
}
