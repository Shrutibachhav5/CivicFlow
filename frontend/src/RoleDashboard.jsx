
import { useEffect, useState } from 'react'

const API = 'http://localhost:8080'

const STATUSES = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'IN_PROGRESS',
  'RESOLVED',
  'REJECTED'
]

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers
    }
  })

  let data = null

  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || `Request failed (${response.status})`
    )
  }

  return data
}

function statusClass(status) {
  if (status === 'RESOLVED') return 'resolved'
  if (status === 'REJECTED') return 'rejected'
  if (status === 'IN_PROGRESS' || status === 'UNDER_REVIEW') return 'progress'
  return 'pending'
}

function RoleDashboard({ user, onLogout }) {
  const isAdmin = user.role === 'ADMIN'

  const [complaints, setComplaints] = useState([])
  const [officers, setOfficers] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [assignments, setAssignments] = useState({})

  const [officerForm, setOfficerForm] = useState({
    fullName: '',
    email: '',
    password: ''
  })

  async function loadData() {
    setLoading(true)
    setError('')

    try {
      if (isAdmin) {
        const [complaintData, officerData, departmentData] =
          await Promise.all([
            request('/api/admin/complaints'),
            request('/api/admin/officers'),
            request('/api/admin/departments')
          ])

        setComplaints(Array.isArray(complaintData) ? complaintData : [])
        setOfficers(Array.isArray(officerData) ? officerData : [])
        setDepartments(Array.isArray(departmentData) ? departmentData : [])
      } else {
        const complaintData = await request('/api/officer/complaints')
        setComplaints(Array.isArray(complaintData) ? complaintData : [])
      }
    } catch (e) {
      setError(e.message || 'Could not load dashboard data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [isAdmin])

  async function assignComplaint(complaintId) {
    const selected = assignments[complaintId] || {}

    if (!selected.departmentId || !selected.officerId) {
      setError('Please select both a department and an officer.')
      return
    }

    setBusyId(complaintId)
    setError('')
    setMessage('')

    try {
      await request(`/api/admin/complaints/${complaintId}/assign`, {
        method: 'PUT',
        body: JSON.stringify({
          departmentId: Number(selected.departmentId),
          officerId: Number(selected.officerId)
        })
      })

      setMessage(`Complaint #${complaintId} assigned successfully.`)
      await loadData()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusyId(null)
    }
  }

  async function updateStatus(complaintId, status) {
    setBusyId(complaintId)
    setError('')
    setMessage('')

    try {
      await request(`/api/officer/complaints/${complaintId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      })

      setMessage(`Complaint #${complaintId} status updated.`)
      await loadData()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusyId(null)
    }
  }

  async function createOfficer(event) {
    event.preventDefault()

    setBusyId('new-officer')
    setError('')
    setMessage('')

    try {
      await request('/api/admin/officers', {
        method: 'POST',
        body: JSON.stringify(officerForm)
      })

      setOfficerForm({
        fullName: '',
        email: '',
        password: ''
      })

      setMessage('Officer account created successfully.')
      await loadData()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusyId(null)
    }
  }

  const total = complaints.length

  const resolved = complaints.filter(
    complaint => complaint.status === 'RESOLVED'
  ).length

  const pending = complaints.filter(
    complaint =>
      complaint.status !== 'RESOLVED' &&
      complaint.status !== 'REJECTED'
  ).length

  const unassigned = isAdmin
    ? complaints.filter(complaint => !complaint.officerId).length
    : 0

  return (
    <div className="role-dashboard">

      <style>{`
        .role-dashboard {
          min-height: 100vh;
          background: #f4f7fc;
          color: #17233b;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .role-topbar {
          background: white;
          min-height: 76px;
          padding: 14px 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #e5eaf2;
          gap: 20px;
        }

        .role-brand, .role-user {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #4169e1;
          color: white;
          display: grid;
          place-items: center;
          font-size: 20px;
          font-weight: 800;
        }

        .role-tag {
          background: #e8edff;
          color: #3456c0;
          border-radius: 20px;
          padding: 5px 10px;
          font-size: 11px;
          font-weight: 800;
        }

        .role-main {
          width: min(1200px, 92%);
          margin: 40px auto;
        }

        .role-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 25px;
        }

        .tagline {
          color: #4169e1;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .role-heading h1 {
          font-size: 30px;
          margin: 14px 0;
        }

        .role-heading p, .role-panel-heading p {
          color: #64748b;
          line-height: 1.6;
        }

        .role-dashboard button {
          cursor: pointer;
          border: none;
          border-radius: 9px;
          padding: 12px 18px;
          font-size: 14px;
          font-weight: 700;
          transition: 0.2s;
        }

        .primary-btn, .secondary-btn, .login-btn {
          background: #4169e1;
          color: white;
        }

        .role-dashboard button:hover {
          filter: brightness(0.94);
        }

        .role-dashboard button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .role-stats {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
          margin: 25px 0;
        }

        .role-stat {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          box-shadow: 0 4px 15px rgba(20,40,80,0.04);
        }

        .role-stat span {
          color: #64748b;
          font-size: 13px;
          font-weight: 600;
        }

        .role-stat strong {
          font-size: 30px;
          color: #17233b;
        }

        .role-panel {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 16px;
          padding: 26px;
          margin: 24px 0;
          box-shadow: 0 4px 18px rgba(20,40,80,0.04);
        }

        .role-panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .role-panel h2 {
          font-size: 21px;
          margin-bottom: 8px;
        }

        .officer-create-form {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
          gap: 12px;
          margin: 20px 0 25px;
        }

        .role-dashboard input,
        .role-dashboard select {
          width: 100%;
          min-width: 0;
          padding: 13px;
          border: 1px solid #dce3ee;
          border-radius: 8px;
          background: white;
          color: #17233b;
          font-size: 14px;
        }

        .subheading {
          font-size: 16px;
          margin: 15px 0;
        }

        .officer-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .officer-item {
          display: flex;
          align-items: center;
          gap: 15px;
          border: 1px solid #e5eaf2;
          padding: 14px;
          border-radius: 10px;
        }

        .officer-avatar {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #e8edff;
          color: #4169e1;
          font-weight: 800;
        }

        .officer-details {
          display: flex;
          flex-direction: column;
          gap: 5px;
          flex: 1;
          min-width: 0;
        }

        .officer-details span {
          color: #64748b;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .count-label, .muted {
          color: #64748b;
          font-size: 13px;
        }

        .role-complaint-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .role-complaint {
          border: 1px solid #e5eaf2;
          border-radius: 13px;
          padding: 22px;
          background: white;
        }

        .role-complaint-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
        }

        .complaint-id {
          color: #4169e1;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .role-complaint h3 {
          margin: 8px 0;
          font-size: 17px;
        }

        .role-description {
          color: #64748b;
          line-height: 1.7;
          margin: 12px 0;
        }

        .status {
          border-radius: 20px;
          padding: 6px 11px;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
        }

        .status.pending {
          background: #fff4d8;
          color: #956300;
        }

        .status.progress {
          background: #e8efff;
          color: #3456c0;
        }

        .status.resolved {
          background: #e5f7eb;
          color: #16733c;
        }

        .status.rejected {
          background: #ffe8e8;
          color: #bd3030;
        }

        .complaint-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 22px;
          margin: 17px 0;
        }

        .complaint-meta span {
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
        }

        .complaint-meta strong {
          color: #17233b;
        }

        .assignment-controls {
          display: grid;
          grid-template-columns: 1fr 1fr auto;
          gap: 12px;
          align-items: center;
          margin-top: 18px;
        }

        .officer-status-control {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: 18px;
        }

        .officer-status-control label {
          font-weight: 700;
          font-size: 13px;
        }

        .officer-status-control select {
          max-width: 260px;
        }

        .role-message {
          padding: 13px 16px;
          border-radius: 9px;
          margin: 15px 0;
        }

        .error-message {
          background: #fff0f0;
          color: #c62828;
        }

        .success-message {
          background: #eaf8ef;
          color: #16733c;
        }

        .role-loading {
          padding: 50px;
          text-align: center;
          color: #64748b;
        }

        .role-dashboard footer {
          text-align: center;
          padding: 30px 15px;
          color: #64748b;
          font-size: 13px;
        }

        .role-dashboard footer strong {
          color: #17233b;
          font-size: 16px;
        }

        @media (max-width: 950px) {
          .role-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .officer-create-form {
            grid-template-columns: 1fr 1fr;
          }

          .assignment-controls {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .role-topbar, .role-heading {
            flex-direction: column;
            align-items: flex-start;
          }

          .role-stats {
            grid-template-columns: 1fr 1fr;
          }

          .officer-create-form,
          .assignment-controls {
            grid-template-columns: 1fr;
          }

          .role-panel {
            padding: 17px;
          }

          .role-complaint {
            padding: 16px;
          }

          .complaint-meta {
            flex-direction: column;
            gap: 8px;
          }

          .officer-status-control {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <header className="role-topbar">
        <div className="role-brand">
          <span className="logo-icon">C</span>
          <strong>CivicFlow</strong>
          <span className="role-tag">
            {isAdmin ? 'ADMIN' : 'OFFICER'}
          </span>
        </div>

        <div className="role-user">
          <span>{user.fullName}</span>
          <button className="login-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="role-main">
        <div className="role-heading">
          <div>
            <span className="tagline">
              {isAdmin ? 'ADMINISTRATION CENTER' : 'OFFICER WORKSPACE'}
            </span>

            <h1>
              {isAdmin ? 'Admin Dashboard' : 'Officer Dashboard'}
            </h1>

            <p>
              {isAdmin
                ? 'Monitor complaints, manage officers and coordinate civic services.'
                : 'Review your assigned complaints and keep citizens informed.'}
            </p>
          </div>

          <button className="secondary-btn" onClick={loadData}>
            Refresh Data
          </button>
        </div>

        {error && (
          <div className="role-message error-message">{error}</div>
        )}

        {message && (
          <div className="role-message success-message">{message}</div>
        )}

        {loading ? (
          <div className="role-loading">Loading dashboard...</div>
        ) : (
          <>
            <section className="role-stats">
              <article className="role-stat">
                <span>Total Complaints</span>
                <strong>{total}</strong>
              </article>

              <article className="role-stat">
                <span>Pending / Active</span>
                <strong>{pending}</strong>
              </article>

              <article className="role-stat">
                <span>Resolved</span>
                <strong>{resolved}</strong>
              </article>

              {isAdmin && (
                <>
                  <article className="role-stat">
                    <span>Unassigned</span>
                    <strong>{unassigned}</strong>
                  </article>

                  <article className="role-stat">
                    <span>Officers</span>
                    <strong>{officers.length}</strong>
                  </article>
                </>
              )}
            </section>

            {isAdmin && (
              <section className="role-panel">
                <div className="role-panel-heading">
                  <div>
                    <h2>Officer Management</h2>
                    <p>Create officer accounts for complaint handling.</p>
                  </div>
                </div>

                <form
                  className="officer-create-form"
                  onSubmit={createOfficer}
                >
                  <input
                    placeholder="Officer full name"
                    value={officerForm.fullName}
                    onChange={e =>
                      setOfficerForm({
                        ...officerForm,
                        fullName: e.target.value
                      })
                    }
                    required
                  />

                  <input
                    type="email"
                    placeholder="Officer email"
                    value={officerForm.email}
                    onChange={e =>
                      setOfficerForm({
                        ...officerForm,
                        email: e.target.value
                      })
                    }
                    required
                  />

                  <input
                    type="password"
                    placeholder="Temporary password (8-72 characters)"
                    minLength={8}
                    maxLength={72}
                    value={officerForm.password}
                    onChange={e =>
                      setOfficerForm({
                        ...officerForm,
                        password: e.target.value
                      })
                    }
                    required
                  />

                  <button
                    className="primary-btn"
                    disabled={busyId === 'new-officer'}
                  >
                    {busyId === 'new-officer'
                      ? 'Creating...'
                      : 'Create Officer'}
                  </button>
                </form>

                <h3 className="subheading">Registered Officers</h3>

                {officers.length === 0 ? (
                  <p className="muted">No officers found.</p>
                ) : (
                  <div className="officer-list">
                    {officers.map(officer => (
                      <article className="officer-item" key={officer.id}>
                        <div className="officer-avatar">
                          {officer.fullName?.charAt(0)?.toUpperCase() || 'O'}
                        </div>

                        <div className="officer-details">
                          <strong>{officer.fullName}</strong>
                          <span>{officer.email}</span>
                        </div>

                        <span className="role-tag">OFFICER</span>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            <section className="role-panel">
              <div className="role-panel-heading">
                <div>
                  <h2>
                    {isAdmin ? 'All Complaints' : 'Assigned Complaints'}
                  </h2>

                  <p>
                    {isAdmin
                      ? 'Review every complaint and assign it to the right team.'
                      : 'Update the progress of complaints assigned to you.'}
                  </p>
                </div>

                <span className="count-label">{total} records</span>
              </div>

              {complaints.length === 0 ? (
                <p className="muted">No complaints available.</p>
              ) : (
                <div className="role-complaint-list">
                  {complaints.map(item => (
                    <article className="role-complaint" key={item.id}>
                      <div className="role-complaint-top">
                        <div>
                          <span className="complaint-id">
                            COMPLAINT #{item.id}
                          </span>
                          <h3>{item.title}</h3>
                        </div>

                        <span className={`status ${statusClass(item.status)}`}>
                          {item.status?.replaceAll('_', ' ')}
                        </span>
                      </div>

                      <p className="role-description">
                        {item.description}
                      </p>

                      <div className="complaint-meta">
                        <span>
                          <strong>Category:</strong> {item.category}
                        </span>

                        <span>
                          <strong>Location:</strong> {item.location}
                        </span>

                        {isAdmin && (
                          <>
                            <span>
                              <strong>Citizen:</strong> {item.citizenName || '-'}
                            </span>

                            <span>
                              <strong>Email:</strong> {item.citizenEmail || '-'}
                            </span>

                            <span>
                              <strong>Department:</strong> {item.departmentName || 'Not assigned'}
                            </span>

                            <span>
                              <strong>Officer:</strong> {item.officerName || 'Not assigned'}
                            </span>
                          </>
                        )}
                      </div>

                      {isAdmin ? (
                        <div className="assignment-controls">
                          <select
                            value={assignments[item.id]?.departmentId || ''}
                            onChange={e =>
                              setAssignments({
                                ...assignments,
                                [item.id]: {
                                  ...assignments[item.id],
                                  departmentId: e.target.value
                                }
                              })
                            }
                          >
                            <option value="">Select department</option>

                            {departments.map(department => (
                              <option
                                key={department.id}
                                value={department.id}
                              >
                                {department.name}
                              </option>
                            ))}
                          </select>

                          <select
                            value={assignments[item.id]?.officerId || ''}
                            onChange={e =>
                              setAssignments({
                                ...assignments,
                                [item.id]: {
                                  ...assignments[item.id],
                                  officerId: e.target.value
                                }
                              })
                            }
                          >
                            <option value="">Select officer</option>

                            {officers.map(officer => (
                              <option key={officer.id} value={officer.id}>
                                {officer.fullName}
                              </option>
                            ))}
                          </select>

                          <button
                            className="primary-btn"
                            disabled={
                              busyId === item.id || officers.length === 0
                            }
                            onClick={() => assignComplaint(item.id)}
                          >
                            {busyId === item.id
                              ? 'Assigning...'
                              : 'Assign Complaint'}
                          </button>
                        </div>
                      ) : (
                        <div className="officer-status-control">
                          <label htmlFor={`status-${item.id}`}>
                            Update status
                          </label>

                          <select
                            id={`status-${item.id}`}
                            value={item.status}
                            disabled={busyId === item.id}
                            onChange={e =>
                              updateStatus(item.id, e.target.value)
                            }
                          >
                            {STATUSES.map(status => (
                              <option key={status} value={status}>
                                {status.replaceAll('_', ' ')}
                              </option>
                            ))}
                          </select>

                          {busyId === item.id && (
                            <span className="muted">Saving...</span>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <footer>
        <strong>CivicFlow</strong>
        <p>Building better communities through accountable civic services.</p>
      </footer>
    </div>
  )
}

export default RoleDashboard
