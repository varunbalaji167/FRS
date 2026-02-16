// ============================================================================
// CENTRAL MOCK DATA STORE
// Replace these constants with PostgreSQL fetch calls when ready.
// Every page and component pulls data exclusively from this file.
// ============================================================================

export interface JobOpening {
  id: string
  title: string
  department: string
  departmentCode: string
  position: string
  location: string
  postedDate: string
  deadline: string
  description: string
  qualifications: string[]
  specialization: string
  openPositions: number
}

export interface TimelineEvent {
  id: string
  title: string
  date: string
  description: string
  status: "completed" | "active" | "upcoming"
}

export interface WhyJoinReason {
  id: string
  title: string
  description: string
  icon: string
}

export interface Application {
  id: string
  candidateName: string
  email: string
  position: string
  department: string
  appliedDate: string
  status: "Submitted" | "Under Review" | "Shortlisted" | "Interview Scheduled" | "Rejected"
  lastUpdated: string
  completionPercentage: number
  referenceNumber: string
}

export interface Department {
  code: string
  name: string
}

export interface PositionType {
  value: string
  label: string
}

// ─── Departments ───────────────────────────────────────────────────────
export const departments: Department[] = [
  { code: "CSE", name: "Computer Science & Engineering" },
  { code: "EE", name: "Electrical Engineering" },
  { code: "ME", name: "Mechanical Engineering" },
  { code: "CE", name: "Civil Engineering" },
  { code: "MEMS", name: "Metallurgy Engineering & Materials Science" },
  { code: "HSS", name: "Humanities & Social Sciences" },
  { code: "PHY", name: "Physics" },
  { code: "MATH", name: "Mathematics" },
  { code: "CHEM", name: "Chemistry" },
  { code: "BS", name: "Biosciences & Biomedical Engineering" },
  { code: "ASE", name: "Astronomy, Astrophysics & Space Engineering" },
]

// ─── Position Types ────────────────────────────────────────────────────
export const positionTypes: PositionType[] = [
  { value: "assistant-professor", label: "Assistant Professor" },
  { value: "associate-professor", label: "Associate Professor" },
  { value: "professor", label: "Professor" },
]

// ─── Job Openings ──────────────────────────────────────────────────────
export const jobOpenings: JobOpening[] = [
  {
    id: "FAC-2026-001",
    title: "Assistant Professor in Artificial Intelligence",
    department: "Computer Science & Engineering",
    departmentCode: "CSE",
    position: "assistant-professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-01-15",
    deadline: "2026-03-31",
    description:
      "We are seeking a highly motivated Assistant Professor in the area of Artificial Intelligence & Machine Learning. The candidate will be expected to establish an independent research program, teach undergraduate and graduate courses, and mentor PhD students.",
    qualifications: [
      "Ph.D. in Computer Science, AI/ML, or a closely related field",
      "Strong publication record in top-tier venues (NeurIPS, ICML, CVPR, etc.)",
      "Demonstrated ability to secure research funding",
      "Excellent communication and teaching skills",
    ],
    specialization: "Artificial Intelligence & Machine Learning",
    openPositions: 2,
  },
  {
    id: "FAC-2026-002",
    title: "Associate Professor in VLSI Design",
    department: "Electrical Engineering",
    departmentCode: "EE",
    position: "associate-professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-01-10",
    deadline: "2026-03-15",
    description:
      "The Department of Electrical Engineering invites applications for the position of Associate Professor in VLSI Design. The role involves leading research in advanced chip design, contributing to curriculum development, and supervising graduate research.",
    qualifications: [
      "Ph.D. in Electrical Engineering or related field",
      "Minimum 6 years of teaching/research experience post-PhD",
      "Publications in IEEE transactions and conferences",
      "Experience in funded research projects",
    ],
    specialization: "VLSI Design & Embedded Systems",
    openPositions: 1,
  },
  {
    id: "FAC-2026-003",
    title: "Professor in Thermodynamics & Energy Systems",
    department: "Mechanical Engineering",
    departmentCode: "ME",
    position: "professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-01-05",
    deadline: "2026-02-28",
    description:
      "The Department of Mechanical Engineering is looking for a distinguished Professor in Thermodynamics and Energy Systems. The candidate should have a stellar research track record and demonstrated leadership in academic administration.",
    qualifications: [
      "Ph.D. in Mechanical Engineering",
      "Minimum 10 years of experience post-PhD",
      "H-index of 25 or above",
      "Experience in mentoring Ph.D. scholars",
    ],
    specialization: "Thermodynamics & Energy Systems",
    openPositions: 1,
  },
  {
    id: "FAC-2026-004",
    title: "Assistant Professor in Structural Engineering",
    department: "Civil Engineering",
    departmentCode: "CE",
    position: "assistant-professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-01-20",
    deadline: "2026-04-15",
    description:
      "Applications are invited for the post of Assistant Professor in Structural Engineering. The position involves research in advanced structural analysis, earthquake-resistant design, and sustainable construction.",
    qualifications: [
      "Ph.D. in Civil/Structural Engineering",
      "Research background in structural dynamics or earthquake engineering",
      "Strong computational skills (FEM, BIM)",
      "Good publication record in SCI journals",
    ],
    specialization: "Structural Engineering & Earthquake Resistance",
    openPositions: 2,
  },
  {
    id: "FAC-2026-005",
    title: "Assistant Professor in Data Science",
    department: "Computer Science & Engineering",
    departmentCode: "CSE",
    position: "assistant-professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-01-25",
    deadline: "2026-04-30",
    description:
      "The CSE Department is looking for an Assistant Professor specializing in Data Science, Big Data Analytics, or related areas. The candidate should have a strong research background with industry collaboration experience.",
    qualifications: [
      "Ph.D. in Computer Science, Data Science, or related field",
      "Publications in KDD, SIGMOD, VLDB, or equivalent",
      "Experience with large-scale data systems",
      "Industry collaboration experience preferred",
    ],
    specialization: "Data Science & Big Data Analytics",
    openPositions: 1,
  },
  {
    id: "FAC-2026-006",
    title: "Associate Professor in Quantum Physics",
    department: "Physics",
    departmentCode: "PHY",
    position: "associate-professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-02-01",
    deadline: "2026-04-30",
    description:
      "The Department of Physics invites applications for Associate Professor in Quantum Physics. Research areas include quantum computing, quantum information theory, and condensed matter physics.",
    qualifications: [
      "Ph.D. in Physics with specialization in Quantum Mechanics",
      "6+ years of post-doctoral experience",
      "Strong record in Physical Review Letters or equivalent",
      "Active research grants",
    ],
    specialization: "Quantum Physics & Computing",
    openPositions: 1,
  },
  {
    id: "FAC-2026-007",
    title: "Professor in Applied Mathematics",
    department: "Mathematics",
    departmentCode: "MATH",
    position: "professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-01-18",
    deadline: "2026-03-31",
    description:
      "Applications are invited for a Professor position in Applied Mathematics. Areas of interest include numerical methods, optimization, mathematical modeling, and computational mathematics.",
    qualifications: [
      "Ph.D. in Mathematics or Applied Mathematics",
      "10+ years post-PhD research and teaching experience",
      "International research collaborations",
      "Significant funded projects",
    ],
    specialization: "Applied Mathematics & Optimization",
    openPositions: 1,
  },
  {
    id: "FAC-2026-008",
    title: "Assistant Professor in Organic Chemistry",
    department: "Chemistry",
    departmentCode: "CHEM",
    position: "assistant-professor",
    location: "IIT Indore, Simrol Campus",
    postedDate: "2026-02-05",
    deadline: "2026-05-15",
    description:
      "We invite applications for an Assistant Professor in Organic Chemistry. The candidate should have expertise in synthetic chemistry, medicinal chemistry, or materials chemistry.",
    qualifications: [
      "Ph.D. in Chemistry (Organic specialization)",
      "Post-doctoral experience preferred",
      "Publications in JACS, Angewandte Chemie, or equivalent",
      "Experience with modern analytical techniques",
    ],
    specialization: "Organic & Medicinal Chemistry",
    openPositions: 1,
  },
]

// ─── Timeline Events ───────────────────────────────────────────────────
export const timelineEvents: TimelineEvent[] = [
  {
    id: "tl-1",
    title: "Application Portal Opens",
    date: "January 15, 2026",
    description: "Online submission portal opens for all advertised positions.",
    status: "completed",
  },
  {
    id: "tl-2",
    title: "Application Deadline",
    date: "March 31, 2026",
    description: "Last date to submit complete applications with all required documents.",
    status: "active",
  },
  {
    id: "tl-3",
    title: "Screening & Shortlisting",
    date: "April 15 - May 15, 2026",
    description: "Departmental screening committees review all applications.",
    status: "upcoming",
  },
  {
    id: "tl-4",
    title: "Seminar & Interviews",
    date: "June 1 - June 30, 2026",
    description: "Shortlisted candidates present research seminars and attend interviews.",
    status: "upcoming",
  },
  {
    id: "tl-5",
    title: "Selection Committee Meeting",
    date: "July 15, 2026",
    description: "Final selection by the Institute Selection Committee.",
    status: "upcoming",
  },
  {
    id: "tl-6",
    title: "Offer Letters Issued",
    date: "August 1, 2026",
    description: "Selected candidates receive official appointment letters.",
    status: "upcoming",
  },
]

// ─── Why Join IIT Indore ───────────────────────────────────────────────
export const whyJoinReasons: WhyJoinReason[] = [
  {
    id: "wj-1",
    title: "World-Class Research Infrastructure",
    description:
      "Access state-of-the-art laboratories, high-performance computing clusters, and advanced research facilities funded by government and industry partners.",
    icon: "microscope",
  },
  {
    id: "wj-2",
    title: "Competitive Compensation",
    description:
      "Attractive salary packages as per 7th CPC norms, housing allowance, relocation support, and comprehensive health benefits for you and your family.",
    icon: "banknote",
  },
  {
    id: "wj-3",
    title: "Vibrant Academic Community",
    description:
      "Join a dynamic community of 150+ faculty members, 3000+ students, and collaborate with researchers worldwide through active international partnerships.",
    icon: "users",
  },
  {
    id: "wj-4",
    title: "Research Funding & Seed Grants",
    description:
      "New faculty receive generous seed grants to kick-start their research. Strong institutional support for securing external funding from DST, SERB, and CSIR.",
    icon: "flask-conical",
  },
  {
    id: "wj-5",
    title: "Quality of Life",
    description:
      "Beautiful 510-acre campus in Simrol with on-campus housing, schools, healthcare, sports facilities, and proximity to the culturally rich city of Indore.",
    icon: "tree-pine",
  },
  {
    id: "wj-6",
    title: "Academic Freedom & Growth",
    description:
      "Encouraging environment for interdisciplinary research, sabbatical opportunities, conference travel support, and fast-track promotion pathways.",
    icon: "graduation-cap",
  },
]

// ─── Applications (Dashboard Data) ────────────────────────────────────
export const applications: Application[] = [
  {
    id: "APP-2026-0142",
    candidateName: "Dr. Priya Sharma",
    email: "priya.sharma@email.com",
    position: "Assistant Professor",
    department: "Computer Science & Engineering",
    appliedDate: "2026-01-28",
    status: "Shortlisted",
    lastUpdated: "2026-02-05",
    completionPercentage: 100,
    referenceNumber: "IITI/FAC/CSE/2026/0142",
  },
  {
    id: "APP-2026-0089",
    candidateName: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    position: "Associate Professor",
    department: "Electrical Engineering",
    appliedDate: "2026-01-22",
    status: "Under Review",
    lastUpdated: "2026-02-03",
    completionPercentage: 100,
    referenceNumber: "IITI/FAC/EE/2026/0089",
  },
  {
    id: "APP-2026-0201",
    candidateName: "Dr. Ananya Desai",
    email: "ananya.desai@email.com",
    position: "Assistant Professor",
    department: "Physics",
    appliedDate: "2026-02-01",
    status: "Submitted",
    lastUpdated: "2026-02-01",
    completionPercentage: 85,
    referenceNumber: "IITI/FAC/PHY/2026/0201",
  },
  {
    id: "APP-2026-0067",
    candidateName: "Dr. Vikram Singh",
    email: "vikram.singh@email.com",
    position: "Professor",
    department: "Mechanical Engineering",
    appliedDate: "2026-01-18",
    status: "Interview Scheduled",
    lastUpdated: "2026-02-06",
    completionPercentage: 100,
    referenceNumber: "IITI/FAC/ME/2026/0067",
  },
  {
    id: "APP-2026-0315",
    candidateName: "Dr. Meera Patel",
    email: "meera.patel@email.com",
    position: "Assistant Professor",
    department: "Chemistry",
    appliedDate: "2026-02-04",
    status: "Submitted",
    lastUpdated: "2026-02-04",
    completionPercentage: 60,
    referenceNumber: "IITI/FAC/CHEM/2026/0315",
  },
  {
    id: "APP-2026-0178",
    candidateName: "Dr. Arjun Mehta",
    email: "arjun.mehta@email.com",
    position: "Associate Professor",
    department: "Mathematics",
    appliedDate: "2026-01-25",
    status: "Shortlisted",
    lastUpdated: "2026-02-05",
    completionPercentage: 100,
    referenceNumber: "IITI/FAC/MATH/2026/0178",
  },
  {
    id: "APP-2026-0256",
    candidateName: "Dr. Sneha Reddy",
    email: "sneha.reddy@email.com",
    position: "Assistant Professor",
    department: "Civil Engineering",
    appliedDate: "2026-01-30",
    status: "Under Review",
    lastUpdated: "2026-02-04",
    completionPercentage: 100,
    referenceNumber: "IITI/FAC/CE/2026/0256",
  },
  {
    id: "APP-2026-0099",
    candidateName: "Dr. Karthik Iyer",
    email: "karthik.iyer@email.com",
    position: "Assistant Professor",
    department: "Computer Science & Engineering",
    appliedDate: "2026-01-20",
    status: "Rejected",
    lastUpdated: "2026-02-02",
    completionPercentage: 100,
    referenceNumber: "IITI/FAC/CSE/2026/0099",
  },
]

// ─── User & Auth Types ─────────────────────────────────────────────────
export type UserRole = "admin" | "applicant"

export interface MockUser {
  id: string
  name: string
  email: string
  role: UserRole
  password: string // plain-text for mock only
  avatar?: string
  department?: string
  specialization?: string
  designation?: string
}

export const mockUsers: MockUser[] = [
  {
    id: "usr-admin-001",
    name: "Prof. Suhas Joshi",
    email: "admin@iiti.ac.in",
    role: "admin",
    password: "admin123",
    department: "Dean (Faculty Affairs)",
    designation: "Dean, Faculty Affairs",
  },
  {
    id: "usr-admin-002",
    name: "Prof. Neelesh Kumar Jain",
    email: "hod.cse@iiti.ac.in",
    role: "admin",
    password: "admin123",
    department: "Computer Science & Engineering",
    designation: "Head of Department, CSE",
  },
  {
    id: "usr-app-001",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@email.com",
    role: "applicant",
    password: "applicant123",
    specialization: "Artificial Intelligence & Machine Learning",
  },
  {
    id: "usr-app-002",
    name: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    role: "applicant",
    password: "applicant123",
    specialization: "VLSI Design & Embedded Systems",
  },
]

// ─── Admin Dashboard: Faculty Review Data ──────────────────────────────
export interface FacultyReviewItem {
  id: string
  candidateName: string
  position: string
  department: string
  appliedDate: string
  status: Application["status"]
  hIndex: number
  publications: number
  experience: string
  reviewScore: number | null
  reviewedBy: string | null
  interviewDate: string | null
  remarks: string
}

export const facultyReviewData: FacultyReviewItem[] = [
  {
    id: "REV-001",
    candidateName: "Dr. Priya Sharma",
    position: "Assistant Professor",
    department: "Computer Science & Engineering",
    appliedDate: "2026-01-28",
    status: "Shortlisted",
    hIndex: 18,
    publications: 32,
    experience: "4 years post-PhD",
    reviewScore: 87,
    reviewedBy: "Prof. Neelesh Kumar Jain",
    interviewDate: "2026-06-15",
    remarks: "Strong AI/ML profile. Recommended for interview.",
  },
  {
    id: "REV-002",
    candidateName: "Dr. Rajesh Kumar",
    position: "Associate Professor",
    department: "Electrical Engineering",
    appliedDate: "2026-01-22",
    status: "Under Review",
    hIndex: 22,
    publications: 45,
    experience: "8 years post-PhD",
    reviewScore: null,
    reviewedBy: null,
    interviewDate: null,
    remarks: "Pending departmental review.",
  },
  {
    id: "REV-003",
    candidateName: "Dr. Vikram Singh",
    position: "Professor",
    department: "Mechanical Engineering",
    appliedDate: "2026-01-18",
    status: "Interview Scheduled",
    hIndex: 34,
    publications: 78,
    experience: "15 years post-PhD",
    reviewScore: 92,
    reviewedBy: "Prof. Suhas Joshi",
    interviewDate: "2026-06-10",
    remarks: "Exceptional profile. Senior hire recommended.",
  },
  {
    id: "REV-004",
    candidateName: "Dr. Ananya Desai",
    position: "Assistant Professor",
    department: "Physics",
    appliedDate: "2026-02-01",
    status: "Submitted",
    hIndex: 12,
    publications: 19,
    experience: "2 years post-PhD",
    reviewScore: null,
    reviewedBy: null,
    interviewDate: null,
    remarks: "Application received. Awaiting initial screening.",
  },
  {
    id: "REV-005",
    candidateName: "Dr. Arjun Mehta",
    position: "Associate Professor",
    department: "Mathematics",
    appliedDate: "2026-01-25",
    status: "Shortlisted",
    hIndex: 20,
    publications: 38,
    experience: "7 years post-PhD",
    reviewScore: 84,
    reviewedBy: "Prof. Suhas Joshi",
    interviewDate: "2026-06-18",
    remarks: "Strong applied mathematics profile.",
  },
  {
    id: "REV-006",
    candidateName: "Dr. Sneha Reddy",
    position: "Assistant Professor",
    department: "Civil Engineering",
    appliedDate: "2026-01-30",
    status: "Under Review",
    hIndex: 14,
    publications: 21,
    experience: "3 years post-PhD",
    reviewScore: null,
    reviewedBy: null,
    interviewDate: null,
    remarks: "Departmental committee reviewing.",
  },
  {
    id: "REV-007",
    candidateName: "Dr. Karthik Iyer",
    position: "Assistant Professor",
    department: "Computer Science & Engineering",
    appliedDate: "2026-01-20",
    status: "Rejected",
    hIndex: 8,
    publications: 11,
    experience: "1 year post-PhD",
    reviewScore: 42,
    reviewedBy: "Prof. Neelesh Kumar Jain",
    interviewDate: null,
    remarks: "Does not meet minimum publication threshold.",
  },
  {
    id: "REV-008",
    candidateName: "Dr. Meera Patel",
    position: "Assistant Professor",
    department: "Chemistry",
    appliedDate: "2026-02-04",
    status: "Submitted",
    hIndex: 10,
    publications: 15,
    experience: "2 years post-PhD",
    reviewScore: null,
    reviewedBy: null,
    interviewDate: null,
    remarks: "Incomplete application. Follow-up sent.",
  },
]

// ─── Admin Stats ───────────────────────────────────────────────────────
export const adminStats = {
  totalApplications: 347,
  pendingReview: 124,
  shortlisted: 42,
  interviewsScheduled: 18,
  rejected: 89,
  positionsOpen: 8,
  departmentsHiring: 8,
  avgReviewScore: 71,
}

// ─── Stats for Landing Page ────────────────────────────────────────────
export const portalStats = {
  totalOpenings: jobOpenings.length,
  departments: departments.length,
  applicationsReceived: 347,
  shortlisted: 42,
}

// ─── Form Steps (for Stepper) ──────────────────────────────────────────
export const applicationFormSteps = [
  { id: 1, title: "Personal Information", description: "Basic details & contact" },
  { id: 2, title: "Academic Record", description: "Education & qualifications" },
  { id: 3, title: "Research & Publications", description: "Research experience & papers" },
  { id: 4, title: "References", description: "Referee details & documents" },
]
