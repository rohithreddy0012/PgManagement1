import React, {useEffect, useState} from 'react'
import AdminSetup from './AdminSetup'

export default function Welcome(){
  const [adminExists, setAdminExists] = useState(null)
  useEffect(()=>{
    fetch(import.meta.env.VITE_API_URL + '/api/setup/status/')
      .then(r=>r.json())
      .then(d=>setAdminExists(d.admin_exists))
      .catch(()=>setAdminExists(false))
  },[])
  return (
    <div className='container'>
      <h1>{import.meta.env.VITE_APP_NAME}</h1>
      <p>Welcome to the Sri Vishnu PG management portal.</p>
      {adminExists === null && <p>Checking setup...</p>}
      {adminExists === false && <AdminSetup />}
      {adminExists === true && <p>Admin account already set up. <a href='/login'>Go to login</a></p>}
    </div>
  )
}
