import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'

export default function AlumniProfile() {
  const router = useRouter()
  const { id } = router.query
  const [alumni, setAlumni] = useState(null)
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

    // Fetch alumni profile if ID is available
    if (id) {
      fetchAlumniProfile(id)
    }
  }, [id, router])

  const fetchAlumniProfile = async (alumniId) => {
    try {
      const response = await axios.get(`/api/api/alumni/${alumniId}`)
      setAlumni(response.data)
    } catch (error) {
      console.error('Error fetching alumni profile:', error)
      if (error.response?.status === 404) {
        router.push('/alumni-list')
      }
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
        <div className="loading">Loading profile...</div>
      </div>
    )
  }

  if (!alumni) {
    return (
      <div className="container">
        <div className="no-alumni">
          <p>Alumni profile not found.</p>
          <Link href="/alumni-list" className="register-button">
            Back to Alumni List
          </Link>
        </div>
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
            <Link href="/alumni-list" className="nav-link">Alumni Directory</Link>
            <Link href="/alumni" className="nav-link">My View</Link>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <Link href="/alumni-list" className="back-link">← Back to Alumni List</Link>
        
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-name-section">
              <h2>{alumni.name}</h2>
              <span className="batch-badge-large">Batch {alumni.batch}</span>
            </div>
            {alumni.registeredAt && (
              <div className="registered-date">
                Member since {new Date(alumni.registeredAt).toLocaleDateString()}
              </div>
            )}
          </div>

          <div className="profile-content">
            <div className="profile-section-item">
              <h3>Contact Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <strong>Email:</strong>
                  <a href={`mailto:${alumni.email}`}>{alumni.email}</a>
                </div>
                {alumni.phone && (
                  <div className="info-item">
                    <strong>Phone:</strong>
                    <a href={`tel:${alumni.phone}`}>{alumni.phone}</a>
                  </div>
                )}
                <div className="info-item">
                  <strong>Location:</strong>
                  <span>{alumni.currentLocation}</span>
                </div>
              </div>
            </div>

            <div className="profile-section-item">
              <h3>Professional Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <strong>Profession:</strong>
                  <span>{alumni.profession}</span>
                </div>
                <div className="info-item">
                  <strong>Batch:</strong>
                  <span>{alumni.batch}</span>
                </div>
              </div>
            </div>

            {alumni.bio && (
              <div className="profile-section-item">
                <h3>About</h3>
                <p className="bio-text">{alumni.bio}</p>
              </div>
            )}

            {alumni.achievements && (
              <div className="profile-section-item">
                <h3>Achievements</h3>
                <p className="achievements-text">{alumni.achievements}</p>
              </div>
            )}

            {(alumni.linkedin || alumni.website) && (
              <div className="profile-section-item">
                <h3>Links</h3>
                <div className="links-section">
                  {alumni.linkedin && (
                    <a 
                      href={alumni.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="profile-link linkedin"
                    >
                      LinkedIn Profile
                    </a>
                  )}
                  {alumni.website && (
                    <a 
                      href={alumni.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="profile-link website"
                    >
                      Personal Website
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

