import React from 'react'
import Container from '../../../components/ui/Container'
import Hero from './_components/Hero'
import SearchFilter from './_components/SearchFilter'
import ExerciseStock from './_components/ExerciseStock'

export default function Exercises() {
  return (
    <Container>
      <Hero />
      <SearchFilter />
      <div className="h-px my-8 bg-linear-to-r from-transparent via-cyan-500/30 to-transparent max-w-6xl mx-auto"></div>
      <ExerciseStock />
    </Container>
  )
}
