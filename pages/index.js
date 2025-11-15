import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'
import LoginForm from '../components/LoginForm'

export default function Home() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [associationInfo, setAssociationInfo] = useState(null)
  const [notices, setNotices] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token')
    const userEmail = localStorage.getItem('userEmail')
    if (token && userEmail) {
      setIsAuthenticated(true)
      router.push('/alumni-list')
    } else {
      // Fetch public data for home page
      fetchHomeData()
    }
  }, [router])

  const fetchHomeData = async () => {
    try {
      const [infoRes, noticesRes, eventsRes] = await Promise.all([
        axios.get('/api/api/association'),
        axios.get('/api/api/notices'),
        axios.get('/api/api/events')
      ])
      setAssociationInfo(infoRes.data)
      setNotices(noticesRes.data.notices?.slice(0, 3) || []) // Get latest 3 notices
      setEvents(eventsRes.data.events?.filter(e => e.status === 'upcoming').slice(0, 3) || []) // Get next 3 upcoming events
    } catch (error) {
      console.error('Error fetching home data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
    router.push('/alumni-list')
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  if (isAuthenticated) {
    return null
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Kustia Zilla Association</h1>
        <p className="subtitle">Connecting Alumni, Building Community</p>
        <div className="public-nav">
          <Link href="/" className="nav-link active">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/advisors" className="nav-link">Advisors</Link>
          <Link href="/events" className="nav-link">Events</Link>
          <Link href="/notices" className="nav-link">Notices</Link>
          <Link href="/alumni-list" className="nav-link">Alumni</Link>
          <Link href="/register" className="nav-link">Register</Link>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <>
          {/* Association Information Section */}
          {associationInfo && (
            <div className="home-section">
              <div className="home-info-card">
                <h2>Welcome to {associationInfo.name}</h2>
                <div className="home-info-content">
                  <p className="home-description">{associationInfo.description}</p>
                  <div className="home-stats">
                    <div className="stat-item">
                      <strong>Established:</strong> {associationInfo.established}
                    </div>
                    <div className="stat-item">
                      <strong>Mission:</strong> {associationInfo.mission}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Important Updates Feed */}
          <div className="home-section">
            <h2 className="section-title">Important Updates</h2>
            
            {/* Latest Notices */}
            {notices.length > 0 && (
              <div className="feed-section">
                <h3 className="feed-title">📢 Latest Notices</h3>
                <div className="feed-items">
                  {notices.map((notice) => (
                    <div key={notice.id} className={`feed-item notice-item priority-${notice.priority}`}>
                      <div className="feed-item-header">
                        <h4>{notice.title}</h4>
                        <span className="feed-date">{formatDate(notice.date)}</span>
                      </div>
                      <p className="feed-content">{notice.content}</p>
                      <Link href="/notices" className="feed-link">View All Notices →</Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Events */}
            {events.length > 0 && (
              <div className="feed-section">
                <h3 className="feed-title">📅 Upcoming Events</h3>
                <div className="feed-items">
                  {events.map((event) => (
                    <div key={event.id} className="feed-item event-item">
                      <div className="feed-item-header">
                        <h4>{event.title}</h4>
                        <span className="event-status-badge upcoming">Upcoming</span>
                      </div>
                      <p className="feed-content">{event.description}</p>
                      <div className="feed-meta">
                        <span>📆 {formatDate(event.date)}</span>
                        <span>🕐 {event.time}</span>
                        <span>📍 {event.location}</span>
                      </div>
                      <Link href="/events" className="feed-link">View All Events →</Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Login Section */}
          <div className="home-section">
            <div className="login-section-card">
              <h2>Member Login</h2>
              <LoginForm onLoginSuccess={handleLoginSuccess} />
              <div className="auth-links">
                <Link href="/register" className="register-link-button">
                  New Alumni? Register Here
                </Link>
              </div>
              <div className="demo-info">
                <h3>Demo Credentials:</h3>
                <ul>
                  <li><strong>Admin:</strong> admin@kustia.com / admin123</li>
                  <li><strong>Alumni:</strong> alumni@kustia.com / alumni123</li>
                  <li><strong>Member:</strong> member@kustia.com / member123</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

