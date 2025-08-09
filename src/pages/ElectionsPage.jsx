import React, { useEffect, useState } from 'react'
import { getElections, submitVote } from '../services/electionService'

export default function ElectionsPage(){
  const [elections, setElections] = useState([])
  useEffect(()=>{ getElections().then(setElections) }, [])
  const vote = async (electionId, candidateId)=>{
    await submitVote(electionId, candidateId)
    alert('Vote recorded (mock)')
  }
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold">Student Elections</h3>
      <ul className="mt-3 space-y-3">
        {elections.map(e=> (
          <li key={e.id} className="p-3 border rounded">
            <div className="font-medium">{e.title}</div>
            <div className="text-xs text-gray-500">{e.description}</div>
            <div className="mt-2 flex gap-2">
              {e.candidates.map(c=> (
                <button key={c.id} onClick={()=>vote(e.id,c.id)} className="px-3 py-1 border rounded">Vote {c.name}</button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}