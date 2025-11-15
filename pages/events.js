import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from 'axios'

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/api/events')
      setEvents(response.data.events || [])
    } catch (error) {
      console.error('Error fetching events:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true
    if (filter === 'upcoming') return event.status === 'upcoming'
    if (filter === 'completed') return event.status === 'completed'
    return true
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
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
          <Link href="/events" className="nav-link active">Events</Link>
          <Link href="/notices" className="nav-link">Notices</Link>
          <Link href="/alumni-list" className="nav-link">Alumni</Link>
          <Link href="/register" className="nav-link">Register</Link>
        </div>
      </div>

      <div className="public-section">
        <div className="section-header">
          <div>
            <h2>Events</h2>
            <p className="section-description">
              Stay updated with our upcoming and past events
            </p>
          </div>
          <div className="filter-box">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="no-data">
            <p>No events available at the moment.</p>
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((event) => (
              <div key={event.id} className={`event-card ${event.status}`}>
                <div className="event-header">
                  <h3>{event.title}</h3>
                  <span className={`event-status ${event.status}`}>
                    {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
                <div className="event-type-badge">{event.type}</div>
                <p className="event-description">{event.description}</p>
                <div className="event-details">
                  <div className="event-detail-item">
                    <strong>Date:</strong> {formatDate(event.date)}
                  </div>
                  <div className="event-detail-item">
                    <strong>Time:</strong> {event.time}
                  </div>
                  <div className="event-detail-item">
                    <strong>Location:</strong> {event.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

