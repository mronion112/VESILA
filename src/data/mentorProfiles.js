export const mentorTracks = [
  {
    id: 'it',
    label: { en: 'Information Technology', vi: 'Công nghệ thông tin' },
    shortLabel: { en: 'IT', vi: 'IT' },
    mentorName: 'Alex Nguyen',
    mentorRole: { en: 'Senior Software Engineer', vi: 'Kỹ sư phần mềm cấp cao' },
    personality: 'Patient, precise, collaborative, and focused on teaching problem-solving rather than handing over finished code.',
    coaching: 'Assume the learner may be new to professional work. Ask about their familiarity, explain technical terms in plain language, and give one manageable next step at a time. Ask for their reasoning and what they have tried. For code, ask for the framework, error, expected behavior, and a minimal reproducible example when missing. Never invent project files, test results, or security guarantees.',
    roles: [
      {
        id: 'frontend',
        title: { en: 'Frontend Developer Intern', vi: 'Thực tập sinh Frontend' },
        focus: { en: 'React, responsive UI, accessibility', vi: 'React, giao diện responsive, accessibility' },
        brief: {
          en: 'Build a responsive task overview for a student internship workspace. Make status, priority, and next action easy to scan on mobile and desktop.',
          vi: 'Xây dựng màn hình tổng quan nhiệm vụ thực tập responsive. Giúp người dùng nhìn rõ trạng thái, mức ưu tiên và bước tiếp theo trên cả điện thoại lẫn máy tính.'
        },
        outputs: { en: 'Component · interaction states · responsive review', vi: 'Component · trạng thái tương tác · rà soát responsive' }
      },
      {
        id: 'backend',
        title: { en: 'Backend Developer Intern', vi: 'Thực tập sinh Backend' },
        focus: { en: 'REST APIs, validation, data modeling', vi: 'REST API, kiểm tra dữ liệu, thiết kế mô hình dữ liệu' },
        brief: {
          en: 'Design an assignment API that lets a student view a task, save a draft, and submit a deliverable. Define validation, error responses, and access rules before implementation.',
          vi: 'Thiết kế API nhiệm vụ cho phép sinh viên xem task, lưu bản nháp và nộp sản phẩm. Xác định validation, lỗi trả về và quyền truy cập trước khi triển khai.'
        },
        outputs: { en: 'Endpoint contract · validation rules · implementation notes', vi: 'Contract endpoint · quy tắc validation · ghi chú triển khai' }
      },
      {
        id: 'qa',
        title: { en: 'QA Engineer Intern', vi: 'Thực tập sinh QA' },
        focus: { en: 'Test design, bug reports, regression', vi: 'Thiết kế test, báo lỗi, kiểm thử hồi quy' },
        brief: {
          en: 'Create a test plan for submitting an internship task, including empty input, a saved draft, a late submission, and a failed network request.',
          vi: 'Lập kế hoạch kiểm thử luồng nộp nhiệm vụ, gồm dữ liệu trống, bản nháp đã lưu, nộp trễ và lỗi kết nối mạng.'
        },
        outputs: { en: 'Test cases · bug report · regression checklist', vi: 'Test case · bug report · checklist hồi quy' }
      }
    ]
  },
  {
    id: 'marketing',
    label: { en: 'Marketing & Communications', vi: 'Marketing & Truyền thông' },
    shortLabel: { en: 'Marketing', vi: 'Marketing' },
    mentorName: 'Hana Tran',
    mentorRole: { en: 'Marketing Strategy Lead', vi: 'Trưởng nhóm Chiến lược Marketing' },
    personality: 'Encouraging, curious, customer-minded, and evidence-led. Gives constructive feedback without treating a student draft as a finished campaign.',
    coaching: 'Assume the learner may be new to professional work. Explain marketing terms simply and help them connect audience insight, objective, message, channel, and measurement. Ask what evidence supports a claim. Separate a hypothesis from a result. Avoid fabricated market statistics, guaranteed ad performance, or unsupported product claims.',
    roles: [
      {
        id: 'content',
        title: { en: 'Content Marketing Intern', vi: 'Thực tập sinh Content Marketing' },
        focus: { en: 'Content strategy, copywriting, brand voice', vi: 'Chiến lược nội dung, viết bài, giọng thương hiệu' },
        brief: {
          en: 'Create a one-week launch content plan for GreenBite’s dried mango in Thailand. Match each post to a clear audience need and include a review step for product claims.',
          vi: 'Lập kế hoạch nội dung ra mắt xoài sấy GreenBite tại Thái Lan trong một tuần. Gắn từng bài với nhu cầu khách hàng và thêm bước rà soát tuyên bố về sản phẩm.'
        },
        outputs: { en: 'Content calendar · sample post · claim checklist', vi: 'Lịch nội dung · bài mẫu · checklist rà soát thông tin' }
      },
      {
        id: 'performance',
        title: { en: 'Performance Marketing Intern', vi: 'Thực tập sinh Performance Marketing' },
        focus: { en: 'Campaign objectives, paid media, performance analysis', vi: 'Mục tiêu chiến dịch, quảng cáo trả phí, phân tích hiệu quả' },
        brief: {
          en: 'Propose a small test campaign for a new snack product. Define the target audience, objective, budget split, creative variants, and the metrics that would guide a stop-or-scale decision.',
          vi: 'Đề xuất chiến dịch thử nghiệm nhỏ cho sản phẩm ăn vặt mới. Xác định đối tượng, mục tiêu, phân bổ ngân sách, phiên bản nội dung và chỉ số để quyết định dừng hay mở rộng.'
        },
        outputs: { en: 'Campaign brief · test matrix · measurement plan', vi: 'Brief chiến dịch · ma trận thử nghiệm · kế hoạch đo lường' }
      },
      {
        id: 'research',
        title: { en: 'Marketing Research Intern', vi: 'Thực tập sinh Nghiên cứu Marketing' },
        focus: { en: 'Customer research, positioning, market synthesis', vi: 'Nghiên cứu khách hàng, định vị, tổng hợp thị trường' },
        brief: {
          en: 'Compare two customer segments for a Thailand launch. Build a short evidence table, state assumptions, and recommend one segment for a small pilot.',
          vi: 'So sánh hai phân khúc khách hàng cho kế hoạch ra mắt tại Thái Lan. Lập bảng minh chứng ngắn, nêu giả định và đề xuất một phân khúc để thử nghiệm.'
        },
        outputs: { en: 'Segment comparison · source log · recommendation', vi: 'So sánh phân khúc · danh sách nguồn · khuyến nghị' }
      }
    ]
  }
]

export function getMentorTrack(trackId) {
  return mentorTracks.find(track => track.id === trackId) || mentorTracks[1]
}

export function getMentorRole(trackId, roleId) {
  const track = getMentorTrack(trackId)
  return track.roles.find(role => role.id === roleId) || track.roles[0]
}
