import React from "react";
import PageHeader from "../_components/PageHeader";
import Container from "@/components/ui/Container";
import TeamMembers from "./_components/TeamMembers";

export const metadata = {
  title: "Meet The Team | FitFlow Pro",
  description: "Meet the passionate developers and creators behind FitFlow Pro - Team CodeCrafters.",
};

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-background pb-20 overflow-hidden">
      <PageHeader
        title="Meet Team CodeCrafters"
        imageSrc="/assets/page/contactus-page.svg"
        imageAlt="Team CodeCrafters Showcase"
      />
      
      <Container className="mt-16 md:mt-24">
        <TeamMembers />
      </Container>
    </main>
  );
}
