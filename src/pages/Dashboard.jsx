import React from 'react'

export default function Dashboard(){
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold">Welcome to College ERP</h3>
        <p className="text-sm text-gray-500 mt-2">Use the left menu to navigate.</p>
      </div>
      <div className="bg-white p-6 rounded shadow">
        <h4 className="font-semibold">Notifications</h4>
        <ul className="mt-4 text-sm text-gray-700">
          <li>New booking: Auditorium (pending)</li>
        </ul>
      </div>
    </div>
  )
}