import React from 'react'
import ContributorForm from '../components/ContributorForm'

export default function Contributor(){
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-eco-700">Contributor Submission</h1>
          <p className="text-sm text-gray-600">Upload product, add details and share the story behind it.</p>
        </div>
      </div>

      <ContributorForm />
    </section>
  )
}
