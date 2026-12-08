export const initialState = {
  schemaVersion: 3,
  role: 'Student',
  premium: { active: false, planId: 'free', purchasedAt: null, expiresAt: null, history: [] },
  demoTime: '2026-11-27T09:00:00.000Z',
  student: { name: 'Nguyễn Minh Anh', englishName: 'Minh Anh', major: 'International Business', university: 'Demo University', position: 'Business Development Intern', department: 'Business Development', mentor: 'Nguyễn Hoàng Nam', entryScore: 68, requiredScore: 40, competency: 72, progress: 45, onboardingComplete: true },
  assessment: { score: 68, passed: true, taken: true },
  tasks: [
    { id: 'BD-201', title: 'Complete Company Onboarding', desc: 'Get familiar with GreenBite, its products, and the way our team works.', status: 'Approved', priority: 'Low', dueDays: -7, progress: 100, score: 86, rubricTotal: 86, rubricScores: { productQuality: 88, diligence: 96, creativity: 72, professional: 88, growth: 84 }, competency: 'Professionalism', deliverable: 'Onboarding checklist completed.', feedback: 'Great start. You are ready to work with the team.' },
    { id: 'BD-202', title: 'Analyze GreenBite Products', desc: 'Review the product catalog and identify the strongest value propositions for Thailand.', status: 'Approved', priority: 'Medium', dueDays: -3, progress: 100, score: 80, rubricTotal: 80, rubricScores: { productQuality: 84, diligence: 80, creativity: 70, professional: 82, growth: 74 }, competency: 'Market Research', deliverable: 'Dried mango and jackfruit show the clearest fit for premium health retailers.', feedback: 'Clear product understanding. Add more customer evidence next time.' },
    { id: 'BD-203', title: 'Research Thailand Market', desc: 'Assess category trends, route-to-market options, and entry considerations.', status: 'In Progress', priority: 'High', dueDays: 1, progress: 65, competency: 'Market Research', deliverable: '', feedback: '' },
    { id: 'BD-204', title: 'Identify 10 Potential B2B Partners', desc: 'Build and qualify a list of distributors and retail partners in Thailand.', status: 'Not Started', priority: 'High', dueDays: 3, progress: 0, competency: 'Lead Generation', deliverable: '', feedback: '' },
    { id: 'BD-205', title: 'Prepare Business Outreach Emails', desc: 'Draft a concise first-touch email and a follow-up for qualified partners.', status: 'Submitted', priority: 'Medium', dueDays: 2, progress: 100, competency: 'Business Communication', deliverable: 'Subject: Healthy Vietnamese snacks for your Thailand portfolio\n\nHello Khun Pim,\n\nI’m reaching out from GreenBite, a Vietnamese producer of naturally dried fruit. Our mango and jackfruit range is made for health-conscious shoppers. Would you be open to a short introduction next week? I can share our product catalog and export details.\n\nBest regards,\nMinh Anh', feedback: '', submittedAt: '2026-11-25T10:20:00.000Z' },
    { id: 'BD-206', title: 'Create Business Proposal', desc: 'Recommend a practical pilot partnership and outline the commercial assumptions.', status: 'Revision Required', priority: 'Medium', dueDays: 5, progress: 100, competency: 'Business Process', deliverable: 'Pilot proposal: start with a 3-SKU test across 2 Bangkok specialty retailers for 8 weeks.', feedback: 'Please include an indicative volume range and a simple success metric for the pilot.' },
    { id: 'BD-207', title: 'Prepare Final Presentation', desc: 'Present your Thailand expansion recommendation and learning outcomes.', status: 'Not Started', priority: 'Low', dueDays: 10, progress: 0, competency: 'Presentation', deliverable: '', feedback: '' },
    { id: 'BD-198', title: 'Export Process Reflection', desc: 'Summarize the core steps in an export order journey.', status: 'Overdue', priority: 'High', dueDays: -2, progress: 0, competency: 'Business Process', deliverable: '', feedback: '' }
  ],
  users: [
    { name: 'Nguyễn Minh Anh', position: 'Business Development Intern', week: 2, progress: 45, score: 72, status: 'On track', mentor: 'Nguyễn Hoàng Nam', late: 1 },
    { name: 'Trần Gia Huy', position: 'Business Development Intern', week: 3, progress: 71, score: 81, status: 'On track', mentor: 'Nguyễn Hoàng Nam', late: 0 },
    { name: 'Lê Phương Linh', position: 'Marketing Intern', week: 2, progress: 38, score: 65, status: 'Needs attention', mentor: 'Trần Thu Hà', late: 2 },
    { name: 'Phạm Quốc Bảo', position: 'Logistics Intern', week: 1, progress: 22, score: 58, status: 'At risk', mentor: 'Nguyễn Hoàng Nam', late: 3 },
    { name: 'Võ Khánh Vy', position: 'Business Development Intern', week: 4, progress: 89, score: 91, status: 'On track', mentor: 'Trần Thu Hà', late: 0 }
  ],
  notifications: [
    { id: 1, title: 'Mentor feedback received', body: 'Your proposal needs one more detail.', time: 'Today, 08:40', unread: true },
    { id: 2, title: 'Task due tomorrow', body: 'Thailand Market Research is coming up.', time: 'Yesterday', unread: true },
    { id: 3, title: 'Task approved', body: 'Analyze GreenBite Products was approved.', time: 'Nov 23', unread: false }
  ],
  activity: [
    { icon: 'check', title: 'Product Analysis approved', detail: 'Mentor Nguyễn Hoàng Nam · 84/100', time: 'Yesterday, 16:42' },
    { icon: 'send', title: 'Business Outreach Emails submitted', detail: 'Awaiting mentor review', time: 'Yesterday, 10:20' },
    { icon: 'message', title: 'Revision requested on Business Proposal', detail: 'Add pilot volume and success metric', time: 'Nov 24, 14:10' }
  ],
  messages: [
    { channel: 'general', author: 'Nguyễn Hoàng Nam', initials: 'NH', text: 'Welcome to the GreenBite team, Minh Anh! Share a quick update here when you wrap up your first research pass.', time: '09:12' },
    { channel: 'business-development', author: 'Trần Gia Huy', initials: 'TH', text: 'I found a useful Thai FDA import guide. Added the link to our shared resources.', time: '10:05' },
    { channel: 'announcements', author: 'People & Culture', initials: 'PC', text: 'Friday team sync is at 3:00 PM ICT. Bring one learning and one open question.', time: 'Yesterday' }
  ],
  customization: { program: 'GreenBite – Thailand Market Expansion', duration: 12, threshold: 40, competencies: ['Market Research', 'Lead Generation', 'Business Communication', 'Business Process'], company: 'GreenBite', rubric: 'Standard BD rubric', position: 'Business Development Intern', department: 'Business Development', jobDescription: 'Support market expansion through research, partner qualification, and clear business recommendations.', welcomeMessage: 'Welcome to GreenBite. We’re excited to have you on the team. Ask questions early, share your thinking, and treat every deliverable as a chance to learn.', values: 'Customer first · Be curious · Own the outcome · Work as one team', workingAgreements: 'Share progress before deadlines. Flag blockers early. Keep external communication professional. Have your mentor review outbound messages.', mentorName: 'Nguyễn Hoàng Nam', mentorContact: 'mentor@greenbite.demo', rubricWeights: [35,15,15,25,10], roadmapTitles: ['Company onboarding & products','Define the market question','Customer & market research','Qualify target partners','Cross-functional collaboration','Partner outreach','Business conversations','Shape the pilot','Build the business proposal','Review & improve','Prepare the handover','Final presentation & portfolio'] },
  assistantMessages: [],
  scenarioResponses: {},
  experiences: { teamJoined: false, teamRole: 'Marketing', teamName: 'GreenBite Launch Crew', missionStarted: false, missionStage: 0, missionUpdates: [], workplaceArtifacts: [], mentorRequests: [], mentorCheckIns: [], supportRequests: [], challengeJoined: '', challengeMode: 'team', challengeWork: {}, interviewHistory: [] }
}

export const competencies = [
  { name: 'Market Research', value: 76 }, { name: 'Lead Generation', value: 63 }, { name: 'Business Communication', value: 78 },
  { name: 'Business Process', value: 70 }, { name: 'Data Accuracy', value: 74 }, { name: 'Presentation', value: 66 }, { name: 'Professionalism', value: 82 }
]

export const evaluationRubric = [
  { key: 'productQuality', name: 'Product quality', vi: 'Chất lượng sản phẩm', weight: 35 },
  { key: 'diligence', name: 'Consistency & ownership', vi: 'Chuyên cần & chủ động', weight: 15 },
  { key: 'creativity', name: 'Creativity', vi: 'Sáng tạo', weight: 15 },
  { key: 'professional', name: 'Professional skills', vi: 'Kỹ năng chuyên môn', weight: 25 },
  { key: 'growth', name: 'Growth potential', vi: 'Tiềm năng phát triển', weight: 10 }
]

export const knowledgeDocs = [
  { title: 'GreenBite Company Profile', category: 'Company', icon: 'building', content: 'GreenBite is a Vietnamese healthy snack company focused on naturally dried tropical fruit. Our mission is to make better-for-you snacking accessible across Southeast Asia. The Thailand expansion team is validating a partner-led B2B route to market.' },
  { title: 'Product Catalog', category: 'Products', icon: 'package', content: 'Core range: dried mango (sweet and chili), dried jackfruit, banana chips, and pineapple. Products use carefully selected fruit and contain no artificial colors. Current export packaging is available in 100g retail pouches and 1kg food-service packs.' },
  { title: 'Product Pricing Sheet', category: 'Commercial', icon: 'file', content: 'Indicative FOB price ranges: mango 100g: $1.15–$1.35; jackfruit 100g: $1.20–$1.45; banana 100g: $0.85–$1.05. Final prices depend on volume, packaging, and shipping terms. Do not share indicative prices externally without mentor approval.' },
  { title: 'Thailand Market Overview', category: 'Market', icon: 'chart', content: 'Thailand has a developed modern trade sector and a growing interest in convenient, health-positioned snacks. Potential routes include specialty health retailers, premium supermarkets, and import distributors. Validate all market claims and distinguish sourced facts from assumptions.' },
  { title: 'Target Customer Persona', category: 'Market', icon: 'users', content: 'Priority partner: an importer or distributor with an established premium grocery or health-food network, experience with imported packaged food, and capacity to support product registration and retail activation.' },
  { title: 'Export Process Guide', category: 'Operations', icon: 'file', content: 'Typical export workflow: confirm product and order specification → agree Incoterms and payment → verify labeling and import requirements → prepare production and quality documents → book shipment → share shipping documents → follow up on arrival and sell-through.' },
  { title: 'Brand Guidelines', category: 'Brand', icon: 'sparkles', content: 'GreenBite voice: optimistic, clear, evidence-led. Lead with real product benefits, avoid unsupported health claims, and keep partner communication respectful and concise. Use the approved logo and product naming in all external materials.' },
  { title: 'Communication Policy', category: 'People', icon: 'message', content: 'Use #business-development for project updates and #mentor-support for questions. Flag blockers early, include a short context and a specific ask, and report progress before deadlines. External emails must be reviewed by your mentor before sending.' }
]

export const departments = [
  { name: 'Executive', manager: 'Mai Thanh Tùng · CEO', desc: 'Company strategy, priorities, and partnerships.', initials: 'EX' },
  { name: 'Business Development', manager: 'Nguyễn Hoàng Nam · Manager', desc: 'Market expansion, partner discovery, and commercial opportunities.', initials: 'BD' },
  { name: 'Sales', manager: 'Phan Minh Đức · Sales Executive', desc: 'Customer relationships, sales pipeline, and account support.', initials: 'SA' },
  { name: 'Marketing', manager: 'Trần Thu Hà · Marketing Executive', desc: 'Brand positioning, campaigns, and market insights.', initials: 'MK' },
  { name: 'Operations', manager: 'Lê Anh Tuấn · Operations Executive', desc: 'Supply planning, quality, and export coordination.', initials: 'OP' }
]
