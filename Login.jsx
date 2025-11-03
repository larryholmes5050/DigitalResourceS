import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { saveToken } from '../auth/auth'
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [err,setErr]=useState('')
  const nav = useNavigate()
  async function handle(e){ e.preventDefault(); try{ const data = await login(email,password); if(data && data.token){ saveToken(data.token); nav('/'); } else setErr('Invalid login'); } catch(ex){ setErr(ex.message || 'Login failed') } }
  return (<div className="card"><h2>Login</h2>{err && <p style={{color:'red'}}>{err}</p>}<form onSubmit={handle}><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} /><button type="submit">Login</button></form></div>)
}
