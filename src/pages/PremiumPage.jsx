import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Building2, Check, CheckCircle2, Clock3, CreditCard, LockKeyhole, Mic2, Rocket, ShieldCheck, Sparkles, Users, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { premiumFeatures, premiumPlans } from '../data/premiumCatalog.js'
import { Badge, PageTitle, SectionHeading } from '../components/ui.jsx'

const featureIcons = { building: Building2, users: Users, mic: Mic2, rocket: Rocket }

export function PremiumPage() {
  const { state, language, t, isPremium, activatePremium, cancelPremium } = useApp()
  const [selectedPlan, setSelectedPlan] = React.useState('quarterly')
  const [checkoutOpen, setCheckoutOpen] = React.useState(false)
  const selected = premiumPlans.find(plan => plan.id === selectedPlan) || premiumPlans[1]
  const activePlan = premiumPlans.find(plan => plan.id === state.premium?.planId)
  const currency = new Intl.NumberFormat(language === 'vi' ? 'vi-VN' : 'en-US', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 })
  const dateText = value => value ? new Date(value).toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
  function confirmDemoPurchase() {
    activatePremium(selected.id)
    setCheckoutOpen(false)
  }

  return <div className="premium-page">
    <PageTitle eyebrow={t('VESILA MEMBERSHIP', 'GÓI THÀNH VIÊN VESILA')} title={t('Unlock practice that feels like work.', 'Mở khóa trải nghiệm sát với công việc thực tế.')} description={t('One focused upgrade for company communication, team projects, interview practice, and open challenges.', 'Một gói nâng cấp cho giao tiếp doanh nghiệp, dự án nhóm, luyện phỏng vấn và thử thách mở.')} action={<Badge tone={isPremium ? 'approved' : 'ai-demo'}>{isPremium ? t('PREMIUM ACTIVE', 'PREMIUM ĐANG BẬT') : t('FREE PLAN', 'GÓI MIỄN PHÍ')}</Badge>} />

    {isPremium && <div className="premium-active-banner"><span><BadgeCheck size={19}/></span><div><b>{t('Premium is active on this demo account','Premium đang hoạt động trên tài khoản mô phỏng này')}</b><small>{t('Plan','Gói')}: {activePlan?.months === 1 ? t('1 month','1 tháng') : t('3 months','3 tháng')} · {t('Access until','Có hiệu lực đến')} {dateText(state.premium?.expiresAt)}</small></div><button className="button quiet small" onClick={cancelPremium}>{t('Reset demo access','Tắt Premium demo')}</button></div>}

    <section className="premium-hero">
      <div className="premium-hero-copy"><span className="premium-mark"><Sparkles size={16}/>{t('VESILA PREMIUM','VESILA PREMIUM')}</span><h2>{t('From practice tasks to real team confidence.','Từ nhiệm vụ mô phỏng đến sự tự tin khi làm việc nhóm.')}</h2><p>{t('Keep your 12-week internship, core Mentor AI, and portfolio on the free plan. Premium adds four guided experiences when you are ready to go further.', 'Lộ trình 12 tuần, Mentor AI cơ bản và hồ sơ năng lực vẫn miễn phí. Premium mở thêm bốn trải nghiệm có hướng dẫn khi bạn muốn tiến xa hơn.')}</p><a href="#premium-plans" className="button primary">{t('See plans','Xem các gói')} <ArrowRight size={15}/></a></div>
      <div className="premium-hero-note"><span className="premium-note-icon"><ShieldCheck size={19}/></span><b>{t('Clear pricing. No surprise checkout.','Giá minh bạch. Không thanh toán ngoài ý muốn.')}</b><small>{t('Prices shown are illustrative for this prototype. Demo checkout never charges you.','Giá hiển thị chỉ để minh họa cho prototype. Checkout demo không thu tiền.')}</small></div>
    </section>

    <section className="premium-includes"><SectionHeading title={t('Four experiences in one upgrade','Bốn trải nghiệm trong một gói nâng cấp')} sub={t('Designed to connect learning, teamwork, and career readiness.','Kết nối việc học, phối hợp nhóm và chuẩn bị nghề nghiệp.')} /><div className="premium-feature-grid">{premiumFeatures.map(feature => { const Icon = featureIcons[feature.icon] || Sparkles; return <article className="premium-feature-card panel" key={feature.id}><span className={`premium-feature-icon ${feature.id}`}><Icon size={18}/></span><small>{t('PREMIUM EXPERIENCE','TRẢI NGHIỆM PREMIUM')}</small><h3>{language === 'vi' ? feature.titleVi : feature.titleEn}</h3><p>{language === 'vi' ? feature.descriptionVi : feature.descriptionEn}</p><ul>{(language === 'vi' ? feature.bulletsVi : feature.bulletsEn).map(item => <li key={item}><Check size={13}/>{item}</li>)}</ul><Link to={feature.path} className="premium-feature-link">{t('Preview experience','Xem trải nghiệm')} <ArrowRight size={13}/></Link></article> })}</div></section>

    <section className="premium-plans" id="premium-plans"><div className="premium-plans-heading"><div><span className="eyebrow">{t('SIMPLE MEMBERSHIP','GÓI THÀNH VIÊN ĐƠN GIẢN')}</span><h2>{t('Choose the pace that suits you.','Chọn thời hạn phù hợp với bạn.')}</h2><p>{t('Core internship tools stay free. Upgrade only when you want the advanced experiences.','Công cụ thực tập cốt lõi vẫn miễn phí. Chỉ nâng cấp khi bạn cần trải nghiệm chuyên sâu.')}</p></div><small>{t('Illustrative price · no real charge','Giá minh họa · không thu tiền thật')}</small></div>
      <div className="premium-plan-grid">{premiumPlans.map(plan => <article className={`premium-plan-card ${plan.recommended ? 'recommended' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`} key={plan.id}>
        {plan.recommended && <span className="premium-recommend">{t('BEST FOR A 3-MONTH INTERNSHIP','PHÙ HỢP KỲ THỰC TẬP 3 THÁNG')}</span>}
        <div className="premium-plan-top"><span>{plan.months === 1 ? t('Monthly','Theo tháng') : t('Quarterly','Theo quý')}</span>{selectedPlan === plan.id && <CheckCircle2 size={17}/>}</div>
        <div className="premium-price">{currency.format(plan.priceVnd)}<small> / {plan.months === 1 ? t('month','tháng') : t('3 months','3 tháng')}</small></div>
        {plan.regularPriceVnd && <div className="premium-saving">{t('Save','Tiết kiệm')} {currency.format(plan.regularPriceVnd - plan.priceVnd)} {t('vs monthly','so với trả theo tháng')}</div>}
        {!plan.regularPriceVnd && <div className="premium-saving">{t('Flexible access, billed once in this demo','Linh hoạt, mô phỏng thanh toán một lần')}</div>}
        <ul><li><Check size={14}/>{t('All four Premium experiences','Đủ bốn trải nghiệm Premium')}</li><li><Check size={14}/>{t('Role-based interview practice','Luyện phỏng vấn theo vị trí')}</li><li><Check size={14}/>{t('Team and challenge participation','Tham gia nhóm và thử thách')}</li></ul>
        <button className={plan.recommended ? 'button primary full' : 'button outline full'} disabled={isPremium && state.premium?.planId === plan.id} onClick={event => { event.stopPropagation(); setSelectedPlan(plan.id); setCheckoutOpen(true) }}>{isPremium && state.premium?.planId === plan.id ? t('Current demo plan','Gói demo hiện tại') : t('Choose this plan','Chọn gói này')} {!isPremium || state.premium?.planId !== plan.id ? <ArrowRight size={14}/> : <Check size={14}/>}</button>
      </article>)}</div>
      <div className="premium-free-note"><span><CheckCircle2 size={15}/></span><p><b>{t('Still free:','Vẫn miễn phí:')}</b> {t('12-week roadmap, assigned tasks, core Mentor AI, mentor reviews, and your career portfolio.','Lộ trình 12 tuần, nhiệm vụ được giao, Mentor AI cơ bản, đánh giá từ mentor và hồ sơ năng lực.')}</p></div>
    </section>

    {state.premium?.history?.length > 0 && <details className="premium-history panel"><summary>{t('Demo purchase history','Lịch sử mua demo')} <Clock3 size={14}/></summary>{state.premium.history.slice(0,3).map(item => <div key={item.id}><span>{item.id} · {dateText(item.purchasedAt)}</span><b>{currency.format(item.amountVnd)} · {t('Simulated','Mô phỏng')}</b></div>)}</details>}

    {checkoutOpen && <div className="modal-backdrop" onClick={() => setCheckoutOpen(false)}><div className="modal-card premium-checkout" role="dialog" aria-modal="true" aria-labelledby="premium-checkout-title" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setCheckoutOpen(false)} aria-label={t('Close','Đóng')}><X size={16}/></button><span className="premium-checkout-icon"><CreditCard size={19}/></span><div className="eyebrow">{t('DEMO CHECKOUT','THANH TOÁN MÔ PHỎNG')}</div><h2 id="premium-checkout-title">{t('Review your Premium plan','Xác nhận gói Premium')}</h2><div className="premium-checkout-row"><span>{selected.months === 1 ? t('Monthly Premium','Premium 1 tháng') : t('Premium for 3 months','Premium 3 tháng')}</span><b>{currency.format(selected.priceVnd)}</b></div><div className="premium-demo-disclaimer"><ShieldCheck size={16}/><p>{t('Prototype only: this action does not connect to a payment provider, charge money, or create a real subscription. It only unlocks Premium in this browser for demonstration.','Chỉ là prototype: thao tác này không kết nối cổng thanh toán, không thu tiền và không tạo thuê bao thật. Tính năng chỉ được mở trong trình duyệt này để trình diễn.')}</p></div><div className="modal-actions"><button className="button quiet" onClick={() => setCheckoutOpen(false)}>{t('Go back','Quay lại')}</button><button className="button primary" onClick={confirmDemoPurchase}>{t('Activate demo Premium','Kích hoạt Premium demo')} <Check size={14}/></button></div></div></div>}
  </div>
}

export function PremiumFeatureLock({ featureId }) {
  const { language, t } = useApp()
  const feature = premiumFeatures.find(item => item.id === featureId) || premiumFeatures[0]
  const Icon = featureIcons[feature.icon] || LockKeyhole
  return <div className="premium-lock-page"><PageTitle eyebrow={t('PREMIUM EXPERIENCE','TRẢI NGHIỆM PREMIUM')} title={language === 'vi' ? feature.titleVi : feature.titleEn} description={language === 'vi' ? feature.descriptionVi : feature.descriptionEn} action={<Badge tone="ai-demo"><LockKeyhole size={12}/> PREMIUM</Badge>} /><section className="premium-lock-card panel"><span className={`premium-lock-icon ${feature.id}`}><Icon size={22}/></span><div><small>{t('PART OF VESILA PREMIUM','THUỘC GÓI VESILA PREMIUM')}</small><h2>{t('A guided experience, ready when you are.','Trải nghiệm có hướng dẫn, sẵn sàng khi bạn cần.')}</h2><p>{t('Your core internship workspace stays available. Upgrade to unlock this advanced experience and continue right where your team needs you.', 'Workspace thực tập cốt lõi vẫn luôn dùng được. Nâng cấp để mở trải nghiệm chuyên sâu này và tiếp tục từ đúng nơi nhóm đang cần bạn.')}</p><ul>{(language === 'vi' ? feature.bulletsVi : feature.bulletsEn).map(item => <li key={item}><Check size={14}/>{item}</li>)}</ul><div className="premium-lock-actions"><Link to="/app/premium" className="button primary">{t('View Premium plans','Xem các gói Premium')} <ArrowRight size={15}/></Link><Link to="/app" className="button quiet">{t('Back to workspace','Về workspace')}</Link></div></div></section></div>
}
