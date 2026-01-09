import React, {useEffect, useState} from 'react'
export default function TenantDashboard({roomNo='101'}){
  const [mates,setMates]=useState([])
  useEffect(()=>{
    fetch(import.meta.env.VITE_API_URL + '/api/tenants/room/' + roomNo + '/')
      .then(r=>r.json())
      .then(setMates)
      .catch(console.error)
  },[roomNo])
  return (
    <div className='container'>
      <h2>Your Roommates (Room {roomNo})</h2>
      <div className='row'>
        {mates.map(m=>(
          <div key={m.id} className='card' style={{flex:1}}>
            <strong>{m.name}</strong><br/>
            {m.phone}<br/>
            Rent: {m.rent} - {m.rent_status}
          </div>
        ))}
        {mates.length===0 && <p>No roommates found.</p>}
      </div>
    </div>
  )
}
