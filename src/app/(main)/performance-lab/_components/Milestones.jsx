'use client'

import SectionTitle from '@/components/ui/SectionTitle'
import { Trophy, Lock, Unlock } from 'lucide-react'
import React from 'react'

export default function Milestones() {

  const levels = [
    {
      level: 1,
      name: 'Starter',
      icon: '🌱',
      xp: 750,
      maxXp: 1000,
      status: 'current',
      unlocked: true,
    },
    {
      level: 2,
      name: 'Consistent',
      icon: '💪',
      xp: 0,
      maxXp: 2500,
      status: 'locked',
      unlocked: false,
    },
    {
      level: 3,
      name: 'Performer',
      icon: '🔥',
      xp: 0,
      maxXp: 5000,
      status: 'locked',
      unlocked: false,
    },
    {
      level: 4,
      name: 'Elite',
      icon: '⚡',
      xp: 0,
      maxXp: 10000,
      status: 'locked',
      unlocked: false,
    }
  ]

  return (
    <section className="px-6 bg-background">
      <SectionTitle
        tag="Achievement System"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Progress Milestones"
        subtitle="Unlock new levels as you build momentum. Every workout brings you closer to your next achievement."
        align="center"
        className="mb-8"
      />

      {/* Levels Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {levels.map((level, index) => {

          const progress = (level.xp / level.maxXp) * 100

          return (
            <div
              key={index}
              className={`relative rounded-2xl border-2 border-border shadow-lg bg-secondary/60 backdrop-blur-xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl ${!level.unlocked ? 'opacity-70' : ''}`}
            >

              {/* Unlock Badge */}
              <div className="absolute top-4 right-4">
                {level.unlocked ? (
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Unlock className="w-4 h-4 text-primary" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 text-4xl">
                <span>{level.icon}</span>
              </div>

              {/* Info */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-primary">
                    Level {level.level}
                  </span>

                  {level.status === 'current' && (
                    <span className="px-2 py-0.5 bg-primary/20 border border-primary/40 rounded text-xs text-primary">
                      Current
                    </span>
                  )}
                </div>

                <h3 className={`text-xl font-heading font-bold ${level.unlocked ? 'text-foreground' : 'text-muted-foreground'} mb-1`}>
                  {level.name}
                </h3>

                <p className="text-xs text-muted-foreground">
                  {level.unlocked
                    ? `${level.xp} / ${level.maxXp} XP`
                    : `Unlock at ${level.maxXp} XP`}
                </p>
              </div>

              {/* Progress */}
              {level.unlocked && (
                <div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      {Math.round(progress)}% complete
                    </span>
                    <span className="text-accent font-medium">
                      {level.maxXp - level.xp} XP to next
                    </span>
                  </div>
                </div>
              )}

              {!level.unlocked && (
                <div className="text-center py-3">
                  <Lock className="w-6 h-6 text-muted-foreground mx-auto" />
                </div>
              )}

            </div>
          )
        })}
      </div>
    </section>
  )
}