export const premiumPlans = [
  { id: 'discovery', nameEn: 'Discovery', nameVi: 'Discovery', durationDays: 3, priceVnd: 0 },
  { id: 'starter', nameEn: 'Starter', nameVi: 'Starter', durationDays: 30, priceVnd: 99000 },
  { id: 'professional', nameEn: 'Professional', nameVi: 'Professional', durationDays: 30, priceVnd: 199000, recommended: true },
  { id: 'advanced', nameEn: 'Advanced', nameVi: 'Advanced', durationDays: 50, priceVnd: 319000 }
]

const yes = ['✓', '✓', '✓', '✓']
export const premiumComparison = [
  { sectionVi: 'TRẢI NGHIỆM DOANH NGHIỆP', sectionEn: 'VIRTUAL COMPANY EXPERIENCE', rows: [
    ['Khám phá doanh nghiệp', 'Explore companies', yes],
    ['Khám phá vị trí nghề nghiệp', 'Explore career roles', yes],
    ['Tham gia doanh nghiệp ảo', 'Virtual company access', ['Bản demo', 'Cơ bản', 'Đầy đủ', 'Chuyên sâu']],
    ['Số vị trí nghề nghiệp', 'Career roles', ['1', '1', '1', 'Tối đa 2']],
    ['Số nhiệm vụ nghiệp vụ', 'Business assignments', ['1', '2–3', '5–7', '10–14']],
    ['Dự án doanh nghiệp hoàn chỉnh', 'Complete company project', ['—', '—', 'Đầy đủ', 'Chuyên sâu']],
    ['Tài liệu nội bộ doanh nghiệp', 'Internal company documents', ['Mẫu', 'Cơ bản', 'Đầy đủ theo vai trò', 'Đầy đủ theo vai trò']],
    ['Tương tác liên phòng ban', 'Cross-department interaction', ['—', '—', '✓', '✓']],
    ['Tình huống kinh doanh phát sinh', 'Business scenarios', ['—', '—', 'Cơ bản', 'Nâng cao']],
    ['Làm việc nhóm', 'Teamwork', ['—', '—', '✓', '✓']]
  ]},
  { sectionVi: 'HỆ THỐNG AI', sectionEn: 'AI SYSTEM', rows: [
    ['AI Manager – Quản lý trực tiếp', 'AI Manager – Direct manager', ['Trải nghiệm', 'Giới hạn', '✓', '✓']],
    ['AI Mentor – Hướng dẫn nghiệp vụ', 'AI Mentor – Work guidance', ['Giới hạn', 'Cơ bản', 'Nâng cao', 'Chuyên sâu']],
    ['AI Colleagues – Đồng nghiệp ảo', 'AI Colleagues – Virtual coworkers', ['—', '—', '✓', '✓']],
    ['AI Evaluator – Đánh giá công việc', 'AI Evaluator – Work evaluation', ['Mẫu', 'Cơ bản', 'Chi tiết', 'Chuyên sâu']],
    ['Phỏng vấn mô phỏng AI', 'AI mock interview', ['—', '—', 'Theo vị trí', 'Chuyên sâu']],
    ['Hạn mức tương tác AI', 'AI interaction limit', ['Rất thấp', 'Thấp', 'Cao', 'Không giới hạn']]
  ]},
  { sectionVi: 'ĐÁNH GIÁ NĂNG LỰC', sectionEn: 'SKILLS & PERFORMANCE', rows: [
    ['Đánh giá theo rubric', 'Rubric-based assessment', ['Mẫu', '✓', '✓', '✓']],
    ['Phản hồi từng nhiệm vụ', 'Task-by-task feedback', ['—', 'Cơ bản', 'Chi tiết', 'Chi tiết']],
    ['Chỉnh sửa và nộp lại', 'Revisions per assignment', ['—', '1 lần/bài', '2 lần/bài', '3 lần/bài']],
    ['Báo cáo hiệu suất làm việc', 'Performance report', ['—', 'Tóm tắt', 'Đầy đủ', 'Chuyên sâu']],
    ['Bản đồ kỹ năng (Skill Map)', 'Skill Map', ['—', 'Cơ bản', '✓', '✓']],
    ['Phân tích khoảng trống năng lực', 'Skill gap analysis', ['—', '—', '✓', '✓']],
    ['Lộ trình phát triển cá nhân hóa', 'Personalized growth roadmap', ['—', '—', 'Cơ bản', 'Chuyên sâu']]
  ]},
  { sectionVi: 'HỒ SƠ NGHỀ NGHIỆP', sectionEn: 'CAREER PROFILE', rows: [
    ['Lưu trữ sản phẩm công việc', 'Save work deliverables', ['—', '✓', '✓', '✓']],
    ['Evidence-based Portfolio', 'Evidence-based portfolio', ['—', 'Cơ bản', 'Đầy đủ', 'Chuyên sâu']],
    ['Chia sẻ Portfolio qua đường dẫn', 'Share portfolio by link', ['—', '—', '✓', '✓']],
    ['Xuất báo cáo năng lực PDF', 'Export competency report PDF', ['—', '—', '✓', '✓']],
    ['Gợi ý nội dung đưa vào CV', 'CV content suggestions', ['—', '—', '✓', '✓']],
    ['Xác nhận hoàn thành mô phỏng do VESILA cấp', 'VESILA simulation completion certificate', ['—', '—', '✓', '✓']]
  ]}
]

export const premiumFeatures = [
  {
    id: 'enterprise', icon: 'building', titleEn: 'Company & communication lab', titleVi: 'Doanh nghiệp & giao tiếp công sở',
    descriptionEn: 'Practice team channels, meeting follow-ups, professional email, weekly reports, and business scenarios.',
    descriptionVi: 'Thực hành trao đổi nhóm, ghi nhận sau cuộc họp, email chuyên nghiệp, báo cáo tuần và tình huống kinh doanh.',
    bulletsEn: ['Department context and handovers', 'Workplace communication practice', 'Business scenario briefs'],
    bulletsVi: ['Bối cảnh phòng ban và bàn giao', 'Thực hành giao tiếp công sở', 'Đề bài tình huống doanh nghiệp'], path: '/app/enterprise'
  },
  {
    id: 'team-up', icon: 'users', titleEn: 'Team Up with AI CEO', titleVi: 'Team Up cùng CEO AI',
    descriptionEn: 'Join a cross-functional crew, take a department role, and work through a product launch brief.',
    descriptionVi: 'Vào nhóm liên phòng ban, đảm nhận một vai trò và cùng xử lý đề bài phát triển sản phẩm.',
    bulletsEn: ['Marketing, Sales, Product, and Operations roles', 'Shared mission and team handover', 'AI CEO kickoff brief'],
    bulletsVi: ['Vai trò Marketing, Kinh doanh, Sản phẩm, Vận hành', 'Mục tiêu chung và bàn giao nhóm', 'Đề bài khởi động từ CEO AI'], path: '/app/team-up'
  },
  {
    id: 'interview', icon: 'mic', titleEn: 'AI interview practice', titleVi: 'Luyện phỏng vấn AI',
    descriptionEn: 'Rehearse role-based questions and get structured feedback before a real interview.',
    descriptionVi: 'Luyện câu hỏi theo vị trí và nhận góp ý có cấu trúc trước buổi phỏng vấn thật.',
    bulletsEn: ['Role-specific question sets', 'Private written practice', 'Actionable answer feedback'],
    bulletsVi: ['Bộ câu hỏi theo vị trí', 'Luyện trả lời riêng tư', 'Góp ý để cải thiện câu trả lời'], path: '/app/interview'
  },
  {
    id: 'challenges', icon: 'rocket', titleEn: 'Hackathons & startup challenges', titleVi: 'Hackathon & thử thách startup',
    descriptionEn: 'Join a real-world brief solo or with your team, then build and present a practical solution.',
    descriptionVi: 'Tham gia đề bài thực tế một mình hoặc cùng nhóm, phát triển và trình bày giải pháp khả thi.',
    bulletsEn: ['Solo or team participation', 'Business and community briefs', 'Mentor-reviewed submissions'],
    bulletsVi: ['Tham gia cá nhân hoặc theo nhóm', 'Đề bài doanh nghiệp và cộng đồng', 'Bài nộp được mentor góp ý'], path: '/app/events'
  }
]
