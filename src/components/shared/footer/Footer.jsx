import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-background border-t border-border/40 pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* 1. Brand Section */}
                    <div className="space-y-4">
                        <Logo />
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                            Empowering your fitness journey with advanced tracking, personalized
                            insights, and a supportive community.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialLink href="#" icon={Facebook} />
                            <SocialLink href="#" icon={Twitter} />
                            <SocialLink href="#" icon={Instagram} />
                            <SocialLink href="#" icon={Linkedin} />
                        </div>
                    </div>

                    {/* 2. Product Links */}
                    <div>
                        <h4 className="font-heading font-semibold text-foreground mb-6">
                            Product
                        </h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <FooterLink href="/features">Features</FooterLink>
                            <FooterLink href="/pricing">Pricing</FooterLink>
                            <FooterLink href="/testimonials">Testimonials</FooterLink>
                            <FooterLink href="/integration">Integrations</FooterLink>
                        </ul>
                    </div>

                    {/* 3. Company & Legal */}
                    <div>
                        <h4 className="font-heading font-semibold text-foreground mb-6">
                            Company
                        </h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <FooterLink href="/about">About Us</FooterLink>
                            <FooterLink href="/careers">Careers</FooterLink>
                            <FooterLink href="/blog">Blog</FooterLink>
                            <FooterLink href="/privacy">Privacy Policy</FooterLink>
                            <FooterLink href="/terms">Terms of Service</FooterLink>
                        </ul>
                    </div>

                    {/* 4. Newsletter */}
                    <div>
                        <h4 className="font-heading font-semibold text-foreground mb-6">
                            Stay Updated
                        </h4>
                        <p className="text-sm text-muted-foreground mb-4">
                            Subscribe to our newsletter for the latest updates and fitness tips.
                        </p>
                        <form className="space-y-3">
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50"
                                />
                                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            </div>
                            <Button size="sm" className="w-full">
                                Subscribe
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                    <p>&copy; {currentYear} FitFlow Pro. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link
                            href="/privacy"
                            className="hover:text-primary transition-colors"
                        >
                            Privacy
                        </Link>
                        <Link href="/terms" className="hover:text-primary transition-colors">
                            Terms
                        </Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

// --- Helper Components ---

const SocialLink = ({ href, icon: Icon }) => (
    <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="p-2 rounded-full bg-secondary/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-300"
    >
        <Icon className="w-4 h-4" />
    </a>
);

const FooterLink = ({ href, children }) => (
    <li>
        <Link
            href={href}
            className="hover:text-primary transition-colors duration-200 block"
        >
            {children}
        </Link>
    </li>
);

export default Footer;
