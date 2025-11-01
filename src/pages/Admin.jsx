import React from 'react'
import DashboardCard from '../components/DashboardCard'
import ImpactChart from '../components/ImpactChart'

export default function Admin(){
  const impactData = [
    {name:'CO₂ saved (kg)', value: 4200},
    {name:'Artisans supported', value: 120},
    {name:'Items sold', value: 860},
  ]

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-eco-700">Admin Dashboard</h1>
          <p className="text-sm text-gray-600">Overview of impact metrics and activity.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard title="CO₂ saved" value={`4,200 kg`} />
        <DashboardCard title="Artisans supported" value={`120`} />
        <DashboardCard title="Items sold" value={`860`} />
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white p-5 rounded-2xl card-shadow">
          <h3 className="font-semibold text-eco-700">Sales & Impact</h3>
          <p className="text-sm text-gray-500 mt-1">Quick insights</p>
          <div className="mt-4">
            <ImpactChart data={impactData.map(d=>({name:d.name, value:d.value}))} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl card-shadow">
          <h3 className="font-semibold text-eco-700">Recent Contributions</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li>Handmade bag — 12 sold</li>
            <li>Wooden toy — 6 sold</li>
            <li>Organic soap — 22 sold</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
