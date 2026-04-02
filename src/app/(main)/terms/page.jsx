import React from "react";
import PageHeader from "../_components/PageHeader";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata = {
  title: "Terms of Service | FitFlow Pro",
  description:
    "Read the terms and conditions for using the FitFlow Pro platform.",
};

const PolicySection = ({ title, children }) => (
  <div className="mb-12 last:mb-0">
    <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
      <span className="w-8 h-1 bg-primary rounded-full" />
      {title}
    </h2>
    <div className="space-y-4 text-muted-foreground leading-relaxed">
      {children}
    </div>
  </div>
);

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-background pb-24">
      <PageHeader
        title="Terms of Service"
        imageSrc="/assets/page/terms-page.svg"
        imageAlt="Terms of Service Illustration"
      />

      <Container className="mt-16 md:mt-24 max-w-4xl">
        <SectionTitle
          tag="Legal"
          title="Terms & Conditions"
          subtitle="Please read these terms carefully before using FitFlow Pro. By accessing or using the platform, you agree to be bound by these terms."
          align="left"
          className="mb-16"
        />

        <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-4xl p-8 md:p-12 shadow-sm">
          <PolicySection title="1. Acceptance of Terms">
            <p>
              FitFlow Pro ("the Platform") is a fitness tracking and analytics
              service. By creating an account or using the Platform, you agree
              to comply with and be bound by these Terms of Service and our
              Privacy Policy.
            </p>
            <p>
              If you do not agree with any part of these terms, you must not use
              our services.
            </p>
          </PolicySection>

          <PolicySection title="2. Health and Safety Disclaimer">
            <p className="font-bold text-foreground">
              FITFLOW PRO IS NOT A MEDICAL DEVICE AND DOES NOT PROVIDE MEDICAL
              ADVICE.
            </p>
            <p>
              The fitness tracking, analytics, and exercise recommendations
              provided are for informational and educational purposes only.
              Always consult with a qualified healthcare professional before
              beginning any new exercise or nutrition program, especially if you
              have pre-existing health conditions.
            </p>
            <p>
              You assume all risks associated with your physical activity.
              FitFlow Pro is not responsible for any injuries or health problems
              you may experience.
            </p>
          </PolicySection>

          <PolicySection title="3. User Responsibilities">
            <p>
              You are responsible for maintaining the confidentiality of your
              account credentials and for all activities that occur under your
              account.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must provide accurate and complete information.</li>
              <li>
                You must not use the Platform for any illegal or unauthorized
                purpose.
              </li>
              <li>
                You must not upload or transmit any malicious code or interfere
                with the Platform's security features.
              </li>
              <li>
                You must respect other users in the community sections of the
                Platform.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="4. Account Termination">
            <p>
              We reserve the right to suspend or terminate your account and
              access to the Platform at our sole discretion, without notice, for
              conduct that we believe violates these Terms or is harmful to
              other users or the Platform.
            </p>
            <p>
              You may also close your account at any time through the dashboard
              settings.
            </p>
          </PolicySection>

          <PolicySection title="5. Intellectual Property">
            <p>
              All content, features, and functionality of the Platform
              (excluding user-generated content) are the exclusive property of
              FitFlow Pro and its licensors and are protected by international
              copyright and trademark laws.
            </p>
          </PolicySection>

          <PolicySection title="6. Limitation of Liability">
            <p>
              To the maximum extent permitted by law, FitFlow Pro and its
              creators (Team CodeCrafters) shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages resulting
              from your use of the Platform.
            </p>
          </PolicySection>

          <PolicySection title="7. Governing Law">
            <p>
              These terms shall be governed by and construed in accordance with
              the laws of the jurisdiction in which the Team operate, without
              regard to its conflict of law provisions.
            </p>
          </PolicySection>

          <div className="mt-12 pt-8 border-t border-border/50 text-sm text-muted-foreground flex justify-between items-center">
            <p>Last Updated: March 31, 2026</p>
            <p>Contact: legal@fitflowpro.com</p>
          </div>
        </div>
      </Container>
    </main>
  );
}
