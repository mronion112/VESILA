export const premiumPlans = [
  { id: 'monthly', months: 1, priceVnd: 79000 },
  { id: 'quarterly', months: 3, priceVnd: 199000, regularPriceVnd: 237000, recommended: true }
]

export const premiumFeatures = [
  {
    id: 'enterprise',
    icon: 'building',
    titleEn: 'Company & communication lab',
    titleVi: 'Doanh nghiệp & giao tiếp công sở',
    descriptionEn: 'Practice team channels, meeting follow-ups, professional email, weekly reports, and business scenarios.',
    descriptionVi: 'Thực hành trao đổi nhóm, ghi nhận sau cuộc họp, email chuyên nghiệp, báo cáo tuần và tình huống kinh doanh.',
    bulletsEn: ['Department context and handovers', 'Workplace communication practice', 'Business scenario briefs'],
    bulletsVi: ['Bối cảnh phòng ban và bàn giao', 'Thực hành giao tiếp công sở', 'Đề bài tình huống doanh nghiệp'],
    path: '/app/enterprise'
  },
  {
    id: 'team-up',
    icon: 'users',
    titleEn: 'Team Up with AI CEO',
    titleVi: 'Team Up cùng CEO AI',
    descriptionEn: 'Join a cross-functional crew, take a department role, and work through a product launch brief.',
    descriptionVi: 'Vào nhóm liên phòng ban, đảm nhận một vai trò và cùng xử lý đề bài phát triển sản phẩm.',
    bulletsEn: ['Marketing, Sales, Product, and Operations roles', 'Shared mission and team handover', 'AI CEO kickoff brief'],
    bulletsVi: ['Vai trò Marketing, Kinh doanh, Sản phẩm, Vận hành', 'Mục tiêu chung và bàn giao nhóm', 'Đề bài khởi động từ CEO AI'],
    path: '/app/team-up'
  },
  {
    id: 'interview',
    icon: 'mic',
    titleEn: 'AI interview practice',
    titleVi: 'Luyện phỏng vấn AI',
    descriptionEn: 'Rehearse role-based questions and get structured feedback before a real interview.',
    descriptionVi: 'Luyện câu hỏi theo vị trí và nhận góp ý có cấu trúc trước buổi phỏng vấn thật.',
    bulletsEn: ['Role-specific question sets', 'Private written practice', 'Actionable answer feedback'],
    bulletsVi: ['Bộ câu hỏi theo vị trí', 'Luyện trả lời riêng tư', 'Góp ý để cải thiện câu trả lời'],
    path: '/app/interview'
  },
  {
    id: 'challenges',
    icon: 'rocket',
    titleEn: 'Hackathons & startup challenges',
    titleVi: 'Hackathon & thử thách startup',
    descriptionEn: 'Join a real-world brief solo or with your team, then build and present a practical solution.',
    descriptionVi: 'Tham gia đề bài thực tế một mình hoặc cùng nhóm, phát triển và trình bày giải pháp khả thi.',
    bulletsEn: ['Solo or team participation', 'Business and community briefs', 'Mentor-reviewed submissions'],
    bulletsVi: ['Tham gia cá nhân hoặc theo nhóm', 'Đề bài doanh nghiệp và cộng đồng', 'Bài nộp được mentor góp ý'],
    path: '/app/events'
  }
]
