import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from 'axios'

export default function Notices() {
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchNotices()
  }, [])

  const fetchNotices = async () => {
    try {
      const response = await axios.get('/api/api/notices')
      setNotices(response.data.notices || [])
    } catch (error) {
      console.error('Error fetching notices:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredNotices = notices.filter(notice => {
    if (filter === 'all') return true
    return notice.category.toLowerCase() === filter.toLowerCase()
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getPriorityClass = (priority) => {
    return `priority-${priority}`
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
        <div className="public-nav">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/advisors" className="nav-link">Advisors</Link>
          <Link href="/events" className="nav-link">Events</Link>
          <Link href="/notices" className="nav-link active">Notices</Link>
          <Link href="/alumni-list" className="nav-link">Alumni</Link>
          <Link href="/register" className="nav-link">Register</Link>
        </div>
      </div>

      <div className="public-section">
        <div className="section-header">
          <div>
            <h2>Notices</h2>
            <p className="section-description">
              Important announcements and updates from the association
            </p>
          </div>
          <div className="filter-box">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              <option value="announcement">Announcements</option>
              <option value="meeting">Meetings</option>
              <option value="scholarship">Scholarships</option>
            </select>
          </div>
        </div>

        {filteredNotices.length === 0 ? (
          <div className="no-data">
            <p>No notices available at the moment.</p>
          </div>
        ) : (
          <div className="notices-list">
            {filteredNotices.map((notice) => (
              <div key={notice.id} className={`notice-card ${getPriorityClass(notice.priority)}`}>
                <div className="notice-header">
                  <h3>{notice.title}</h3>
                  <div className="notice-meta">
                    <span className="notice-category">{notice.category}</span>
                    <span className="notice-date">{formatDate(notice.date)}</span>
                  </div>
                </div>
                <div className="notice-content">
                  <p>{notice.content}</p>
                </div>
                {notice.priority === 'high' && (
                  <div className="notice-priority-badge">High Priority</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

