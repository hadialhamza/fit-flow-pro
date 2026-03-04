import Container from '@/components/ui/Container'
import React from 'react'
import Hero from './_components/Hero'
import LiveMetrics from './_components/LiveMetrics'
import BodyMetrics from './_components/BodyMetrics'
import AdaptiveGoal from './_components/AdaptiveGoal'
import PerformanceTrend from './_components/PerformanceTrend'
import Habit from './_components/Habit'
import Flow from './_components/Flow'
import Comparison from './_components/Comparison'
import Milestones from './_components/Milestones'
import Summary from './_components/Summary'
import CTA from './_components/CTA'

export default function PerformanceLab() {
  return (
    <Container>
      <Hero />
      <LiveMetrics />
      <BodyMetrics />
      <AdaptiveGoal />
      <PerformanceTrend />
      <Habit />
      <Flow />
      <Comparison />
      <Milestones />
      <Summary />
      <CTA />
    </Container>
  )
}