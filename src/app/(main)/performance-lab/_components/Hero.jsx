import Container from '@/components/ui/Container'
import { TrendingUp } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function Hero() {
    return (
        <section className="bg-background pt-26 md:pt-32">
            <Container>
                <div className="space-y-8 flex flex-col text-center items-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold">
                        <p className="text-foreground mb-2">
                            Train With Data.
                        </p>
                        <p className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent animate-text-gradient">
                            Improve With Precision.
                        </p>
                    </h1>

                    <p className="md:text-lg text-muted-foreground max-w-3xl">
                        Every workout, calorie, and habit is translated into actionable
                        performance insight. Track your progress with precision,
                        optimize your training with data-driven recommendations,
                        and achieve measurable results faster.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4">
                        <Link href="/dashboard" className="px-8 py-2 bg-primary text-primary-foreground rounded-xl hover:shadow-xl hover:shadow-primary/40 transition-all font-semibold flex items-center justify-center gap-2">
                            Start Tracking Smarter
                            <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link href='/' className="px-8 py-2 text-foreground border-2 border-border rounded-xl hover:bg-secondary transition-all font-medium">
                            View Demo
                        </Link>
                    </div>
                </div>
            </Container>
        </section>
    )
}