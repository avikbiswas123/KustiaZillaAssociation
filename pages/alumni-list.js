import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'

export default function AlumniList() {
  const router = useRouter()
  const [alumni, setAlumni] = useState([])
  const [loading, setLoading] = useState(true)
  const [userInfo, setUserInfo] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBatch, setFilterBatch] = useState('')

  useEffect(() => {
    // Check if user is logged in (optional - page is now public)
    const token = localStorage.getItem('token')
    const userEmail = localStorage.getItem('userEmail')
    const userName = localStorage.getItem('userName')
    const userRole = localStorage.getItem('userRole')

    if (token && userEmail) {
      setUserInfo({ name: userName, email: userEmail, role: userRole })
    }

    // Fetch alumni data (public access)
    fetchAlumni()

    // Set up polling for real-time updates (every 5 seconds)
    const interval = setInterval(fetchAlumni, 5000)

    return () => clearInterval(interval)
  }, [router])

  const fetchAlumni = async () => {
    try {
      const response = await axios.get('/api/api/alumni')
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
    setUserInfo(null)
    // Stay on the page after logout (it's public)
  }

  // Filter alumni based on search and batch
  const filteredAlumni = alumni.filter((member) => {
    const matchesSearch = 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.currentLocation.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesBatch = filterBatch === '' || member.batch === filterBatch
    
    return matchesSearch && matchesBatch
  })

  // Get unique batches for filter
  const uniqueBatches = [...new Set(alumni.map(m => m.batch))].sort()

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading alumni directory...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Kustia Zilla Association</h1>
        <div className="public-nav">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/advisors" className="nav-link">Advisors</Link>
          <Link href="/events" className="nav-link">Events</Link>
          <Link href="/notices" className="nav-link">Notices</Link>
          <Link href="/alumni-list" className="nav-link active">Alumni</Link>
          <Link href="/register" className="nav-link">Register</Link>
        </div>
        {userInfo && (
          <div className="user-info">
            <span>Welcome, {userInfo.name} ({userInfo.role})</span>
            <div className="nav-buttons">
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="alumni-section">
        <div className="section-header">
          <div>
            <h2>Alumni Directory</h2>
            <p className="section-description">
              Connect with {alumni.length} registered alumni members
            </p>
          </div>
          <Link href="/register" className="register-button">
            + Register New Alumni
          </Link>
        </div>

        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, profession, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-box">
            <select
              value={filterBatch}
              onChange={(e) => setFilterBatch(e.target.value)}
              className="filter-select"
            >
              <option value="">All Batches</option>
              {uniqueBatches.map((batch) => (
                <option key={batch} value={batch}>
                  Batch {batch}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredAlumni.length === 0 ? (
          <div className="no-alumni">
            <p>
              {alumni.length === 0 
                ? 'No alumni registered yet. Be the first to register!'
                : 'No alumni found matching your search criteria.'}
            </p>
            {alumni.length === 0 && (
              <Link href="/register" className="register-button">
                Register Now
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="results-count">
              Showing {filteredAlumni.length} of {alumni.length} alumni
            </div>
            <div className="alumni-grid">
              {filteredAlumni.map((member) => (
                <Link 
                  key={member.id} 
                  href={`/alumni-profile/${member.id}`}
                  className="alumni-card-link"
                >
                  <div className="alumni-card">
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
                      {member.achievements && (
                        <p className="achievements-preview">
                          {member.achievements.substring(0, 100)}
                          {member.achievements.length > 100 ? '...' : ''}
                        </p>
                      )}
                    </div>
                    <div className="view-profile">View Full Profile →</div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

