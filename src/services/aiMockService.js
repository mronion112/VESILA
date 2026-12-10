export function getTeamCEOReply(update, language = 'en', context = {}) {
  const evidence = /data|source|customer|interview|test|metric|evidence|dữ liệu|nguồn|khách hàng|phỏng vấn|thử nghiệm|chỉ số|minh chứng/i.test(update)
  if (language === 'vi') {
    return evidence
      ? `CEO AI · ${context.stage || 'Check-in'}: Nhóm đã nêu được minh chứng cụ thể. Hãy thống nhất một quyết định, ghi rõ người phụ trách và xác định chỉ số dùng để kiểm tra kết quả ở chặng tiếp theo.`
      : `CEO AI · ${context.stage || 'Check-in'}: Hướng đi đã rõ. Trước khi chốt, hãy bổ sung một minh chứng từ khách hàng hoặc dữ liệu, nêu giả định chính và ghi ai sẽ phụ trách bước tiếp theo.`
  }
  return evidence
    ? `AI CEO · ${context.stage || 'Check-in'}: The update includes useful evidence. Align on one decision, name an owner, and choose a measure that will validate the next stage.`
    : `AI CEO · ${context.stage || 'Check-in'}: The direction is clear. Before committing, add one customer or data point, state the key assumption, and assign an owner to the next step.`
}

export function getInboxStaffReply(message, language = 'en', context = {}) {
  const isVi = language === 'vi'
  const text = `${context.subject || ''} ${message || ''}`.toLowerCase()
  if (isVi) {
    if (/báo cáo|tiến độ|deadline|hạn|hoàn thành/i.test(text)) return 'Cảm ơn bạn đã cập nhật. Mình đã ghi nhận phần đã hoàn thành và bước tiếp theo. Hãy đính kèm nguồn hoặc đường dẫn sản phẩm khi có, đồng thời báo sớm nếu mốc thời gian có nguy cơ thay đổi.'
    if (/đối tác|partner|khách hàng|customer|nhà phân phối/i.test(text)) return 'Cảm ơn bạn đã gửi thông tin. Nhóm sẽ xem lại mức độ phù hợp, nguồn xác minh và bước trao đổi tiếp theo. Vui lòng giữ rõ phần nào là dữ kiện, phần nào là giả định; mentor sẽ duyệt trước khi gửi nội dung ra ngoài.'
    if (/ngân sách|budget|giá|price|chi phí/i.test(text)) return 'Đã nhận đề xuất. Hãy nêu giả định chi phí, ảnh hưởng đến mục tiêu pilot và ít nhất một phương án thay thế. Đây là phản hồi của nhân sự mô phỏng, mọi điều khoản thực tế cần được quản lý duyệt.'
    return 'Cảm ơn bạn đã chủ động trao đổi. Mình đã nhận nội dung và sẽ chuyển đúng nhóm phụ trách trong mô phỏng. Bạn hãy ghi rõ quyết định cần có, người liên quan và thời hạn mong muốn để nhóm phản hồi sát hơn.'
  }
  if (/report|progress|deadline|due|completed/i.test(text)) return 'Thanks for the update. I have noted what is complete and the next step. Please attach a source or work link when available, and flag early if the timing may change.'
  if (/partner|customer|distributor|client/i.test(text)) return 'Thanks for sharing this. The team will review the fit, verification source, and next conversation step. Separate facts from assumptions, and ask your mentor to approve any external message.'
  if (/budget|price|cost|commercial/i.test(text)) return 'We have received the recommendation. Please state the cost assumptions, impact on the pilot goal, and at least one alternative. This is a simulated staff reply; a manager must approve any real terms.'
  return 'Thanks for reaching out. I have received your note and will route it to the relevant team in this simulation. To help us respond, include the decision needed, people involved, and requested timing.'
}
