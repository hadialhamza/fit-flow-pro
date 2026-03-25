"use client";

import React, { useState } from 'react'
import Container from '../../../components/ui/Container'
import PageHeader from '../_components/PageHeader'
import SearchFilter from './_components/SearchFilter'
import ExerciseStock from './_components/ExerciseStock'

export default function Exercises() {

  const [exerciseCount, setExerciseCount] = useState(0);

  return (
    <main className="min-h-screen bg-background">
      <PageHeader
        title="Exercise Library"
        imageSrc="/assets/page/exercise-page.svg"
      />
      <Container className="py-8">
        <SearchFilter exerciseCount={exerciseCount} />
      <div className="h-px my-8 bg-linear-to-r from-transparent via-cyan-500/30 to-transparent max-w-6xl mx-auto"></div>
      <ExerciseStock setExerciseCount={setExerciseCount} />
      </Container>
    </main>
  )
}
