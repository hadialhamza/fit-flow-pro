import React from "react";
import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Dumbbell,
  LineChart,
  Shield,
  ArrowRight,
  Apple,
  Target,
  Users,
  FileText,
  Award,
  Info,
  BookOpen,
  HelpCircle,
  LifeBuoy,
  Send,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import FadeInScroll from "@/components/ui/FadeInScroll";
import { cn } from "@/lib/utils";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background relative overflow-hidden border-t border-border/50 pt-20 pb-10">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        {/* ===== Main Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-14">
          {/* 1️⃣ Brand */}
          <div className="space-y-6 text-center md:text-left">
            <FadeInScroll delay={0}>
              <div className="flex justify-center md:justify-start">
                <Logo />
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto md:mx-0 mt-6">
                FitFlow Pro is a smart, data-driven fitness platform helping
                users track workouts, manage nutrition, monitor progress, and
                stay motivated through analytics and gamification.
              </p>

              <div className="flex justify-center md:justify-start items-center gap-3 pt-6">
                <SocialLink icon={Facebook} />
                <SocialLink icon={Twitter} />
                <SocialLink icon={Instagram} />
                <SocialLink icon={Linkedin} />
              </div>
            </FadeInScroll>
          </div>

          {/* 2️⃣ Platform */}
          <FadeInScroll delay={100}>
            <FooterColumn title="Platform">
              <FooterLink href="/features" icon={Dumbbell}>
                Workout Tracker
              </FooterLink>
              <FooterLink href="/nutrition" icon={Apple}>
                Nutrition Planner
              </FooterLink>
              <FooterLink href="/dashboard" icon={LineChart}>
                Progress Analytics
              </FooterLink>
              <FooterLink href="/goals" icon={Target}>
                Goals & Streaks
              </FooterLink>
            </FooterColumn>
          </FadeInScroll>

          {/* 3️⃣ Management */}
          <FadeInScroll delay={200}>
            <FooterColumn title="Management">
              <FooterLink href="/trainer" icon={Users}>
                Trainer Dashboard
              </FooterLink>
              <FooterLink href="/admin" icon={Shield}>
                Admin Panel
              </FooterLink>
              <FooterLink href="/reports" icon={FileText}>
                Weekly Reports
              </FooterLink>
              <FooterLink href="/badges" icon={Award}>
                Badges & Rewards
              </FooterLink>
            </FooterColumn>
          </FadeInScroll>

          {/* 4️⃣ Resources + Newsletter */}
          <FadeInScroll
            delay={300}
            className="space-y-10 text-center md:text-left"
          >
            {/* Resources */}
            <div>
              <h4 className="flex items-center justify-center md:justify-start font-heading font-bold text-foreground mb-5 tracking-wide uppercase text-sm">
                Resources
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <FooterLink href="/about" icon={Info}>
                  About FitFlow Pro
                </FooterLink>
                <FooterLink href="/blog" icon={BookOpen}>
                  Blog & Tips
                </FooterLink>
                <FooterLink href="/faq" icon={HelpCircle}>
                  FAQs
                </FooterLink>
                <FooterLink href="/support" icon={LifeBuoy}>
                  Support
                </FooterLink>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-heading font-bold text-foreground mb-4 tracking-wide uppercase text-sm">
                Stay Connected
              </h4>
              <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto md:mx-0">
                Get fitness tips, feature updates, and motivation straight to
                your inbox.
              </p>

              <form className="space-y-3 max-w-xs mx-auto md:mx-0">
                <InputGroup
                  type="email"
                  placeholder="you@example.com"
                  icon={<Mail className="w-4 h-4" />}
                  iconPlacement="right"
                  containerClassName="mb-3"
                />
                <Button
                  size="sm"
                  className="w-full font-bold h-11 text-sm"
                  icon={<Send className="w-4 h-4" />}
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </FadeInScroll>
        </div>

        {/* ===== Bottom Bar ===== */}
        <FadeInScroll delay={400}>
          <div className="mt-16 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground text-center md:text-left">
            <p>© {currentYear} FitFlow Pro. Built for a healthier lifestyle.</p>

            <div className="flex items-center gap-6 justify-center">
              <Link
                href="/privacy"
                className="hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </FadeInScroll>
      </Container>
    </footer>
  );
};

/* ===== Helpers ===== */

const FooterColumn = ({ title, children }) => (
  <div className="text-center md:text-left">
    <h4 className="flex items-center justify-center md:justify-start font-heading font-bold text-foreground mb-6 tracking-wide uppercase text-sm">
      {title}
    </h4>
    <ul className="space-y-4 text-sm text-muted-foreground">{children}</ul>
  </div>
);

const FooterLink = ({ href, children, icon: Icon }) => (
  <li>
    <Link
      href={href}
      className="group flex items-center gap-2 justify-center md:justify-start hover:text-primary transition-colors duration-300 w-fit md:w-auto mx-auto md:mx-0"
    >
      <ArrowRight className="w-3 h-3 text-primary/0 -ml-5 group-hover:text-primary group-hover:ml-0 transition-all duration-300" />
      {Icon && (
        <Icon className="w-4 h-4 shrink-0 transition-colors group-hover:text-primary" />
      )}
      <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
        {children}
      </span>
    </Link>
  </li>
);

const SocialLink = ({ icon: Icon }) => (
  <a
    href="#"
    target="_blank"
    rel="noreferrer"
    className="relative p-2.5 rounded-xl bg-secondary/50 border border-border/50 text-muted-foreground transition-all duration-300 hover:bg-primary/10 hover:text-primary hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/20 group overflow-hidden"
  >
    <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    <Icon className="w-4 h-4 relative z-10 drop-shadow-sm" />
  </a>
);

export default Footer;
