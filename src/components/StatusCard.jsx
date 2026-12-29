import React from 'react'

const StatusCard = ({ label, count, icon, color, bg }) => {
  return (
    <div className='bg-gray-100 w-full px-2 md:px-4 py-2 md:py-4 rounded-2xl'>
        <div className='flex justify-between'>
            <h2 className='font-light text-lg'>{label}</h2>
            <div className={`p-2 rounded-full ${bg}`}>
                <h2 className={` text-lg ${color}`}>{icon}</h2>
            </div>
        </div>
        <h1 className={`text-3xl mt-3 font-bold`}>{count}</h1>
    </div>
  )
}

export default StatusCard