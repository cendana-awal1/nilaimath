import React, { useState } from 'react'
import { supabase } from '../supabaseConfig'
import { LogOut, Home, Users, FileText, Menu, X } from 'lucide-react'
import DataSiswa from './DataSiswa'
import InputNilai from './InputNilai'
import './Dashboard.css'

interface DashboardProps {
  user: { email?: string }
  onLogout: () => void
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('siswa')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      onLogout()
    }
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <span className="logo-icon">📊</span>
            <span>NilaiMath</span>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <button
              className={`nav-btn ${activeTab === 'siswa' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('siswa')
                setMobileMenuOpen(false)
              }}
            >
              <Users size={18} />
              <span>Data Siswa</span>
            </button>
            <button
              className={`nav-btn ${activeTab === 'nilai' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('nilai')
                setMobileMenuOpen(false)
              }}
            >
              <FileText size={18} />
              <span>Input Nilai</span>
            </button>
          </div>

          <div className="navbar-user">
            <span className="user-email">{user.email || 'User'}</span>
            <button className="btn-logout" onClick={handleLogout} title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        {activeTab === 'siswa' && <DataSiswa />}
        {activeTab === 'nilai' && <InputNilai />}
      </div>
    </div>
  )
}
