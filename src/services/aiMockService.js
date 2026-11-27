function taskContext(context, language) {
  if (!context.taskTitle) return ''
  const due = context.dueDays == null
    ? ''
    : language === 'vi'
      ? context.dueDays < 0 ? ` · quá hạn ${Math.abs(context.dueDays)} ngày` : context.dueDays === 0 ? ' · đến hạn hôm nay' : ` · còn ${context.dueDays} ngày`
      : context.dueDays < 0 ? ` · ${Math.abs(context.dueDays)} days overdue` : context.dueDays === 0 ? ' · due today' : ` · due in ${context.dueDays} days`
  return language === 'vi'
    ? `Ngữ cảnh: ${context.taskTitle} (${context.taskId}) — ${context.taskDescription || 'Nhiệm vụ trong chương trình thực tập'}${due}.`
    : `Context: ${context.taskTitle} (${context.taskId}) — ${context.taskDescription || 'Internship program task'}${due}.`
}

export function getAssistantReply(prompt, language = 'en', context = {}) {
  const isVi = language === 'vi'
  const contextLine = taskContext(context, language)
  const lowerPrompt = prompt.toLowerCase()
  const isPlan = /plan|next step|break.*down|lập kế hoạch|chia.*bước|bước tiếp|bắt đầu/i.test(lowerPrompt)
  const isDraft = /draft|review|góp ý|bản nháp|kiểm tra/i.test(lowerPrompt)
  const isUpdate = /mentor update|progress update|weekly report|status|báo cáo|cập nhật|tiến độ|vướng mắc/i.test(lowerPrompt)
  const isMarket = /market|thailand|partner|lead|thị trường|thái lan|đối tác|khách hàng|nhà phân phối/i.test(lowerPrompt)
  const isEmail = /email|write|communication|viết|giao tiếp|outreach/i.test(lowerPrompt)

  if (isVi) {
    if (isUpdate) {
      return `${contextLine ? `${contextLine}\n\n` : ''}Dùng khung cập nhật ngắn này để mentor nắm tình hình:\n1. Đã hoàn thành: nêu đầu việc và kết quả có thể kiểm chứng.\n2. Đang thực hiện: cho biết bước tiếp theo và thời hạn.\n3. Vướng mắc: mô tả điều đã thử và ảnh hưởng đến tiến độ.\n4. Cần hỗ trợ: đặt một câu hỏi hoặc đề nghị cụ thể.\n\nGiữ nội dung trung thực, kèm liên kết hoặc nguồn minh chứng nếu có.`
    }
    if (isDraft) {
      return `${contextLine ? `${contextLine}\n\n` : ''}Mình có thể giúp bạn rà soát theo checklist, nhưng cần xem nội dung bản nháp để góp ý cụ thể. Hãy dán bản nháp vào tin nhắn tiếp theo.\n\nChecklist rà soát: mục tiêu có rõ không; thông tin quan trọng có nguồn không; giọng văn có phù hợp người nhận không; cuối nội dung có bước tiếp theo cụ thể không. Với email gửi đối tác, hãy nhờ mentor duyệt trước khi gửi.`
    }
    if (isEmail) {
      return `${contextLine ? `${contextLine}\n\n` : ''}Một email tiếp cận chuyên nghiệp có thể đi theo cấu trúc:\n1. Tiêu đề nêu đúng lý do liên hệ.\n2. Mở đầu ngắn: vì sao bạn chọn đối tác này.\n3. Nêu một lợi ích sản phẩm phù hợp, có căn cứ.\n4. Đề nghị bước tiếp theo đơn giản, chẳng hạn một cuộc trao đổi 15 phút.\n5. Kết thư lịch sự và ghi rõ tài liệu đính kèm.\n\nTránh cam kết chưa được xác nhận hoặc chia sẻ giá chưa được duyệt. Hãy gửi bản nháp để mình giúp rà soát.`
    }
    if (isMarket) {
      return `${contextLine ? `${contextLine}\n\n` : ''}Để nghiên cứu thị trường Thái Lan có căn cứ, hãy làm theo ba bước:\n1. Xác định câu hỏi: phân khúc nào phù hợp và kênh nào có thể tiếp cận?\n2. Thu thập dữ liệu có nguồn về xu hướng, kênh bán và yêu cầu nhập khẩu; ghi ngày truy cập.\n3. So sánh từng đối tác theo độ phủ, kinh nghiệm ngành hàng, năng lực nhập khẩu và mức độ phù hợp sản phẩm.\n\nBàn giao nên có bảng so sánh, nguồn dẫn và một khuyến nghị kèm giả định/rủi ro. Không trình bày giả định như dữ kiện.`
    }
    if (isPlan || context.taskTitle) {
      return `${contextLine ? `${contextLine}\n\n` : ''}Hãy biến nhiệm vụ thành kế hoạch có thể kiểm tra:\n1. Chốt câu hỏi cần trả lời và tiêu chí hoàn thành.\n2. Thu thập thông tin từ tài liệu GreenBite và nguồn đáng tin cậy; ghi rõ nguồn và giả định.\n3. Tạo bản nháp đầu ra, sau đó kiểm tra tính chính xác và khả năng áp dụng.\n4. Gửi mentor một cập nhật ngắn trước hạn nếu có rủi ro hoặc cần quyết định.\n\nTự kiểm tra: người khác có thể hiểu kết luận và lần theo minh chứng của bạn không?`
    }
    return `Mình sẽ giúp bạn biến câu hỏi thành bước làm cụ thể. Hãy cho biết mục tiêu, phần bạn đã thử và chỗ đang vướng; nếu có, dán thêm yêu cầu hoặc bản nháp.\n\n${contextLine || 'Bạn cũng có thể chọn một nhiệm vụ ở phần ngữ cảnh để nhận gợi ý sát công việc hơn.'}\n\nThông tin quan trọng và nội dung gửi ra bên ngoài cần được kiểm chứng hoặc mentor duyệt.`
  }

  if (isUpdate) {
    return `${contextLine ? `${contextLine}\n\n` : ''}Use this concise structure for a mentor update:\n1. Done: name the work and a verifiable result.\n2. In progress: share the next step and timing.\n3. Blocker: explain what you tried and the impact.\n4. Support needed: make one specific ask.\n\nKeep it factual and attach a source or work link when available.`
  }
  if (isDraft) {
    return `${contextLine ? `${contextLine}\n\n` : ''}I can review the draft against a checklist, but I need to see the text to give specific feedback. Paste it in your next message.\n\nReview for: a clear purpose, evidence for key claims, a tone suited to the reader, and a concrete next step. Ask your mentor to approve external emails before sending.`
  }
  if (isEmail) {
    return `${contextLine ? `${contextLine}\n\n` : ''}A professional first-touch email can follow this structure:\n1. A subject line that states the reason for reaching out.\n2. A short opening explaining why this partner is relevant.\n3. One supported product benefit tied to their audience.\n4. A low-effort next step, such as a 15-minute introduction.\n5. A polite close with any relevant attachment listed.\n\nAvoid unverified claims or unapproved pricing. Share your draft if you want a checklist review.`
  }
  if (isMarket) {
    return `${contextLine ? `${contextLine}\n\n` : ''}Build an evidence-backed Thailand market view in three steps:\n1. Define the question: which segment fits and which route to market can reach it?\n2. Collect dated sources on category trends, sales channels, and import requirements.\n3. Compare partners on coverage, category experience, import capability, and product fit.\n\nA useful handover includes a comparison table, source links, and a recommendation with assumptions and risks. Label assumptions clearly.`
  }
  if (isPlan || context.taskTitle) {
    return `${contextLine ? `${contextLine}\n\n` : ''}Turn the assignment into checkable work:\n1. Confirm the question to answer and what “done” means.\n2. Gather information from GreenBite resources and reliable sources; record evidence and assumptions.\n3. Draft the output, then check accuracy and practical value.\n4. Update your mentor before the deadline if a risk or decision needs attention.\n\nSelf-check: can another person follow your evidence and understand the recommendation?`
  }
  return `I can help turn this into a practical next step. Share the goal, what you have tried, and where you are stuck; paste any brief or draft that matters.\n\n${contextLine || 'You can also select a task in the context panel for more relevant guidance.'}\n\nVerify important facts and get mentor approval before external communication.`
}
