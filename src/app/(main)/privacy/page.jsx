import React from "react";
import PageHeader from "../_components/PageHeader";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata = {
  title: "Privacy Policy | FitFlow Pro",
  description:
    "Learn how FitFlow Pro collects, uses, and protects your personal and fitness data.",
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

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background pb-24">
      <PageHeader
        title="Privacy Policy"
        imageSrc="/assets/page/privacy-page.svg"
        imageAlt="Privacy Policy Illustration"
      />

      <Container className="mt-16 md:mt-24 max-w-4xl">
        <SectionTitle
          tag="Privacy"
          title="Your Data, Your Privacy"
          subtitle="At FitFlow Pro, we are committed to protecting your personal information and your right to privacy. This policy explains how we handle your data."
          align="left"
          className="mb-16"
        />

        <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-4xl p-8 md:p-12 shadow-sm">
          <PolicySection title="1. Information We Collect">
            <p>
              We collect information that you provide directly to us when you
              create an account, such as your name, email address, and profile
              information.
            </p>
            <p>
              As a fitness platform, we also collect data related to your
              physical activities, including workout logs, height, weight,
              nutrition preferences, and health metrics if you choose to sync
              them from third-party devices.
            </p>
          </PolicySection>

          <PolicySection title="2. How We Use Your Data">
            <p>The information we collect is used to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Provide personalized workout and nutrition recommendations.
              </li>
              <li>
                Track your progress over time and provide detailed analytics.
              </li>
              <li>
                Enable social features like community feeds and leaderboards (if
                opted-in).
              </li>
              <li>Improve our platform’s features and user experience.</li>
              <li>
                Send you notifications about your goals, streaks, and account
                updates.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="3. Data Security">
            <p>
              We implement industry-standard security measures to protect your
              data from unauthorized access, alteration, or disclosure. All
              sensitive data is encrypted in transit and at rest.
            </p>
            <p>
              However, please remember that no method of transmission over the
              internet is 100% secure. We strive to use commercially acceptable
              means to protect your personal information.
            </p>
          </PolicySection>

          <PolicySection title="4. Sharing of Information">
            <p>
              We do NOT sell your personal or fitness data to third parties. We
              may share anonymized, aggregated data for research purposes or
              with service providers who assist in operating our platform.
            </p>
          </PolicySection>

          <PolicySection title="5. Your Rights and Choices">
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access and update your profile information at any time.</li>
              <li>Export your fitness data for your own records.</li>
              <li>
                Request the deletion of your account and all associated data.
              </li>
              <li>
                Control your notification preferences in the settings dashboard.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="6. Changes to This Policy">
            <p>
              We may update our Privacy Policy from time to time. We will notify
              you of any changes by posting the new policy on this page and
              updating the "Last Updated" date.
            </p>
          </PolicySection>

          <div className="mt-12 pt-8 border-t border-border/50 text-sm text-muted-foreground flex justify-between items-center">
            <p>Last Updated: March 31, 2026</p>
            <p>Contact: support@fitflowpro.com</p>
          </div>
        </div>
      </Container>
    </main>
  );
}
