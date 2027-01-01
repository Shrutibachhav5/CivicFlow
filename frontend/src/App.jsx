import { useEffect, useRef, useState } from 'react'
import './App.css'
import RoleDashboard from './RoleDashboard'
import LocationPicker from './LocationPicker'
import ComplaintTimeline from './ComplaintTimeline'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const words = {
  en: {
    home: 'Home', features: 'Features', login: 'Login', register: 'Register',
    getStarted: 'Get Started', tagline: 'SMART CIVIC ISSUE MANAGEMENT PLATFORM',
    hero1: 'Report Issues.', hero2: 'Track Progress.',
    hero3: 'Build Better Communities.',
    intro: 'Report civic problems, connect with the right departments and follow every complaint until resolution.',
    report: 'Report an Issue', dashboard: 'Live Issue Dashboard',
    total: 'Total Issues', resolved: 'Resolved', pending: 'Pending',
    recent: 'Recent Complaints', why: 'WHY CIVICFLOW?',
    featureHeading: 'From Complaint to Resolution',
    f1: 'Easy Complaint Registration',
    f1d: 'Register civic problems with details and location.',
    f2: 'Smart Duplicate Detection',
    f2d: 'Find similar complaints before submitting.',
    f3: 'Department Recommendation',
    f3d: 'Help route complaints to the appropriate department.',
    welcome: 'Welcome Back', loginHeading: 'Login to CivicFlow',
    registerHeading: 'Create Your Account',
    loginSub: 'Access your citizen dashboard.',
    registerSub: 'Join CivicFlow and make your community better.',
    name: 'Full Name', email: 'Email Address', password: 'Password',
    confirm: 'Confirm Password', loginButton: 'Login',
    registerButton: 'Create Account', noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?', back: 'Back to Home',
    dashboardHeading: 'Citizen Dashboard',
    dashboardSub: 'Manage and track your civic complaints.',
    newComplaint: 'Submit a Complaint', title: 'Complaint Title',
    description: 'Description', category: 'Category', location: 'Location',
    mapHelp: 'Search for the problem area, then click the map or drag the pin to its exact location.',
    locationRequired: 'Please select the exact problem location on the map.',
    choose: 'Choose a category', garbage: 'Garbage / Waste',
    water: 'Water Supply', waterPollution: 'Water Pollution',
    electricity: 'Electricity', road: 'Road Damage',
    streetlight: 'Streetlight', streetlightNotWorking: 'Streetlight Not Working',
    brokenBench: 'Broken Public Bench', drainage: 'Drainage', other: 'Other',
    submit: 'Check & Submit Complaint', myComplaints: 'My Complaints',
    noComplaints: 'You have not submitted any complaints yet.',
    logout: 'Logout', status: 'Status', submitted: 'Submitted',
    underReview: 'Under Review', inProgress: 'In Progress',
    rejected: 'Rejected', duplicate: 'Similar Complaints Found',
    duplicateInfo: 'Some similar complaints already exist. Please review them.',
    similarity: 'Similarity', submitAnyway: 'Submit Anyway',
    revise: 'Go Back and Review', success: 'Complaint submitted successfully!',
    passwordMismatch: 'Passwords do not match.',
    passwordLength: 'Password must contain at least 8 characters.',
    genericError: 'Something went wrong. Please try again.',
    loading: 'Loading...', loadingDashboard: 'Loading dashboard...',
    dashboardError: 'Could not load dashboard data.',
    empty: 'No complaints yet.',
    footer: 'Building better communities through accountable civic services.',
    language: 'Language', resolvedStatus: 'Resolved',
    evidence: 'Photo / Video Evidence',
    evidenceHelp: 'Attach one photo or video (optional).',
    chooseFile: 'Choose Photo or Video', removeFile: 'Remove File',
    fileTooLarge: 'Photo must be at most 10 MB or video at most 50 MB.',
    invalidFile: 'Only JPG, PNG, WEBP, MP4 and WEBM files are allowed.',
    evidenceUploadFailed: 'Complaint saved, but evidence upload failed.',
    evidenceUploaded: 'Evidence uploaded successfully.',
    complaintNumber: 'Complaint ID',
    complaintRequired: 'Please complete all complaint fields.',
    uploadInProgress: 'Uploading evidence...', noEvidence: 'No evidence attached.',
    voiceInput: 'Speak your complaint', stopRecording: 'Stop recording',
    listening: 'Listening... Speak now.',
    voiceUnsupported: 'Voice input is not supported in this browser. Please type your complaint.',
    voicePermission: 'Microphone access was denied. Please allow microphone access or type your complaint.',
    voiceError: 'Voice input could not start. Please try again or type your complaint.'
  },

  mr: {
    home: 'मुख्यपृष्ठ', features: 'वैशिष्ट्ये', login: 'लॉग इन',
    register: 'नोंदणी', getStarted: 'सुरू करा',
    tagline: 'स्मार्ट नागरी समस्या व्यवस्थापन प्लॅटफॉर्म',
    hero1: 'समस्या नोंदवा.', hero2: 'प्रगती पाहा.',
    hero3: 'समुदाय सक्षम करा.',
    intro: 'नागरी समस्या नोंदवा आणि निराकरण होईपर्यंत तक्रारीचा मागोवा घ्या.',
    report: 'तक्रार नोंदवा', dashboard: 'थेट तक्रार डॅशबोर्ड',
    total: 'एकूण तक्रारी', resolved: 'निराकरण झालेल्या',
    pending: 'प्रलंबित', recent: 'अलीकडील तक्रारी',
    why: 'सिविकफ्लो का?', featureHeading: 'तक्रारीपासून निराकरणापर्यंत',
    f1: 'सोपी तक्रार नोंदणी', f1d: 'नागरी समस्या तपशीलासह नोंदवा.',
    f2: 'स्मार्ट डुप्लिकेट तपासणी', f2d: 'समान तक्रारी शोधा.',
    f3: 'विभागाची शिफारस', f3d: 'योग्य विभागाकडे तक्रार पाठवा.',
    welcome: 'पुन्हा स्वागत आहे',
    loginHeading: 'सिविकफ्लोमध्ये लॉग इन करा',
    registerHeading: 'तुमचे खाते तयार करा',
    loginSub: 'तुमच्या नागरिक डॅशबोर्डमध्ये प्रवेश करा.',
    registerSub: 'सिविकफ्लोमध्ये सहभागी व्हा.',
    name: 'पूर्ण नाव', email: 'ईमेल पत्ता', password: 'पासवर्ड',
    confirm: 'पासवर्ड पुन्हा टाका', loginButton: 'लॉग इन',
    registerButton: 'खाते तयार करा', noAccount: 'खाते नाही?',
    hasAccount: 'आधीच खाते आहे?', back: 'मुख्यपृष्ठावर परत',
    dashboardHeading: 'नागरिक डॅशबोर्ड',
    dashboardSub: 'तुमच्या नागरी तक्रारी व्यवस्थापित करा.',
    newComplaint: 'नवीन तक्रार नोंदवा', title: 'तक्रारीचे शीर्षक',
    description: 'समस्येचे वर्णन', category: 'तक्रारीचा प्रकार',
    location: 'ठिकाण',
    mapHelp: 'à¤¸à¤®à¤¸à¥à¤¯à¥‡à¤šà¥‡ à¤ à¤¿à¤•à¤¾à¤£ à¤¶à¥‹à¤§à¤¾. à¤¨à¤•à¤¾à¤¶à¤¾à¤µà¤° à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¥‚à¤¨ à¤•à¤¿à¤‚à¤µà¤¾ à¤ªà¤¿à¤¨ à¤¹à¤²à¤µà¥‚à¤¨ à¤…à¤šà¥‚à¤• à¤œà¤¾à¤—à¤¾ à¤¨à¤¿à¤µà¤¡à¤¾.',
    locationRequired: 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¨à¤•à¤¾à¤¶à¤¾à¤µà¤° à¤¸à¤®à¤¸à¥à¤¯à¥‡à¤šà¥‡ à¤…à¤šà¥‚à¤• à¤ à¤¿à¤•à¤¾à¤£ à¤¨à¤¿à¤µà¤¡à¤¾.',
    choose: 'प्रकार निवडा', garbage: 'कचरा / स्वच्छता',
    water: 'पाणीपुरवठा', waterPollution: 'जलप्रदूषण',
    electricity: 'à¤µà¥€à¤œà¤ªà¥à¤°à¤µà¤ à¤¾', road: 'रस्त्यांची दुरवस्था',
    streetlight: 'पथदिवे', streetlightNotWorking: 'पथदिवा बंद आहे',
    brokenBench: 'à¤¤à¥à¤Ÿà¤²à¥‡à¤²à¥‡ à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤¬à¤¾à¤•', drainage: 'गटार व्यवस्था',
    other: 'इतर', submit: 'तपासा आणि तक्रार नोंदवा',
    myComplaints: 'माझ्या तक्रारी',
    noComplaints: 'अद्याप तक्रारी नोंदवलेल्या नाहीत.',
    logout: 'लॉग आउट', status: 'स्थिती', submitted: 'नोंदवलेली',
    underReview: 'तपासणी सुरू', inProgress: 'काम सुरू',
    rejected: 'नाकारलेली', duplicate: 'समान तक्रारी आढळल्या',
    duplicateInfo: 'यासारख्या तक्रारी आधीच नोंदवल्या आहेत.',
    similarity: 'साम्य', submitAnyway: 'तरीही तक्रार नोंदवा',
    revise: 'परत जाऊन तपासा',
    success: 'तक्रार यशस्वीरित्या नोंदवली!',
    passwordMismatch: 'दोन्ही पासवर्ड जुळत नाहीत.',
    passwordLength: 'पासवर्ड किमान ८ अक्षरांचा असावा.',
    genericError: 'काहीतरी चूक झाली. पुन्हा प्रयत्न करा.',
    loading: 'लोड होत आहे...', loadingDashboard: 'डॅशबोर्ड लोड होत आहे...',
    dashboardError: 'डॅशबोर्ड माहिती उपलब्ध नाही.',
    empty: 'अद्याप तक्रारी नाहीत.',
    footer: 'जबाबदार नागरी सेवांमधून सक्षम समुदाय घडवूया.',
    language: 'भाषा', resolvedStatus: 'निराकरण झाले',
    evidence: 'à¤«à¥‹à¤Ÿà¥‹ / à¤µà¥à¤¹à¤¿à¤¡à¤¿à¤“ à¤ªà¥à¤°à¤¾à¤µà¤¾',
    evidenceHelp: 'à¤¨à¤¾à¤—à¤°à¥€ à¤¸à¤®à¤¸à¥à¤¯à¥‡à¤šà¤¾ à¤«à¥‹à¤Ÿà¥‹ à¤•à¤¿à¤‚à¤µà¤¾ à¤µà¥à¤¹à¤¿à¤¡à¤¿à¤“ à¤œà¥‹à¤¡à¤¾.',
    chooseFile: 'à¤«à¥‹à¤Ÿà¥‹ à¤•à¤¿à¤‚à¤µà¤¾ à¤µà¥à¤¹à¤¿à¤¡à¤¿à¤“ à¤¨à¤¿à¤µà¤¡à¤¾', removeFile: 'à¤«à¤¾à¤‡à¤² à¤•à¤¾à¤¢à¤¾',
    fileTooLarge: 'à¤«à¥‹à¤Ÿà¥‹ à¤•à¤®à¤¾à¤² à¥§à¥¦ MB à¤†à¤£à¤¿ à¤µà¥à¤¹à¤¿à¤¡à¤¿à¤“ à¤•à¤®à¤¾à¤² à¥«à¥¦ MB à¤…à¤¸à¤¾à¤µà¤¾.',
    invalidFile: 'à¤«à¤•à¥à¤¤ JPG, PNG, WEBP, MP4 à¤†à¤£à¤¿ WEBM à¤«à¤¾à¤‡à¤² à¤¸à¥à¤µà¥€à¤•à¤¾à¤°à¤²à¥à¤¯à¤¾ à¤œà¤¾à¤¤à¤¾à¤¤.',
    evidenceUploadFailed: 'à¤¤à¤•à¥à¤°à¤¾à¤° à¤¨à¥‹à¤‚à¤¦à¤µà¤²à¥€, à¤ªà¤£ à¤ªà¥à¤°à¤¾à¤µà¤¾ à¤…à¤ªà¤²à¥‹à¤¡ à¤à¤¾à¤²à¤¾ à¤¨à¤¾à¤¹à¥€.',
    evidenceUploaded: 'à¤ªà¥à¤°à¤¾à¤µà¤¾ à¤¯à¤¶à¤¸à¥à¤µà¥€à¤°à¤¿à¤¤à¥à¤¯à¤¾ à¤…à¤ªà¤²à¥‹à¤¡ à¤à¤¾à¤²à¤¾.',
    complaintNumber: 'à¤¤à¤•à¥à¤°à¤¾à¤° à¤•à¥à¤°à¤®à¤¾à¤‚à¤•',
    complaintRequired: 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¤à¤•à¥à¤°à¤¾à¤°à¥€à¤šà¥€ à¤¸à¤°à¥à¤µ à¤®à¤¾à¤¹à¤¿à¤¤à¥€ à¤­à¤°à¤¾.',
    uploadInProgress: 'à¤ªà¥à¤°à¤¾à¤µà¤¾ à¤…à¤ªà¤²à¥‹à¤¡ à¤¹à¥‹à¤¤ à¤†à¤¹à¥‡...',
    noEvidence: 'à¤ªà¥à¤°à¤¾à¤µà¤¾ à¤œà¥‹à¤¡à¤²à¥‡à¤²à¤¾ à¤¨à¤¾à¤¹à¥€.',
    voiceInput: 'à¤¤à¥à¤®à¤šà¥€ à¤¤à¤•à¥à¤°à¤¾à¤° à¤¬à¥‹à¤²à¤¾', stopRecording: 'à¤°à¥‡à¤•à¥‰à¤°à¥à¤¡à¤¿à¤‚à¤— à¤¥à¤¾à¤‚à¤¬à¤µà¤¾',
    listening: 'à¤à¤•à¤¤ à¤†à¤¹à¥‡... à¤†à¤¤à¤¾ à¤¬à¥‹à¤²à¤¾.',
    voiceUnsupported: 'à¤¯à¤¾ à¤¬à¥à¤°à¤¾à¤‰à¤à¤°à¤®à¤§à¥à¤¯à¥‡ à¤†à¤µà¤¾à¤œà¤¾à¤¦à¥à¤µà¤¾à¤°à¥‡ à¤®à¤œà¤•à¥‚à¤° à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¾à¤¹à¥€. à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¤à¤•à¥à¤°à¤¾à¤° à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.',
    voicePermission: 'à¤®à¤¾à¤¯à¤•à¥à¤°à¥‹à¤«à¥‹à¤¨à¤šà¥€ à¤ªà¤°à¤µà¤¾à¤¨à¤—à¥€ à¤¨à¤¾à¤•à¤¾à¤°à¤²à¥€ à¤†à¤¹à¥‡. à¤ªà¤°à¤µà¤¾à¤¨à¤—à¥€ à¤¦à¥à¤¯à¤¾ à¤•à¤¿à¤‚à¤µà¤¾ à¤¤à¤•à¥à¤°à¤¾à¤° à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.',
    voiceError: 'à¤†à¤µà¤¾à¤œ à¤“à¤³à¤– à¤¸à¥à¤°à¥‚ à¤¹à¥‹à¤Š à¤¶à¤•à¤²à¥€ à¤¨à¤¾à¤¹à¥€. à¤ªà¥à¤¨à¥à¤¹à¤¾ à¤ªà¥à¤°à¤¯à¤¤à¥à¤¨ à¤•à¤°à¤¾ à¤•à¤¿à¤‚à¤µà¤¾ à¤¤à¤•à¥à¤°à¤¾à¤° à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¤¾.'
  },

  hi: {
    home: 'होम', features: 'विशेषताएँ', login: 'लॉग इन',
    register: 'रजिस्टर', getStarted: 'शुरू करें',
    tagline: 'स्मार्ट नागरिक समस्या प्रबंधन प्लेटफ़ॉर्म',
    hero1: 'समस्याएँ दर्ज करें.', hero2: 'प्रगति देखें.',
    hero3: 'समुदाय बेहतर बनाएँ.',
    intro: 'नागरिक समस्याएँ दर्ज करें और समाधान होने तक शिकायत ट्रैक करें।',
    report: 'शिकायत दर्ज करें', dashboard: 'लाइव शिकायत डैशबोर्ड',
    total: 'कुल शिकायतें', resolved: 'हल हुईं', pending: 'लंबित',
    recent: 'हाल की शिकायतें', why: 'सिविकफ्लो क्यों?',
    featureHeading: 'शिकायत से समाधान तक',
    f1: 'आसान शिकायत पंजीकरण', f1d: 'नागरिक समस्याएँ दर्ज करें।',
    f2: 'स्मार्ट डुप्लिकेट जाँच', f2d: 'समान शिकायतें खोजें।',
    f3: 'विभाग की सिफारिश', f3d: 'शिकायत सही विभाग तक पहुँचाएँ।',
    welcome: 'वापस स्वागत है',
    loginHeading: 'सिविकफ्लो में लॉग इन करें',
    registerHeading: 'अपना खाता बनाएँ',
    loginSub: 'अपने नागरिक डैशबोर्ड तक पहुँचें।',
    registerSub: 'सिविकफ्लो से जुड़ें।',
    name: 'पूरा नाम', email: 'ईमेल पता', password: 'पासवर्ड',
    confirm: 'पासवर्ड दोबारा लिखें', loginButton: 'लॉग इन',
    registerButton: 'खाता बनाएँ', noAccount: 'खाता नहीं है?',
    hasAccount: 'पहले से खाता है?', back: 'होम पर वापस जाएँ',
    dashboardHeading: 'नागरिक डैशबोर्ड',
    dashboardSub: 'अपनी नागरिक शिकायतों को ट्रैक करें।',
    newComplaint: 'नई शिकायत दर्ज करें', title: 'शिकायत का शीर्षक',
    description: 'समस्या का विवरण', category: 'श्रेणी',
    location: 'स्थान',
    mapHelp: 'à¤¸à¤®à¤¸à¥à¤¯à¤¾ à¤•à¤¾ à¤¸à¥à¤¥à¤¾à¤¨ à¤–à¥‹à¤œà¥‡à¤‚à¥¤ à¤«à¤¿à¤° à¤¨à¤•à¥à¤¶à¥‡ à¤ªà¤° à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¤•à¥‡ à¤¯à¤¾ à¤ªà¤¿à¤¨ à¤–à¤¿à¤¸à¤•à¤¾à¤•à¤° à¤¸à¤¹à¥€ à¤œà¤—à¤¹ à¤šà¥à¤¨à¥‡à¤‚à¥¤',
    locationRequired: 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¨à¤•à¥à¤¶à¥‡ à¤ªà¤° à¤¸à¤®à¤¸à¥à¤¯à¤¾ à¤•à¤¾ à¤¸à¤¹à¥€ à¤¸à¥à¤¥à¤¾à¤¨ à¤šà¥à¤¨à¥‡à¤‚à¥¤',
    choose: 'श्रेणी चुनें', garbage: 'कचरा / सफाई',
    water: 'जल आपूर्ति', waterPollution: 'जल प्रदूषण',
    electricity: 'à¤¬à¤¿à¤œà¤²à¥€', road: 'सड़क की समस्या',
    streetlight: 'स्ट्रीटलाइट',
    streetlightNotWorking: 'स्ट्रीट लाइट काम नहीं कर रही है',
    brokenBench: 'à¤Ÿà¥‚à¤Ÿà¥€ à¤¹à¥à¤ˆ à¤¸à¤¾à¤°à¥à¤µà¤œà¤¨à¤¿à¤• à¤¬à¥‡à¤‚à¤š', drainage: 'जल निकासी',
    other: 'अन्य', submit: 'जाँचें और शिकायत दर्ज करें',
    myComplaints: 'मेरी शिकायतें',
    noComplaints: 'अभी तक कोई शिकायत दर्ज नहीं हुई।',
    logout: 'लॉग आउट', status: 'स्थिति', submitted: 'दर्ज',
    underReview: 'समीक्षाधीन', inProgress: 'कार्य प्रगति पर',
    rejected: 'अस्वीकृत', duplicate: 'समान शिकायतें मिलीं',
    duplicateInfo: 'ऐसी शिकायतें पहले से दर्ज हैं।',
    similarity: 'समानता', submitAnyway: 'फिर भी दर्ज करें',
    revise: 'वापस जाकर जाँचें',
    success: 'शिकायत सफलतापूर्वक दर्ज हुई!',
    passwordMismatch: 'दोनों पासवर्ड मेल नहीं खाते।',
    passwordLength: 'पासवर्ड कम से कम ८ अक्षरों का होना चाहिए।',
    genericError: 'कुछ गलत हुआ। फिर प्रयास करें।',
    loading: 'लोड हो रहा है...', loadingDashboard: 'डैशबोर्ड लोड हो रहा है...',
    dashboardError: 'डैशबोर्ड डेटा उपलब्ध नहीं है।',
    empty: 'अभी कोई शिकायत नहीं है।',
    footer: 'जवाबदेह नागरिक सेवाओं से बेहतर समुदाय बनाएँ।',
    language: 'भाषा', resolvedStatus: 'हल हो गया',
    evidence: 'à¤«à¥‹à¤Ÿà¥‹ / à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤ªà¥à¤°à¤®à¤¾à¤£',
    evidenceHelp: 'à¤¨à¤¾à¤—à¤°à¤¿à¤• à¤¸à¤®à¤¸à¥à¤¯à¤¾ à¤¦à¤¿à¤–à¤¾à¤¨à¥‡ à¤µà¤¾à¤²à¤¾ à¤«à¥‹à¤Ÿà¥‹ à¤¯à¤¾ à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤œà¥‹à¤¡à¤¼à¥‡à¤‚à¥¤',
    chooseFile: 'à¤«à¥‹à¤Ÿà¥‹ à¤¯à¤¾ à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤šà¥à¤¨à¥‡à¤‚', removeFile: 'à¤«à¤¼à¤¾à¤‡à¤² à¤¹à¤Ÿà¤¾à¤à¤',
    fileTooLarge: 'à¤«à¥‹à¤Ÿà¥‹ à¤…à¤§à¤¿à¤•à¤¤à¤® à¥§à¥¦ MB à¤”à¤° à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤…à¤§à¤¿à¤•à¤¤à¤® à¥«à¥¦ MB à¤¹à¥‹à¤¨à¤¾ à¤šà¤¾à¤¹à¤¿à¤à¥¤',
    invalidFile: 'à¤•à¥‡à¤µà¤² JPG, PNG, WEBP, MP4 à¤”à¤° WEBM à¤«à¤¼à¤¾à¤‡à¤²à¥‡à¤‚ à¤¸à¥à¤µà¥€à¤•à¤¾à¤° à¤•à¥€ à¤œà¤¾à¤¤à¥€ à¤¹à¥ˆà¤‚à¥¤',
    evidenceUploadFailed: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤¦à¤°à¥à¤œ à¤¹à¥à¤ˆ, à¤²à¥‡à¤•à¤¿à¤¨ à¤ªà¥à¤°à¤®à¤¾à¤£ à¤…à¤ªà¤²à¥‹à¤¡ à¤¨à¤¹à¥€à¤‚ à¤¹à¥à¤†à¥¤',
    evidenceUploaded: 'à¤ªà¥à¤°à¤®à¤¾à¤£ à¤¸à¤«à¤²à¤¤à¤¾à¤ªà¥‚à¤°à¥à¤µà¤• à¤…à¤ªà¤²à¥‹à¤¡ à¤¹à¥à¤†à¥¤',
    complaintNumber: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤•à¥à¤°à¤®à¤¾à¤‚à¤•',
    complaintRequired: 'à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤•à¥€ à¤¸à¤­à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤­à¤°à¥‡à¤‚à¥¤',
    uploadInProgress: 'à¤ªà¥à¤°à¤®à¤¾à¤£ à¤…à¤ªà¤²à¥‹à¤¡ à¤¹à¥‹ à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
    noEvidence: 'à¤•à¥‹à¤ˆ à¤ªà¥à¤°à¤®à¤¾à¤£ à¤¸à¤‚à¤²à¤—à¥à¤¨ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤',
    voiceInput: 'à¤…à¤ªà¤¨à¥€ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤¬à¥‹à¤²à¥‡à¤‚', stopRecording: 'à¤°à¤¿à¤•à¥‰à¤°à¥à¤¡à¤¿à¤‚à¤— à¤°à¥‹à¤•à¥‡à¤‚',
    listening: 'à¤¸à¥à¤¨ à¤°à¤¹à¤¾ à¤¹à¥ˆ... à¤…à¤¬ à¤¬à¥‹à¤²à¥‡à¤‚à¥¤',
    voiceUnsupported: 'à¤‡à¤¸ à¤¬à¥à¤°à¤¾à¤‰à¤œà¤¼à¤° à¤®à¥‡à¤‚ à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤',
    voicePermission: 'à¤®à¤¾à¤‡à¤•à¥à¤°à¥‹à¤«à¤¼à¥‹à¤¨ à¤•à¥€ à¤…à¤¨à¥à¤®à¤¤à¤¿ à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€à¥¤ à¤…à¤¨à¥à¤®à¤¤à¤¿ à¤¦à¥‡à¤‚ à¤¯à¤¾ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤',
    voiceError: 'à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¶à¥à¤°à¥‚ à¤¨à¤¹à¥€à¤‚ à¤¹à¥‹ à¤¸à¤•à¤¾à¥¤ à¤«à¤¿à¤° à¤•à¥‹à¤¶à¤¿à¤¶ à¤•à¤°à¥‡à¤‚ à¤¯à¤¾ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ à¤Ÿà¤¾à¤‡à¤ª à¤•à¤°à¥‡à¤‚à¥¤'
  }
}

const notificationWords = {
  en: {
    title: 'Notifications',
    markAll: 'Mark all as read',
    empty: 'You have no notifications yet.',
    submitted: 'Your complaint #{id} was submitted successfully.',
    assigned: 'Your complaint #{id} was assigned to {department}.',
    statusChanged: 'The status of complaint #{id} changed to {status}.',
    new: 'New',
    complaint: 'Complaint',
    soundEnabled: 'Notification sound is on. Click to mute.',
    soundDisabled: 'Notification sound is off. Click to enable and preview.'
  },
  mr: {
    title: 'à¤¸à¥‚à¤šà¤¨à¤¾',
    markAll: 'à¤¸à¤°à¥à¤µ à¤µà¤¾à¤šà¤²à¥‡à¤²à¥à¤¯à¤¾ à¤®à¥à¤¹à¤£à¥‚à¤¨ à¤šà¤¿à¤¨à¥à¤¹à¤¾à¤‚à¤•à¤¿à¤¤ à¤•à¤°à¤¾',
    empty: 'à¤…à¤¦à¥à¤¯à¤¾à¤ª à¤•à¥‹à¤£à¤¤à¥à¤¯à¤¾à¤¹à¥€ à¤¸à¥‚à¤šà¤¨à¤¾ à¤¨à¤¾à¤¹à¥€à¤¤.',
    submitted: 'à¤¤à¥à¤®à¤šà¥€ à¤¤à¤•à¥à¤°à¤¾à¤° #{id} à¤¯à¤¶à¤¸à¥à¤µà¥€à¤°à¤¿à¤¤à¥à¤¯à¤¾ à¤¨à¥‹à¤‚à¤¦à¤µà¤²à¥€ à¤—à¥‡à¤²à¥€.',
    assigned: 'à¤¤à¥à¤®à¤šà¥€ à¤¤à¤•à¥à¤°à¤¾à¤° #{id} {department} à¤µà¤¿à¤­à¤¾à¤—à¤¾à¤•à¤¡à¥‡ à¤¸à¥‹à¤ªà¤µà¤²à¥€ à¤†à¤¹à¥‡.',
    statusChanged: 'à¤¤à¤•à¥à¤°à¤¾à¤° #{id} à¤šà¥€ à¤¸à¥à¤¥à¤¿à¤¤à¥€ {status} à¤…à¤¶à¥€ à¤¬à¤¦à¤²à¤²à¥€ à¤†à¤¹à¥‡.',
    new: 'à¤¨à¤µà¥€à¤¨',
    complaint: 'à¤¤à¤•à¥à¤°à¤¾à¤°',
    soundEnabled: 'à¤¸à¥‚à¤šà¤¨à¥‡à¤šà¤¾ à¤†à¤µà¤¾à¤œ à¤¸à¥à¤°à¥‚ à¤†à¤¹à¥‡. à¤¬à¤‚à¤¦ à¤•à¤°à¤£à¥à¤¯à¤¾à¤¸à¤¾à¤ à¥€ à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¤¾.',
    soundDisabled: 'à¤¸à¥‚à¤šà¤¨à¥‡à¤šà¤¾ à¤†à¤µà¤¾à¤œ à¤¬à¤‚à¤¦ à¤†à¤¹à¥‡. à¤¸à¥à¤°à¥‚ à¤•à¤°à¤£à¥à¤¯à¤¾à¤¸à¤¾à¤ à¥€ à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¤¾.'
  },
  hi: {
    title: 'à¤¸à¥‚à¤šà¤¨à¤¾à¤à¤',
    markAll: 'à¤¸à¤­à¥€ à¤•à¥‹ à¤ªà¤¢à¤¼à¤¾ à¤¹à¥à¤† à¤šà¤¿à¤¹à¥à¤¨à¤¿à¤¤ à¤•à¤°à¥‡à¤‚',
    empty: 'à¤…à¤­à¥€ à¤•à¥‹à¤ˆ à¤¸à¥‚à¤šà¤¨à¤¾ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤',
    submitted: 'à¤†à¤ªà¤•à¥€ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ #{id} à¤¸à¤«à¤²à¤¤à¤¾à¤ªà¥‚à¤°à¥à¤µà¤• à¤¦à¤°à¥à¤œ à¤•à¥€ à¤—à¤ˆà¥¤',
    assigned: 'à¤†à¤ªà¤•à¥€ à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ #{id} {department} à¤µà¤¿à¤­à¤¾à¤— à¤•à¥‹ à¤¸à¥Œà¤‚à¤ªà¥€ à¤—à¤ˆà¥¤',
    statusChanged: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤ #{id} à¤•à¥€ à¤¸à¥à¤¥à¤¿à¤¤à¤¿ à¤¬à¤¦à¤²à¤•à¤° {status} à¤¹à¥‹ à¤—à¤ˆ à¤¹à¥ˆà¥¤',
    new: 'à¤¨à¤ˆ',
    complaint: 'à¤¶à¤¿à¤•à¤¾à¤¯à¤¤',
    soundEnabled: 'à¤¸à¥‚à¤šà¤¨à¤¾ à¤•à¥€ à¤†à¤µà¤¾à¤œà¤¼ à¤šà¤¾à¤²à¥‚ à¤¹à¥ˆà¥¤ à¤¬à¤‚à¤¦ à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¥‡à¤‚à¥¤',
    soundDisabled: 'à¤¸à¥‚à¤šà¤¨à¤¾ à¤•à¥€ à¤†à¤µà¤¾à¤œà¤¼ à¤¬à¤‚à¤¦ à¤¹à¥ˆà¥¤ à¤šà¤¾à¤²à¥‚ à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¥‡à¤‚à¥¤'
  }
}

const emptyComplaint = {
  title: '',
  description: '',
  category: '',
  location: ''
}

function createComplaintTitle(transcript) {
  const cleaned = transcript
    .replace(/^[\s.,!?;:]+|[\s.,!?;:]+$/g, '')
    .replace(/^(there is|there are|i want to report|i would like to report|please help with|the problem is)\s+/i, '')
    .split(/[.!?à¥¤à¥¥\n]/)[0]
    .trim()

  if (!cleaned) return ''

  const parts = cleaned.split(/\s+/)
  let title = parts.length > 10
    ? `${parts.slice(0, 10).join(" ")}...`
    : cleaned

  if (title.length > 75) {
    title = `${title.slice(0, 72).replace(/\s+\S*$/, "").trim()}...`
  }

  return title.charAt(0).toLocaleUpperCase() + title.slice(1)
}

function App() {
  const [page, setPage] = useState(window.location.pathname)
  const [language, setLanguage] = useState(
    localStorage.getItem('civicflow-language') || 'en'
  )

  const [user, setUser] = useState(null)
  const [accountLoading, setAccountLoading] = useState(true)
  const [dashboard, setDashboard] = useState(null)
  const [myComplaints, setMyComplaints] = useState([])
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notificationSoundEnabled, setNotificationSoundEnabled] = useState(
    () => localStorage.getItem('civicflow-notification-sound') !== 'false'
  )
  const audioContextRef = useRef(null)
  const notificationIdsRef = useRef(null)
  const notificationSoundEnabledRef = useRef(notificationSoundEnabled)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [complaint, setComplaint] = useState(emptyComplaint)
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [complaintError, setComplaintError] = useState('')
  const [message, setMessage] = useState('')
  const [pendingComplaint, setPendingComplaint] = useState(null)
  const [duplicates, setDuplicates] = useState([])
  const [showDuplicates, setShowDuplicates] = useState(false)

  const [evidenceFile, setEvidenceFile] = useState(null)
  const [evidencePreview, setEvidencePreview] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const recognitionRef = useRef(null)
  const evidenceInputRef = useRef(null)

  const t = words[language] || words.en
  const nt = notificationWords[language] || notificationWords.en

  function getNotificationText(item) {
    if (item.type === 'COMPLAINT_SUBMITTED') {
      return nt.submitted.replace('{id}', item.complaintId)
    }

    if (item.type === 'COMPLAINT_ASSIGNED') {
      return nt.assigned
        .replace('{id}', item.complaintId)
        .replace('{department}', item.departmentName || nt.complaint)
    }

    if (item.type === 'STATUS_CHANGED') {
      return nt.statusChanged
        .replace('{id}', item.complaintId)
        .replace('{status}', statusLabel(item.complaintStatus))
    }

    return `${nt.complaint} #${item.complaintId}`
  }

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
        recognitionRef.current = null
      }

      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {})
        audioContextRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!evidenceFile) {
      setEvidencePreview('')
      return
    }

    const previewUrl = URL.createObjectURL(evidenceFile)
    setEvidencePreview(previewUrl)

    return () => URL.revokeObjectURL(previewUrl)
  }, [evidenceFile])

  function navigate(path) {
    window.history.pushState({}, '', path)
    setPage(path)
    setError('')
    setComplaintError('')
    setMessage('')
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    function onPopState() {
      setPage(window.location.pathname)
      window.scrollTo(0, 0)
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  async function api(path, options = {}) {
    const isFormData = options.body instanceof FormData

    const response = await fetch(`${API}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        ...(options.body && !isFormData
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...options.headers
      }
    })

    let data = null
    try {
      data = await response.json()
    } catch {
      data = null
    }

    return { response, data }
  }

  async function loadDashboard() {
    try {
      const { response, data } = await api('/api/public/dashboard')
      if (response.ok) setDashboard(data)
    } catch (e) {
      console.error('Dashboard:', e)
    }
  }

  async function loadMyComplaints() {
    try {
      const { response, data } = await api('/api/citizen/complaints')
      if (response.ok && Array.isArray(data)) {
        setMyComplaints(data)
      }
    } catch (e) {
      console.error('Complaints:', e)
    }
  }

  function playNotificationSound(force = false) {
    if (!force && !notificationSoundEnabledRef.current) return

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext

    if (!AudioContextClass) return

    try {
      const context =
        audioContextRef.current || new AudioContextClass()

      audioContextRef.current = context

      if (context.state === 'suspended') {
        context.resume().catch(error => {
          console.warn('Notification sound could not start:', error)
        })
      }

      const notes = [
        { frequency: 659.25, start: 0 },
        { frequency: 880, start: 0.15 }
      ]

      notes.forEach(note => {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        const startAt = context.currentTime + note.start

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(note.frequency, startAt)

        gain.gain.setValueAtTime(0.0001, startAt)
        gain.gain.exponentialRampToValueAtTime(0.12, startAt + 0.025)
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.22)

        oscillator.connect(gain)
        gain.connect(context.destination)
        oscillator.start(startAt)
        oscillator.stop(startAt + 0.23)
      })
    } catch (error) {
      console.warn('Could not play notification sound:', error)
    }
  }

  function toggleNotificationSound() {
    const nextValue = !notificationSoundEnabled

    setNotificationSoundEnabled(nextValue)
    notificationSoundEnabledRef.current = nextValue
    localStorage.setItem(
      'civicflow-notification-sound',
      String(nextValue)
    )

    // A user click both previews the chime and unlocks browser audio.
    if (nextValue) playNotificationSound(true)
  }

  async function loadNotifications() {
    try {
      const [list, count] = await Promise.all([
        api('/api/notifications'),
        api('/api/notifications/unread-count')
      ])

      if (list.response.ok && Array.isArray(list.data)) {
        const incoming = list.data
        const previousIds = notificationIdsRef.current

        if (previousIds !== null) {
          const hasNewUnreadNotification = incoming.some(
            item => !previousIds.has(item.id) && !item.read
          )

          if (hasNewUnreadNotification) {
            playNotificationSound()
          }
        }

        notificationIdsRef.current = new Set(
          incoming.map(item => item.id)
        )
        setNotifications(incoming)
      }

      if (count.response.ok) {
        setUnreadCount(Number(count.data) || 0)
      }
    } catch (error) {
      console.error('Could not load notifications:', error)
    }
  }

  async function markNotificationRead(id) {
    try {
      const { response } = await api(
        `/api/notifications/${id}/read`,
        { method: 'PATCH' }
      )

      if (response.ok) await loadNotifications()
    } catch (error) {
      console.error('Could not mark notification as read:', error)
    }
  }

  async function markAllNotificationsRead() {
    try {
      const { response } = await api(
        '/api/notifications/read-all',
        { method: 'PATCH' }
      )

      if (response.ok) await loadNotifications()
    } catch (error) {
      console.error('Could not mark notifications as read:', error)
    }
  }

  useEffect(() => {
    loadDashboard()

    async function restoreSession() {
      try {
        const { response, data } = await api('/api/auth/me')

        if (response.ok) {
          setUser(data)

          if (data.role === 'CITIZEN') {
            const complaints = await api('/api/citizen/complaints')

            if (complaints.response.ok && Array.isArray(complaints.data)) {
              setMyComplaints(complaints.data)
            }

            await loadNotifications()
          }

          if (
            window.location.pathname === '/login' ||
            window.location.pathname === '/register'
          ) {
            window.history.replaceState({}, '', '/dashboard')
            setPage('/dashboard')
          }
        }
      } catch (e) {
        console.error('Session:', e)
      } finally {
        setAccountLoading(false)
      }
    }

    restoreSession()
  }, [])

  useEffect(() => {
    if (!user || user.role !== 'CITIZEN') return undefined

    const intervalId = window.setInterval(() => {
      loadNotifications()
    }, 15000)

    return () => window.clearInterval(intervalId)
  }, [user?.id, user?.role])

  function changeLanguage(value) {
    setLanguage(value)
    localStorage.setItem('civicflow-language', value)
  }

  async function handleAuth(event) {
    event.preventDefault()
    setError('')

    const registering = page === '/register'

    if (registering && form.password.length < 8) {
      setError(t.passwordLength)
      return
    }

    if (registering && form.password !== form.confirmPassword) {
      setError(t.passwordMismatch)
      return
    }

    setBusy(true)

    try {
      if (registering) {
        const registration = await api('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            fullName: form.fullName.trim(),
            email: form.email.trim(),
            password: form.password
          })
        })

        if (!registration.response.ok) {
          throw new Error(registration.data?.message || t.genericError)
        }
      }

      const login = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password
        })
      })

      if (!login.response.ok) {
        throw new Error(login.data?.message || t.genericError)
      }

      setUser(login.data)

      if (login.data.role === 'CITIZEN') {
        await loadMyComplaints()
        await loadNotifications()
      }

      navigate('/dashboard')
    } catch (e) {
      setError(e.message || t.genericError)
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    try {
      await api('/api/auth/logout', { method: 'POST' })
    } catch (e) {
      console.error('Logout:', e)
    }

    setUser(null)
    setMyComplaints([])
    setNotifications([])
    setUnreadCount(0)
    setNotificationsOpen(false)
    notificationIdsRef.current = null
    navigate('/')
  }

  function handleEvidenceChange(event) {
    const file = event.target.files?.[0]

    if (!file) {
      setEvidenceFile(null)
      return
    }

    const allowedTypes = [
      'image/jpeg', 'image/png', 'image/webp',
      'video/mp4', 'video/webm'
    ]

    if (!allowedTypes.includes(file.type)) {
      setComplaintError(t.invalidFile)
      setEvidenceFile(null)
      event.target.value = ''
      return
    }

    const isImage = file.type.startsWith('image/')
    const maxSize = isImage
      ? 10 * 1024 * 1024
      : 50 * 1024 * 1024

    if (file.size > maxSize) {
      setComplaintError(t.fileTooLarge)
      setEvidenceFile(null)
      event.target.value = ''
      return
    }

    setComplaintError('')
    setEvidenceFile(file)
  }

  function removeEvidence() {
    setEvidenceFile(null)
    if (evidenceInputRef.current) {
      evidenceInputRef.current.value = ''
    }
  }

  function toggleVoiceInput() {
    setVoiceError('')

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop()
      return
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setVoiceError(t.voiceUnsupported)
      return
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.lang = language === 'mr'
        ? 'mr-IN'
        : language === 'hi'
          ? 'hi-IN'
          : 'en-IN'
      recognition.continuous = false
      recognition.interimResults = false
      recognition.maxAlternatives = 1

      recognition.onstart = () => {
        setIsListening(true)
        setVoiceError('')
      }

      recognition.onresult = event => {
        const transcript = Array.from(event.results)
          .map(result => result[0]?.transcript || '')
          .join(' ')
          .trim()

        if (transcript) {
          setComplaint(current => ({
            ...current,
            title: current.title.trim()
              ? current.title
              : createComplaintTitle(transcript),
            description: current.description
              ? `${current.description.trim()} ${transcript}`
              : transcript
          }))
        }
      }

      recognition.onerror = event => {
        if (
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed'
        ) {
          setVoiceError(t.voicePermission)
        } else if (
          event.error !== 'no-speech' &&
          event.error !== 'aborted'
        ) {
          setVoiceError(t.voiceError)
        }
      }

      recognition.onend = () => {
        setIsListening(false)
        recognitionRef.current = null
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch (error) {
      console.error('Voice input:', error)
      setIsListening(false)
      recognitionRef.current = null
      setVoiceError(t.voiceError)
    }
  }

  async function uploadEvidence(complaintId) {
    if (!evidenceFile) return { success: true }

    const uploadData = new FormData()
    uploadData.append('file', evidenceFile)

    try {
      const upload = await api(
        `/api/complaints/${complaintId}/evidence`,
        { method: 'POST', body: uploadData }
      )

      return {
        success: upload.response.ok,
        data: upload.data
      }
    } catch (e) {
      console.error('Evidence upload:', e)
      return { success: false }
    }
  }

  async function saveComplaint(payload, allowSimilar) {
    const { response, data } = await api(
      '/api/citizen/complaints',
      {
        method: 'POST',
        body: JSON.stringify({ ...payload, allowSimilar })
      }
    )

    if (response.status === 409) {
      setDuplicates(data?.matches || [])
      setShowDuplicates(true)
      return
    }

    if (!response.ok) {
      throw new Error(data?.message || t.genericError)
    }

    const complaintId = data?.id
    let finalMessage = t.success

    if (complaintId) {
      finalMessage += ` ${t.complaintNumber}: #${complaintId}.`
    }

    if (evidenceFile && complaintId) {
      const upload = await uploadEvidence(complaintId)
      finalMessage += upload.success
        ? ` ${t.evidenceUploaded}`
        : ` ${t.evidenceUploadFailed}`
    }

    setComplaint(emptyComplaint)
    setSelectedLocation(null)
    setEvidenceFile(null)

    if (evidenceInputRef.current) {
      evidenceInputRef.current.value = ''
    }

    setPendingComplaint(null)
    setDuplicates([])
    setShowDuplicates(false)
    setMessage(finalMessage)

    await loadMyComplaints()
    await loadNotifications()
    await loadDashboard()
  }

  async function submitComplaint(event) {
    event.preventDefault()
    setComplaintError('')
    setMessage('')

    if (
      !complaint.title.trim() ||
      !complaint.description.trim() ||
      !complaint.category ||
      !complaint.location.trim()
    ) {
      setComplaintError(t.complaintRequired)
      return
    }

    if (!selectedLocation) {
      setComplaintError(t.locationRequired)
      return
    }

    const payload = {
      title: complaint.title.trim(),
      description: complaint.description.trim(),
      category: complaint.category,
      location: complaint.location.trim(),
      originalLanguage: language,
      latitude: selectedLocation.lat,
      longitude: selectedLocation.lng
    }

    setPendingComplaint(payload)
    setBusy(true)

    try {
      const { response, data } = await api(
        '/api/citizen/complaints/check-duplicates',
        {
          method: 'POST',
          body: JSON.stringify({
            ...payload,
            allowSimilar: false
          })
        }
      )

      if (!response.ok) {
        throw new Error(data?.message || t.genericError)
      }

      if (data?.possibleDuplicatesFound && data.matches?.length) {
        setDuplicates(data.matches)
        setShowDuplicates(true)
      } else {
        await saveComplaint(payload, false)
      }
    } catch (e) {
      setComplaintError(e.message || t.genericError)
    } finally {
      setBusy(false)
    }
  }

  async function submitAnyway() {
    if (!pendingComplaint) return

    setBusy(true)
    setComplaintError('')

    try {
      await saveComplaint(pendingComplaint, true)
    } catch (e) {
      setComplaintError(e.message || t.genericError)
    } finally {
      setBusy(false)
    }
  }

  function statusLabel(status) {
    const map = {
      SUBMITTED: t.submitted,
      UNDER_REVIEW: t.underReview,
      IN_PROGRESS: t.inProgress,
      RESOLVED: t.resolved,
      REJECTED: t.rejected
    }

    return map[status] || status
  }

  function categoryLabel(category) {
    const key = String(category || '')
      .toUpperCase()
      .replace(/[\s-]+/g, '_')

    const map = {
      GARBAGE: t.garbage,
      WASTE: t.garbage,
      WATER: t.water,
      WATER_SUPPLY: t.water,
      WATER_POLLUTION: t.waterPollution,
      ELECTRICITY: t.electricity,
      STREET_LIGHTING: t.electricity,
      ROAD: t.road,
      ROAD_DAMAGE: t.road,
      STREETLIGHT: t.streetlight,
      STREET_LIGHT: t.streetlight,
      STREETLIGHT_NOT_WORKING: t.streetlightNotWorking,
      DRAINAGE: t.drainage,
      BROKEN_PUBLIC_BENCH: t.brokenBench,
      PUBLIC_BENCH: t.brokenBench,
      BROKEN_BENCH: t.brokenBench,
      BENCH: t.brokenBench,
      OTHER: t.other
    }

    return map[key] || category
  }

  function statusClass(status) {
    if (status === 'RESOLVED') return 'resolved'

    if (status === 'IN_PROGRESS' || status === 'UNDER_REVIEW') {
      return 'progress'
    }

    if (status === 'REJECTED') return 'rejected'
    return 'pending'
  }

  function Header() {
    return (
      <header className="navbar">
        <button className="logo" onClick={() => navigate('/')}>
          <span className="logo-icon">C</span>
          CivicFlow
        </button>

        <nav className="nav-links">
          <button onClick={() => navigate('/')}>{t.home}</button>
          {page === '/' && <a href="#features">{t.features}</a>}
        </nav>

        <div className="nav-actions">
          <select
            aria-label={t.language}
            value={language}
            onChange={e => changeLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="mr">मराठी</option>
            <option value="hi">हिन्दी</option>
          </select>

          {user ? (
            <>
              <span className="user-name">{user.fullName}</span>

              {user.role === 'CITIZEN' && (
                <div className="notification-area">
                  <button
                    type="button"
                    className="notification-sound-toggle"
                    aria-label={
                      notificationSoundEnabled
                        ? nt.soundEnabled
                        : nt.soundDisabled
                    }
                    title={
                      notificationSoundEnabled
                        ? nt.soundEnabled
                        : nt.soundDisabled
                    }
                    aria-pressed={notificationSoundEnabled}
                    onClick={toggleNotificationSound}
                  >
                    <span aria-hidden="true">
                      {notificationSoundEnabled ? '\u{1F50A}' : '\u{1F507}'}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="notification-bell"
                    aria-label={nt.title}
                    aria-expanded={notificationsOpen}
                    onClick={() => {
                      const opening = !notificationsOpen
                      setNotificationsOpen(opening)
                      if (opening) loadNotifications()
                    }}
                  >
                    <span aria-hidden="true">{"\u{1F514}"}</span>

                    {unreadCount > 0 && (
                      <span className="notification-count">
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {notificationsOpen && (
                    <div className="notification-panel">
                      <div className="notification-panel-header">
                        <strong>{nt.title}</strong>

                        {unreadCount > 0 && (
                          <button
                            type="button"
                            className="mark-all-button"
                            onClick={markAllNotificationsRead}
                          >
                            {nt.markAll}
                          </button>
                        )}
                      </div>

                      <div className="notification-list">
                        {notifications.length === 0 ? (
                          <p className="notification-empty">{nt.empty}</p>
                        ) : (
                          notifications.map(item => (
                            <button
                              type="button"
                              key={item.id}
                              className={`notification-item ${
                                item.read ? 'is-read' : 'is-unread'
                              }`}
                              onClick={() => {
                                if (!item.read) {
                                  markNotificationRead(item.id)
                                }
                              }}
                            >
                              <span className="notification-item-icon">
                                {"\u{1F4CB}"}
                              </span>

                              <span className="notification-item-content">
                                <strong>{getNotificationText(item)}</strong>
                                <small>
                                  {item.createdAt
                                    ? new Date(item.createdAt).toLocaleString()
                                    : ''}
                                </small>
                              </span>

                              {!item.read && (
                                <span className="notification-new">
                                  {nt.new}
                                </span>
                              )}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <button className="login-btn" onClick={logout}>
                {t.logout}
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => navigate('/login')}
              >
                {t.login}
              </button>

              <button
                className="signup-btn"
                onClick={() => navigate('/register')}
              >
                {t.getStarted}
              </button>
            </>
          )}
        </div>
      </header>
    )
  }

  if (accountLoading) {
    return <div className="loading-screen">CivicFlow | {t.loading}</div>
  }

  if (page === '/login' || page === '/register') {
    const registering = page === '/register'

    return (
      <div className="app">
        <Header />

        <main className="auth-page">
          <div className="auth-decoration">
            <span className="tagline">{t.tagline}</span>
            <h1>
              {t.hero1}<br />
              {t.hero2}<br />
              <span>{t.hero3}</span>
            </h1>
            <p>{t.intro}</p>

            <div className="auth-benefits">
              <span>- Transparent complaint tracking</span>
              <span>- Smart duplicate detection</span>
              <span>- Department recommendations</span>
            </div>
          </div>

          <div className="auth-card">
            <button className="back-link" onClick={() => navigate('/')}>
              {t.back}
            </button>

            <div className="auth-card-heading">
              <span className="auth-icon">C</span>
              <p>{t.welcome}</p>
              <h2>
                {registering ? t.registerHeading : t.loginHeading}
              </h2>
              <span>
                {registering ? t.registerSub : t.loginSub}
              </span>
            </div>

            <form className="auth-form" onSubmit={handleAuth}>
              {registering && (
                <>
                  <label>{t.name}</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={e =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    placeholder={t.name}
                    required
                  />
                </>
              )}

              <label>{t.email}</label>
              <input
                type="email"
                value={form.email}
                onChange={e =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="example@email.com"
                required
              />

              <label>{t.password}</label>
              <input
                type="password"
                minLength={8}
                maxLength={72}
                value={form.password}
                onChange={e =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="********"
                required
              />

              {registering && (
                <>
                  <label>{t.confirm}</label>
                  <input
                    type="password"
                    value={form.confirmPassword}
                    onChange={e =>
                      setForm({ ...form, confirmPassword: e.target.value })
                    }
                    placeholder="********"
                    required
                  />
                </>
              )}

              {error && <p className="error-message">{error}</p>}

              <button className="primary-btn auth-submit" disabled={busy}>
                {busy
                  ? t.loading
                  : registering
                    ? t.registerButton
                    : t.loginButton}
              </button>
            </form>

            <div className="auth-switch">
              {registering ? t.hasAccount : t.noAccount}
              <button
                onClick={() =>
                  navigate(registering ? '/login' : '/register')
                }
              >
                {registering ? t.login : t.register}
              </button>
            </div>
          </div>
        </main>

        <footer>
          <strong>CivicFlow</strong>
          <p>{t.footer}</p>
        </footer>
      </div>
    )
  }

  if (page === '/dashboard') {
    if (!user) {
      return (
        <div className="app">
          <Header />
          <div className="access-message">
            <h2>Please log in to continue.</h2>
            <button
              className="primary-btn"
              onClick={() => navigate('/login')}
            >
              {t.login}
            </button>
          </div>
        </div>
      )
    }

    if (user.role === 'ADMIN' || user.role === 'OFFICER') {
      return (
        <RoleDashboard
          user={user}
          onLogout={logout}
          language={language}
          onLanguageChange={changeLanguage}
        />
      )
    }

    return (
      <div className="app">
        <Header />

        <main className="citizen-dashboard">
          <div className="dashboard-welcome">
            <span className="tagline">{t.dashboardHeading}</span>
            <h1>Hello, {user.fullName}!</h1>
            <p>{t.dashboardSub}</p>
          </div>

          <div className="citizen-layout">
            <section className="complaint-panel">
              <h2>{t.newComplaint}</h2>

              <form className="complaint-form" onSubmit={submitComplaint}>
                <label>{t.title}</label>
                <input
                  value={complaint.title}
                  maxLength={150}
                  onChange={e =>
                    setComplaint({ ...complaint, title: e.target.value })
                  }
                  required
                />

                <label>{t.description}</label>
                <textarea
                  rows={5}
                  maxLength={2000}
                  value={complaint.description}
                  onChange={e =>
                    setComplaint({
                      ...complaint,
                      description: e.target.value
                    })
                  }
                  required
                />

                <div className="voice-input-controls">
                  <button
                    type="button"
                    className={
                      isListening
                        ? 'secondary-btn voice-recording'
                        : 'secondary-btn'
                    }
                    onClick={toggleVoiceInput}
                    disabled={busy}
                  >
                    {isListening
                      ? `\u25CF ${t.stopRecording}`
                      : `\u{1F3A4} ${t.voiceInput}`}
                  </button>

                  {isListening && (
                    <span className="evidence-help" role="status">
                      {t.listening}
                    </span>
                  )}
                </div>

                {voiceError && (
                  <p className="error-message" role="alert">
                    {voiceError}
                  </p>
                )}

                <label>{t.category}</label>
                <select
                  value={complaint.category}
                  onChange={e =>
                    setComplaint({ ...complaint, category: e.target.value })
                  }
                  required
                >
                  <option value="">{t.choose}</option>
                  <option value="GARBAGE">{t.garbage}</option>
                  <option value="WATER">{t.water}</option>
                  <option value="WATER_POLLUTION">{t.waterPollution}</option>
                  <option value="ROAD">{t.road}</option>
                  <option value="STREETLIGHT">{t.streetlight}</option>
                  <option value="DRAINAGE">{t.drainage}</option>
                  <option value="OTHER">{t.other}</option>
                </select>

                <label>{t.location}</label>
                <input
                  value={complaint.location}
                  maxLength={255}
                  onChange={e => {
                    setComplaint({
                      ...complaint,
                      location: e.target.value
                    })
                    setSelectedLocation(null)
                  }}
                  required
                />

                <p className="evidence-help">{t.mapHelp}</p>

                <LocationPicker
                  value={selectedLocation}
                  onChange={location => {
                    setSelectedLocation({
                      lat: location.lat,
                      lng: location.lng
                    })

                    if (location.address) {
                      setComplaint(current => ({
                        ...current,
                        location: location.address.slice(0, 255)
                      }))
                    }
                  }}
                />

                <label>{t.evidence}</label>
                <p className="evidence-help">{t.evidenceHelp}</p>

                <input
                  ref={evidenceInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                  onChange={handleEvidenceChange}
                />

                {evidenceFile && (
                  <div className="evidence-preview">
                    <p><strong>{evidenceFile.name}</strong></p>
                    <p>
                      {(evidenceFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>

                    {evidenceFile.type.startsWith('image/') ? (
                      <img
                        src={evidencePreview}
                        alt="Selected complaint evidence"
                        style={{
                          maxWidth: '100%',
                          maxHeight: '250px',
                          objectFit: 'contain',
                          borderRadius: '10px'
                        }}
                      />
                    ) : (
                      <video
                        src={evidencePreview}
                        controls
                        style={{
                          maxWidth: '100%',
                          maxHeight: '250px',
                          borderRadius: '10px'
                        }}
                      />
                    )}

                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={removeEvidence}
                    >
                      {t.removeFile}
                    </button>
                  </div>
                )}

                {complaintError && (
                  <p className="error-message">{complaintError}</p>
                )}

                {message && (
                  <p className="success-message">{message}</p>
                )}

                <button className="primary-btn auth-submit" disabled={busy}>
                  {busy ? t.loading : t.submit}
                </button>
              </form>
            </section>

            <section className="my-complaints-panel">
              <h2>{t.myComplaints}</h2>

              {myComplaints.length === 0 && <p>{t.noComplaints}</p>}

              {myComplaints.map(item => (
                <article className="my-complaint" key={item.id}>
                  <strong>
                    #{item.id} | {item.title}
                  </strong>

                  <span>
                    {categoryLabel(item.category)} | {item.location}
                  </span>

                  <span className={`status ${statusClass(item.status)}`}>
                    {statusLabel(item.status)}
                  </span>

                  {item.evidenceFileName && (
                    <a
                      href={`${API}/api/complaints/${item.id}/evidence`}
                      target="_blank"
                      rel="noreferrer"
                     >
                  {t.evidence}
                </a>
              )}

              <ComplaintTimeline
                complaintId={item.id}
                api={api}
                language={language}
                statusLabel={statusLabel}
              />
                </article>
              ))}
            </section>
          </div>
        </main>

        <footer>
          <strong>CivicFlow</strong>
          <p>{t.footer}</p>
        </footer>

        {showDuplicates && (
          <div className="modal-backdrop">
            <div className="duplicate-card">
              <button
                className="modal-close"
                onClick={() => setShowDuplicates(false)}
              >
                {"\u00D7"}
              </button>

              <span className="warning-icon">!</span>
              <h2>{t.duplicate}</h2>
              <p>{t.duplicateInfo}</p>

              {duplicates.map(item => (
                <article className="duplicate-item" key={item.id}>
                  <strong>{item.title}</strong>
                  <span>
                    {categoryLabel(item.category)} | {item.location}
                  </span>
                  <span>
                    {t.status}: {statusLabel(item.status)}
                  </span>
                  <span>
                    {t.similarity}: {item.matchScore}%
                  </span>
                </article>
              ))}

              <p className="duplicate-note">
                Similarity does not prove that your complaint is already resolved.
              </p>

              {complaintError && (
                <p className="error-message">{complaintError}</p>
              )}

              <button
                className="primary-btn auth-submit"
                onClick={submitAnyway}
                disabled={busy}
              >
                {busy ? t.loading : t.submitAnyway}
              </button>

              <button
                className="secondary-btn full-btn"
                onClick={() => setShowDuplicates(false)}
              >
                {t.revise}
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="tagline">{t.tagline}</span>

            <h1>
              {t.hero1}<br />
              {t.hero2}<br />
              <span>{t.hero3}</span>
            </h1>

            <p>{t.intro}</p>

            <div className="hero-actions">
              <button
                className="primary-btn"
                onClick={() =>
                  navigate(user ? '/dashboard' : '/register')
                }
              >
                {t.report} {"->"}
              </button>

              <a className="secondary-btn" href="#features">
                {t.features}
              </a>
            </div>

            <div className="trust-info">
              <span>- Transparent tracking</span>
              <span>- Accountable resolution</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="dashboard-card">
              <div className="dashboard-header">
                <div>
                  <small>OVERVIEW</small>
                  <h3>{t.dashboard}</h3>
                </div>
                <span className="live-badge">Live</span>
              </div>

              <div className="stats">
                <div className="stat-box">
                  <small>{t.total}</small>
                  <h2>{dashboard?.total ?? 0}</h2>
                </div>

                <div className="stat-box">
                  <small>{t.resolved}</small>
                  <h2>{dashboard?.resolved ?? 0}</h2>
                </div>

                <div className="stat-box">
                  <small>{t.pending}</small>
                  <h2>{dashboard?.pending ?? 0}</h2>
                </div>
              </div>

              <div className="issue-list">
                <h4>{t.recent}</h4>
                {!dashboard?.recent?.length && <p>{t.empty}</p>}

                {dashboard?.recent?.map(item => (
                  <div className="issue" key={item.id}>
                    <span className="issue-icon">{"\u{1F4CB}"}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>
                        {categoryLabel(item.category)} | {item.location}
                      </small>
                    </div>
                    <span className={`status ${statusClass(item.status)}`}>
                      {statusLabel(item.status)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span>{t.why}</span>
            <h2>{t.featureHeading}</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <h3>01. {t.f1}</h3>
              <p>{t.f1d}</p>
            </article>

            <article className="feature-card">
              <h3>02. {t.f2}</h3>
              <p>{t.f2d}</p>
            </article>

            <article className="feature-card">
              <h3>03. {t.f3}</h3>
              <p>{t.f3d}</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <strong>CivicFlow</strong>
        <p>{t.footer}</p>
      </footer>
    </div>
  )
}

export default App
