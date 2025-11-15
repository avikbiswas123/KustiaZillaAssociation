import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'

export default function Alumni() {
  const router = useRouter()
  const [alumni, setAlumni] = useState([])
  const [loading, setLoading] = useState(true)
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const userEmail = localStorage.getItem('userEmail')
    const userName = localStorage.getItem('userName')
    const userRole = localStorage.getItem('userRole')

    if (!token || !userEmail) {
      router.push('/')
      return
    }

    setUserInfo({ name: userName, email: userEmail, role: userRole })

    // Fetch alumni data
    fetchAlumni(userEmail)
  }, [router])

  const fetchAlumni = async (email) => {
    try {
      const response = await axios.get('/api/api/alumni', {
        params: { email },
      })
      setAlumni(response.data.alumni || [])
    } catch (error) {
      console.error('Error fetching alumni:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('userRole')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Kustia Zilla Association</h1>
        <div className="user-info">
          <span>Welcome, {userInfo?.name} ({userInfo?.role})</span>
          <div className="nav-buttons">
            <Link href="/alumni-list" className="nav-link">View All Alumni</Link>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="alumni-section">
        <h2>Alumni Directory</h2>
        <p className="section-description">
          Connect with distinguished alumni from Kustia Zilla Association
        </p>

        {alumni.length === 0 ? (
          <div className="no-alumni">
            <p>No alumni data available for your account.</p>
          </div>
        ) : (
          <div className="alumni-grid">
            {alumni.map((member) => (
              <div key={member.id} className="alumni-card">
                <div className="alumni-header">
                  <h3>{member.name}</h3>
                  <span className="batch-badge">Batch {member.batch}</span>
                </div>
                <div className="alumni-details">
                  <p className="profession">
                    <strong>Profession:</strong> {member.profession}
                  </p>
                  <p className="location">
                    <strong>Location:</strong> {member.currentLocation}
                  </p>
                  <p className="email">
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${member.email}`}>{member.email}</a>
                  </p>
                  <p className="achievements">
                    <strong>Achievements:</strong> {member.achievements}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

