import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const STATUSES = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'IN_PROGRESS',
  'RESOLVED',
  'REJECTED'
]

const translations = {
  en: {
    complaintNumber: 'COMPLAINT',
    admin: 'ADMIN',
    officer: 'OFFICER',
    logout: 'Logout',
    language: 'Language',
    adminCenter: 'ADMINISTRATION CENTER',
    officerWorkspace: 'OFFICER WORKSPACE',
    adminDashboard: 'Admin Dashboard',
    officerDashboard: 'Officer Dashboard',
    adminDescription: 'Monitor complaints, manage officers and coordinate civic services.',
    officerDescription: 'Review your assigned complaints and keep citizens informed.',
    refresh: 'Refresh Data',
    loading: 'Loading dashboard...',
    total: 'Total Complaints',
    pending: 'Pending',
    inProgressCount: 'In Progress',
    assigned: 'Assigned',
    assignedVsUnassignedTitle: 'Assigned vs Unassigned Complaints',
    resolved: 'Resolved',
    chartTitle: 'Complaint Status Distribution',
    breakdownTitle: 'Department-wise Complaints',
    categoryBreakdownTitle: 'Complaints by Category',
    noChartData: 'No complaint data available yet.',
    unassigned: 'Unassigned',
    officers: 'Officers',
    officerManagement: 'Officer Management',
    createOfficerDescription: 'Create officer accounts for complaint handling.',
    officerName: 'Officer full name',
    officerEmail: 'Officer email',
    temporaryPassword: 'Temporary password (8-72 characters)',
    creating: 'Creating...',
    createOfficer: 'Create Officer',
    registeredOfficers: 'Registered Officers',
    noOfficers: 'No officers found.',
    allComplaints: 'All Complaints',
    assignedComplaints: 'Assigned Complaints',
    allComplaintsDescription: 'Review every complaint and assign it to the right team.',
    searchAndFilters: 'Search and Filters',
    searchLabel: 'Search',
    searchPlaceholder: 'Search by complaint ID, title or location',
    allStatuses: 'All statuses',
    allDepartments: 'All departments',
    allAssignments: 'All assignments',
    assignedOnly: 'Assigned',
    unassignedOnly: 'Unassigned',
    allDates: 'All dates',
    today: 'Today',
    last7Days: 'Last 7 days',
    last30Days: 'Last 30 days',
    customRange: 'Custom date range',
    fromDate: 'From date',
    toDate: 'To date',
    resetFilters: 'Reset filters',
    noMatchingComplaints: 'No complaints match the selected filters.',
    assignedComplaintsDescription: 'Update the progress of complaints assigned to you.',
    records: 'records',
    noComplaints: 'No complaints available.',
    category: 'Category',
    location: 'Location',
    citizen: 'Citizen',
    email: 'Email',
    department: 'Department',
    officerLabel: 'Officer',
    notAssigned: 'Not assigned',
    selectDepartment: 'Select department',
    selectOfficer: 'Select officer',
    assigning: 'Assigning...',
    assignComplaint: 'Assign Complaint',
    updateStatus: 'Update status',
    saving: 'Saving...',
    submitted: 'Submitted',
    underReview: 'Under Review',
    inProgress: 'In Progress',
    rejected: 'Rejected',
    resolutionRemarks: 'Resolution remarks',
    resolutionRemarksPlaceholder: 'Explain the work completed to resolve this complaint...',
    submitResolution: 'Confirm resolution',
    resolutionRequired: 'Please enter resolution remarks before resolving this complaint.',
    resolvedOn: 'Resolved on',
    cancel: 'Cancel',
    complaintAssigned: 'Complaint assigned successfully.',
    statusUpdated: 'Complaint status updated.',
    officerCreated: 'Officer account created successfully.',
    selectBoth: 'Please select both a department and an officer.',
    loadError: 'Could not load dashboard data.',
    requestError: 'Request failed',
    evidence: 'Evidence',
    openEvidence: 'Open Photo / Video',
    noEvidence: 'No evidence attached.',
    footer: 'Building better communities through accountable civic services.',
    categories: {
      GARBAGE: 'Garbage',
      WASTE: 'Waste',
      WATER: 'Water',
      WATER_SUPPLY: 'Water Supply',
      WATER_POLLUTION: 'Water Pollution',
      ROAD: 'Road',
      ROADS: 'Roads',
      ROAD_DAMAGE: 'Road Damage',
      STREETLIGHT: 'Streetlight',
      STREET_LIGHT: 'Streetlight',
      STREETLIGHT_NOT_WORKING: 'Streetlight Not Working',
      ELECTRICITY: 'Electricity',
      DRAINAGE: 'Drainage',
      PUBLIC_HEALTH: 'Public Health',
      OTHER: 'Other'
    },
    departments: {
      Sanitation: 'Sanitation',
      Roads: 'Roads',
      'Water Supply': 'Water Supply',
      Electricity: 'Electricity',
      'Public Health': 'Public Health'
    }
  },

  mr: {
    complaintNumber: 'तक्रार क्रमांक',
    admin: 'प्रशासक',
    officer: 'अधिकारी',
    logout: 'बाहेर पडा',
    language: 'भाषा',
    adminCenter: 'प्रशासन केंद्र',
    officerWorkspace: 'अधिकारी कार्यक्षेत्र',
    adminDashboard: 'प्रशासक डॅशबोर्ड',
    officerDashboard: 'अधिकारी डॅशबोर्ड',
    adminDescription: 'तक्रारींवर लक्ष ठेवा, अधिकारी व्यवस्थापित करा आणि नागरी सेवांमध्ये समन्वय साधा.',
    officerDescription: 'तुम्हाला दिलेल्या तक्रारी तपासा आणि नागरिकांना माहिती द्या.',
    refresh: 'माहिती रिफ्रेश करा',
    loading: 'डॅशबोर्ड लोड होत आहे...',
    total: 'एकूण तक्रारी',
    pending: 'प्रलंबित',
    inProgressCount: 'काम सुरू',
    assigned: 'नियुक्त केलेल्या',
    assignedVsUnassignedTitle: 'नियुक्त आणि अनियुक्त तक्रारी',
    resolved: 'निराकरण झालेल्या',
    chartTitle: 'तक्रारींची स्थितीनुसार विभागणी',
    breakdownTitle: 'विभागानुसार तक्रारी',
    categoryBreakdownTitle: 'प्रकारानुसार तक्रारी',
    noChartData: 'अद्याप तक्रारींची माहिती उपलब्ध नाही.',
    unassigned: 'नियुक्त न केलेल्या',
    officers: 'अधिकारी',
    officerManagement: 'अधिकारी व्यवस्थापन',
    createOfficerDescription: 'तक्रारी हाताळण्यासाठी अधिकारी खाती तयार करा.',
    officerName: 'अधिकाऱ्याचे पूर्ण नाव',
    officerEmail: 'अधिकाऱ्याचा ईमेल',
    temporaryPassword: 'तात्पुरता पासवर्ड (8-72 अक्षरे)',
    creating: 'तयार होत आहे...',
    createOfficer: 'अधिकारी तयार करा',
    registeredOfficers: 'नोंदणीकृत अधिकारी',
    noOfficers: 'कोणतेही अधिकारी आढळले नाहीत.',
    allComplaints: 'सर्व तक्रारी',
    assignedComplaints: 'नियुक्त केलेल्या तक्रारी',
    allComplaintsDescription: 'सर्व तक्रारी तपासा आणि योग्य विभागाला नियुक्त करा.',
    searchAndFilters: 'शोध आणि फिल्टर',
    searchLabel: 'शोधा',
    searchPlaceholder: 'तक्रार क्रमांक, शीर्षक किंवा ठिकाण शोधा',
    allStatuses: 'सर्व स्थिती',
    allDepartments: 'सर्व विभाग',
    allAssignments: 'सर्व नियुक्ती',
    assignedOnly: 'नियुक्त केलेल्या',
    unassignedOnly: 'नियुक्त न केलेल्या',
    allDates: 'सर्व तारखा',
    today: 'आज',
    last7Days: 'मागील ७ दिवस',
    last30Days: 'मागील ३० दिवस',
    customRange: 'स्वतःची तारीख श्रेणी',
    fromDate: 'पासून तारीख',
    toDate: 'पर्यंत तारीख',
    resetFilters: 'फिल्टर रीसेट करा',
    noMatchingComplaints: 'निवडलेल्या फिल्टरशी जुळणाऱ्या तक्रारी नाहीत.',
    assignedComplaintsDescription: 'तुम्हाला दिलेल्या तक्रारींची प्रगती अद्ययावत करा.',
    records: 'नोंदी',
    noComplaints: 'कोणत्याही तक्रारी उपलब्ध नाहीत.',
    category: 'प्रकार',
    location: 'ठिकाण',
    citizen: 'नागरिक',
    email: 'ईमेल',
    department: 'विभाग',
    officerLabel: 'अधिकारी',
    notAssigned: 'नियुक्त केलेले नाही',
    selectDepartment: 'विभाग निवडा',
    selectOfficer: 'अधिकारी निवडा',
    assigning: 'नियुक्त करत आहे...',
    assignComplaint: 'तक्रार नियुक्त करा',
    updateStatus: 'स्थिती अद्ययावत करा',
    saving: 'जतन होत आहे...',
    submitted: 'सादर केलेली',
    underReview: 'पुनरावलोकन सुरू',
    inProgress: 'काम सुरू',
    rejected: 'नाकारलेली',
    resolutionRemarks: 'निराकरणाची माहिती',
    resolutionRemarksPlaceholder: 'ही तक्रार सोडवण्यासाठी केलेल्या कामाची माहिती द्या...',
    submitResolution: 'निराकरण निश्चित करा',
    resolutionRequired: 'तक्रार निकाली काढण्यापूर्वी कृपया निराकरणाची माहिती लिहा.',
    resolvedOn: 'निराकरणाची तारीख',
    cancel: 'रद्द करा',
    complaintAssigned: 'तक्रार यशस्वीरित्या नियुक्त केली.',
    statusUpdated: 'तक्रारीची स्थिती अद्ययावत केली.',
    officerCreated: 'अधिकाऱ्याचे खाते यशस्वीरित्या तयार केले.',
    selectBoth: 'कृपया विभाग आणि अधिकारी दोन्ही निवडा.',
    loadError: 'डॅशबोर्डची माहिती लोड करता आली नाही.',
    requestError: 'विनंती अयशस्वी',
    evidence: 'पुरावा',
    openEvidence: 'फोटो / व्हिडिओ उघडा',
    noEvidence: 'कोणताही पुरावा जोडलेला नाही.',
    footer: 'जबाबदार नागरी सेवांद्वारे उत्तम समुदाय निर्माण करूया.',
    categories: {
      GARBAGE: 'कचरा',
      WASTE: 'कचरा',
      WATER: 'पाणी',
      WATER_SUPPLY: 'पाणीपुरवठा',
      WATER_POLLUTION: 'जलप्रदूषण',
      ROAD: 'रस्ता',
      ROADS: 'रस्ते',
      ROAD_DAMAGE: 'रस्त्याचे नुकसान',
      STREETLIGHT: 'पथदिवा',
      STREET_LIGHT: 'पथदिवा',
      STREETLIGHT_NOT_WORKING: 'पथदिवा बंद आहे',
      ELECTRICITY: 'वीज',
      DRAINAGE: 'गटार',
      PUBLIC_HEALTH: 'सार्वजनिक आरोग्य',
      OTHER: 'इतर'
    },
    departments: {
      Sanitation: 'स्वच्छता',
      Roads: 'रस्ते',
      'Water Supply': 'पाणीपुरवठा',
      Electricity: 'वीज',
      'Public Health': 'सार्वजनिक आरोग्य'
    }
  },

  hi: {
    complaintNumber: 'शिकायत संख्या',
    admin: 'प्रशासक',
    officer: 'अधिकारी',
    logout: 'लॉग आउट',
    language: 'भाषा',
    adminCenter: 'प्रशासन केंद्र',
    officerWorkspace: 'अधिकारी कार्यक्षेत्र',
    adminDashboard: 'प्रशासक डैशबोर्ड',
    officerDashboard: 'अधिकारी डैशबोर्ड',
    adminDescription: 'शिकायतों की निगरानी करें, अधिकारियों का प्रबंधन करें और नागरिक सेवाओं में समन्वय करें।',
    officerDescription: 'आपको सौंपी गई शिकायतों की समीक्षा करें और नागरिकों को जानकारी दें।',
    refresh: 'जानकारी रीफ्रेश करें',
    loading: 'डैशबोर्ड लोड हो रहा है...',
    total: 'कुल शिकायतें',
    pending: 'लंबित',
    inProgressCount: 'काम जारी',
    assigned: 'सौंपी गई',
    assignedVsUnassignedTitle: 'सौंपी गई और नहीं सौंपी गई शिकायतें',
    resolved: 'हल की गई शिकायतें',
    chartTitle: 'शिकायतों की स्थिति का वितरण',
    breakdownTitle: 'विभाग के अनुसार शिकायतें',
    categoryBreakdownTitle: 'श्रेणी के अनुसार शिकायतें',
    noChartData: 'अभी शिकायतों का डेटा उपलब्ध नहीं है।',
    unassigned: 'नहीं सौंपी गई',
    officers: 'अधिकारी',
    officerManagement: 'अधिकारी प्रबंधन',
    createOfficerDescription: 'शिकायतों को संभालने के लिए अधिकारी खाते बनाएँ।',
    officerName: 'अधिकारी का पूरा नाम',
    officerEmail: 'अधिकारी का ईमेल',
    temporaryPassword: 'अस्थायी पासवर्ड (8-72 अक्षर)',
    creating: 'बनाया जा रहा है...',
    createOfficer: 'अधिकारी बनाएँ',
    registeredOfficers: 'पंजीकृत अधिकारी',
    noOfficers: 'कोई अधिकारी नहीं मिला।',
    allComplaints: 'सभी शिकायतें',
    assignedComplaints: 'सौंपी गई शिकायतें',
    allComplaintsDescription: 'सभी शिकायतों की समीक्षा करें और सही विभाग को सौंपें।',
    searchAndFilters: 'खोज और फ़िल्टर',
    searchLabel: 'खोजें',
    searchPlaceholder: 'शिकायत संख्या, शीर्षक या स्थान से खोजें',
    allStatuses: 'सभी स्थितियाँ',
    allDepartments: 'सभी विभाग',
    allAssignments: 'सभी असाइनमेंट',
    assignedOnly: 'सौंपी गई',
    unassignedOnly: 'नहीं सौंपी गई',
    allDates: 'सभी तारीखें',
    today: 'आज',
    last7Days: 'पिछले 7 दिन',
    last30Days: 'पिछले 30 दिन',
    customRange: 'कस्टम तारीख सीमा',
    fromDate: 'शुरुआती तारीख',
    toDate: 'अंतिम तारीख',
    resetFilters: 'फ़िल्टर रीसेट करें',
    noMatchingComplaints: 'चुने गए फ़िल्टर से कोई शिकायत मेल नहीं खाती।',
    assignedComplaintsDescription: 'आपको सौंपी गई शिकायतों की प्रगति अपडेट करें।',
    records: 'रिकॉर्ड',
    noComplaints: 'कोई शिकायत उपलब्ध नहीं है।',
    category: 'श्रेणी',
    location: 'स्थान',
    citizen: 'नागरिक',
    email: 'ईमेल',
    department: 'विभाग',
    officerLabel: 'अधिकारी',
    notAssigned: 'नहीं सौंपा गया',
    selectDepartment: 'विभाग चुनें',
    selectOfficer: 'अधिकारी चुनें',
    assigning: 'सौंपा जा रहा है...',
    assignComplaint: 'शिकायत सौंपें',
    updateStatus: 'स्थिति अपडेट करें',
    saving: 'सहेजा जा रहा है...',
    submitted: 'जमा की गई',
    underReview: 'समीक्षा जारी',
    inProgress: 'काम जारी',
    rejected: 'अस्वीकृत',
    resolutionRemarks: 'समाधान का विवरण',
    resolutionRemarksPlaceholder: 'इस शिकायत को हल करने के लिए किए गए कार्य का विवरण दें...',
    submitResolution: 'समाधान की पुष्टि करें',
    resolutionRequired: 'शिकायत हल करने से पहले कृपया समाधान का विवरण लिखें।',
    resolvedOn: 'हल करने की तारीख',
    cancel: 'रद्द करें',
    complaintAssigned: 'शिकायत सफलतापूर्वक सौंप दी गई।',
    statusUpdated: 'शिकायत की स्थिति अपडेट कर दी गई।',
    officerCreated: 'अधिकारी का खाता सफलतापूर्वक बनाया गया।',
    selectBoth: 'कृपया विभाग और अधिकारी दोनों चुनें।',
    loadError: 'डैशबोर्ड की जानकारी लोड नहीं हो सकी।',
    requestError: 'अनुरोध विफल',
    evidence: 'प्रमाण',
    openEvidence: 'फोटो / वीडियो खोलें',
    noEvidence: 'कोई प्रमाण संलग्न नहीं है।',
    footer: 'जवाबदेह नागरिक सेवाओं के माध्यम से बेहतर समुदाय बनाएँ।',
    categories: {
      GARBAGE: 'कचरा',
      WASTE: 'कचरा',
      WATER: 'पानी',
      WATER_SUPPLY: 'जल आपूर्ति',
      WATER_POLLUTION: 'जल प्रदूषण',
      ROAD: 'सड़क',
      ROADS: 'सड़कें',
      ROAD_DAMAGE: 'सड़क की क्षति',
      STREETLIGHT: 'स्ट्रीट लाइट',
      STREET_LIGHT: 'स्ट्रीट लाइट',
      STREETLIGHT_NOT_WORKING: 'स्ट्रीट लाइट काम नहीं कर रही',
      ELECTRICITY: 'बिजली',
      DRAINAGE: 'नाली',
      PUBLIC_HEALTH: 'सार्वजनिक स्वास्थ्य',
      OTHER: 'अन्य'
    },
    departments: {
      Sanitation: 'स्वच्छता',
      Roads: 'सड़कें',
      'Water Supply': 'जल आपूर्ति',
      Electricity: 'बिजली',
      'Public Health': 'सार्वजनिक स्वास्थ्य'
    }
  }
}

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

function statusLabel(status, t) {
  const labels = {
    SUBMITTED: t.submitted,
    UNDER_REVIEW: t.underReview,
    IN_PROGRESS: t.inProgress,
    RESOLVED: t.resolved,
    REJECTED: t.rejected
  }

  return labels[status] || status?.replaceAll('_', ' ') || '-'
}

function translatedValue(value, dictionary) {
  if (!value) return '-'
  return dictionary[value] || value.replaceAll('_', ' ')
}


const CHART_COLORS = ['#4169e1', '#16a34a', '#f59e0b', '#8b5cf6', '#ef4444', '#0891b2', '#64748b']

function PieChartPanel({ title, data, total, emptyLabel }) {
  const validData = data.filter(item => item.value > 0)
  let offset = 0
  const gradient = validData.length
    ? validData.map((item, index) => {
        const start = offset
        offset += (item.value / total) * 100
        return `${item.color || CHART_COLORS[index % CHART_COLORS.length]} ${start}% ${offset}%`
      }).join(', ')
    : '#e8edf5 0% 100%'

  return (
    <section className="analytics-card">
      <h3>{title}</h3>
      {total === 0 ? (
        <p className="analytics-empty">{emptyLabel}</p>
      ) : (
        <div className="analytics-content">
          <div
            className="pie-chart"
            role="img"
            aria-label={`${title}: ${total} complaints`}
            style={{ background: `conic-gradient(${gradient})` }}
          >
            <div className="pie-chart-hole">
              <strong>{total}</strong>
              <span> {/** total label is conveyed by the panel title */} </span>
            </div>
          </div>
          <div className="pie-legend">
            {validData.map((item, index) => {
              const percentage = Math.round((item.value / total) * 100)
              return (
                <div className="pie-legend-item" key={`${item.label}-${index}`}>
                  <span className="pie-legend-name">
                    <i style={{ background: item.color || CHART_COLORS[index % CHART_COLORS.length] }} />
                    {item.label}
                  </span>
                  <strong>{item.value} <small>({percentage}%)</small></strong>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}

function RoleDashboard({
  user,
  onLogout,
  language = 'en',
  onLanguageChange = () => {}
}) {
  const isAdmin = user.role === 'ADMIN'
  const t = translations[language] || translations.en

  const [complaints, setComplaints] = useState([])
  const [officers, setOfficers] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [assignments, setAssignments] = useState({})
  const [resolutionDrafts, setResolutionDrafts] = useState({})
  const [resolutionPromptId, setResolutionPromptId] = useState(null)
  const [adminFilters, setAdminFilters] = useState({
    search: '',
    status: 'ALL',
    department: 'ALL',
    assignment: 'ALL',
    dateRange: 'ALL',
    dateFrom: '',
    dateTo: ''
  })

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
      setError(e.message || t.loadError)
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
      setError(t.selectBoth)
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

      setMessage(`${t.complaintAssigned} (#${complaintId})`)
      await loadData()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusyId(null)
    }
  }

  async function updateStatus(complaintId, status, resolutionRemarks = '') {
    if (status === 'RESOLVED' && !resolutionRemarks.trim()) {
      setError(t.resolutionRequired)
      return
    }

    setBusyId(complaintId)
    setError('')
    setMessage('')

    try {
      await request(`/api/officer/complaints/${complaintId}/status`, {
        method: 'PUT',
        body: JSON.stringify({
          status,
          resolutionRemarks: resolutionRemarks.trim() || null
        })
      })

      setResolutionPromptId(null)
      setResolutionDrafts(previous => {
        const next = { ...previous }
        delete next[complaintId]
        return next
      })

      setMessage(`${t.statusUpdated} (#${complaintId})`)
      await loadData()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusyId(null)
    }
  }

  function handleStatusSelection(complaintId, status) {
    setError('')

    if (status === 'RESOLVED') {
      setResolutionPromptId(complaintId)
      return
    }

    setResolutionPromptId(null)
    updateStatus(complaintId, status)
  }

  function confirmResolution(complaintId) {
    updateStatus(
      complaintId,
      'RESOLVED',
      resolutionDrafts[complaintId] || ''
    )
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

      setMessage(t.officerCreated)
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
    complaint => complaint.status === 'SUBMITTED' || complaint.status === 'UNDER_REVIEW'
  ).length

  const inProgress = complaints.filter(
    complaint => complaint.status === 'IN_PROGRESS'
  ).length

  const assigned = isAdmin
    ? complaints.filter(complaint => Boolean(complaint.officerId)).length
    : total

  const unassigned = isAdmin
    ? complaints.filter(complaint => !complaint.officerId).length
    : 0

  const statusChartData = [
    { label: t.submitted, value: complaints.filter(item => item.status === 'SUBMITTED').length, color: '#f59e0b' },
    { label: t.underReview, value: complaints.filter(item => item.status === 'UNDER_REVIEW').length, color: '#8b5cf6' },
    { label: t.inProgress, value: complaints.filter(item => item.status === 'IN_PROGRESS').length, color: '#4169e1' },
    { label: t.resolved, value: complaints.filter(item => item.status === 'RESOLVED').length, color: '#16a34a' },
    { label: t.rejected, value: complaints.filter(item => item.status === 'REJECTED').length, color: '#ef4444' }
  ]

  const breakdownCounts = complaints.reduce((counts, item) => {
    const rawLabel = isAdmin
      ? (item.departmentName || t.notAssigned)
      : (item.category || 'OTHER')
    const label = isAdmin
      ? (rawLabel === t.notAssigned ? t.notAssigned : translatedValue(rawLabel, t.departments))
      : translatedValue(rawLabel, t.categories)
    counts[label] = (counts[label] || 0) + 1
    return counts
  }, {})

  const breakdownChartData = Object.entries(breakdownCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([label, value], index) => ({
      label,
      value,
      color: CHART_COLORS[index % CHART_COLORS.length]
    }))

  const assignmentChartData = [
    { label: t.assigned, value: assigned, color: '#4169e1' },
    { label: t.unassigned, value: unassigned, color: '#f59e0b' }
  ]

  const filteredComplaints = isAdmin
    ? complaints.filter(item => {
        const searchTerm = adminFilters.search.trim().toLowerCase()
        if (searchTerm) {
          const searchableText = [item.id, item.title, item.location]
            .filter(value => value !== null && value !== undefined)
            .join(' ')
            .toLowerCase()
          if (!searchableText.includes(searchTerm)) return false
        }

        if (adminFilters.status !== 'ALL' && item.status !== adminFilters.status) {
          return false
        }

        if (adminFilters.department !== 'ALL' && item.departmentName !== adminFilters.department) {
          return false
        }

        const isAssigned = Boolean(item.officerId)
        if (adminFilters.assignment === 'ASSIGNED' && !isAssigned) return false
        if (adminFilters.assignment === 'UNASSIGNED' && isAssigned) return false

        if (adminFilters.dateRange !== 'ALL') {
          const hasCustomDates = Boolean(adminFilters.dateFrom || adminFilters.dateTo)
          if (adminFilters.dateRange !== 'CUSTOM' || hasCustomDates) {
            const complaintDate = item.createdAt ? new Date(item.createdAt) : null
            if (!complaintDate || Number.isNaN(complaintDate.getTime())) return false

            if (adminFilters.dateRange === 'CUSTOM') {
              if (adminFilters.dateFrom) {
                const from = new Date(`${adminFilters.dateFrom}T00:00:00`)
                if (complaintDate < from) return false
              }
              if (adminFilters.dateTo) {
                const to = new Date(`${adminFilters.dateTo}T23:59:59.999`)
                if (complaintDate > to) return false
              }
            } else {
              const now = new Date()
              const start = new Date(now)
              start.setHours(0, 0, 0, 0)
              if (adminFilters.dateRange === 'LAST_7_DAYS') start.setDate(start.getDate() - 6)
              if (adminFilters.dateRange === 'LAST_30_DAYS') start.setDate(start.getDate() - 29)
              if (complaintDate < start || complaintDate > now) return false
              if (adminFilters.dateRange === 'TODAY') {
                const end = new Date(start)
                end.setHours(23, 59, 59, 999)
                if (complaintDate > end) return false
              }
            }
          }
        }

        return true
      })
    : complaints

  function resetAdminFilters() {
    setAdminFilters({
      search: '',
      status: 'ALL',
      department: 'ALL',
      assignment: 'ALL',
      dateRange: 'ALL',
      dateFrom: '',
      dateTo: ''
    })
  }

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
          flex-wrap: wrap;
        }
        .role-brand, .role-user {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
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
          letter-spacing: 1px;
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
        .role-dashboard button:hover { filter: brightness(0.94); }
        .role-dashboard button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .language-select {
          width: auto !important;
          min-width: 105px !important;
          padding: 10px !important;
        }
        .role-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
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
        .role-panel h2 { font-size: 21px; margin-bottom: 8px; }
        .officer-create-form {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
          gap: 12px;
          margin: 20px 0 25px;
        }
        .role-dashboard input, .role-dashboard select {
          width: 100%;
          min-width: 0;
          padding: 13px;
          border: 1px solid #dce3ee;
          border-radius: 8px;
          background: white;
          color: #17233b;
          font-size: 14px;
        }
        .subheading { font-size: 16px; margin: 15px 0; }
        .officer-list { display: flex; flex-direction: column; gap: 12px; }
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
        .count-label, .muted { color: #64748b; font-size: 13px; }
        .admin-filters {
          display: grid;
          grid-template-columns: minmax(220px, 2fr) repeat(4, minmax(135px, 1fr));
          gap: 12px;
          margin: 8px 0 22px;
          padding: 18px;
          border: 1px solid #e5eaf2;
          border-radius: 12px;
          background: #f8faff;
        }
        .admin-filter-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
          color: #475569;
          font-size: 12px;
          font-weight: 700;
        }
        .admin-filter-dates {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .admin-filter-actions {
          display: flex;
          justify-content: flex-end;
          grid-column: 1 / -1;
        }
        .admin-filter-reset {
          background: #e8edf7;
          color: #334155;
        }
        .role-complaint-list { display: flex; flex-direction: column; gap: 16px; }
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
        .role-complaint h3 { margin: 8px 0; font-size: 17px; }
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
        .status.pending { background: #fff4d8; color: #956300; }
        .status.progress { background: #e8efff; color: #3456c0; }
        .status.resolved { background: #e5f7eb; color: #16733c; }
        .status.rejected { background: #ffe8e8; color: #bd3030; }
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
        .complaint-meta strong { color: #17233b; }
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
        .officer-status-control label { font-weight: 700; font-size: 13px; }
        .officer-status-control select { max-width: 260px; }
        .role-message {
          padding: 13px 16px;
          border-radius: 9px;
          margin: 15px 0;
        }
        .error-message { background: #fff0f0; color: #c62828; }
        .success-message { background: #eaf8ef; color: #16733c; }
        .role-loading { padding: 50px; text-align: center; color: #64748b; }
        .evidence-section {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 16px;
          padding: 14px;
          background: #f5f7fc;
          border-radius: 10px;
        }
        .evidence-link {
          display: inline-block;
          padding: 10px 15px;
          border-radius: 8px;
          background: #4169e1;
          color: white;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }
        .evidence-link:hover { filter: brightness(0.94); }
        .role-dashboard footer {
          text-align: center;
          padding: 30px 15px;
          color: #64748b;
          font-size: 13px;
        }
        .role-dashboard footer strong { color: #17233b; font-size: 16px; }

        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin: 24px 0;
        }
        .analytics-card {
          min-width: 0;
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 18px rgba(20,40,80,0.04);
        }
        .analytics-card h3 {
          margin: 0 0 22px;
          font-size: 17px;
          color: #17233b;
        }
        .analytics-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .pie-chart {
          width: 176px;
          height: 176px;
          flex: 0 0 176px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          padding: 12px;
          box-sizing: border-box;
        }
        .pie-chart-hole {
          width: 112px;
          height: 112px;
          border-radius: 50%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          box-shadow: 0 2px 12px rgba(20,40,80,0.08);
        }
        .pie-chart-hole strong {
          font-size: 30px;
          color: #17233b;
        }
        .pie-legend {
          flex: 1;
          min-width: 155px;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }
        .pie-legend-item, .pie-legend-name {
          display: flex;
          align-items: center;
        }
        .pie-legend-item {
          justify-content: space-between;
          gap: 10px;
          color: #475569;
          font-size: 13px;
        }
        .pie-legend-name { gap: 8px; }
        .pie-legend-name i {
          width: 10px;
          height: 10px;
          border-radius: 3px;
          flex: 0 0 10px;
        }
        .pie-legend-item strong { color: #17233b; white-space: nowrap; }
        .pie-legend-item small { color: #64748b; font-weight: 500; }
        .analytics-empty { color: #64748b; font-size: 14px; }

        @media (max-width: 950px) {
          .role-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .analytics-grid { grid-template-columns: 1fr; }
          .officer-create-form { grid-template-columns: 1fr 1fr; }
          .assignment-controls { grid-template-columns: 1fr 1fr; }
          .admin-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 600px) {
          .role-topbar, .role-heading {
            flex-direction: column;
            align-items: flex-start;
          }
          .role-stats { grid-template-columns: 1fr 1fr; }
          .analytics-card { padding: 18px; }
          .analytics-content { gap: 18px; }
          .pie-chart { width: 150px; height: 150px; flex-basis: 150px; }
          .pie-chart-hole { width: 96px; height: 96px; }
          .officer-create-form, .assignment-controls, .admin-filters, .admin-filter-dates { grid-template-columns: 1fr; }
          .role-panel { padding: 17px; }
          .role-complaint { padding: 16px; }
          .complaint-meta { flex-direction: column; gap: 8px; }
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
            {isAdmin ? t.admin : t.officer}
          </span>
        </div>

        <div className="role-user">
          <label htmlFor="role-language" className="muted">
            {t.language}
          </label>
          <select
            id="role-language"
            className="language-select"
            value={language}
            onChange={e => onLanguageChange(e.target.value)}
          >
            <option value="en">English</option>
            <option value="mr">मराठी</option>
            <option value="hi">हिन्दी</option>
          </select>
          <span>{user.fullName}</span>
          <button className="login-btn" onClick={onLogout}>
            {t.logout}
          </button>
        </div>
      </header>

      <main className="role-main">
        <div className="role-heading">
          <div>
            <span className="tagline">
              {isAdmin ? t.adminCenter : t.officerWorkspace}
            </span>

            <h1>
              {isAdmin ? t.adminDashboard : t.officerDashboard}
            </h1>

            <p>
              {isAdmin ? t.adminDescription : t.officerDescription}
            </p>
          </div>

          <button className="secondary-btn" onClick={loadData}>
            {t.refresh}
          </button>
        </div>

        {error && (
          <div className="role-message error-message" role="alert">
            {error}
          </div>
        )}

        {message && (
          <div className="role-message success-message" role="status">
            {message}
          </div>
        )}

        {loading ? (
          <div className="role-loading">{t.loading}</div>
        ) : (
          <>
            <section className="role-stats">
              <article className="role-stat">
                <span>{t.total}</span>
                <strong>{total}</strong>
              </article>

              <article className="role-stat">
                <span>{t.pending}</span>
                <strong>{pending}</strong>
              </article>

              <article className="role-stat">
                <span>{t.inProgressCount}</span>
                <strong>{inProgress}</strong>
              </article>

              <article className="role-stat">
                <span>{t.resolved}</span>
                <strong>{resolved}</strong>
              </article>

              {isAdmin && (
                <>
                  <article className="role-stat">
                    <span>{t.unassigned}</span>
                    <strong>{unassigned}</strong>
                  </article>

                  <article className="role-stat">
                    <span>{t.officers}</span>
                    <strong>{officers.length}</strong>
                  </article>
                </>
              )}
            </section>

            <section className="analytics-grid" aria-label="Complaint analytics">
              <PieChartPanel
                title={t.chartTitle}
                data={statusChartData}
                total={total}
                emptyLabel={t.noChartData}
              />
              <PieChartPanel
                title={isAdmin ? t.breakdownTitle : t.categoryBreakdownTitle}
                data={breakdownChartData}
                total={total}
                emptyLabel={t.noChartData}
              />
              {isAdmin && (
                <PieChartPanel
                  title={t.assignedVsUnassignedTitle}
                  data={assignmentChartData}
                  total={total}
                  emptyLabel={t.noChartData}
                />
              )}
            </section>

            {isAdmin && (
              <section className="role-panel">
                <div className="role-panel-heading">
                  <div>
                    <h2>{t.officerManagement}</h2>
                    <p>{t.createOfficerDescription}</p>
                  </div>
                </div>

                <form className="officer-create-form" onSubmit={createOfficer}>
                  <input
                    placeholder={t.officerName}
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
                    placeholder={t.officerEmail}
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
                    placeholder={t.temporaryPassword}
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
                    {busyId === 'new-officer' ? t.creating : t.createOfficer}
                  </button>
                </form>

                <h3 className="subheading">{t.registeredOfficers}</h3>

                {officers.length === 0 ? (
                  <p className="muted">{t.noOfficers}</p>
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

                        <span className="role-tag">{t.officer}</span>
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
                    {isAdmin ? t.allComplaints : t.assignedComplaints}
                  </h2>

                  <p>
                    {isAdmin
                      ? t.allComplaintsDescription
                      : t.assignedComplaintsDescription}
                  </p>
                </div>

                <span className="count-label">
                  {isAdmin ? filteredComplaints.length : total} {t.records}
                </span>
              </div>

              {isAdmin && (
                <>
                  <h3 className="subheading">{t.searchAndFilters}</h3>
                  <div className="admin-filters">
                    <label className="admin-filter-field">
                      {t.searchLabel}
                      <input
                        type="search"
                        value={adminFilters.search}
                        placeholder={t.searchPlaceholder}
                        onChange={e => setAdminFilters(previous => ({ ...previous, search: e.target.value }))}
                      />
                    </label>

                    <label className="admin-filter-field">
                      {t.updateStatus}
                      <select
                        value={adminFilters.status}
                        onChange={e => setAdminFilters(previous => ({ ...previous, status: e.target.value }))}
                      >
                        <option value="ALL">{t.allStatuses}</option>
                        {STATUSES.map(status => (
                          <option key={status} value={status}>{statusLabel(status, t)}</option>
                        ))}
                      </select>
                    </label>

                    <label className="admin-filter-field">
                      {t.department}
                      <select
                        value={adminFilters.department}
                        onChange={e => setAdminFilters(previous => ({ ...previous, department: e.target.value }))}
                      >
                        <option value="ALL">{t.allDepartments}</option>
                        {departments.map(department => (
                          <option key={department.id} value={department.name}>
                            {translatedValue(department.name, t.departments)}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="admin-filter-field">
                      {t.assignedVsUnassignedTitle}
                      <select
                        value={adminFilters.assignment}
                        onChange={e => setAdminFilters(previous => ({ ...previous, assignment: e.target.value }))}
                      >
                        <option value="ALL">{t.allAssignments}</option>
                        <option value="ASSIGNED">{t.assignedOnly}</option>
                        <option value="UNASSIGNED">{t.unassignedOnly}</option>
                      </select>
                    </label>

                    <label className="admin-filter-field">
                      {t.allDates}
                      <select
                        value={adminFilters.dateRange}
                        onChange={e => setAdminFilters(previous => ({ ...previous, dateRange: e.target.value }))}
                      >
                        <option value="ALL">{t.allDates}</option>
                        <option value="TODAY">{t.today}</option>
                        <option value="LAST_7_DAYS">{t.last7Days}</option>
                        <option value="LAST_30_DAYS">{t.last30Days}</option>
                        <option value="CUSTOM">{t.customRange}</option>
                      </select>
                    </label>

                    {adminFilters.dateRange === 'CUSTOM' && (
                      <div className="admin-filter-dates">
                        <label className="admin-filter-field">
                          {t.fromDate}
                          <input
                            type="date"
                            value={adminFilters.dateFrom}
                            max={adminFilters.dateTo || undefined}
                            onChange={e => setAdminFilters(previous => ({ ...previous, dateFrom: e.target.value }))}
                          />
                        </label>
                        <label className="admin-filter-field">
                          {t.toDate}
                          <input
                            type="date"
                            value={adminFilters.dateTo}
                            min={adminFilters.dateFrom || undefined}
                            onChange={e => setAdminFilters(previous => ({ ...previous, dateTo: e.target.value }))}
                          />
                        </label>
                      </div>
                    )}

                    <div className="admin-filter-actions">
                      <button type="button" className="admin-filter-reset" onClick={resetAdminFilters}>
                        {t.resetFilters}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {complaints.length === 0 ? (
                <p className="muted">{t.noComplaints}</p>
              ) : filteredComplaints.length === 0 ? (
                <p className="muted">{isAdmin ? t.noMatchingComplaints : t.noComplaints}</p>
              ) : (
                <div className="role-complaint-list">
                  {filteredComplaints.map(item => (
                    <article className="role-complaint" key={item.id}>
                      <div className="role-complaint-top">
                        <div>
                          <span className="complaint-id">
                            {t.complaintNumber} #{item.id}
                          </span>
                          <h3>{item.title}</h3>
                        </div>

                        <span className={`status ${statusClass(item.status)}`}>
                          {statusLabel(item.status, t)}
                        </span>
                      </div>

                      <p className="role-description">
                        {item.description}
                      </p>

                      {item.originalLanguage && item.originalLanguage !== 'en' && (
                        <div className="evidence-section" style={{ marginTop: 12 }}>
                          <strong>Original language: {{
                            mr: 'Marathi',
                            hi: 'Hindi',
                            en: 'English'
                          }[item.originalLanguage] || item.originalLanguage}</strong>

                          {item.translationStatus === 'TRANSLATED' ? (
                            <div style={{ marginTop: 8 }}>
                              <strong>English translation</strong>
                              <h4>{item.translatedTitle}</h4>
                              <p className="role-description">
                                {item.translatedDescription}
                              </p>
                            </div>
                          ) : (
                            <p className="muted">
                              Translation status: {item.translationStatus || 'PENDING'}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="complaint-meta">
                        <span>
                          <strong>{t.category}:</strong>{' '}
                          {translatedValue(item.category, t.categories)}
                        </span>

                        <span>
                          <strong>{t.location}:</strong> {item.location}
                        </span>

                        {isAdmin && (
                          <>
                            <span>
                              <strong>{t.citizen}:</strong>{' '}
                              {item.citizenName || '-'}
                            </span>

                            <span>
                              <strong>{t.email}:</strong>{' '}
                              {item.citizenEmail || '-'}
                            </span>

                            <span>
                              <strong>{t.department}:</strong>{' '}
                              {item.departmentName
                                ? translatedValue(item.departmentName, t.departments)
                                : t.notAssigned}
                            </span>

                            <span>
                              <strong>{t.officerLabel}:</strong>{' '}
                              {item.officerName || t.notAssigned}
                            </span>
                          </>
                        )}
                      </div>

                      {item.status === 'RESOLVED' && (
                        <div className="evidence-section">
                          <div>
                            <strong>{t.resolutionRemarks}:</strong>
                            <p className="role-description">
                              {item.resolutionRemarks || '-'}
                            </p>
                            {item.resolvedAt && (
                              <span className="muted">
                                {t.resolvedOn}: {new Date(item.resolvedAt).toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Complaint photo/video evidence */}
                      <div className="evidence-section">
                        <strong>{t.evidence}:</strong>

                        {item.evidenceFileName ? (
                          <a
                            className="evidence-link"
                            href={`${API}/api/complaints/${item.id}/evidence`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {t.openEvidence}
                          </a>
                        ) : (
                          <span className="muted">{t.noEvidence}</span>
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
                            <option value="">{t.selectDepartment}</option>

                            {departments.map(department => (
                              <option
                                key={department.id}
                                value={department.id}
                              >
                                {translatedValue(department.name, t.departments)}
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
                            <option value="">{t.selectOfficer}</option>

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
                              ? t.assigning
                              : t.assignComplaint}
                          </button>
                        </div>
                      ) : (
                        <div className="officer-status-control">
                          <label htmlFor={`status-${item.id}`}>
                            {t.updateStatus}
                          </label>

                          <select
                            id={`status-${item.id}`}
                            value={item.status}
                            disabled={busyId === item.id}
                            onChange={e =>
                              handleStatusSelection(item.id, e.target.value)
                            }
                          >
                            {STATUSES.map(status => (
                              <option key={status} value={status}>
                                {statusLabel(status, t)}
                              </option>
                            ))}
                          </select>

                          {busyId === item.id && (
                            <span className="muted">{t.saving}</span>
                          )}
                        </div>
                      )}

                      {!isAdmin && resolutionPromptId === item.id && (
                        <div className="evidence-section">
                          <div style={{ width: '100%' }}>
                            <label
                              htmlFor={`resolution-${item.id}`}
                              style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}
                            >
                              {t.resolutionRemarks} *
                            </label>
                            <textarea
                              id={`resolution-${item.id}`}
                              rows={4}
                              maxLength={2000}
                              value={resolutionDrafts[item.id] || ''}
                              placeholder={t.resolutionRemarksPlaceholder}
                              disabled={busyId === item.id}
                              onChange={e =>
                                setResolutionDrafts(previous => ({
                                  ...previous,
                                  [item.id]: e.target.value
                                }))
                              }
                              style={{
                                width: '100%',
                                boxSizing: 'border-box',
                                padding: 13,
                                border: '1px solid #dce3ee',
                                borderRadius: 8,
                                font: 'inherit',
                                resize: 'vertical'
                              }}
                            />
                            <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                              <button
                                className="primary-btn"
                                disabled={busyId === item.id || !(resolutionDrafts[item.id] || '').trim()}
                                onClick={() => confirmResolution(item.id)}
                              >
                                {busyId === item.id ? t.saving : t.submitResolution}
                              </button>
                              <button
                                type="button"
                                className="secondary-btn"
                                disabled={busyId === item.id}
                                onClick={() => {
                                  setResolutionPromptId(null)
                                  setError('')
                                }}
                              >
                                {t.cancel || 'Cancel'}
                              </button>
                            </div>
                          </div>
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
        <p>{t.footer}</p>
      </footer>
    </div>
  )
}

export default RoleDashboard
