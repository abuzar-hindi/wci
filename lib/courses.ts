export const courses = [
  {
    id: 'adca',
    name: 'ADCA',
    fullName: 'Advanced Diploma in Computer Applications',
    duration: '1 Year',
    description: 'Comprehensive computer training covering advanced applications, programming basics, and office automation.',
    topics: ['MS Office Advanced', 'Tally with GST', 'Internet & Email', 'Basic Programming', 'Database Management'],
  },
  {
    id: 'dca',
    name: 'DCA',
    fullName: 'Diploma in Computer Applications',
    duration: '6 Months',
    description: 'Foundation course in computer applications suitable for beginners and intermediate learners.',
    topics: ['Computer Fundamentals', 'MS Office', 'Internet Basics', 'Typing', 'Basic Accounting'],
  },
  {
    id: 'tally',
    name: 'Tally',
    fullName: 'Tally ERP with GST',
    duration: '3 Months',
    description: 'Complete accounting software training with GST compliance and financial reporting.',
    topics: ['Tally Prime', 'GST Returns', 'Inventory Management', 'Financial Statements', 'Payroll'],
  },
  {
    id: 'ccc',
    name: 'CCC',
    fullName: 'Course on Computer Concepts',
    duration: '3 Months',
    description: 'Government recognized course covering essential computer concepts and digital literacy.',
    topics: ['Computer Basics', 'Operating Systems', 'Word Processing', 'Spreadsheets', 'Internet'],
  },
  {
    id: 'basic',
    name: 'Basic Computer',
    fullName: 'Basic Computer Course',
    duration: '2 Months',
    description: 'Entry-level computer course for absolute beginners to get started with computers.',
    topics: ['Computer Introduction', 'Windows', 'MS Word', 'MS Excel', 'Internet Browsing'],
  },
  {
    id: 'msoffice',
    name: 'MS Office',
    fullName: 'Microsoft Office Suite',
    duration: '2 Months',
    description: 'Complete Microsoft Office training including Word, Excel, PowerPoint, and more.',
    topics: ['MS Word', 'MS Excel', 'MS PowerPoint', 'MS Access', 'MS Outlook'],
  },
]

export type Course = typeof courses[number]
