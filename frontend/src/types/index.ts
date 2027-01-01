export type UserRole = 'student' | 'faculty' | 'university' | 'industry' | 'academia' | 'admin';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Technical' | 'AI/ML' | 'Cloud' | 'Soft Skills' | 'Core CS' | 'DevOps';
  proficiency: number; // 0-100
  verified: boolean;
  lastAssessed?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  university: string;
  degree: string;
  department: string;
    college: string;
  rollNumber: string;
  semester: number;
  cgpa: number;
  targetRole: string;
  skillDNAScore: number; // 0-100
  placementReadiness: number; // 0-100
  internshipMatchScore: number; // 0-100
  skillGapPercentage: number; // 0-100
  skills: SkillItem[];
  githubUrl: string;
  linkedinUrl: string;
  bio: string;
  achievements: string[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  activeLearningPathId?: string;
  attendanceRate: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
    githubRepo?: string;
  demoUrl?: string;
  verifiedByMentor?: boolean;
  score?: number;
  date: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  status: 'Verified' | 'Pending' | 'Rejected';
  badgeColor?: string;
}

export interface TargetRoleRequirement {
  id: string;
  roleName: string;
  category: string;
  averagePackage: string;
  demandIndex: number; // 0-100
  requiredSkills: {
    skillName: string;
    requiredProficiency: number;
    priority: 'Critical' | 'High' | 'Medium' | 'Low';
    recommendedAction: string;
  }[];
  description: string;
  aiExplanation: string;
}

export interface LearningModule {
  week: number;
  title: string;
  skillGained: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'completed' | 'in-progress' | 'locked';
  recommendedResources: {
    type: 'video' | 'doc' | 'interactive';
    title: string;
    url: string;
  }[];
  project: {
    title: string;
    description: string;
  };
  assessment: {
    title: string;
    questionsCount: number;
    duration: string;
  };
}

export interface LearningRoadmap {
  id: string;
  targetRole: string;
  totalWeeks: number;
  completedWeeks: number;
  modules: LearningModule[];
}

export interface MockInterviewMessage {
  id: string;
  sender: 'ai' | 'student';
  text: string;
  timestamp: string;
  feedback?: {
    technicalScore: number;
    communicationScore: number;
    strengths: string;
    improvement: string;
  };
}

export interface PlacementEvaluation {
  targetCompany: string;
  targetRole: string;
  readinessScore: number;
  breakdown: {
    technical: number;
    problemSolving: number;
    projects: number;
    communication: number;
    resume: number;
  };
  weakAreas: string[];
  recommendations: string[];
}

export interface OpportunityItem {
  id: string;
  company: string;
  companyLogo: string;
  role: string;
  location: string;
  type: 'Internship' | 'Full-time' | 'Apprenticeship';
  stipendOrSalary: string;
  applicationDeadline: string;
    stipend?: string;
  duration?: string;
  requiredSkills: {
    name: string;
    status: 'matched' | 'warning' | 'missing'; // ✓, ⚠, ✗
  }[];
  matchPercentage: number;
  missingSkills: string[];
  whyYouMatch: string;
  openings: number;
  applied?: boolean;
}

export interface CandidateRanked {
  id: string;
  studentId: string;
  name: string;
  avatar: string;
  department: string;
  semester: number;
  matchScore: number;
  skillProficiencyMatch: { skill: string; score: number }[];
  matchReasons: string[];
  status: 'Pending' | 'Shortlisted' | 'Interview Scheduled' | 'Rejected';
  github: string;
}

export interface IndustryJobPosting {
  id: string;
  companyName: string;
  jobTitle: string;
  description: string;
  type: 'Internship' | 'Full-time';
  experience: string;
  location: string;
  stipend: string;
  requiredSkills: { skill: string; minProficiency: number }[];
  createdAt: string;
  applicantsCount: number;
  candidates: CandidateRanked[];
}

export interface UniversityMetric {
  totalStudents: number;
  assessedPercentage: number;
  placementReadyPercentage: number;
  needingUpskillingCount: number;
  industryPartnersCount: number;
  activeInternshipsCount: number;
  placementRate: number;
  departmentStats: {
    department: string;
    studentCount: number;
    readiness: number;
    topGap: string;
  }[];
  skillDistribution: {
    category: string;
    averageProficiency: number;
  }[];
  commonSkillGaps: {
    skill: string;
    studentsAffectedPercentage: number;
    priority: string;
  }[];
  industryDemandTrends: {
    technology: string;
    growthPercentage: number;
    urgency: 'Critical' | 'High' | 'Rising';
    recommendation: string;
  }[];
}

export interface MentorStudentItem {
  id: string;
  name: string;
  avatar: string;
  department: string;
  semester: number;
  targetRole: string;

  // Faculty dashboard fields
  rollNumber: string;
  cgpa: number;
  readinessScore: number;
  nocApproved: boolean;
  skillGaps: string[];
  mentoringNotes: string[];

  // Existing student mentoring fields
  criticalSkillGap: string;
  learningPathProgress: number;
  internshipStatus: 'Placed' | 'Interviewing' | 'Seeking';
  mentorNotesCount: number;
  requiresAttention: boolean;

  notes: {
    id: string;
    date: string;
    facultyName: string;
    content: string;
  }[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description?: string;
  message?: string;
  type: 'internship' | 'skill_gap' | 'assessment' | 'mentor' | 'placement' | 'skill_update' | 'match_alert';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export type MentoredStudent = MentorStudentItem;

export interface FacultyProfile {
  id: string;
  name: string;
  department: string;
  university: string;
  avatar: string;
  designation: string;
  mentees: MentorStudentItem[];
  assignedStudents: MentorStudentItem[];
  pendingNocApprovals: {
    id: string;
    studentName: string;
    company: string;
    role: string;
    submittedDate: string;
    status: 'Pending' | 'Approved' | 'Rejected';
  }[];
}

export interface UniversityStats {
  universityName: string;
  totalStudents: number;
  assessedPercentage: number;
  placementReadyPercentage: number;
  needingUpskillingCount: number;
  activeInternships: number;
  placementRate: number;
  commonSkillGaps: {
    skill: string;
    percentage: number;
    studentsAffected: number;
  }[];
  industryDemandGrowth: {
    skill: string;
    growthRate: string;
    domain: string;
  }[];
  topRecruiters: {
    name: string;
    hires: number;
    avgPackage: string;
  }[];
}

export interface CandidateMatch {
  id: string;
  name: string;
  avatar: string;
  university: string;
  cgpa: number;
  rank: number;
  matchPercentage: number;
  topSkills: string[];
  whyMatched: string;
  status: 'pending' | 'shortlisted' | 'interview_scheduled';
}

export interface IndustryProfile {
  companyName: string;
  industry: string;
  openPositions: number;
  applicationsReceived: number;
  shortlistedCandidates: number;
  averageMatchRate: number;
  rankedCandidates: CandidateMatch[];
}

export interface DocumentItem {
  id: string;
  name?: string;
  title?: string;
  type: 'Resume' | 'Certificate' | 'Mark Sheet' | 'Project Report' | 'NOC' | string;
  fileSize: string;
  uploadedAt?: string;
  uploadDate?: string;
  status: 'Verified' | 'Pending' | 'Rejected' | 'verified' | 'pending' | 'rejected';
  verifiedBy?: string;
  verificationNotes?: string;
  verificationDetails?: string;
}

export interface SkillGraphNode {
  id: string;
  label: string;
  type: 'student' | 'skill' | 'course' | 'project' | 'certification' | 'internship' | 'role';
  group: number;
  level?: number;
  color?: string;
  proficiency?: number;
}

export interface SkillGraphLink {
  source: string;
  target: string;
  label?: string;
  strength?: number;
}

export interface StudentSkillRecord {
  id: string;
  skill: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  evidence: string;
  lastUpdated: string;
  proficiency: number;
  category: string;
}

export interface AssessmentCategory {
  id: string;
  name: 'Programming' | 'Database' | 'Problem Solving' | 'Communication' | 'Domain Knowledge';
  description: string;
  duration: string;
  questionsCount: number;
  completedScore?: number;
  status: 'Completed' | 'Available' | 'Pending';
  lastTakenDate?: string;
}

export interface AssessmentResultData {
  testName: string;
  score: number;
  totalMarks: number;
  strongAreas: string[];
  areasForImprovement: string[];
  date: string;
  percentileRank?: string;
}

export interface CareerRecommendationItem {
  id: string;
  role: string;
  match: number;
  whyRecommended: string;
  requiredSkills: string[];
  currentSkills: string[];
  skillsToImprove: string[];
  averagePackage: string;
  openingsAvailable: number;
}

export interface StudentApplicationItem {
  id: string;
  company: string;
  role: string;
  type: 'Internship' | 'Full-time';
  appliedDate: string;
  status: 'Applied' | 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Offer Extended';
  location: string;
  packageOrStipend: string;
  nextStep?: string;
}

export interface JobListingItem {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Campus Placement' | 'PPO';
  salary: string;
  eligibleDepartments: string[];
  minCgpa: number;
  deadline: string;
  description: string;
  profileMatch: number;
  requiredSkills: string[];
  applied?: boolean;
}

