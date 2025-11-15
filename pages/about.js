import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from 'axios'

export default function About() {
  const [info, setInfo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAssociationInfo()
  }, [])

  const fetchAssociationInfo = async () => {
    try {
      const response = await axios.get('/api/api/association')
      setInfo(response.data)
    } catch (error) {
      console.error('Error fetching association info:', error)
    } finally {
      setLoading(false)
    }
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
          <Link href="/about" className="nav-link active">About</Link>
          <Link href="/advisors" className="nav-link">Advisors</Link>
          <Link href="/events" className="nav-link">Events</Link>
          <Link href="/notices" className="nav-link">Notices</Link>
          <Link href="/alumni-list" className="nav-link">Alumni</Link>
          <Link href="/register" className="nav-link">Register</Link>
        </div>
      </div>

      <div className="public-section">
        <div className="info-card">
          <h2>About {info?.name}</h2>
          <div className="info-item-large">
            <strong>Established:</strong> {info?.established}
          </div>
        </div>

        <div className="info-card">
          <h3>Our Mission</h3>
          <p className="info-text">{info?.mission}</p>
        </div>

        <div className="info-card">
          <h3>Our Vision</h3>
          <p className="info-text">{info?.vision}</p>
        </div>

        <div className="info-card">
          <h3>About Us</h3>
          <p className="info-text">{info?.description}</p>
        </div>

        <div className="info-card">
          <h3>Contact Information</h3>
          <div className="contact-grid">
            <div className="contact-item">
              <strong>Email:</strong>
              <a href={`mailto:${info?.contact?.email}`}>{info?.contact?.email}</a>
            </div>
            <div className="contact-item">
              <strong>Phone:</strong>
              <a href={`tel:${info?.contact?.phone}`}>{info?.contact?.phone}</a>
            </div>
            <div className="contact-item">
              <strong>Address:</strong>
              <span>{info?.contact?.address}</span>
            </div>
          </div>
        </div>

        {info?.socialMedia && (
          <div className="info-card">
            <h3>Follow Us</h3>
            <div className="social-links">
              {info.socialMedia.facebook && (
                <a href={info.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="social-link facebook">
                  Facebook
                </a>
              )}
              {info.socialMedia.twitter && (
                <a href={info.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="social-link twitter">
                  Twitter
                </a>
              )}
              {info.socialMedia.linkedin && (
                <a href={info.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

