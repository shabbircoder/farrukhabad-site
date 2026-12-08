// All website text lives here. Replace every [bracketed] value with verified information.

export const site = {
  name: 'Dr. XYZ',
  initials: 'XYZ',
  place: 'Farrukhabad, Uttar Pradesh',
  portrait: '', // put a photo in /public and write e.g. '/portrait.jpg'
  email: '[email@example.com]',
  phone: '[Phone number]',
  office: '[Office address], Farrukhabad, Uttar Pradesh',
  mapUrl: '', // Google Maps share link
  publisher: '[Name and address]',
  social: [
    { label: 'Facebook', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'YouTube', url: '' },
    { label: 'WhatsApp', url: '' },
  ],
}

export const nav = [
  ['home', 'Home', 'होम'],
  ['about', 'About', 'परिचय'],
  ['vision', 'Vision', 'विकास दृष्टि'],
  ['poll', 'Opinion', 'जनमत'],
  ['social', 'Social Work', 'सामाजिक कार्य'],
  ['updates', 'Updates', 'समाचार'],
  ['contact', 'Contact', 'संपर्क'],
]

export const about = [
  ['Education', 'शिक्षा', '[Verified degrees, institutions and years]'],
  ['Professional Background', 'पेशेवर अनुभव', '[Current and past roles]'],
  ['Social Work', 'समाज सेवा', '[Verified social work experience]'],
  ['Community Initiatives', 'सामुदायिक पहल', '[Initiative name and description]'],
  ['Achievements', 'उपलब्धियाँ', '[Only documented recognitions]'],
  ['Public Activities', 'सार्वजनिक गतिविधियाँ', '[Meetings, events and visits]'],
]

const policy = (id, en, hi, desc, items, icon) => ({ id, en, hi, desc, items: items.split('; '), icon })

export const policies = [
  policy('employment', 'Employment & Skills', 'रोजगार एवं कौशल', 'Pathways to work and local enterprise.', 'Skill development programmes; Vocational training; Employment information centres; Local business support; Entrepreneurship; Digital skills and technology education', 'M3 8h18v12H3z M8 8V4h8v4'),
  policy('healthcare', 'Healthcare', 'स्वास्थ्य', 'Care that is closer and more affordable.', 'Primary healthcare access; Stronger government hospitals; Medical camps; Maternal and child care; Affordable diagnostics; Rural healthcare access', 'M12 4v16 M4 12h16'),
  policy('education', 'Education Reforms', 'शिक्षा सुधार', 'Better schools and learning support.', 'School infrastructure; Digital classrooms; Teacher development; Scholarships; Career guidance; Libraries and exam preparation', 'M2 9l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5'),
  policy('agriculture', 'Agriculture & Farmers', 'कृषि एवं किसान', 'Support for productive, resilient farming.', 'Modern practices; Irrigation; Market access; Training; Storage facilities; Farmer information centres', 'M12 21V9 M12 13C7 13 5 10 5 6c5 0 7 3 7 7 M12 11c0-4 2-7 7-7 0 5-3 7-7 7'),
  policy('roads', 'Roads & Infrastructure', 'सड़क एवं अवसंरचना', 'Connected villages and a working city.', 'Rural roads; Drainage; Street lighting; Public transport; Urban infrastructure; Village connectivity', 'M8 3L4 21 M16 3l4 18 M12 5v2 M12 11v2 M12 17v2'),
  policy('women', 'Women Empowerment', 'महिला सशक्तिकरण', 'Opportunity, safety and independence.', 'Self-help groups; Skill development; Entrepreneurship; Education; Safety and public facilities', 'M12 3a5 5 0 100 10 5 5 0 000-10z M12 13v8 M9 18h6'),
  policy('youth', 'Youth Development', 'युवा विकास', 'Room for young people to grow.', 'Sports infrastructure; Career counselling; Digital training; Entrepreneurship programmes; Exam guidance', 'M13 2L4 14h7l-1 8 10-13h-7z'),
  policy('water', 'Water & Environment', 'जल एवं पर्यावरण', 'Clean water and cleaner surroundings.', 'Clean drinking water; Waste management; Drainage; Water conservation; Green spaces', 'M12 3s-7 8-7 12a7 7 0 0014 0c0-4-7-12-7-12z'),
  policy('governance', 'Transparency & Governance', 'पारदर्शिता एवं सुशासन', 'Open, accountable public service.', 'Public grievance portal; Digital services; Progress reports; Public consultation; Accountability', 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M9 12l2 2 4-4'),
]

export const roadmap = [
  { en: 'First 100 Days', hi: 'पहले 100 दिन', border: 'border-saffron', items: ['Understand public concerns', 'Identify priority issues', 'Consult local communities', 'Publish an initial assessment'] },
  { en: 'First Year', hi: 'पहला वर्ष', border: 'border-white', items: ['Develop detailed proposals', 'Identify funding and implementation needs', 'Publish progress reports', 'Conduct public consultations'] },
  { en: 'Long-Term Vision', hi: 'दीर्घकालिक दृष्टि', border: 'border-green-600', items: ['Education development', 'Healthcare access', 'Employment opportunities', 'Infrastructure improvements', 'Transparent public services'] },
]

// ids must match choices() in firestore.rules
export const pollOptions = [
  ['employment', 'Employment', 'रोजगार'],
  ['healthcare', 'Healthcare', 'स्वास्थ्य'],
  ['education', 'Education', 'शिक्षा'],
  ['agriculture', 'Agriculture', 'कृषि'],
  ['roads', 'Roads', 'सड़कें'],
  ['women', 'Women’s Development', 'महिला विकास'],
  ['youth', 'Youth Opportunities', 'युवा अवसर'],
  ['water', 'Water & Sanitation', 'जल एवं स्वच्छता'],
  ['other', 'Other', 'अन्य'],
].map(([id, en, hi]) => ({ id, en, hi }))

export const postCategories = ['Announcement', 'Consultation', 'Proposal', 'Community', 'Healthcare', 'Education']
