'use client'

import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function CTA() {
  return (
    <section className="py-20 px-6 relative overflow-hidden bg-background">

      {/* Background Glow Effects */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/60 border border-border rounded-full mb-8 backdrop-blur-xl">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm text-muted-foreground font-medium">
            Join 5,000+ Smart Athletes
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
          Train With Intelligence,
          <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-text-gradient">
            Not Guesswork.
          </span>
        </h2>

        <p className="md:text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Stop winging your workouts. Start building sustainable strength with
          science-backed tracking, smart analytics, and personalized insights.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link href="/register" className="px-8 py-2 bg-primary text-primary-foreground rounded-xl hover:shadow-xl hover:shadow-primary/40 transition-all font-semibold flex items-center justify-center gap-2">
            Create Free Account
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link href='/features' className="px-8 py-2 text-foreground border-2 border-border rounded-xl hover:bg-secondary transition-all font-medium">
            Explore Features
          </Link>
        </div>
      </div>
    </section>
  )
}