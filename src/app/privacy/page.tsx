import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website privacy policy",
  description: "How Setu uses website analytics, appointment booking, and email.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-36 pb-24 text-brand-earth">
      <h1 className="mb-10 text-4xl font-serif">Website privacy policy</h1>
      <div className="prose prose-lg">
        <h2>Visiting the website</h2>
        <p>
          GitHub Pages hosts this site and receives connection information, including your IP address,
          when it serves a page. Setu uses Google Analytics to understand which pages people visit,
          which links they use, and whether the booking calendar loads and a booking is submitted.
          Analytics can use cookies and receives information about your browser and interactions,
          including which articles you read.
        </p>
        <h2>Booking a session</h2>
        <p>
          The booking page loads a calendar from Cal.com. When you use it, Cal.com processes the
          contact details, appointment time, and answers you enter so that Purva can manage the
          appointment. Setu sends Google Analytics an event when a booking is submitted.
          The event contains no name, email address, appointment time, or booking answers.
        </p>
        <h2>Contact</h2>
        <p>
          If you email Purva, she receives your email address and the message you send.
          For questions about your information, write to <a href="mailto:spu.psych@gmail.com">spu.psych@gmail.com</a>.
        </p>
        <p>
          Read the privacy policies for <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>,
          {" "}<a href="https://policies.google.com/privacy">Google</a>, and <a href="https://cal.com/privacy">Cal.com</a>.
        </p>
      </div>
    </main>
  );
}
