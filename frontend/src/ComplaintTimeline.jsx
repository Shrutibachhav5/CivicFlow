import { useState } from 'react'

const translations = {
  en: {
    view: 'View Timeline',
    hide: 'Hide Timeline',
    loading: 'Loading complaint history...',
    error: 'Could not load complaint history. Please try again.',
    submitted: 'Complaint submitted',
    assigned: 'Department and officer assigned',
    statusChanged: 'Complaint status updated',
    department: 'Department',
    officer: 'Assigned officer',
    actor: 'Updated by',
    note: 'Note',
    previous: 'Previous status',
    current: 'New status',
    citizen: 'Citizen',
    admin: 'Administrator',
    officerRole: 'Officer'
  },
  mr: {
    view: 'तक्रारीचा इतिहास पहा',
    hide: 'इतिहास लपवा',
    loading: 'तक्रारीचा इतिहास लोड होत आहे...',
    error: 'तक्रारीचा इतिहास लोड करता आला नाही. पुन्हा प्रयत्न करा.',
    submitted: 'तक्रार नोंदवली',
    assigned: 'विभाग आणि अधिकारी नियुक्त केले',
    statusChanged: 'तक्रारीची स्थिती बदलली',
    department: 'विभाग',
    officer: 'नियुक्त अधिकारी',
    actor: 'बदल करणारे',
    note: 'नोंद',
    previous: 'मागील स्थिती',
    current: 'नवीन स्थिती',
    citizen: 'नागरिक',
    admin: 'प्रशासक',
    officerRole: 'अधिकारी'
  },
  hi: {
    view: 'शिकायत का इतिहास देखें',
    hide: 'इतिहास छिपाएँ',
    loading: 'शिकायत का इतिहास लोड हो रहा है...',
    error: 'शिकायत का इतिहास लोड नहीं हो सका। कृपया पुनः प्रयास करें।',
    submitted: 'शिकायत दर्ज की गई',
    assigned: 'विभाग और अधिकारी नियुक्त किए गए',
    statusChanged: 'शिकायत की स्थिति बदली गई',
    department: 'विभाग',
    officer: 'नियुक्त अधिकारी',
    actor: 'बदलाव करने वाले',
    note: 'टिप्पणी',
    previous: 'पिछली स्थिति',
    current: 'नई स्थिति',
    citizen: 'नागरिक',
    admin: 'प्रशासक',
    officerRole: 'अधिकारी'
  }
}

function ComplaintTimeline({ complaintId, api, language, statusLabel }) {
  const [open, setOpen] = useState(false)
  const [activities, setActivities] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const t = translations[language] || translations.en

  async function toggleTimeline() {
    if (open) {
      setOpen(false)
      return
    }

    setOpen(true)

    if (activities !== null) return

    setLoading(true)
    setError('')

    try {
      const { response, data } = await api(
        `/api/citizen/complaints/${complaintId}/history`
      )

      if (!response.ok || !Array.isArray(data)) {
        throw new Error('Unable to load history')
      }

      setActivities(data)
    } catch (e) {
      console.error('Complaint timeline:', e)
      setError(t.error)
    } finally {
      setLoading(false)
    }
  }

  function activityTitle(type) {
    if (type === 'SUBMITTED') return t.submitted
    if (type === 'ASSIGNED') return t.assigned
    if (type === 'STATUS_CHANGED') return t.statusChanged
    return type
  }

  function roleLabel(role) {
    if (role === 'CITIZEN') return t.citizen
    if (role === 'ADMIN') return t.admin
    if (role === 'OFFICER') return t.officerRole
    return role || ''
  }

  function formatDate(value) {
    if (!value) return ''

    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''

    const locale =
      language === 'mr' ? 'mr-IN' :
      language === 'hi' ? 'hi-IN' : 'en-IN'

    return date.toLocaleString(locale, {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
  }

  return (
    <div className="complaint-timeline-section">
      <button
        type="button"
        className="timeline-toggle-btn"
        onClick={toggleTimeline}
      >
        {open ? t.hide : t.view}
      </button>

      {open && (
        <div className="complaint-timeline">
          {loading && <p className="timeline-message">{t.loading}</p>}

          {error && (
            <div className="timeline-error">
              <p>{error}</p>
              <button type="button" onClick={() => {
                setActivities(null)
                toggleTimeline()
              }}>
                {t.view}
              </button>
            </div>
          )}

          {!loading && !error && activities && activities.length === 0 && (
            <p className="timeline-message">{t.loading}</p>
          )}

          {!loading && activities && activities.length > 0 && (
            <div className="timeline-list">
              {activities.map(activity => (
                <div className="timeline-item" key={activity.id}>
                  <div className="timeline-marker" />

                  <div className="timeline-content">
                    <strong>{activityTitle(activity.activityType)}</strong>

                    <time>{formatDate(activity.createdAt)}</time>

                    {activity.previousStatus &&
                      activity.previousStatus !== activity.newStatus && (
                        <p>
                          {t.previous}: {statusLabel(activity.previousStatus)}
                        </p>
                      )}

                    {activity.newStatus && (
                      <p>
                        {t.current}: {statusLabel(activity.newStatus)}
                      </p>
                    )}

                    {activity.departmentName && (
                      <p>
                        <strong>{t.department}:</strong>{' '}
                        {activity.departmentName}
                      </p>
                    )}

                    {activity.officerName && (
                      <p>
                        <strong>{t.officer}:</strong>{' '}
                        {activity.officerName}
                      </p>
                    )}

                    {activity.actorName && (
                      <p>
                        <strong>{t.actor}:</strong>{' '}
                        {activity.actorName}
                        {activity.actorRole
                          ? ` (${roleLabel(activity.actorRole)})`
                          : ''}
                      </p>
                    )}

                    {activity.note && (
                      <p className="timeline-note">
                        {t.note}: {activity.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ComplaintTimeline