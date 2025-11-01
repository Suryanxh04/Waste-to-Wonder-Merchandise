import React from 'react'

export default function ProgressBar({value=0}){
  return (
    <div className="w-full bg-gray-100 rounded-full h-3">
      <div className="h-3 rounded-full" style={{width:`${Math.min(100,value)}%`, backgroundColor: '#3aa84b'}}></div>
    </div>
  )
}
