import React from 'react'
import DashboardCard from '../components/DashboardCard'
import ProgressBar from '../components/ProgressBar'

export default function Loyalty(){
  const user = {points: 1240, levelProgress: 68}
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-eco-700">Loyalty Rewards</h1>
          <p className="text-sm text-gray-600">Track points, redeem rewards, and see progress.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard title="Points" value={`${user.points} pts`} />
        <DashboardCard title="Membership" value="Gold Member">
          <div className="mt-2">
            <ProgressBar value={user.levelProgress} />
            <div className="text-xs mt-2 text-gray-500">Level progress: {user.levelProgress}%</div>
          </div>
        </DashboardCard>
        <DashboardCard title="Redeem Options" value="View Catalog">
          <div className="mt-2 text-sm text-gray-600">Use your points to redeem eco-friendly rewards.</div>
        </DashboardCard>
      </div>

      <div className="mt-6 bg-white p-5 rounded-2xl card-shadow">
        <h2 className="font-semibold text-eco-700">Redeemable Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {[1,2,3].map(i=> (
            <div key={i} className="p-4 border rounded-lg">
              <div className="h-36 bg-gray-50 rounded flex items-center justify-center">Item image</div>
              <div className="mt-2 font-medium">Eco Mug</div>
              <div className="text-sm text-gray-500">500 pts</div>
              <button className="mt-3 px-3 py-1 bg-eco-500 text-white rounded">Redeem</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
