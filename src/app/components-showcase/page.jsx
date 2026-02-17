"use client";

import React from "react";
import { toast } from "sonner";
import {
    ArrowRight,
    Mail,
    Lock,
    User,
    CheckCircle,
    AlertTriangle
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GridContainer from "@/components/ui/GridContainer";
import InputGroup from "@/components/ui/InputGroup";
import Logo from "@/components/ui/Logo";
import NavLink from "@/components/ui/NavLink";
import SectionTitle from "@/components/ui/SectionTitle";
import ToastProvider from "@/components/ui/ToastProvider";
import { Card } from "@/components/ui/Card";

export default function ComponentsShowcasePage() {
    return (
        <div className="min-h-screen py-12">
            <ToastProvider />

            <Container>
                <div className="space-y-16">
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl font-bold font-heading text-foreground">
                            UI Components Showcase
                        </h1>
                        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
                            A gallery of all reusable components available in the design system.
                            Check their behavior, states, and responsiveness here.
                        </p>
                    </div>

                    {/* Section: Buttons */}
                    <section className="space-y-6">
                        <SectionTitle
                            title="Buttons"
                            subtitle="Various button styles, sizes, and states."
                        />

                        <Card className="p-8 space-y-8">
                            {/* Variants */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold font-heading">Variants</h3>
                                <div className="flex flex-wrap gap-4 items-center">
                                    <Button variant="primary">Primary Button</Button>
                                    <Button variant="outline">Outline Button</Button>
                                    <Button variant="ghost">Ghost Button</Button>
                                    <Button variant="danger">Danger Button</Button>
                                    <Button variant="white">White Button</Button>
                                </div>
                            </div>

                            {/* Sizes */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold font-heading">Sizes</h3>
                                <div className="flex flex-wrap gap-4 items-center">
                                    <Button size="sm">Small</Button>
                                    <Button size="md">Medium</Button>
                                    <Button size="lg">Large</Button>
                                </div>
                            </div>

                            {/* States & Icons */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold font-heading">States & Icons</h3>
                                <div className="flex flex-wrap gap-4 items-center">
                                    <Button icon={ArrowRight}>With Icon</Button>
                                    <Button isLoading>Loading</Button>
                                    <Button disabled>Disabled</Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => toast.success("Action success!")}
                                    >
                                        Click for Toast
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </section>

                    {/* Section: Inputs */}
                    <section className="space-y-6">
                        <SectionTitle
                            title="Input Groups"
                            subtitle="Form inputs with labels, icons, and validation states."
                        />

                        <GridContainer cols={2} gap={8}>
                            <Card className="p-6 space-y-4">
                                <h3 className="text-lg font-semibold font-heading mb-4">Focus & Icons</h3>
                                <InputGroup
                                    label="Email Address"
                                    placeholder="name@example.com"
                                    icon={Mail}
                                />
                                <InputGroup
                                    label="Full Name"
                                    placeholder="John Doe"
                                    icon={User}
                                />
                            </Card>

                            <Card className="p-6 space-y-4">
                                <h3 className="text-lg font-semibold font-heading mb-4">Password & Errors</h3>
                                <InputGroup
                                    label="Password"
                                    type="password"
                                    placeholder="••••••••"
                                    icon={Lock}
                                />
                                <InputGroup
                                    label="Error State"
                                    placeholder="Invalid input..."
                                    error="This field is required"
                                    icon={AlertTriangle}
                                />
                            </Card>
                        </GridContainer>
                    </section>

                    {/* Section: Branding & Navigation */}
                    <section className="space-y-6">
                        <SectionTitle
                            title="Branding & Navigation"
                            subtitle="Logo variants and navigation links."
                        />

                        <GridContainer cols={2} gap={8}>
                            <Card className="p-8 flex items-center justify-center bg-white dark:bg-black">
                                <div className="space-y-2 text-center">
                                    <p className="text-sm text-muted-foreground mb-4">Default Logo</p>
                                    <Logo />
                                </div>
                            </Card>

                            <Card className="p-8 flex items-center justify-center bg-slate-900 text-white">
                                <div className="space-y-2 text-center">
                                    <p className="text-sm text-slate-400 mb-4">Inverted Variant</p>
                                    <Logo variant="inverted" />
                                </div>
                            </Card>
                        </GridContainer>

                        <Card className="p-6">
                            <h3 className="text-lg font-semibold font-heading mb-4">Nav Links</h3>
                            <nav className="flex gap-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                                <NavLink href="#" isActive>Active Link</NavLink>
                                <NavLink href="#">Inactive Link</NavLink>
                                <NavLink href="#">Dashboard</NavLink>
                                <NavLink href="#">Settings</NavLink>
                            </nav>
                        </Card>
                    </section>

                    {/* Section: Cards & Layout */}
                    <section className="space-y-6">
                        <SectionTitle
                            title="Cards & Layout"
                            subtitle="Demonstration of the GridContainer and Card components."
                        />

                        <GridContainer cols={3} gap={4}>
                            <Card className="p-6 hover:shadow-lg transition-shadow">
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Feature One</h4>
                                <p className="text-sm text-muted-foreground">
                                    Cards automatically adapt to dark mode and have subtle borders.
                                </p>
                            </Card>

                            <Card className="p-6 hover:shadow-lg transition-shadow">
                                <div className="h-10 w-10 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                                    <AlertTriangle className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Feature Two</h4>
                                <p className="text-sm text-muted-foreground">
                                    GridContainer handles responsive column layouts effortlessly.
                                </p>
                            </Card>

                            <Card className="p-6 hover:shadow-lg transition-shadow">
                                <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4 text-blue-600 dark:text-blue-300">
                                    <User className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-lg mb-2">Feature Three</h4>
                                <p className="text-sm text-muted-foreground">
                                    Consistent padding and rounded corners across the app.
                                </p>
                            </Card>
                        </GridContainer>
                    </section>

                </div>
            </Container>
        </div>
    );
}
