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
} from "lucide-react";

import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/40 pt-20 pb-10">
      <Container>
        {/* ===== Main Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {/* 1️⃣ Brand */}
          <div className="space-y-4 text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              <Logo />
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
              FitFlow Pro is a smart, data-driven fitness platform helping users
              track workouts, manage nutrition, monitor progress, and stay
              motivated through analytics and gamification.
            </p>

            <div className="flex justify-center md:justify-start items-center gap-4 pt-2">
              <SocialLink icon={Facebook} />
              <SocialLink icon={Twitter} />
              <SocialLink icon={Instagram} />
              <SocialLink icon={Linkedin} />
            </div>
          </div>

          {/* 2️⃣ Platform */}
          <FooterColumn title="Platform">
            <FooterLink href="/features">
              <Dumbbell className="w-4 h-4" />
              Workout Tracker
            </FooterLink>
            <FooterLink href="/nutrition">Nutrition Planner</FooterLink>
            
            <FooterLink href="/dashboard">
              <LineChart className="w-4 h-4" />
              Progress Analytics
            </FooterLink>
            <FooterLink href="/goals">Goals & Streaks</FooterLink>
          </FooterColumn>

          {/* 3️⃣ Management */}
          <FooterColumn title="Management">
            <FooterLink href="/trainer">Trainer Dashboard</FooterLink>
            <FooterLink href="/admin">
              <Shield className="w-4 h-4" />
              Admin Panel
            </FooterLink>
            <FooterLink href="/reports">Weekly Reports</FooterLink>
            <FooterLink href="/badges">Badges & Rewards</FooterLink>
          </FooterColumn>

          {/* 4️⃣ Resources + Newsletter */}
          <div className="space-y-10 text-center md:text-left">
            {/* Resources */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-5">
                Resources
              </h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <FooterLink href="/about">About FitFlow Pro</FooterLink>
                <FooterLink href="/blog">Blog & Tips</FooterLink>
                <FooterLink href="/faq">FAQs</FooterLink>
                <FooterLink href="/support">Support</FooterLink>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">
                Stay Connected
              </h4>
              <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto md:mx-0">
                Get fitness tips, feature updates, and motivation straight to
                your inbox.
              </p>

              <form className="space-y-3 max-w-xs mx-auto md:mx-0">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className={cn(
                      "w-full rounded-xl px-4 py-2.5 text-sm",
                      "bg-secondary/30 border border-border",
                      "focus:outline-none focus:ring-2 focus:ring-primary/50",
                      "placeholder:text-muted-foreground/50",
                    )}
                  />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
                <Button size="sm" className="w-full">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* ===== Bottom Bar ===== */}
        <div className="mt-16 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground text-center md:text-left">
          <p>© {currentYear} FitFlow Pro. Built for a healthier lifestyle.</p>

          <div className="flex items-center gap-6 justify-center">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

/* ===== Helpers ===== */

const FooterColumn = ({ title, children }) => (
  <div className="text-center md:text-left">
    <h4 className="font-heading font-semibold text-foreground mb-5">
      {title}
    </h4>
    <ul className="space-y-3 text-sm text-muted-foreground">
      {children}
    </ul>
  </div>
);

const FooterLink = ({ href, children }) => (
  <li>
    <Link
      href={href}
      className="flex items-center gap-2 justify-center md:justify-start hover:text-primary transition-colors"
    >
      {children}
    </Link>
  </li>
);

const SocialLink = ({ icon: Icon }) => (
  <a
    href="#"
    target="_blank"
    rel="noreferrer"
    className="p-2 rounded-full bg-secondary/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all"
  >
    <Icon className="w-4 h-4" />
  </a>
);

export default Footer;