import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell, LegalSection } from "@/components/legal/legal-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Stoqtrade collects, uses, and protects your personal data across our courses, live sessions, community, and mobile app.",
};

const LAST_UPDATED = "31 July 2026";

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      eyebrow="Privacy Policy"
      title="Your privacy, plainly explained"
      lastUpdated={LAST_UPDATED}
      intro="This policy explains what personal data Stoqtrade Technologies Pvt. Ltd. (“Stoqtrade”, “we”, “us”) collects when you use our website, mobile app, courses, live sessions, and community, and how we use, share, and protect it."
    >
      <LegalSection id="information-we-collect" title="1. Information we collect">
        <p>We collect information in three ways:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-foreground">Information you provide</strong> — name, email address, phone
            number, and password when you create an account; billing details when you purchase a course
            (processed by our payment partner, see Section 4); messages you post in the community or discussion
            forums; and anything you send us via support or contact forms.
          </li>
          <li>
            <strong className="text-foreground">Information collected automatically</strong> — device and browser
            type, IP address, pages visited, time spent, course progress, and approximate location, gathered
            through cookies and similar technologies (see Section 3).
          </li>
          <li>
            <strong className="text-foreground">Information from third parties</strong> — if you sign in using a
            third-party account (e.g. Google), we receive your name and email address from that provider.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="how-we-use-it" title="2. How we use your information">
        <ul className="list-disc space-y-2 pl-5">
          <li>To create and maintain your account and deliver course content, certificates, and live sessions.</li>
          <li>To process payments, send invoices, and manage refunds.</li>
          <li>To personalise your learning path and show you relevant courses and market data.</li>
          <li>To send service updates, and — only with your consent — marketing emails, which you can opt out of at any time.</li>
          <li>To moderate the community and discussion forums and enforce our Terms and Conditions.</li>
          <li>To detect fraud, secure our platform, and comply with applicable law.</li>
        </ul>
      </LegalSection>

      <LegalSection id="cookies" title="3. Cookies and tracking technologies">
        <p>
          We use strictly necessary cookies to keep you signed in and remember preferences (such as light/dark
          theme), and analytics cookies to understand how the platform is used so we can improve it. We do not use
          third-party advertising cookies. You can control or disable cookies from your browser settings; doing so
          may affect parts of the site, such as staying signed in.
        </p>
      </LegalSection>

      <LegalSection id="payments" title="4. Payment processing">
        <p>
          Course and subscription payments are handled by a PCI-DSS compliant, RBI-authorised payment gateway.
          Stoqtrade does not store your full card, UPI, or net-banking credentials on our servers — the payment
          processor shares only a transaction reference and status with us.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="5. How we share information">
        <p>We do not sell your personal data. We share it only with:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Service providers who host our infrastructure, process payments, or send emails on our behalf, under confidentiality obligations.</li>
          <li>Mentors and instructors, limited to what is needed to support your learning (e.g. your name and progress in their course).</li>
          <li>Law enforcement or regulators, where required by Indian law or to protect our legal rights.</li>
          <li>A successor entity, in the event of a merger, acquisition, or sale of assets — with notice to you.</li>
        </ul>
      </LegalSection>

      <LegalSection id="security" title="6. Data security">
        <p>
          We use encryption in transit (TLS), access controls, and regular security reviews to protect your data.
          No online platform can guarantee absolute security, so please use a strong, unique password and report
          any suspected unauthorised access to your account immediately.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="7. Data retention">
        <p>
          We retain your account and transaction data for as long as your account is active, and for a further
          period as required to meet our legal, accounting, and tax obligations under Indian law. You may request
          deletion of your account at any time, as described in Section 8.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" title="8. Your rights">
        <p>
          Under the Digital Personal Data Protection Act, 2023 and applicable Indian law, you have the right to
          access, correct, or request deletion of your personal data, and to withdraw consent for marketing
          communications. To exercise any of these rights, email{" "}
          <a href="mailto:privacy@stoqtrade.com" className="text-primary underline underline-offset-2">
            privacy@stoqtrade.com
          </a>
          . We will respond within the timelines required by law.
        </p>
      </LegalSection>

      <LegalSection id="childrens-privacy" title="9. Children's privacy">
        <p>
          Stoqtrade is intended for users aged 18 and above, consistent with our course content on live financial
          markets. We do not knowingly collect personal data from anyone under 18. If you believe a minor has
          provided us data, contact us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="10. Changes to this policy">
        <p>
          We may update this policy from time to time. Material changes will be notified via email or an in-app
          notice before they take effect. The “Last updated” date at the top of this page reflects the most recent
          revision.
        </p>
      </LegalSection>

      <LegalSection id="grievance-officer" title="11. Grievance officer">
        <p>
          In accordance with the Information Technology Act, 2000 and rules made thereunder, the contact details
          of our Grievance Officer are:
        </p>
        <p className="text-foreground">
          Grievance Officer, Stoqtrade Technologies Pvt. Ltd.
          <br />
          Email:{" "}
          <a href="mailto:grievance@stoqtrade.com" className="text-primary underline underline-offset-2">
            grievance@stoqtrade.com
          </a>
          <br />
          Registered office: Bengaluru, Karnataka, India
        </p>
      </LegalSection>

      <LegalSection id="contact" title="12. Contact us">
        <p>
          Questions about this policy can be sent to{" "}
          <a href="mailto:privacy@stoqtrade.com" className="text-primary underline underline-offset-2">
            privacy@stoqtrade.com
          </a>
          . For general terms, see our{" "}
          <Link href="/terms" className="text-primary underline underline-offset-2">
            Terms and Conditions
          </Link>
          .
        </p>
      </LegalSection>
    </LegalShell>
  );
}
