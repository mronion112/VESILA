import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Building2, Check, CheckCircle2, Clock3, CreditCard, LockKeyhole, Mic2, Rocket, ShieldCheck, Sparkles, Users, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { premiumComparison, premiumFeatures, premiumPlans } from '../data/premiumCatalog.js'
import { Badge, PageTitle, SectionHeading } from '../components/ui.jsx'

const featureIcons = { building: Building2, users: Users, mic: Mic2, rocket: Rocket }
const valueTranslations = {
  'Bản demo': 'Demo', 'Cơ bản': 'Basic', 'Đầy đủ': 'Full', 'Chuyên sâu': 'In-depth',
  'Tối đa 2': 'Up to 2', 'Đầy đủ theo vai trò': 'Role-based', 'Nâng cao': 'Advanced',
  'Trải nghiệm': 'Trial', 'Giới hạn': 'Limited', 'Chi tiết': 'Detailed', 'Rất thấp': 'Very low', 'Thấp': 'Low',
  'Cao': 'High', 'Không giới hạn': 'Unlimited', 'Mẫu': 'Sample', 'Theo vị trí': 'Role-based', '1 lần/bài': '1 per task',
  '2 lần/bài': '2 per task', '3 lần/bài': '3 per task', 'Tóm tắt': 'Summary', 'Cơ bản': 'Basic'
}

export function PremiumPage() {
  const { state, language, t, isPremium, activatePremium, cancelPremium } = useApp()
  const vi = language === 'vi'
  const [selectedPlan, setSelectedPlan] = React.useState('professional')
  const [checkoutOpen, setCheckoutOpen] = React.useState(false)
  const selected = premiumPlans.find(plan => plan.id === selectedPlan) || premiumPlans[2]
  const activePlan = premiumPlans.find(plan => plan.id === state.premium?.planId)
  const currentPlanActive = Boolean(state.premium?.active && (!state.premium.expiresAt || new Date(state.premium.expiresAt).getTime() > Date.now()))
  const numberFormat = new Intl.NumberFormat(vi ? 'vi-VN' : 'en-US', { maximumFractionDigits: 0 })
  const formatVnd = value => `${numberFormat.format(value)} VND`
  const dateText = value => value ? new Date(value).toLocaleDateString(vi ? 'vi-VN' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

  function confirmDemoPurchase() {
    activatePremium(selected.id)
    setCheckoutOpen(false)
  }

  function choosePlan(plan) {
    setSelectedPlan(plan.id)
    if (plan.priceVnd === 0) activatePremium(plan.id)
    else setCheckoutOpen(true)
  }

  return <div className="premium-page">
    <PageTitle eyebrow={t('VESILA MEMBERSHIP', 'GÓI THÀNH VIÊN VESILA')} title={t('A plan for every step of your practice.', 'Chọn gói phù hợp với hành trình thực tập.')} description={t('Start with a short discovery, then choose the level of company work, AI guidance, and career evidence you need.', 'Bắt đầu với gói trải nghiệm ngắn, sau đó chọn mức độ nghiệp vụ, AI hỗ trợ và hồ sơ nghề nghiệp phù hợp.')} action={<Badge tone={isPremium ? 'approved' : 'ai-demo'}>{isPremium ? t('PREMIUM ACTIVE', 'PREMIUM ĐANG BẬT') : t('CHOOSE A PLAN', 'CHỌN GÓI')}</Badge>} />

    {currentPlanActive && <div className="premium-active-banner"><span><BadgeCheck size={19}/></span><div><b>{t('Your current demo plan', 'Gói mô phỏng hiện tại của bạn')}: {activePlan ? (vi ? activePlan.nameVi : activePlan.nameEn) : 'Discovery'}</b><small>{t('Access','Thời hạn')}: {activePlan?.durationDays || 3} {t('days','ngày')} · {t('Access until','Có hiệu lực đến')} {dateText(state.premium?.expiresAt)}</small></div><button className="button quiet small" onClick={cancelPremium}>{t('Reset demo access','Tắt gói mô phỏng')}</button></div>}

    <section className="premium-hero">
      <div className="premium-hero-copy"><span className="premium-mark"><Sparkles size={16}/>{t('VESILA MEMBERSHIP','GÓI THÀNH VIÊN VESILA')}</span><h2>{t('Learn by doing, then make your work visible.','Học qua công việc thực tế, biến kết quả thành minh chứng.')}</h2><p>{t('The four-week internship and core learning tools remain the foundation. Plans add different amounts of company access, AI support, feedback, and career exports.', 'Lộ trình thực tập 4 tuần và các công cụ học tập cốt lõi luôn là nền tảng. Các gói mở rộng mức độ trải nghiệm doanh nghiệp, AI, phản hồi và xuất hồ sơ nghề nghiệp.')}</p><a href="#premium-plans" className="button primary">{t('Compare plans','So sánh các gói')} <ArrowRight size={15}/></a></div>
      <div className="premium-hero-note"><span className="premium-note-icon"><ShieldCheck size={19}/></span><b>{t('Prices are clear. Demo checkout is safe.','Giá rõ ràng. Thanh toán demo an toàn.')}</b><small>{t('Prototype only: activation does not connect to a payment provider or charge money.','Đây là bản mô phỏng: kích hoạt không kết nối cổng thanh toán và không thu tiền.')}</small></div>
    </section>

    <section className="premium-includes"><SectionHeading title={t('What you can unlock','Các trải nghiệm có thể mở')} sub={t('Availability and depth depend on your selected plan. Check the comparison below.','Phạm vi và mức độ sử dụng tùy theo gói. Xem bảng so sánh bên dưới.')} /><div className="premium-feature-grid">{premiumFeatures.map(feature => { const Icon = featureIcons[feature.icon] || Sparkles; return <article className="premium-feature-card panel" key={feature.id}><span className={`premium-feature-icon ${feature.id}`}><Icon size={18}/></span><small>{t('MEMBERSHIP EXPERIENCE','TRẢI NGHIỆM THÀNH VIÊN')}</small><h3>{vi ? feature.titleVi : feature.titleEn}</h3><p>{vi ? feature.descriptionVi : feature.descriptionEn}</p><ul>{(vi ? feature.bulletsVi : feature.bulletsEn).map(item => <li key={item}><Check size={13}/>{item}</li>)}</ul><Link to={feature.path} className="premium-feature-link">{t('Preview experience','Xem trải nghiệm')} <ArrowRight size={13}/></Link></article> })}</div></section>

    <section className="premium-plans" id="premium-plans"><div className="premium-plans-heading"><div><span className="eyebrow">{t('VESILA PLAN PRICING','BẢNG GIÁ VESILA')}</span><h2>{t('Choose your plan.','Chọn gói phù hợp.')}</h2><p>{t('One-time demo activation. A real payment service is not connected in this prototype.','Kích hoạt một lần trong bản demo. Prototype hiện chưa kết nối dịch vụ thanh toán thật.')}</p></div><small>{t('Prices in Vietnamese dong','Giá niêm yết bằng Việt Nam đồng')}</small></div>
      <div className="premium-plan-grid">{premiumPlans.map(plan => {
        const current = currentPlanActive && state.premium?.planId === plan.id
        return <article className={`premium-plan-card ${plan.recommended ? 'recommended' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`} key={plan.id} onClick={() => setSelectedPlan(plan.id)}>
          {plan.recommended && <span className="premium-recommend">{t('RECOMMENDED','ĐỀ XUẤT')}</span>}
          <div className="premium-plan-top"><span>{vi ? plan.nameVi : plan.nameEn}</span>{current ? <BadgeCheck size={17}/> : selectedPlan === plan.id && <CheckCircle2 size={17}/>}</div>
          <div className="premium-price">{plan.priceVnd === 0 ? t('Free','Miễn phí') : formatVnd(plan.priceVnd)}<small> · {plan.durationDays} {t('days','ngày')}</small></div>
          <p className="premium-plan-summary">{plan.id === 'discovery' ? t('A quick tour of the simulated company and one task.','Trải nghiệm nhanh doanh nghiệp mô phỏng và một nhiệm vụ.') : plan.id === 'starter' ? t('Build a small set of work samples with basic guidance.','Tạo một số sản phẩm công việc cùng hướng dẫn cơ bản.') : plan.id === 'professional' ? t('A complete four-week role-based experience and career exports.','Trải nghiệm theo vai trò trọn vẹn trong 4 tuần và xuất hồ sơ nghề nghiệp.') : t('Deeper AI support, more assignments, and advanced challenges.','AI hỗ trợ chuyên sâu, nhiều nhiệm vụ và thử thách nâng cao.')}</p>
          <button className={plan.recommended ? 'button primary full' : 'button outline full'} disabled={current} onClick={event => { event.stopPropagation(); choosePlan(plan) }}>{current ? t('Current plan','Gói hiện tại') : plan.priceVnd === 0 ? t('Start Discovery','Dùng thử Discovery') : t('Choose this plan','Chọn gói này')} {!current && <ArrowRight size={14}/>}</button>
        </article>
      })}</div>
      <div className="premium-comparison-wrap panel"><div className="premium-comparison-heading"><div><h3>{t('Plan comparison','So sánh quyền lợi')}</h3><p>{t('See exactly what is included at each level.','Xem chi tiết quyền lợi trong từng gói.')}</p></div><span>{t('Internship program: 4 weeks','Chương trình thực tập: 4 tuần')}</span></div><div className="premium-table-scroll"><table className="premium-comparison-table"><thead><tr><th>{t('BENEFIT','QUYỀN LỢI')}</th>{premiumPlans.map(plan=><th key={plan.id} className={plan.recommended ? 'recommended-column' : ''}>{vi ? plan.nameVi : plan.nameEn}<small>{plan.priceVnd === 0 ? t('Free','Miễn phí') : formatVnd(plan.priceVnd)}</small></th>)}</tr></thead><tbody>{premiumComparison.map(section=><React.Fragment key={section.sectionEn}><tr className="premium-section-row"><th colSpan="5">{vi ? section.sectionVi : section.sectionEn}</th></tr>{section.rows.map(([nameVi,nameEn,values])=><tr key={nameEn}><th scope="row">{vi ? nameVi : nameEn}</th>{values.map((value,index)=><td key={`${nameEn}-${index}`} className={index===2?'recommended-column':''}>{vi ? value : (valueTranslations[value] || value)}</td>)}</tr>)}</React.Fragment>)}</tbody></table></div></div>
      <div className="premium-free-note"><span><CheckCircle2 size={15}/></span><p><b>{t('Included in the learning experience:','Có sẵn trong trải nghiệm học tập:')}</b> {t('4-week roadmap, assigned core tasks, basic Mentor AI, and work evidence stored in your profile.','Lộ trình 4 tuần, nhiệm vụ cốt lõi, Mentor AI cơ bản và minh chứng công việc lưu trong hồ sơ.')}</p></div>
    </section>

    {state.premium?.history?.length > 0 && <details className="premium-history panel"><summary>{t('Demo activation history','Lịch sử kích hoạt demo')} <Clock3 size={14}/></summary>{state.premium.history.slice(0,3).map(item => <div key={item.id}><span>{item.id} · {dateText(item.purchasedAt)}</span><b>{formatVnd(item.amountVnd)} · {t('Simulated','Mô phỏng')}</b></div>)}</details>}

    {checkoutOpen && <div className="modal-backdrop" onClick={() => setCheckoutOpen(false)}><div className="modal-card premium-checkout" role="dialog" aria-modal="true" aria-labelledby="premium-checkout-title" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setCheckoutOpen(false)} aria-label={t('Close','Đóng')}><X size={16}/></button><span className="premium-checkout-icon"><CreditCard size={19}/></span><div className="eyebrow">{t('DEMO CHECKOUT','THANH TOÁN MÔ PHỎNG')}</div><h2 id="premium-checkout-title">{t('Review your selected plan','Xác nhận gói đã chọn')}</h2><div className="premium-checkout-row"><span>{vi ? selected.nameVi : selected.nameEn} · {selected.durationDays} {t('days','ngày')}</span><b>{formatVnd(selected.priceVnd)}</b></div><div className="premium-demo-disclaimer"><ShieldCheck size={16}/><p>{t('Prototype only: this action does not connect to a payment provider, charge money, or create a real subscription. It only activates this plan in the current browser for demonstration.','Chỉ là prototype: thao tác này không kết nối cổng thanh toán, không thu tiền và không tạo thuê bao thật. Gói chỉ được kích hoạt trong trình duyệt này để trình diễn.')}</p></div><div className="modal-actions"><button className="button quiet" onClick={() => setCheckoutOpen(false)}>{t('Go back','Quay lại')}</button><button className="button primary" onClick={confirmDemoPurchase}>{t('Activate demo plan','Kích hoạt gói demo')} <Check size={14}/></button></div></div></div>}
  </div>
}

export function PremiumFeatureLock({ featureId }) {
  const { language, t } = useApp()
  const feature = premiumFeatures.find(item => item.id === featureId) || premiumFeatures[0]
  const Icon = featureIcons[feature.icon] || LockKeyhole
  return <div className="premium-lock-page"><PageTitle eyebrow={t('MEMBERSHIP EXPERIENCE','TRẢI NGHIỆM THÀNH VIÊN')} title={language === 'vi' ? feature.titleVi : feature.titleEn} description={language === 'vi' ? feature.descriptionVi : feature.descriptionEn} action={<Badge tone="ai-demo"><LockKeyhole size={12}/> PREMIUM</Badge>} /><section className="premium-lock-card panel"><span className={`premium-lock-icon ${feature.id}`}><Icon size={22}/></span><div><small>{t('PART OF VESILA MEMBERSHIP','THUỘC GÓI THÀNH VIÊN VESILA')}</small><h2>{t('A guided experience, ready when you are.','Trải nghiệm có hướng dẫn, sẵn sàng khi bạn cần.')}</h2><p>{t('Compare plans to find the level that includes this experience. Your core internship workspace remains available.', 'Xem bảng giá để chọn gói có trải nghiệm này. Workspace thực tập cốt lõi vẫn luôn sử dụng được.')}</p><ul>{(language === 'vi' ? feature.bulletsVi : feature.bulletsEn).map(item => <li key={item}><Check size={14}/>{item}</li>)}</ul><div className="premium-lock-actions"><Link to="/app/premium" className="button primary">{t('Compare plans','Xem bảng giá')} <ArrowRight size={15}/></Link><Link to="/app" className="button quiet">{t('Back to workspace','Về workspace')}</Link></div></div></section></div>
}
