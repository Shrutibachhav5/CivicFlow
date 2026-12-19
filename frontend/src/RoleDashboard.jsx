
import { useEffect, useState } from 'react'

const API = 'http://localhost:8080'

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
    pending: 'Pending / Active',
    resolved: 'Resolved',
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
    complaintAssigned: 'Complaint assigned successfully.',
    statusUpdated: 'Complaint status updated.',
    officerCreated: 'Officer account created successfully.',
    selectBoth: 'Please select both a department and an officer.',
    loadError: 'Could not load dashboard data.',
    requestError: 'Request failed',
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
    admin: 'à¤ªà¥à¤°à¤¶à¤¾à¤¸à¤•',
    officer: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    logout: 'à¤¬à¤¾à¤¹à¥‡à¤° à¤ªà¤¡à¤¾',
    language: 'à¤­à¤¾à¤·à¤¾',
    adminCenter: 'à¤ªà¥à¤°à¤¶à¤¾à¤¸à¤¨ à¤•à¥‡à¤‚à¤¦à¥à¤°',
    officerWorkspace: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤•à¤¾à¤°à¥à¤¯à¤•à¥à¤·à¥‡à¤¤à¥à¤°',
    adminDashboard: 'à¤ªà¥à¤°à¤¶à¤¾à¤¸à¤• à¤¡à¥…à¤¶à¤¬à¥‹à¤°à¥à¤¡',
    officerDashboard: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¡à¥…à¤¶à¤¬à¥‹à¤°à¥à¤¡',
    adminDescription: 'à¤¤à¤•à¥à¤°à¤¾à¤°à¥€à¤‚à¤µà¤° à¤²à¤•à¥à¤· à¤ à¥‡à¤µà¤¾, à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤µà¥à¤¯à¤µà¤¸à¥à¤¥à¤¾à¤ªà¤¿à¤¤ à¤•à¤°à¤¾ à¤†à¤£à¤¿ à¤¨à¤¾à¤—à¤°à¥€ à¤¸à¥‡à¤µà¤¾à¤‚à¤®à¤§à¥à¤¯à¥‡ à¤¸à¤®à¤¨à¥à¤µà¤¯ à¤¸à¤¾à¤§à¤¾.',
    officerDescription: 'à¤¤à¥à¤®à¥à¤¹à¤¾à¤²à¤¾ à¤¦à¤¿à¤²à¥‡à¤²à¥à¤¯à¤¾ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€ à¤¤à¤ªà¤¾à¤¸à¤¾ à¤†à¤£à¤¿ à¤¨à¤¾à¤—à¤°à¤¿à¤•à¤¾à¤‚à¤¨à¤¾ à¤®à¤¾à¤¹à¤¿à¤¤à¥€ à¤¦à¥à¤¯à¤¾.',
    refresh: 'à¤®à¤¾à¤¹à¤¿à¤¤à¥€ à¤°à¤¿à¤«à¥à¤°à¥‡à¤¶ à¤•à¤°à¤¾',
    loading: 'à¤¡à¥…à¤¶à¤¬à¥‹à¤°à¥à¤¡ à¤²à¥‹à¤¡ à¤¹à¥‹à¤¤ à¤†à¤¹à¥‡...',
    total: 'à¤à¤•à¥‚à¤£ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€',
    pending: 'à¤ªà¥à¤°à¤²à¤‚à¤¬à¤¿à¤¤ / à¤¸à¥à¤°à¥‚',
    resolved: 'à¤¨à¤¿à¤°à¤¾à¤•à¤°à¤£ à¤à¤¾à¤²à¥‡à¤²à¥à¤¯à¤¾',
    unassigned: 'à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤¨ à¤•à¥‡à¤²à¥‡à¤²à¥à¤¯à¤¾',
    officers: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    officerManagement: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤µà¥à¤¯à¤µà¤¸à¥à¤¥à¤¾à¤ªà¤¨',
    createOfficerDescription: 'à¤¤à¤•à¥à¤°à¤¾à¤°à¥€ à¤¹à¤¾à¤¤à¤¾à¤³à¤£à¥à¤¯à¤¾à¤¸à¤¾à¤ à¥€ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤–à¤¾à¤¤à¥€ à¤¤à¤¯à¤¾à¤° à¤•à¤°à¤¾.',
    officerName: 'à¤…à¤§à¤¿à¤•à¤¾à¤±à¥à¤¯à¤¾à¤šà¥‡ à¤ªà¥‚à¤°à¥à¤£ à¤¨à¤¾à¤µ',
    officerEmail: 'à¤…à¤§à¤¿à¤•à¤¾à¤±à¥à¤¯à¤¾à¤šà¤¾ à¤ˆà¤®à¥‡à¤²',
    temporaryPassword: 'à¤¤à¤¾à¤¤à¥à¤ªà¥à¤°à¤¤à¤¾ à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡ (8-72 à¤…à¤•à¥à¤·à¤°à¥‡)',
    creating: 'à¤¤à¤¯à¤¾à¤° à¤¹à¥‹à¤¤ à¤†à¤¹à¥‡...',
    createOfficer: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¤à¤¯à¤¾à¤° à¤•à¤°à¤¾',
    registeredOfficers: 'à¤¨à¥‹à¤‚à¤¦à¤£à¥€à¤•à¥ƒà¤¤ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    noOfficers: 'à¤•à¥‹à¤£à¤¤à¥‡à¤¹à¥€ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤†à¤¢à¤³à¤²à¥‡ à¤¨à¤¾à¤¹à¥€à¤¤.',
    allComplaints: 'à¤¸à¤°à¥à¤µ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€',
    assignedComplaints: 'à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤•à¥‡à¤²à¥‡à¤²à¥à¤¯à¤¾ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€',
    allComplaintsDescription: 'à¤¸à¤°à¥à¤µ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€ à¤¤à¤ªà¤¾à¤¸à¤¾ à¤†à¤£à¤¿ à¤¯à¥‹à¤—à¥à¤¯ à¤µà¤¿à¤­à¤¾à¤—à¤¾à¤²à¤¾ à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤•à¤°à¤¾.',
    assignedComplaintsDescription: 'à¤¤à¥à¤®à¥à¤¹à¤¾à¤²à¤¾ à¤¦à¤¿à¤²à¥‡à¤²à¥à¤¯à¤¾ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€à¤‚à¤šà¥€ à¤ªà¥à¤°à¤—à¤¤à¥€ à¤…à¤¦à¥à¤¯à¤¯à¤¾à¤µà¤¤ à¤•à¤°à¤¾.',
    records: 'à¤¨à¥‹à¤‚à¤¦à¥€',
    noComplaints: 'à¤•à¥‹à¤£à¤¤à¥à¤¯à¤¾à¤¹à¥€ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¾à¤¹à¥€à¤¤.',
    category: 'à¤ªà¥à¤°à¤•à¤¾à¤°',
    location: 'à¤ à¤¿à¤•à¤¾à¤£',
    citizen: 'à¤¨à¤¾à¤—à¤°à¤¿à¤•',
    email: 'à¤ˆà¤®à¥‡à¤²',
    department: 'à¤µà¤¿à¤­à¤¾à¤—',
    officerLabel: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    notAssigned: 'à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤•à¥‡à¤²à¥‡à¤²à¥‡ à¤¨à¤¾à¤¹à¥€',
    selectDepartment: 'à¤µà¤¿à¤­à¤¾à¤— à¤¨à¤¿à¤µà¤¡à¤¾',
    selectOfficer: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¨à¤¿à¤µà¤¡à¤¾',
    assigning: 'à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤•à¤°à¤¤ à¤†à¤¹à¥‡...',
    assignComplaint: 'à¤¤à¤•à¥à¤°à¤¾à¤° à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤•à¤°à¤¾',
    updateStatus: 'à¤¸à¥à¤¥à¤¿à¤¤à¥€ à¤…à¤¦à¥à¤¯à¤¯à¤¾à¤µà¤¤ à¤•à¤°à¤¾',
    saving: 'à¤œà¤¤à¤¨ à¤¹à¥‹à¤¤ à¤†à¤¹à¥‡...',
    submitted: 'à¤¸à¤¾à¤¦à¤° à¤•à¥‡à¤²à¥‡à¤²à¥€',
    underReview: 'à¤ªà¥à¤¨à¤°à¤¾à¤µà¤²à¥‹à¤•à¤¨ à¤¸à¥à¤°à¥‚',
    inProgress: 'à¤•à¤¾à¤® à¤¸à¥à¤°à¥‚',
    rejected: 'à¤¨à¤¾à¤•à¤¾à¤°à¤²à¥‡à¤²à¥€',
    complaintAssigned: 'à¤¤à¤•à¥à¤°à¤¾à¤° à¤¯à¤¶à¤¸à¥à¤µà¥€à¤°à¤¿à¤¤à¥à¤¯à¤¾ à¤¨à¤¿à¤¯à¥à¤•à¥à¤¤ à¤•à¥‡à¤²à¥€.',
    statusUpdated: 'à¤¤à¤•à¥à¤°à¤¾à¤°à¥€à¤šà¥€ à¤¸à¥à¤¥à¤¿à¤¤à¥€ à¤…à¤¦à¥à¤¯à¤¯à¤¾à¤µà¤¤ à¤•à¥‡à¤²à¥€.',
    officerCreated: 'à¤…à¤§à¤¿à¤•à¤¾à¤±à¥à¤¯à¤¾à¤šà¥‡ à¤–à¤¾à¤¤à¥‡ à¤¯à¤¶à¤¸à¥à¤µà¥€à¤°à¤¿à¤¤à¥à¤¯à¤¾ à¤¤à¤¯à¤¾à¤° à¤•à¥‡à¤²à¥‡.',
    selectBoth: 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤µà¤¿à¤­à¤¾à¤— à¤†à¤£à¤¿ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¦à¥‹à¤¨à¥à¤¹à¥€ à¤¨à¤¿à¤µà¤¡à¤¾.',
    loadError: 'à¤¡à¥…à¤¶à¤¬à¥‹à¤°à¥à¤¡à¤šà¥€ à¤®à¤¾à¤¹à¤¿à¤¤à¥€ à¤²à¥‹à¤¡ à¤•à¤°à¤¤à¤¾ à¤†à¤²à¥€ à¤¨à¤¾à¤¹à¥€.',
    requestError: 'à¤µà¤¿à¤¨à¤‚à¤¤à¥€ à¤…à¤¯à¤¶à¤¸à¥à¤µà¥€',
    footer: 'à¤œà¤¬à¤¾à¤¬à¤¦à¤¾à¤° à¤¨à¤¾à¤—à¤°à¥€ à¤¸à¥‡à¤µà¤¾à¤‚à¤¦à¥à¤µà¤¾à¤°à¥‡ à¤‰à¤¤à¥à¤¤à¤® à¤¸à¤®à¥à¤¦à¤¾à¤¯ à¤¨à¤¿à¤°à¥à¤®à¤¾à¤£ à¤•à¤°à¥‚à¤¯à¤¾.',
    categories: {
      GARBAGE: 'à¤•à¤šà¤°à¤¾',
      WASTE: 'à¤•à¤šà¤°à¤¾',
      WATER: 'à¤ªà¤¾à¤£à¥€',
      WATER_SUPPLY: 'à¤ªà¤¾à¤£à¥€à¤ªà¥à¤°à¤µà¤ à¤¾',
      WATER_POLLUTION: 'à¤œà¤²à¤ªà¥à¤°à¤¦à¥‚à¤·à¤£',
      ROAD: 'à¤°à¤¸à¥à¤¤à¤¾',
      ROADS: 'à¤°à¤¸à¥à¤¤à¥‡',
      ROAD_DAMAGE: 'à¤°à¤¸à¥à¤¤à¥à¤¯à¤¾à¤šà¥‡ à¤¨à¥à¤•à¤¸à¤¾à¤¨',
      STREETLIGHT: 'à¤ªà¤¥à¤¦à¤¿à¤µà¤¾',
      STREET_LIGHT: 'à¤ªà¤¥à¤¦à¤¿à¤µà¤¾',
      STREETLIGHT_NOT_WORKING: 'à¤ªà¤¥à¤¦à¤¿à¤µà¤¾ à¤¬à¤‚à¤¦ à¤†à¤¹à¥‡',
      ELECTRICITY: 'à¤µà¥€à¤œ',
      DRAINAGE: 'à¤—à¤Ÿà¤¾à¤°',
      PUBLIC_HEALTH: 'à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤†à¤°à¥‹à¤—à¥à¤¯',
      OTHER: 'à¤‡à¤¤à¤°'
    },
    departments: {
      Sanitation: 'à¤¸à¥à¤µà¤šà¥à¤›à¤¤à¤¾',
      Roads: 'à¤°à¤¸à¥à¤¤à¥‡',
      'Water Supply': 'à¤ªà¤¾à¤£à¥€à¤ªà¥à¤°à¤µà¤ à¤¾',
      Electricity: 'à¤µà¥€à¤œ',
      'Public Health': 'à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤†à¤°à¥‹à¤—à¥à¤¯'
    }
  },

  hi: {
    complaintNumber: 'शिकायत संख्या',
    admin: 'à¤ªà¥à¤°à¤¶à¤¾à¤¸à¤•',
    officer: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    logout: 'à¤²à¥‰à¤— à¤†à¤‰à¤Ÿ',
    language: 'à¤­à¤¾à¤·à¤¾',
    adminCenter: 'à¤ªà¥à¤°à¤¶à¤¾à¤¸à¤¨ à¤•à¥‡à¤‚à¤¦à¥à¤°',
    officerWorkspace: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤•à¤¾à¤°à¥à¤¯à¤•à¥à¤·à¥‡à¤¤à¥à¤°',
    adminDashboard: 'à¤ªà¥à¤°à¤¶à¤¾à¤¸à¤• à¤¡à¥ˆà¤¶à¤¬à¥‹à¤°à¥à¤¡',
    officerDashboard: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¡à¥ˆà¤¶à¤¬à¥‹à¤°à¥à¤¡',
    adminDescription: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‹à¤‚ à¤•à¥€ à¤¨à¤¿à¤—à¤°à¤¾à¤¨à¥€ à¤•à¤°à¥‡à¤‚, à¤…à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤¯à¥‹à¤‚ à¤•à¤¾ à¤ªà¥à¤°à¤¬à¤‚à¤§à¤¨ à¤•à¤°à¥‡à¤‚ à¤”à¤° à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¸à¥‡à¤µà¤¾à¤“à¤‚ à¤®à¥‡à¤‚ à¤¸à¤®à¤¨à¥à¤µà¤¯ à¤•à¤°à¥‡à¤‚à¥¤',
    officerDescription: 'à¤†à¤ªà¤•à¥‹ à¤¸à¥Œà¤‚à¤ªà¥€ à¤—à¤ˆ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‹à¤‚ à¤•à¥€ à¤¸à¤®à¥€à¤•à¥à¤·à¤¾ à¤•à¤°à¥‡à¤‚ à¤”à¤° à¤¨à¤¾à¤—à¤°à¤¿à¤•à¥‹à¤‚ à¤•à¥‹ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤¦à¥‡à¤‚à¥¤',
    refresh: 'à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤°à¥€à¤«à¥à¤°à¥‡à¤¶ à¤•à¤°à¥‡à¤‚',
    loading: 'à¤¡à¥ˆà¤¶à¤¬à¥‹à¤°à¥à¤¡ à¤²à¥‹à¤¡ à¤¹à¥‹ à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
    total: 'à¤•à¥à¤² à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‡à¤‚',
    pending: 'à¤²à¤‚à¤¬à¤¿à¤¤ / à¤¸à¤•à¥à¤°à¤¿à¤¯',
    resolved: 'à¤¹à¤² à¤•à¥€ à¤—à¤ˆ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‡à¤‚',
    unassigned: 'à¤¨à¤¹à¥€à¤‚ à¤¸à¥Œà¤‚à¤ªà¥€ à¤—à¤ˆ',
    officers: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    officerManagement: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤ªà¥à¤°à¤¬à¤‚à¤§à¤¨',
    createOfficerDescription: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‹à¤‚ à¤•à¥‹ à¤¸à¤‚à¤­à¤¾à¤²à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤–à¤¾à¤¤à¥‡ à¤¬à¤¨à¤¾à¤à¤à¥¤',
    officerName: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤•à¤¾ à¤ªà¥‚à¤°à¤¾ à¤¨à¤¾à¤®',
    officerEmail: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤•à¤¾ à¤ˆà¤®à¥‡à¤²',
    temporaryPassword: 'à¤…à¤¸à¥à¤¥à¤¾à¤¯à¥€ à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡ (8-72 à¤…à¤•à¥à¤·à¤°)',
    creating: 'à¤¬à¤¨à¤¾à¤¯à¤¾ à¤œà¤¾ à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
    createOfficer: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¬à¤¨à¤¾à¤à¤',
    registeredOfficers: 'à¤ªà¤‚à¤œà¥€à¤•à¥ƒà¤¤ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    noOfficers: 'à¤•à¥‹à¤ˆ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¤¾à¥¤',
    allComplaints: 'à¤¸à¤­à¥€ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‡à¤‚',
    assignedComplaints: 'à¤¸à¥Œà¤‚à¤ªà¥€ à¤—à¤ˆ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‡à¤‚',
    allComplaintsDescription: 'à¤¸à¤­à¥€ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‹à¤‚ à¤•à¥€ à¤¸à¤®à¥€à¤•à¥à¤·à¤¾ à¤•à¤°à¥‡à¤‚ à¤”à¤° à¤¸à¤¹à¥€ à¤µà¤¿à¤­à¤¾à¤— à¤•à¥‹ à¤¸à¥Œà¤‚à¤ªà¥‡à¤‚à¥¤',
    assignedComplaintsDescription: 'à¤†à¤ªà¤•à¥‹ à¤¸à¥Œà¤‚à¤ªà¥€ à¤—à¤ˆ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤à¥‹à¤‚ à¤•à¥€ à¤ªà¥à¤°à¤—à¤¤à¤¿ à¤…à¤ªà¤¡à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚à¥¤',
    records: 'à¤°à¤¿à¤•à¥‰à¤°à¥à¤¡',
    noComplaints: 'à¤•à¥‹à¤ˆ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤',
    category: 'à¤¶à¥à¤°à¥‡à¤£à¥€',
    location: 'à¤¸à¥à¤¥à¤¾à¤¨',
    citizen: 'à¤¨à¤¾à¤—à¤°à¤¿à¤•',
    email: 'à¤ˆà¤®à¥‡à¤²',
    department: 'à¤µà¤¿à¤­à¤¾à¤—',
    officerLabel: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€',
    notAssigned: 'à¤¨à¤¹à¥€à¤‚ à¤¸à¥Œà¤‚à¤ªà¤¾ à¤—à¤¯à¤¾',
    selectDepartment: 'à¤µà¤¿à¤­à¤¾à¤— à¤šà¥à¤¨à¥‡à¤‚',
    selectOfficer: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤šà¥à¤¨à¥‡à¤‚',
    assigning: 'à¤¸à¥Œà¤‚à¤ªà¤¾ à¤œà¤¾ à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
    assignComplaint: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤¸à¥Œà¤‚à¤ªà¥‡à¤‚',
    updateStatus: 'à¤¸à¥à¤¥à¤¿à¤¤à¤¿ à¤…à¤ªà¤¡à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚',
    saving: 'à¤¸à¤¹à¥‡à¤œà¤¾ à¤œà¤¾ à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
    submitted: 'à¤œà¤®à¤¾ à¤•à¥€ à¤—à¤ˆ',
    underReview: 'à¤¸à¤®à¥€à¤•à¥à¤·à¤¾ à¤œà¤¾à¤°à¥€',
    inProgress: 'à¤•à¤¾à¤® à¤œà¤¾à¤°à¥€',
    rejected: 'à¤…à¤¸à¥à¤µà¥€à¤•à¥ƒà¤¤',
    complaintAssigned: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤¸à¤«à¤²à¤¤à¤¾à¤ªà¥‚à¤°à¥à¤µà¤• à¤¸à¥Œà¤‚à¤ª à¤¦à¥€ à¤—à¤ˆà¥¤',
    statusUpdated: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤•à¥€ à¤¸à¥à¤¥à¤¿à¤¤à¤¿ à¤…à¤ªà¤¡à¥‡à¤Ÿ à¤•à¤° à¤¦à¥€ à¤—à¤ˆà¥¤',
    officerCreated: 'à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤•à¤¾ à¤–à¤¾à¤¤à¤¾ à¤¸à¤«à¤²à¤¤à¤¾à¤ªà¥‚à¤°à¥à¤µà¤• à¤¬à¤¨à¤¾à¤¯à¤¾ à¤—à¤¯à¤¾à¥¤',
    selectBoth: 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤µà¤¿à¤­à¤¾à¤— à¤”à¤° à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¦à¥‹à¤¨à¥‹à¤‚ à¤šà¥à¤¨à¥‡à¤‚à¥¤',
    loadError: 'à¤¡à¥ˆà¤¶à¤¬à¥‹à¤°à¥à¤¡ à¤•à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤²à¥‹à¤¡ à¤¨à¤¹à¥€à¤‚ à¤¹à¥‹ à¤¸à¤•à¥€à¥¤',
    requestError: 'à¤…à¤¨à¥à¤°à¥‹à¤§ à¤µà¤¿à¤«à¤²',
    footer: 'à¤œà¤µà¤¾à¤¬à¤¦à¥‡à¤¹ à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¸à¥‡à¤µà¤¾à¤“à¤‚ à¤•à¥‡ à¤®à¤¾à¤§à¥à¤¯à¤® à¤¸à¥‡ à¤¬à¥‡à¤¹à¤¤à¤° à¤¸à¤®à¥à¤¦à¤¾à¤¯ à¤¬à¤¨à¤¾à¤à¤à¥¤',
    categories: {
      GARBAGE: 'à¤•à¤šà¤°à¤¾',
      WASTE: 'à¤•à¤šà¤°à¤¾',
      WATER: 'à¤ªà¤¾à¤¨à¥€',
      WATER_SUPPLY: 'à¤œà¤² à¤†à¤ªà¥‚à¤°à¥à¤¤à¤¿',
      WATER_POLLUTION: 'à¤œà¤² à¤ªà¥à¤°à¤¦à¥‚à¤·à¤£',
      ROAD: 'à¤¸à¤¡à¤¼à¤•',
      ROADS: 'à¤¸à¤¡à¤¼à¤•à¥‡à¤‚',
      ROAD_DAMAGE: 'à¤¸à¤¡à¤¼à¤• à¤•à¥€ à¤•à¥à¤·à¤¤à¤¿',
      STREETLIGHT: 'à¤¸à¥à¤Ÿà¥à¤°à¥€à¤Ÿ à¤²à¤¾à¤‡à¤Ÿ',
      STREET_LIGHT: 'à¤¸à¥à¤Ÿà¥à¤°à¥€à¤Ÿ à¤²à¤¾à¤‡à¤Ÿ',
      STREETLIGHT_NOT_WORKING: 'à¤¸à¥à¤Ÿà¥à¤°à¥€à¤Ÿ à¤²à¤¾à¤‡à¤Ÿ à¤•à¤¾à¤® à¤¨à¤¹à¥€à¤‚ à¤•à¤° à¤°à¤¹à¥€',
      ELECTRICITY: 'à¤¬à¤¿à¤œà¤²à¥€',
      DRAINAGE: 'à¤¨à¤¾à¤²à¥€',
      PUBLIC_HEALTH: 'à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯',
      OTHER: 'à¤…à¤¨à¥à¤¯'
    },
    departments: {
      Sanitation: 'à¤¸à¥à¤µà¤šà¥à¤›à¤¤à¤¾',
      Roads: 'à¤¸à¤¡à¤¼à¤•à¥‡à¤‚',
      'Water Supply': 'à¤œà¤² à¤†à¤ªà¥‚à¤°à¥à¤¤à¤¿',
      Electricity: 'à¤¬à¤¿à¤œà¤²à¥€',
      'Public Health': 'à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯'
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

  async function updateStatus(complaintId, status) {
    setBusyId(complaintId)
    setError('')
    setMessage('')

    try {
      await request(`/api/officer/complaints/${complaintId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      })

      setMessage(`${t.statusUpdated} (#${complaintId})`)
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
        .role-dashboard footer {
          text-align: center;
          padding: 30px 15px;
          color: #64748b;
          font-size: 13px;
        }
        .role-dashboard footer strong { color: #17233b; font-size: 16px; }
        @media (max-width: 950px) {
          .role-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .officer-create-form { grid-template-columns: 1fr 1fr; }
          .assignment-controls { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .role-topbar, .role-heading {
            flex-direction: column;
            align-items: flex-start;
          }
          .role-stats { grid-template-columns: 1fr 1fr; }
          .officer-create-form, .assignment-controls { grid-template-columns: 1fr; }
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
            <option value="mr">à¤®à¤°à¤¾à¤ à¥€</option>
            <option value="hi">à¤¹à¤¿à¤¨à¥à¤¦à¥€</option>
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
                  {total} {t.records}
                </span>
              </div>

              {complaints.length === 0 ? (
                <p className="muted">{t.noComplaints}</p>
              ) : (
                <div className="role-complaint-list">
                  {complaints.map(item => (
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
                              updateStatus(item.id, e.target.value)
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

