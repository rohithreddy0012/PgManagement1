import React, {useState} from 'react'

export default function AdminSetup(){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [email,setEmail]=useState('')
  const [msg,setMsg]=useState('')
  async function submit(e){
    e.preventDefault()
    const res = await fetch(import.meta.env.VITE_API_URL + '/api/setup/create-admin/', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({username,password,email})
    })
    const data = await res.json()
    if(data.ok) setMsg('Admin created. Please log in.')
    else setMsg('Error: ' + (data.error||JSON.stringify(data)))
  }
  return (
    <div className='card'>
      <h3>Create Admin Account</h3>
      <form onSubmit={submit}>
        <label>Username</label>
        <input value={username} onChange={e=>setUsername(e.target.value)} />
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
        <label>Password</label>
        <input type='password' value={password} onChange={e=>setPassword(e.target.value)} />
        <button type='submit'>Create Admin</button>
      </form>
      <p>{msg}</p>
    </div>
  )
}
