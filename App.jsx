import React from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import AccountSettings from './pages/AccountSettings.jsx'
import AdminApprovals from './pages/AdminApprovals.jsx'
import UploadProof from './pages/UploadProof.jsx'
import { isAuthenticated } from './auth/auth.js'

const Protected = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <header className="nav">
        <h1>Digital Resource Limited</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/upload-proof">Upload Proof</Link>
          <Link to="/account-settings">Account Settings</Link>
          <Link to="/admin-approvals">Admin Approvals</Link>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/upload-proof" element={<Protected><UploadProof /></Protected>} />
          <Route path="/account-settings" element={<Protected><AccountSettings /></Protected>} />
          <Route path="/admin-approvals" element={<Protected><AdminApprovals /></Protected>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
