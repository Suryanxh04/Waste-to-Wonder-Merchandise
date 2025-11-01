import React from 'react'

export default function DashboardCard({title, value, children}){
  return (
    <div className="bg-white rounded-2xl p-5 w-full card-shadow">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 text-2xl font-bold text-eco-700">{value}</div>
      {children && <div className="mt-3">{children}</div>}
    </div>
  )
}
