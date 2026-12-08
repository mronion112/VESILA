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

export function getMentorDemoReply(prompt, language = 'en', context = {}) {
  const isVi = language === 'vi'
  const details = context.roleTitle ? `${context.roleTitle}${context.taskTitle ? ` · ${context.taskTitle}` : ''}` : context.taskTitle
  const prefix = details ? `${isVi ? 'Bối cảnh' : 'Context'}: ${details}\n\n` : ''
  const text = String(prompt || '').toLowerCase()

  if (context.trackId === 'it') {
    const debug = /bug|error|debug|lỗi|không chạy|không hoạt động|crash/i.test(text)
    const review = /review|góp ý|kiểm tra|code|mã nguồn|bản nháp/i.test(text)
    if (isVi) {
      if (debug) return `${prefix}Mình sẽ cùng bạn khoanh vùng lỗi trước khi sửa:\n1. Mô tả kết quả mong đợi và kết quả đang xảy ra.\n2. Ghi lại các bước tái hiện, thông báo lỗi đầy đủ và môi trường chạy.\n3. Thử một thay đổi nhỏ, rồi kiểm tra lại cả trường hợp thành công lẫn lỗi.\n\nBạn gửi đoạn lỗi hoặc ví dụ tối giản nhé; đừng gửi mật khẩu, token hay dữ liệu cá nhân.`
      if (review) return `${prefix}Để review hữu ích, mình sẽ xem theo thứ tự: yêu cầu có được đáp ứng không; luồng dữ liệu và trường hợp biên; khả năng truy cập/bảo mật; rồi mới đến cách đặt tên và cấu trúc. Hãy gửi đoạn code liên quan cùng hành vi bạn mong muốn. Mình sẽ giải thích lý do cho từng đề xuất, không chỉ đưa một bản thay thế.`
      return `${prefix}Bắt đầu bằng một kế hoạch có thể kiểm chứng:\n1. Chốt người dùng, yêu cầu và tiêu chí “hoàn thành”.\n2. Phác luồng dữ liệu hoặc giao diện trước khi sửa code.\n3. Chia thành phần nhỏ, hoàn thành từng phần rồi kiểm tra.\n4. Bàn giao README ngắn, ảnh chụp hoặc hướng dẫn chạy và các giới hạn đã biết.\n\nBước đầu tiên bạn có thể hoàn thành trong 30 phút là gì?`
    }
    if (debug) return `${prefix}Let’s isolate the issue before changing code:\n1. State the expected behavior and what happens instead.\n2. Capture the reproduction steps, full error, and runtime environment.\n3. Make one small change, then verify both the success and failure paths.\n\nShare the error or a minimal example. Leave out passwords, tokens, and personal data.`
    if (review) return `${prefix}I’ll review in this order: requirement coverage; data flow and edge cases; accessibility/security; then naming and structure. Share the relevant code and expected behavior. I’ll explain the reason for each suggestion instead of replacing the work without context.`
    return `${prefix}Start with a plan you can verify:\n1. Agree on the user, requirement, and definition of done.\n2. Sketch the data flow or interface before changing code.\n3. Split the work into small pieces and check each one.\n4. Hand over a short README, run instructions or screenshots, and known limitations.\n\nWhat is the first step you can finish in 30 minutes?`
  }

  const performance = /ad|ads|quảng cáo|campaign|chiến dịch|ngân sách|roas|cpa|ctr/i.test(text)
  const content = /content|nội dung|caption|bài viết|social|truyền thông/i.test(text)
  if (isVi) {
    if (performance) return `${prefix}Hãy thiết kế một phép thử nhỏ trước khi đề xuất tăng ngân sách:\n1. Chốt mục tiêu và một chỉ số chính phù hợp với mục tiêu đó.\n2. Nêu giả thuyết về nhóm khách hàng và thông điệp.\n3. Soạn 2 biến thể sáng tạo, chỉ thay đổi một yếu tố mỗi lần.\n4. Ghi ngân sách, thời gian, điều kiện dừng và dữ liệu cần thu thập.\n\nĐừng coi chỉ số chưa có dữ liệu là kết quả; hãy ghi rõ đây là giả thuyết.`
    if (content) return `${prefix}Trước khi viết, hãy chốt 4 ý: ai sẽ đọc, họ đang cần gì, một thông điệp chính và hành động mong muốn. Sau đó chọn định dạng/kênh phù hợp, viết bản nháp ngắn và rà lại giọng thương hiệu, lời kêu gọi hành động cùng các tuyên bố về sản phẩm. Bạn gửi brief hoặc bản nháp, mình sẽ góp ý cụ thể.`
    return `${prefix}Mình sẽ giúp bạn nối insight khách hàng với đầu ra marketing:\n1. Nêu câu hỏi cần trả lời và nguồn dữ liệu hiện có.\n2. Tách điều đã biết khỏi giả định.\n3. Chọn một thông điệp/kênh để thử nghiệm nhỏ.\n4. Xác định chỉ số đo và cách báo cáo kết quả.\n\nMột đề xuất tốt cần có minh chứng, mục tiêu, người phụ trách và bước tiếp theo.`
  }
  if (performance) return `${prefix}Design a small test before recommending more spend:\n1. Set one objective and a primary metric that matches it.\n2. State the audience and message hypothesis.\n3. Prepare two creative variants, changing one factor at a time.\n4. Record the budget, duration, stop condition, and data to collect.\n\nDo not present a metric without data as a result; label it as a hypothesis.`
  if (content) return `${prefix}Before writing, confirm four things: who will read it, what they need, the one main message, and the intended action. Choose a fitting format/channel, draft briefly, then review brand voice, CTA, and product claims. Share the brief or draft and I’ll give specific feedback.`
  return `${prefix}I’ll help connect customer insight to a marketing deliverable:\n1. State the question and available evidence.\n2. Separate what is known from assumptions.\n3. Choose one message or channel for a small test.\n4. Define the measurement and how results will be reported.\n\nA useful recommendation includes evidence, an objective, an owner, and a next step.`
}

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
