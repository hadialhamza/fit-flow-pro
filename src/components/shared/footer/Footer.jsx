"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  Send,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";

const Footer = () => {
  const [currentYear, setCurrentYear] = React.useState(new Date().getFullYear());
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    setMounted(true);
  }, []);

  return (
    <footer
      className="relative h-237.5 sm:h-200 md:h-162.5 lg:h-112.5"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="fixed bottom-0 left-0 w-full h-237.5 sm:h-200 md:h-162.5 lg:h-112.5 bg-background border-t border-border/50 flex flex-col justify-end -z-10 overflow-hidden">
        {/* Decorative Dumbbell */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none z-0 hidden lg:block opacity-[0.03] dark:opacity-5">
          <Image
            src="https://cdn-icons-png.flaticon.com/512/2871/2871284.png"
            alt="Decorative Dumbbell"
            width={400}
            height={400}
            className="object-contain -rotate-15 dark:invert"
          />
        </div>

        <Container className="relative z-10 pt-20 grow">
          {/* ===== Main Grid ===== */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-14">
            {/* 1️⃣ Brand */}
            <div className="space-y-6 text-center md:text-left">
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
            </div>

            {/* 2️⃣ Platform */}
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

            {/* 3️⃣ Management */}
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

            {/* 4️⃣ Newsletter */}

            <div>
              <h4 className="flex items-center justify-center md:justify-start font-heading font-bold text-foreground mb-5 tracking-wide uppercase text-sm">
                Stay Connected
              </h4>
              <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto md:mx-0">
                Get fitness tips, feature updates, and motivation straight to
                your inbox.
              </p>

              {/* Newsletter Form rendered only after client mount to prevent extension-driven hydration errors */}
              {mounted ? (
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
              ) : (
                <div className="h-28 animate-pulse bg-zinc-100 dark:bg-zinc-800/50 rounded-xl" />
              )}
              <div className="space-y-3 max-w-xs mx-auto md:mx-0">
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
              </div>
            </div>
          </div>
        </Container>

        {/* ===== Bottom Bar ===== */}
        <div className="w-full bg-primary py-6 z-10 relative">
          <Container>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white font-normal text-center md:text-left">
              <p>
                © {currentYear} FitFlow Pro. Built for a healthier lifestyle.
              </p>

              <div className="flex items-center gap-6 justify-center">
                <Link
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </Container>
        </div>
      </div>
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
