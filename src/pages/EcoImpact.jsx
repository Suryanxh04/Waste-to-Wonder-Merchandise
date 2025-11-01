import React from 'react'
import DashboardCard from '../components/DashboardCard'
import ImpactChart from '../components/ImpactChart'

export default function EcoImpact(){
  const data = [
    {name:'Recycled Plastics', value: 450},
    {name:'Upcycled Fabric', value: 300},
    {name:'Compost', value: 150},
    {name:'Other', value: 100},
  ]

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-eco-700">Eco Impact Tracker</h1>
        <p className="text-sm text-gray-600">Public visual of waste recycled & resources saved.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white p-5 rounded-2xl card-shadow">
          <ImpactChart data={data} />
        </div>

        <div className="bg-white p-5 rounded-2xl card-shadow">
          <h3 className="font-semibold text-eco-700">Totals</h3>
          <div className="mt-3 space-y-3">
            <div className="flex justify-between"><div>Waste recycled</div><div className="font-semibold">1000 kg</div></div>
            <div className="flex justify-between"><div>CO₂ saved</div><div className="font-semibold">4200 kg</div></div>
            <div className="flex justify-between"><div>Artisans supported</div><div className="font-semibold">120</div></div>
          </div>
        </div>
      </div>
    </section>
  )
}
