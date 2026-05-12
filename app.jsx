// Eleftheros — Greek freelancer myDATA app
// Single React tree. All four screens, bottom nav, EL/EN toggle.

const { useState, useMemo, useRef, useEffect } = React;

/* ───────────────── tokens ───────────────── */
const C = {
  bg:         '#faf7f1',     // warm canvas (page-ish)
  card:       '#ffffff',
  cardSoft:   '#f7f3ea',     // subtle warm
  ink:        '#171c19',
  inkSoft:    '#5d6862',
  inkFaint:   '#9aa39d',
  border:     '#ece6d8',
  borderSoft: '#f1ecde',
  primary:    '#0d5c3a',     // dark olive green
  primaryDk:  '#084227',
  primarySoft:'#e3efe6',
  primaryGlow:'#cfe2d4',
  accent:     '#d97757',     // warm terracotta
  accentSoft: '#fbece4',
  warning:    '#c7811a',
  warningSoft:'#fbeed0',
  success:    '#1b8a4f',
  successSoft:'#dff1e4',
  danger:     '#b73a32',
  dangerSoft: '#f8e0dd',
};

/* ───────────────── i18n ───────────────── */
const STR = {
  el: {
    greetMorning: 'Καλημέρα',
    name: 'Γιώργη',
    today: 'Παρασκευή, 8 Μαΐου',
    mydataSynced: 'myDATA  ·  Συγχρονισμένο',
    mydataAgo: 'Πριν 2 ώρες',
    metricRevenue: 'Έσοδα μήνα',
    metricPending: 'Εκκρεμείς πληρωμές',
    metricNextTax: 'Επόμενη υποχρέωση',
    metricRevenueSub: 'σε σχέση με Απρίλιο',
    pendingSub: 'από 2 τιμολόγια',
    nextTaxSub: 'ΦΠΑ Q2  ·  σε 12 ημέρες',
    recentInvoices: 'Πρόσφατα τιμολόγια',
    viewAll: 'Όλα →',
    paid: 'Πληρώθηκε',
    pending: 'Εκκρεμεί',
    overdue: 'Ληξιπρόθεσμη',
    newInvoice: 'Νέο Τιμολόγιο',
    // screen 2
    selectClient: 'Πελάτης',
    selectClientPh: 'Επιλογή πελάτη…',
    description: 'Περιγραφή εργασίας',
    descriptionPh: 'π.χ. Σχεδιασμός λογοτύπου',
    amount: 'Ποσό',
    vat: 'ΦΠΑ',
    date: 'Ημερομηνία τιμολογίου',
    net: 'Καθαρό ποσό',
    total: 'Σύνολο',
    livePreview: 'Ζωντανή προεπισκόπηση',
    sendMydata: 'Αποστολή στο myDATA',
    markHint: 'Το τιμολόγιο θα λάβει MARK αριθμό αυτόματα.',
    // screen 3
    taxTitle: 'Φορολογική Εικόνα',
    taxSubtitle: 'Έτος 2025',
    revenueLast6: 'Έσοδα — τελευταίοι 6 μήνες',
    estIncomeTax: 'Εκτιμώμενος φόρος εισοδήματος',
    quarter: 'Q3  ·  Ιούλ–Σεπ',
    efka: 'ΕΦΚΑ εισφορά',
    efkaSub: 'Μηνιαία',
    yearProgress: 'Πρόοδος έτους',
    daysIntoYear: '128 / 365 ημέρες',
    vatAlert: 'Προσοχή: ΦΠΑ απόδοση σε 12 ημέρες',
    vatAlertSub: 'Τρίμηνο Α — λήξη 22 Μαΐου',
    proLockTitle: 'Pro Insights',
    proLockBody: 'Προβλέψεις ταμειακών ροών και βελτιστοποίηση φόρου.',
    proCta: 'Ξεκλείδωσε με Pro',
    // screen 4
    expensesTitle: 'Έξοδα',
    photoReceipt: 'Φωτογράφισε απόδειξη',
    photoSub: 'Αυτόματη εξαγωγή με AI',
    manual: 'Καταχώρηση χειροκίνητα',
    catAll: 'Όλα',
    catSoftware: 'Λογισμικό',
    catEquipment: 'Εξοπλισμός',
    catTransport: 'Μεταφορές',
    catOffice: 'Γραφείο',
    catOther: 'Άλλα',
    expensesMonth: 'Σύνολο εξόδων Μαΐου',
    // nav
    nav1: 'Αρχική',
    nav2: 'Τιμολόγια',
    nav3: 'Φόροι',
    nav4: 'Έξοδα',
    nav5: 'Προφίλ',
  },
  en: {
    greetMorning: 'Good morning',
    name: 'George',
    today: 'Friday, May 8',
    mydataSynced: 'myDATA  ·  Synced',
    mydataAgo: '2 hours ago',
    metricRevenue: 'Monthly revenue',
    metricPending: 'Outstanding',
    metricNextTax: 'Next obligation',
    metricRevenueSub: 'vs. April',
    pendingSub: 'from 2 invoices',
    nextTaxSub: 'VAT Q2  ·  in 12 days',
    recentInvoices: 'Recent invoices',
    viewAll: 'All →',
    paid: 'Paid',
    pending: 'Pending',
    overdue: 'Overdue',
    newInvoice: 'New invoice',
    selectClient: 'Client',
    selectClientPh: 'Select a client…',
    description: 'Work description',
    descriptionPh: 'e.g. Logo design',
    amount: 'Amount',
    vat: 'VAT',
    date: 'Invoice date',
    net: 'Net amount',
    total: 'Total',
    livePreview: 'Live preview',
    sendMydata: 'Send to myDATA',
    markHint: 'The invoice will receive a MARK number automatically.',
    taxTitle: 'Tax overview',
    taxSubtitle: 'Year 2025',
    revenueLast6: 'Revenue — last 6 months',
    estIncomeTax: 'Estimated income tax',
    quarter: 'Q3  ·  Jul–Sep',
    efka: 'EFKA contribution',
    efkaSub: 'Monthly',
    yearProgress: 'Year progress',
    daysIntoYear: '128 / 365 days',
    vatAlert: 'Heads up: VAT return in 12 days',
    vatAlertSub: 'Q1 — due May 22',
    proLockTitle: 'Pro Insights',
    proLockBody: 'Cash-flow forecasts and tax optimisation.',
    proCta: 'Unlock with Pro',
    expensesTitle: 'Expenses',
    photoReceipt: 'Snap a receipt',
    photoSub: 'AI-extracted automatically',
    manual: 'Enter manually',
    catAll: 'All',
    catSoftware: 'Software',
    catEquipment: 'Equipment',
    catTransport: 'Transport',
    catOffice: 'Office',
    catOther: 'Other',
    expensesMonth: 'May expenses total',
    nav1: 'Home',
    nav2: 'Invoices',
    nav3: 'Tax',
    nav4: 'Expenses',
    nav5: 'Profile',
  }
};

/* ───────────────── icons (compact custom SVGs) ───────────────── */
const Icon = ({ d, size = 22, stroke = 'currentColor', sw = 1.7, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const I = {
  home:    <Icon d={<><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9.5h14V10"/><path d="M10 19.5V14h4v5.5"/></>} />,
  invoice: <Icon d={<><path d="M6 3h9l3 3v15a0 0 0 0 1 0 0H6Z"/><path d="M15 3v3h3"/><path d="M9 11h6M9 14h6M9 17h4"/></>} />,
  tax:     <Icon d={<><path d="M4 19V8l8-5 8 5v11"/><path d="M9 19v-6h6v6"/><path d="M4 19h16"/></>} />,
  expense: <Icon d={<><path d="M4 7h16v12H4z"/><path d="M4 11h16"/><path d="M8 15h3"/></>} />,
  plus:    <Icon d={<><path d="M12 5v14M5 12h14"/></>} sw={2.4} />,
  back:    <Icon d={<><path d="M15 5l-7 7 7 7"/></>} sw={2} />,
  search:  <Icon d={<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>} />,
  check:   <Icon d={<><path d="M5 12.5 10 17l9-10"/></>} sw={2.2} />,
  chevR:   <Icon d={<><path d="m9 5 7 7-7 7"/></>} sw={2} />,
  chevD:   <Icon d={<><path d="m5 9 7 7 7-7"/></>} sw={2} />,
  cal:     <Icon d={<><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></>} />,
  camera:  <Icon d={<><path d="M4 8.5h3l1.5-2.5h7L17 8.5h3v11H4Z"/><circle cx="12" cy="14" r="3.5"/></>} />,
  bolt:    <Icon d={<><path d="M13 3 5 14h6l-1 7 8-11h-6Z"/></>} />,
  refresh: <Icon d={<><path d="M4 12a8 8 0 0 1 14-5"/><path d="M18 3v4h-4"/><path d="M20 12a8 8 0 0 1-14 5"/><path d="M6 21v-4h4"/></>} />,
  lock:    <Icon d={<><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>} />,
  euro:    <Icon d={<><path d="M18 6a7 7 0 1 0 0 12"/><path d="M3 10h10M3 14h10"/></>} />,
  alert:   <Icon d={<><path d="M12 4 2.5 20h19Z"/><path d="M12 10v4M12 18v.01"/></>} />,
  pencil:  <Icon d={<><path d="m4 20 4-1 11-11-3-3L5 16Z"/></>} />,
  sun:     <Icon d={<><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></>} />,
  // category glyphs
  software: <Icon d={<><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M2 21h20M9 17v4M15 17v4"/></>} sw={1.6} />,
  equip:    <Icon d={<><path d="M4 7h16v11H4z"/><path d="M9 11h6v3H9z"/></>} sw={1.6} />,
  transit:  <Icon d={<><path d="M6 16V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10"/><path d="M6 16h12v3H6z"/><circle cx="9" cy="13" r="0.8" fill="currentColor"/><circle cx="15" cy="13" r="0.8" fill="currentColor"/></>} sw={1.6} />,
  office:   <Icon d={<><path d="M5 21V7l7-3 7 3v14"/><path d="M9 11h2M13 11h2M9 15h2M13 15h2"/></>} sw={1.6} />,
  other:    <Icon d={<><circle cx="12" cy="12" r="8"/><path d="M9.5 10a2.5 2.5 0 1 1 3.7 2.2c-.7.4-1.2 1-1.2 1.8M12 17.5v.01"/></>} sw={1.6} />,
  person:   <Icon d={<><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></>} />,
  shield:   <Icon d={<><path d="M12 3 5 5.5v6c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5v-6L12 3Z"/><path d="m9 12 2 2 4-4"/></>} />,
  eye:      <Icon d={<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>} />,
  close:    <Icon d={<><path d="M6 6l12 12M18 6 6 18"/></>} sw={2.2} />,
  google:   (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8a12 12 0 1 1 0-24c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 1 0 24 44c11 0 20-8 20-20 0-1.2-.1-2.4-.4-3.5Z"/>
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.6 15.4 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7Z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.6 5.1A20 20 0 0 0 24 44Z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C41 35.5 44 30.2 44 24c0-1.2-.1-2.4-.4-3.5Z"/>
    </svg>
  ),
  apple:    <Icon d={<><path d="M16 3c0 2-1.6 3.5-3.3 3.5-.2-2 1.5-4 3.3-3.5Z" fill="currentColor"/><path d="M19.5 17.3c-.7 1.7-1.7 3.4-3.2 3.4-1.4 0-1.8-.9-3.3-.9s-2 .9-3.3.9c-1.6 0-2.8-1.9-3.6-3.7C4.7 14 5.8 9.5 8.8 9.5c1.4 0 2.3.9 3.5.9 1.1 0 1.8-.9 3.4-.9 1 0 2.3.4 3.2 1.5-2.8 1.6-2.4 5.5.6 6.3Z" fill="currentColor" stroke="none"/></>} sw={0} />,
  // brand sprig (olive) — header mark
  sprig: (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21V6" stroke="#0d5c3a" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12 10c-2-2-4-2-5-1 0 2 1 3.5 3 4 1.4.3 2 .3 2-1V10z" fill="#0d5c3a"/>
      <path d="M12 13c2-2 4-2 5-1 0 2-1 3.5-3 4-1.4.3-2 .3-2-1v-2z" fill="#0d5c3a" opacity="0.85"/>
      <path d="M12 7c-1.6-1.4-3.4-1.4-4.2-.5 0 1.6 1 2.8 2.5 3.2 1 .2 1.7.1 1.7-.9V7z" fill="#0d5c3a" opacity="0.7"/>
    </svg>
  )
};

/* ───────────────── primitives ───────────────── */
const Card = ({ children, style, onClick }) => (
  <div onClick={onClick} style={{
    background: C.card, borderRadius: 20, border: `1px solid ${C.border}`,
    boxShadow: '0 1px 0 rgba(20,30,25,0.02), 0 6px 18px -12px rgba(20,30,25,0.18)',
    padding: 16, ...style,
  }}>{children}</div>
);

const Badge = ({ children, kind = 'pending', dot = true }) => {
  const map = {
    paid:    { bg: C.successSoft, fg: '#0f6a39', dot: C.success },
    pending: { bg: C.warningSoft, fg: '#8a5a14', dot: C.warning },
    overdue: { bg: C.dangerSoft,  fg: '#8d2a24', dot: C.danger  },
  };
  const m = map[kind];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: m.bg, color: m.fg, fontWeight: 600,
      fontSize: 11.5, lineHeight: 1, padding: '6px 9px', borderRadius: 999,
      letterSpacing: 0.1,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: m.dot }}/>}
      {children}
    </span>
  );
};

const Avatar = ({ initials, color = C.primary, soft = C.primarySoft, size = 36 }) => (
  <div style={{
    width: size, height: size, borderRadius: 12, background: soft, color,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 700, fontSize: size * 0.36, flexShrink: 0,
  }}>{initials}</div>
);

/* ───────────────── header (greeting + lang toggle) ───────────────── */
function AppHeader({ lang, setLang, t, title, subtitle, onBack }) {
  return (
    <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
      {onBack ? (
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: 12, border: `1px solid ${C.border}`,
          background: C.card, display: 'grid', placeItems: 'center', cursor: 'pointer',
          color: C.ink, flexShrink: 0, marginTop: 4,
        }}>{I.back}</button>
      ) : (
        <div style={{
          width: 40, height: 40, borderRadius: 12, background: C.primarySoft,
          display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 2,
        }}>{I.sprig}</div>
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.inkSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>
          {subtitle}
        </div>
        <div style={{ fontFamily: 'Newsreader, Manrope, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.15, marginTop: 2, color: C.ink, letterSpacing: -0.3 }}>
          {title}
        </div>
      </div>

      <LangToggle lang={lang} setLang={setLang} />
    </div>
  );
}

function LangToggle({ lang, setLang }) {
  const isEL = lang === 'el';
  return (
    <button
      onClick={() => setLang(isEL ? 'en' : 'el')}
      aria-label="Toggle language"
      style={{
        position: 'relative', display: 'inline-flex', alignItems: 'center',
        width: 64, height: 30, borderRadius: 999,
        background: C.cardSoft, border: `1px solid ${C.border}`,
        padding: 2, cursor: 'pointer', flexShrink: 0,
        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.04)',
      }}
    >
      <span style={{
        position: 'absolute', top: 2, left: isEL ? 2 : 32, width: 30, height: 24,
        borderRadius: 999, background: C.primary, transition: 'left 220ms cubic-bezier(.4,.7,.2,1)',
      }} />
      <span style={{
        flex: 1, textAlign: 'center', zIndex: 1, fontSize: 11, fontWeight: 700,
        color: isEL ? '#fff' : C.inkSoft, letterSpacing: 0.4,
      }}>ΕΛ</span>
      <span style={{
        flex: 1, textAlign: 'center', zIndex: 1, fontSize: 11, fontWeight: 700,
        color: !isEL ? '#fff' : C.inkSoft, letterSpacing: 0.4,
      }}>EN</span>
    </button>
  );
}

/* ───────────────── bottom nav ───────────────── */
function BottomNav({ tab, setTab, t, onNewInvoice }) {
  const left = [
    { k: 'home',     label: t.nav1, icon: I.home    },
    { k: 'tax',      label: t.nav3, icon: I.tax     },
  ];
  const right = [
    { k: 'expense',  label: t.nav4, icon: I.expense },
    { k: 'profile',  label: t.nav5, icon: I.person  },
  ];
  const renderItem = (it) => {
    const active = tab === it.k;
    return (
      <button key={it.k} onClick={() => setTab(it.k)} style={{
        flex: 1, height: 54, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 3,
        background: 'transparent', border: 'none', cursor: 'pointer',
        color: active ? C.primary : C.inkSoft,
        fontFamily: 'inherit', position: 'relative',
      }}>
        <div style={{
          width: 42, height: 26, borderRadius: 14,
          background: active ? C.primarySoft : 'transparent',
          display: 'grid', placeItems: 'center', transition: 'background 180ms',
        }}>
          {React.cloneElement(it.icon, { size: 21, sw: active ? 2 : 1.7 })}
        </div>
        <span style={{ fontSize: 10.5, fontWeight: active ? 700 : 600, letterSpacing: 0.1 }}>
          {it.label}
        </span>
      </button>
    );
  };
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 30,
      paddingBottom: 14, paddingTop: 8,
      background: 'linear-gradient(to top, rgba(250,247,241,1) 60%, rgba(250,247,241,0))',
      pointerEvents: 'none',
    }}>
      <div style={{
        margin: '0 14px', height: 64, borderRadius: 22,
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(14px) saturate(180%)',
        WebkitBackdropFilter: 'blur(14px) saturate(180%)',
        border: `1px solid ${C.border}`,
        boxShadow: '0 8px 24px -10px rgba(20,40,30,0.18), 0 2px 6px rgba(20,40,30,0.06)',
        display: 'flex', alignItems: 'center',
        padding: '0 6px', pointerEvents: 'auto', position: 'relative',
      }}>
        {left.map(renderItem)}

        {/* Center + button: integrated, floats slightly above the bar */}
        <div style={{ flex: '0 0 64px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <button
            onClick={onNewInvoice}
            aria-label="New invoice"
            style={{
              width: 52, height: 52, borderRadius: 99,
              background: `linear-gradient(160deg, ${C.primary} 0%, #0a4a2f 100%)`,
              color: '#fff', border: '3px solid #fff', cursor: 'pointer',
              display: 'grid', placeItems: 'center',
              transform: 'translateY(-14px)',
              boxShadow: '0 10px 22px -8px rgba(13,92,58,0.55), 0 2px 6px rgba(13,92,58,0.2)',
              animation: 'pulseRing 2.4s ease-out 1.2s 2',
            }}>
            {React.cloneElement(I.plus, { size: 24, sw: 2.6 })}
          </button>
        </div>

        {right.map(renderItem)}
      </div>
    </div>
  );
}

/* ───────────────── helpers ───────────────── */
const eur = (n, lang) => {
  const s = Math.abs(n).toLocaleString(lang === 'el' ? 'el-GR' : 'en-IE', {
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  });
  return (n < 0 ? '−' : '') + '€' + s;
};
const eurDec = (n, lang) => {
  const s = Math.abs(n).toLocaleString(lang === 'el' ? 'el-GR' : 'en-IE', {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
  return (n < 0 ? '−' : '') + '€' + s;
};

/* ═════════════════════════════════════════════════════════════
   SCREEN 1 — DASHBOARD
   ═════════════════════════════════════════════════════════════ */
function DashboardScreen({ lang, setLang, t, goNewInvoice }) {
  const invoices = [
    { id: 'INV-0148', client: 'Καππά Studio',     init: 'ΚΣ', amount: 850,  status: 'paid',    date: '5 Μαϊ', dateEN: 'May 5' },
    { id: 'INV-0147', client: 'Δημήτρης Παππάς',   init: 'ΔΠ', amount: 1150, status: 'pending', date: '2 Μαϊ', dateEN: 'May 2' },
    { id: 'INV-0146', client: 'Aegean Tech',       init: 'AT', amount: 480,  status: 'overdue', date: '24 Απρ', dateEN: 'Apr 24' },
  ];

  return (
    <div className="fade-in" style={{ paddingBottom: 110 }}>
      <AppHeader
        lang={lang} setLang={setLang} t={t}
        subtitle={t.today}
        title={`${t.greetMorning}, ${t.name}`}
      />

      {/* myDATA banner */}
      <div style={{ padding: '0 22px 14px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 14px', borderRadius: 16,
          background: C.successSoft, border: `1px solid #cce6d4`,
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 99, background: C.success,
            display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0,
          }}>{React.cloneElement(I.check, { size: 18 })}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f5a32' }}>{t.mydataSynced}</div>
            <div style={{ fontSize: 11.5, color: '#3a7656', display: 'flex', alignItems: 'center', gap: 5, marginTop: 1 }}>
              {React.cloneElement(I.refresh, { size: 11, sw: 2, stroke: '#3a7656' })}
              {t.mydataAgo}
            </div>
          </div>
        </div>
      </div>

      {/* Metric cards — two equal columns, edges aligned with banner above + invoices below */}
      <div style={{ padding: '4px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, boxSizing: 'border-box' }}>
        <MetricCard
          accent={C.primary}
          label={t.metricRevenue} value={eur(2480, lang)} sub={`↑ 12%  ${t.metricRevenueSub}`}
          primary fullWidth
        />
        <MetricCard
          label={t.metricPending} value={eur(1150, lang)} sub={t.pendingSub}
          accent={C.accent} fullWidth
        />
      </div>

      {/* Next obligation — slim full-width row */}
      <div style={{ padding: '10px 22px 0' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '11px 14px', borderRadius: 14,
          background: C.card, border: `1px solid ${C.border}`,
          boxShadow: '0 1px 0 rgba(20,30,25,0.02), 0 4px 14px -10px rgba(20,30,25,0.12)',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10, background: C.warningSoft, color: '#8a5a14',
            display: 'grid', placeItems: 'center', flexShrink: 0,
          }}>{React.cloneElement(I.cal, { size: 17 })}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: C.inkSoft, letterSpacing: 0.3, textTransform: 'uppercase' }}>
              {t.metricNextTax}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.warning, marginTop: 1 }}>
              {t.nextTaxSub}
            </div>
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, fontFeatureSettings: '"tnum"', letterSpacing: -0.3 }}>
            €420
          </div>
        </div>
      </div>

      {/* Recent invoices */}
      <div style={{ padding: '20px 22px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.ink }}>{t.recentInvoices}</div>
          <button style={{
            background: 'none', border: 'none', color: C.primary, fontWeight: 600,
            fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit',
          }}>{t.viewAll}</button>
        </div>

        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {invoices.map((inv, i) => (
            <div key={inv.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '13px 14px',
              borderBottom: i < invoices.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
            }}>
              <Avatar
                initials={inv.init}
                color={inv.status === 'overdue' ? C.danger : inv.status === 'pending' ? '#8a5a14' : C.primary}
                soft={inv.status === 'overdue' ? C.dangerSoft : inv.status === 'pending' ? C.warningSoft : C.primarySoft}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13.5, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {inv.client}
                </div>
                <div style={{ fontSize: 11.5, color: C.inkFaint, marginTop: 2, fontFeatureSettings: '"tnum"' }}>
                  {inv.id}  ·  {lang === 'el' ? inv.date : inv.dateEN}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.ink, fontFeatureSettings: '"tnum"' }}>
                  {eur(inv.amount, lang)}
                </div>
                <div style={{ marginTop: 4 }}>
                  <Badge kind={inv.status}>{t[inv.status]}</Badge>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </div>


    </div>
  );
}

function MetricCard({ label, value, sub, accent, primary, big, fullWidth, compact }) {
  const fg = primary ? '#fff' : C.ink;
  return (
    <div style={{
      ...(fullWidth ? { width: '100%' } : { flex: '0 0 156px', scrollSnapAlign: 'start' }),
      boxSizing: 'border-box',
      background: primary ? `linear-gradient(155deg, ${C.primary} 0%, #0a4a2f 100%)` : C.card,
      borderRadius: 18, padding: compact ? '12px 14px 12px' : '14px 14px 12px',
      border: primary ? 'none' : `1px solid ${C.border}`,
      boxShadow: primary
        ? '0 12px 28px -16px rgba(13,92,58,0.6), 0 2px 6px rgba(13,92,58,0.15)'
        : '0 1px 0 rgba(20,30,25,0.02), 0 6px 18px -12px rgba(20,30,25,0.14)',
      position: 'relative', overflow: 'hidden',
    }}>
      {primary && (
        <div style={{
          position: 'absolute', right: -20, top: -20, width: 90, height: 90,
          borderRadius: 99, background: 'rgba(217,119,87,0.18)',
        }}/>
      )}
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: 0.3,
        color: primary ? 'rgba(255,255,255,0.78)' : C.inkSoft,
        textTransform: 'uppercase',
      }}>{label}</div>
      <div style={{
        marginTop: compact ? 4 : 8, fontSize: big ? 26 : compact ? 19 : 22, fontWeight: 800, color: fg,
        letterSpacing: -0.6, fontFeatureSettings: '"tnum"',
      }}>{value}</div>
      <div style={{
        marginTop: compact ? 2 : 4, fontSize: compact ? 10.5 : 11, fontWeight: 600,
        color: primary ? 'rgba(255,255,255,0.72)' : accent || C.inkSoft,
      }}>{sub}</div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 2 — NEW INVOICE
   ═════════════════════════════════════════════════════════════ */
function NewInvoiceScreen({ lang, setLang, t, onBack }) {
  const [client, setClient] = useState(null);
  const [showClients, setShowClients] = useState(false);
  const [desc, setDesc] = useState(lang === 'el' ? 'Σχεδιασμός λογοτύπου' : 'Logo design');
  const [amount, setAmount] = useState(800);
  const [vatPct, setVatPct] = useState(24);
  const [date, setDate] = useState(lang === 'el' ? '8 Μαΐου 2025' : 'May 8, 2025');

  // sync description when lang changes (only when default)
  useEffect(() => {
    if (desc === 'Σχεδιασμός λογοτύπου') setDesc('Logo design');
    else if (desc === 'Logo design') setDesc('Σχεδιασμός λογοτύπου');
    // eslint-disable-next-line
  }, [lang]);
  useEffect(() => {
    setDate(lang === 'el' ? '8 Μαΐου 2025' : 'May 8, 2025');
  }, [lang]);

  const net = amount;
  const vat = Math.round((net * vatPct) / 100 * 100) / 100;
  const total = net + vat;

  const clients = [
    { id: 1, name: 'Καππά Studio',       sub: lang === 'el' ? 'Αθήνα · 4 τιμολόγια' : 'Athens · 4 invoices', init: 'ΚΣ', color: C.primary },
    { id: 2, name: 'Δημήτρης Παππάς',     sub: lang === 'el' ? 'Θεσσαλονίκη'        : 'Thessaloniki',        init: 'ΔΠ', color: C.accent  },
    { id: 3, name: 'Aegean Tech',         sub: lang === 'el' ? 'Πελάτης εξωτερικού · ΕΕ' : 'EU client',     init: 'AT', color: '#5a7d9a' },
    { id: 4, name: 'Olive & Co.',         sub: lang === 'el' ? 'Νέος πελάτης'       : 'New client',          init: 'OC', color: '#7a6a3a' },
  ];

  return (
    <div className="fade-in" style={{ paddingBottom: 120 }}>
      <AppHeader
        lang={lang} setLang={setLang} t={t}
        subtitle={lang === 'el' ? 'Νέα καταχώρηση' : 'New entry'}
        title={t.newInvoice}
        onBack={onBack}
      />

      <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box' }}>

        {/* Client picker */}
        <Field label={t.selectClient}>
          <button
            onClick={() => setShowClients(s => !s)}
            style={{
              width: '100%', padding: '12px 12px', border: 'none', cursor: 'pointer',
              background: 'transparent', textAlign: 'left',
              display: 'flex', alignItems: 'center', gap: 11, fontFamily: 'inherit',
            }}>
            {client ? (
              <>
                <Avatar initials={client.init} color={client.color} soft={`${client.color}1f`} size={34} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: C.ink }}>{client.name}</div>
                  <div style={{ fontSize: 11.5, color: C.inkFaint }}>{client.sub}</div>
                </div>
              </>
            ) : (
              <>
                <div style={{
                  width: 34, height: 34, borderRadius: 12, background: C.cardSoft,
                  display: 'grid', placeItems: 'center', color: C.inkSoft,
                }}>{I.search}</div>
                <div style={{ flex: 1, color: C.inkFaint, fontSize: 14 }}>{t.selectClientPh}</div>
              </>
            )}
            <div style={{ color: C.inkSoft, transform: showClients ? 'rotate(180deg)' : 'none', transition: 'transform 200ms' }}>
              {I.chevD}
            </div>
          </button>

          {showClients && (
            <div className="fade-in" style={{ borderTop: `1px solid ${C.borderSoft}`, padding: 8 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                background: C.cardSoft, borderRadius: 10, marginBottom: 6,
              }}>
                <div style={{ color: C.inkSoft }}>{React.cloneElement(I.search, { size: 16 })}</div>
                <div style={{ fontSize: 12.5, color: C.inkFaint }}>
                  {lang === 'el' ? 'Αναζήτηση πελάτη…' : 'Search clients…'}
                </div>
              </div>
              {clients.map(c => (
                <button key={c.id} onClick={() => { setClient(c); setShowClients(false); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 8px', borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: 'transparent', textAlign: 'left', fontFamily: 'inherit',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = C.cardSoft}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <Avatar initials={c.init} color={c.color} soft={`${c.color}1f`} size={30} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: C.ink }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: C.inkFaint }}>{c.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </Field>

        {/* Description */}
        <Field label={t.description}>
          <input
            value={desc} onChange={e => setDesc(e.target.value)}
            placeholder={t.descriptionPh}
            style={{
              width: '100%', border: 'none', outline: 'none', padding: '12px 12px',
              fontFamily: 'inherit', fontSize: 14, color: C.ink, background: 'transparent',
              boxSizing: 'border-box',
            }}
          />
        </Field>

        {/* Amount + VAT row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 10, minWidth: 0 }}>
          <Field label={t.amount}>
            <div style={{ display: 'flex', alignItems: 'baseline', padding: '12px 12px', gap: 4, minWidth: 0 }}>
              <span style={{ color: C.inkFaint, fontSize: 18, fontWeight: 600, flexShrink: 0 }}>€</span>
              <input
                inputMode="decimal" type="number" value={amount}
                onChange={e => setAmount(Number(e.target.value) || 0)}
                style={{
                  flex: 1, minWidth: 0, width: '100%', border: 'none', outline: 'none',
                  fontFamily: 'inherit', fontSize: 22, fontWeight: 700, color: C.ink,
                  background: 'transparent', padding: 0, fontFeatureSettings: '"tnum"',
                }} />
            </div>
          </Field>
          <Field label={t.vat}>
            <div style={{ display: 'flex', padding: 3, gap: 2, minWidth: 0 }}>
              {[0, 13, 24].map(v => (
                <button key={v} onClick={() => setVatPct(v)} style={{
                  flex: 1, minWidth: 0, height: 36, border: 'none', borderRadius: 9, cursor: 'pointer',
                  background: vatPct === v ? C.primary : 'transparent',
                  color: vatPct === v ? '#fff' : C.inkSoft,
                  fontWeight: 700, fontSize: 12, fontFamily: 'inherit',
                  transition: 'background 160ms', padding: 0,
                }}>{v}%</button>
              ))}
            </div>
          </Field>
        </div>

        {/* Date */}
        <Field label={t.date}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 12px' }}>
            <div style={{ color: C.primary }}>{I.cal}</div>
            <div style={{ flex: 1, fontSize: 14, color: C.ink, fontWeight: 600 }}>{date}</div>
            <div style={{ color: C.inkFaint }}>{I.chevR}</div>
          </div>
        </Field>

        {/* Live preview */}
        <div style={{
          marginTop: 4, borderRadius: 18,
          background: 'linear-gradient(170deg, #f8f3e6 0%, #f1ebd9 100%)',
          border: `1px solid ${C.border}`, padding: 14,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10,
            fontSize: 10.5, fontWeight: 700, color: C.inkSoft, textTransform: 'uppercase', letterSpacing: 0.4,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: C.accent }}/>
            {t.livePreview}
          </div>
          <PreviewRow label={t.net}                  value={eurDec(net, lang)} />
          <PreviewRow label={`${t.vat} ${vatPct}%`}  value={eurDec(vat, lang)} />
          <div style={{ height: 1, background: '#e3d8b8', margin: '8px 0' }} />
          <PreviewRow label={t.total}                value={eurDec(total, lang)} bold />
        </div>

        {/* CTA */}
        <button style={{
          marginTop: 6, width: '100%', height: 54, borderRadius: 16,
          background: C.primary, color: '#fff', border: 'none',
          fontFamily: 'inherit', fontWeight: 700, fontSize: 15, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
          boxShadow: '0 10px 22px -10px rgba(13,92,58,0.55), 0 2px 6px rgba(13,92,58,0.18)',
        }}>
          {t.sendMydata}
          <span style={{ fontSize: 16 }}>→</span>
        </button>
        <div style={{ textAlign: 'center', fontSize: 11.5, color: C.inkFaint, lineHeight: 1.45 }}>
          {t.markHint}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <div style={{
        fontSize: 10.5, fontWeight: 700, color: C.inkSoft, letterSpacing: 0.5,
        textTransform: 'uppercase', margin: '0 4px 6px',
      }}>{label}</div>
      <div style={{
        background: C.card, borderRadius: 14, border: `1px solid ${C.border}`,
        overflow: 'hidden',
        boxShadow: '0 1px 0 rgba(20,30,25,0.02)',
      }}>{children}</div>
    </div>
  );
}
function PreviewRow({ label, value, bold }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      padding: '3px 0',
    }}>
      <span style={{ fontSize: bold ? 14 : 13, color: bold ? C.ink : C.inkSoft, fontWeight: bold ? 700 : 500 }}>{label}</span>
      <span style={{
        fontSize: bold ? 19 : 13.5, fontWeight: bold ? 800 : 600,
        color: C.ink, fontFeatureSettings: '"tnum"', letterSpacing: bold ? -0.3 : 0,
      }}>{value}</span>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 3 — TAX OVERVIEW
   ═════════════════════════════════════════════════════════════ */
function TaxScreen({ lang, setLang, t, onUnlockPro }) {
  // last 6 months ending May (current). Δεκ, Ιαν, Φεβ, Μαρ, Απρ, Μαϊ
  const monthsEL = ['Δεκ', 'Ιαν', 'Φεβ', 'Μάρ', 'Απρ', 'Μάι'];
  const monthsEN = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  const data = [1820, 2150, 1980, 2640, 2210, 2480];
  const max = Math.max(...data);
  const labels = lang === 'el' ? monthsEL : monthsEN;

  const yearPct = 35; // 128/365

  return (
    <div className="fade-in" style={{ paddingBottom: 110 }}>
      <AppHeader
        lang={lang} setLang={setLang} t={t}
        subtitle={t.taxSubtitle}
        title={t.taxTitle}
      />

      {/* VAT alert */}
      <div style={{ padding: '0 22px 12px' }}>
        <div style={{
          display: 'flex', gap: 11, padding: '12px 14px', borderRadius: 16,
          background: '#fbeed0', border: '1px solid #ecd49b',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 11, background: '#ecd49b',
            color: '#7a521b', display: 'grid', placeItems: 'center', flexShrink: 0,
          }}>{React.cloneElement(I.alert, { size: 18, sw: 2 })}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#7a521b' }}>{t.vatAlert}</div>
            <div style={{ fontSize: 11.5, color: '#9c6f29', marginTop: 1 }}>{t.vatAlertSub}</div>
          </div>
          <button style={{
            alignSelf: 'center', background: '#fff', color: '#7a521b',
            border: '1px solid #ecd49b', borderRadius: 99, padding: '6px 11px',
            fontFamily: 'inherit', fontWeight: 700, fontSize: 11.5, cursor: 'pointer',
          }}>→</button>
        </div>
      </div>

      {/* Bar chart */}
      <div style={{ padding: '0 22px 14px' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5, color: C.ink }}>{t.revenueLast6}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.primary, fontFeatureSettings: '"tnum"' }}>€13.280</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120, paddingTop: 14 }}>
            {data.map((v, i) => {
              const h = (v / max) * 100;
              const isLast = i === data.length - 1;
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%' }}>
                  <div style={{
                    fontSize: 9.5, fontWeight: 700, color: C.inkSoft,
                    visibility: isLast ? 'visible' : 'hidden',
                    fontFeatureSettings: '"tnum"',
                  }}>€{(v/1000).toFixed(1)}k</div>
                  <div style={{
                    flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end',
                  }}>
                    <div style={{
                      width: '100%',
                      height: `${h}%`,
                      background: isLast
                        ? `linear-gradient(to top, ${C.primary} 0%, #16804f 100%)`
                        : i === data.length - 2 ? '#c7dcce' : '#dde7df',
                      borderRadius: '6px 6px 4px 4px',
                      boxShadow: isLast ? '0 6px 14px -8px rgba(13,92,58,0.6)' : 'none',
                      transition: 'height 320ms',
                    }}/>
                  </div>
                  <div style={{
                    fontSize: 10.5, fontWeight: 600,
                    color: isLast ? C.primary : C.inkFaint,
                  }}>{labels[i]}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Tax breakdown — two cards */}
      <div style={{ padding: '0 22px 14px', display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 10 }}>
        <Card style={{ padding: 14 }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: C.inkSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            {t.estIncomeTax}
          </div>
          <div style={{ fontSize: 11.5, color: C.accent, fontWeight: 600, marginTop: 2 }}>{t.quarter}</div>
          <div style={{
            fontSize: 26, fontWeight: 800, color: C.ink, letterSpacing: -0.6,
            marginTop: 10, fontFeatureSettings: '"tnum"',
          }}>€1.984</div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: C.primarySoft, color: C.primary, fontWeight: 700, fontSize: 10.5,
            padding: '4px 8px', borderRadius: 99, marginTop: 8,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: 99, background: C.primary }}/>
            22%  ·  {lang === 'el' ? 'κλίμακα' : 'bracket'}
          </div>
        </Card>

        <Card style={{ padding: 14, background: '#fbf7ee' }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: C.inkSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            {t.efka}
          </div>
          <div style={{ fontSize: 11.5, color: C.inkFaint, fontWeight: 600, marginTop: 2 }}>{t.efkaSub}</div>
          <div style={{
            fontSize: 24, fontWeight: 800, color: C.ink, letterSpacing: -0.5,
            marginTop: 10, fontFeatureSettings: '"tnum"',
          }}>€237</div>
          <div style={{ fontSize: 11, color: C.inkSoft, marginTop: 8 }}>
            {lang === 'el' ? 'Κατηγορία 2' : 'Category 2'}
          </div>
        </Card>
      </div>

      {/* Year progress */}
      <div style={{ padding: '0 22px 14px' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5, color: C.ink }}>{t.yearProgress}</div>
            <div style={{ fontSize: 11, color: C.inkSoft, fontFeatureSettings: '"tnum"' }}>{t.daysIntoYear}</div>
          </div>
          <div style={{
            height: 10, background: C.cardSoft, borderRadius: 99,
            overflow: 'hidden', position: 'relative',
          }}>
            <div style={{
              width: `${yearPct}%`, height: '100%',
              background: `linear-gradient(90deg, ${C.primary}, ${C.accent})`,
              borderRadius: 99,
            }}/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7, fontSize: 10, color: C.inkFaint, fontWeight: 600 }}>
            <span>{lang === 'el' ? 'Ιαν' : 'Jan'}</span>
            <span>{lang === 'el' ? 'Απρ' : 'Apr'}</span>
            <span>{lang === 'el' ? 'Ιουλ' : 'Jul'}</span>
            <span>{lang === 'el' ? 'Οκτ' : 'Oct'}</span>
            <span>{lang === 'el' ? 'Δεκ' : 'Dec'}</span>
          </div>
        </Card>
      </div>

      {/* Pro lock */}
      <div style={{ padding: '0 22px' }}>
        <div style={{
          position: 'relative', borderRadius: 20, overflow: 'hidden',
          background: 'linear-gradient(155deg, #1d2422 0%, #0d1614 100%)',
          color: '#fff', padding: 18, border: `1px solid #232b28`,
        }}>
          {/* decorative blurred bars (the "locked" preview) */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.18, filter: 'blur(2px)' }}>
            <div style={{ position: 'absolute', top: 36, left: 18, right: 18, height: 10, background: '#cfe2d4', borderRadius: 4, width: '70%' }}/>
            <div style={{ position: 'absolute', top: 56, left: 18, right: 18, height: 10, background: '#cfe2d4', borderRadius: 4, width: '50%' }}/>
            <div style={{ position: 'absolute', top: 80, right: 18, width: 80, height: 60, borderRadius: 8, background: C.accent }}/>
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 13,
              background: 'rgba(217,119,87,0.22)', color: C.accent,
              display: 'grid', placeItems: 'center', flexShrink: 0,
            }}>{React.cloneElement(I.lock, { size: 20, sw: 2 })}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{t.proLockTitle}</div>
              <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.66)', marginTop: 2 }}>{t.proLockBody}</div>
            </div>
          </div>
          <button onClick={onUnlockPro} style={{
            position: 'relative', marginTop: 14, width: '100%', height: 44,
            background: C.accent, color: '#fff', border: 'none', borderRadius: 12,
            fontFamily: 'inherit', fontWeight: 700, fontSize: 13.5, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            boxShadow: '0 6px 16px -6px rgba(217,119,87,0.6)',
          }}>
            {t.proCta} <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 4 — EXPENSES
   ═════════════════════════════════════════════════════════════ */
function ExpensesScreen({ lang, setLang, t }) {
  const [cat, setCat] = useState('all');

  const cats = [
    { k: 'all',       label: t.catAll      },
    { k: 'software',  label: t.catSoftware },
    { k: 'equipment', label: t.catEquipment},
    { k: 'transport', label: t.catTransport},
    { k: 'office',    label: t.catOffice   },
    { k: 'other',     label: t.catOther    },
  ];

  const expenses = [
    { id: 1, cat: 'software',  name: 'Figma Professional',         nameEN: 'Figma Professional',  amount: 15,  date: '6 Μαϊ', dateEN: 'May 6',  icon: I.software },
    { id: 2, cat: 'equipment', name: 'Logitech MX Master 3',       nameEN: 'Logitech MX Master 3',amount: 119, date: '4 Μαϊ', dateEN: 'May 4',  icon: I.equip    },
    { id: 3, cat: 'transport', name: 'Καύσιμα — πελάτης Αθήνα',     nameEN: 'Fuel — Athens client',amount: 42,  date: '3 Μαϊ', dateEN: 'May 3',  icon: I.transit  },
    { id: 4, cat: 'office',    name: 'Γραφική ύλη',                 nameEN: 'Office supplies',     amount: 28,  date: '2 Μαϊ', dateEN: 'May 2',  icon: I.office   },
    { id: 5, cat: 'software',  name: 'Adobe Creative Cloud',        nameEN: 'Adobe Creative Cloud',amount: 60,  date: '1 Μαϊ', dateEN: 'May 1',  icon: I.software },
    { id: 6, cat: 'transport', name: 'Ταξί — αεροδρόμιο',           nameEN: 'Taxi — airport',      amount: 35,  date: '29 Απρ',dateEN: 'Apr 29', icon: I.transit  },
    { id: 7, cat: 'other',     name: 'Καφές με πελάτη',             nameEN: 'Coffee with client',  amount: 14,  date: '28 Απρ',dateEN: 'Apr 28', icon: I.other    },
  ];

  const catColor = {
    software:  { fg: '#5a4ec9', soft: '#ebe8fb' },
    equipment: { fg: '#a8542b', soft: '#fbe9dd' },
    transport: { fg: '#1c7a86', soft: '#dff1f3' },
    office:    { fg: '#8a5a14', soft: '#fbeed0' },
    other:     { fg: '#5d6862', soft: '#ece8df' },
  };
  const catLabelMap = { software: t.catSoftware, equipment: t.catEquipment, transport: t.catTransport, office: t.catOffice, other: t.catOther };

  const filtered = cat === 'all' ? expenses : expenses.filter(e => e.cat === cat);
  const total = filtered.reduce((a, e) => a + e.amount, 0);

  return (
    <div className="fade-in" style={{ paddingBottom: 110 }}>
      <AppHeader
        lang={lang} setLang={setLang} t={t}
        subtitle={lang === 'el' ? 'Μάιος 2025' : 'May 2025'}
        title={t.expensesTitle}
      />

      {/* Capture buttons */}
      <div style={{ padding: '0 22px 14px', display: 'flex', gap: 10 }}>
        <button style={{
          flex: 1.6, height: 96, borderRadius: 20, border: 'none', cursor: 'pointer',
          background: `linear-gradient(160deg, ${C.primary} 0%, #0a4a2f 100%)`,
          color: '#fff', textAlign: 'left', padding: 14, position: 'relative', overflow: 'hidden',
          fontFamily: 'inherit',
          boxShadow: '0 12px 24px -14px rgba(13,92,58,0.6), 0 2px 6px rgba(13,92,58,0.18)',
        }}>
          <div style={{
            position: 'absolute', right: -10, bottom: -10, width: 80, height: 80,
            borderRadius: 99, background: 'rgba(217,119,87,0.18)',
          }}/>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.16)',
              display: 'grid', placeItems: 'center',
            }}>{React.cloneElement(I.camera, { size: 20, sw: 1.8 })}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: -0.1 }}>{t.photoReceipt}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                {React.cloneElement(I.bolt, { size: 11, sw: 2, stroke: C.accent, fill: C.accent })}
                {t.photoSub}
              </div>
            </div>
          </div>
        </button>

        <button style={{
          flex: 1, height: 96, borderRadius: 20, border: `1px solid ${C.border}`, cursor: 'pointer',
          background: C.card, padding: 14, textAlign: 'left', fontFamily: 'inherit',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          boxShadow: '0 6px 18px -12px rgba(20,30,25,0.14)',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 11, background: C.primarySoft,
            color: C.primary, display: 'grid', placeItems: 'center',
          }}>{React.cloneElement(I.pencil, { size: 17, sw: 1.8 })}</div>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.ink, lineHeight: 1.25 }}>{t.manual}</div>
        </button>
      </div>

      {/* Category chips — horizontal carousel with fade affordance on the right */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <div className="nostbar" style={{
          display: 'flex', gap: 7, padding: '2px 22px',
          overflowX: 'auto', scrollSnapType: 'x proximity',
          WebkitMaskImage: 'linear-gradient(to right, #000 0, #000 calc(100% - 36px), transparent 100%)',
          maskImage:        'linear-gradient(to right, #000 0, #000 calc(100% - 36px), transparent 100%)',
        }}>
          {cats.map(c => {
            const active = cat === c.k;
            return (
              <button key={c.k} onClick={() => setCat(c.k)} style={{
                flex: '0 0 auto', padding: '8px 14px', borderRadius: 99,
                border: `1px solid ${active ? C.primary : C.border}`,
                background: active ? C.primary : C.card,
                color: active ? '#fff' : C.ink,
                fontFamily: 'inherit', fontWeight: 600, fontSize: 12.5,
                cursor: 'pointer', whiteSpace: 'nowrap', scrollSnapAlign: 'start',
                transition: 'all 160ms',
              }}>{c.label}</button>
            );
          })}
          {/* trailing spacer so last chip can scroll fully into view past the fade */}
          <div style={{ flex: '0 0 18px' }} />
        </div>
        {/* tiny chevron affordance */}
        <div style={{
          position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)',
          width: 22, height: 22, borderRadius: 99, background: C.card,
          border: `1px solid ${C.border}`, color: C.inkSoft,
          display: 'grid', placeItems: 'center', pointerEvents: 'none',
          boxShadow: '0 2px 6px rgba(20,30,25,0.06)',
        }}>
          {React.cloneElement(I.chevR, { size: 13, sw: 2.4 })}
        </div>
      </div>

      {/* List */}
      <div style={{ padding: '0 22px' }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {filtered.map((e, i) => {
            const cc = catColor[e.cat];
            return (
              <div key={e.id} style={{
                display: 'flex', alignItems: 'center', gap: 11,
                padding: '12px 14px',
                borderBottom: i < filtered.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12, background: cc.soft, color: cc.fg,
                  display: 'grid', placeItems: 'center', flexShrink: 0,
                }}>{React.cloneElement(e.icon, { size: 19 })}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {lang === 'el' ? e.name : e.nameEN}
                  </div>
                  <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{
                      fontSize: 10.5, fontWeight: 700, color: cc.fg, background: cc.soft,
                      padding: '2px 7px', borderRadius: 99,
                    }}>{catLabelMap[e.cat]}</span>
                    <span style={{ fontSize: 10.5, color: C.inkFaint }}>
                      {lang === 'el' ? e.date : e.dateEN}
                    </span>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.ink, fontFeatureSettings: '"tnum"' }}>
                  −€{e.amount}
                </div>
              </div>
            );
          })}
        </Card>

        {/* Total card */}
        <div style={{
          marginTop: 12, padding: '14px 16px', borderRadius: 16,
          background: C.primary, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 8px 18px -10px rgba(13,92,58,0.5)',
        }}>
          <div>
            <div style={{ fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: 0.4 }}>
              {t.expensesMonth}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)', marginTop: 2 }}>
              {filtered.length} {lang === 'el' ? 'καταχωρήσεις' : 'entries'}
            </div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.6, fontFeatureSettings: '"tnum"' }}>
            €{total}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   APP ROOT
   ═════════════════════════════════════════════════════════════ */
function App() {
  const [lang, setLang] = useState('el');
  const [view, setView] = useState('app'); // 'welcome' | 'register' | 'login' | 'app'
  const [tab, setTab] = useState('home');
  const [showPro, setShowPro] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const t = STR[lang];

  if (view === 'welcome')  return <IOSDevice width={390} height={844}><window.WelcomeScreen  lang={lang} setLang={setLang} t={t} go={setView} /></IOSDevice>;
  if (view === 'register') return <IOSDevice width={390} height={844}><window.RegisterScreen lang={lang} setLang={setLang} t={t} go={setView} /></IOSDevice>;
  if (view === 'login')    return <IOSDevice width={390} height={844}><window.LoginScreen    lang={lang} setLang={setLang} t={t} go={setView} /></IOSDevice>;

  let screen;
  if (tab === 'home')        screen = <DashboardScreen   lang={lang} setLang={setLang} t={t} goNewInvoice={() => setTab('invoice')} />;
  else if (tab === 'invoice')screen = <NewInvoiceScreen  lang={lang} setLang={setLang} t={t} onBack={() => setTab('home')} />;
  else if (tab === 'tax')    screen = <TaxScreen         lang={lang} setLang={setLang} t={t} onUnlockPro={() => setShowPro(true)} />;
  else if (tab === 'expense')screen = <ExpensesScreen    lang={lang} setLang={setLang} t={t} />;
  else if (tab === 'profile')screen = <window.ProfileScreen lang={lang} setLang={setLang} t={t}
                                       onEdit={() => setEditingProfile(true)}
                                       onUpgrade={() => setShowPro(true)}
                                       onLogout={() => { setView('welcome'); setTab('home'); }} />;

  return (
    <IOSDevice width={390} height={844}>
      <div style={{ height: 56 }} />
      <div style={{
        position: 'absolute', inset: 0, top: 56, bottom: 0,
        overflow: 'auto', WebkitOverflowScrolling: 'touch',
        background: C.bg,
      }} className="nostbar" key={tab}>
        {screen}
      </div>
      <BottomNav tab={tab} setTab={setTab} t={t} onNewInvoice={() => setTab('invoice')} />
      {editingProfile && <window.EditProfileScreen lang={lang} t={t} onClose={() => setEditingProfile(false)} />}
      {showPro && <window.ProUpgradeSheet lang={lang} t={t} onClose={() => setShowPro(false)} />}
    </IOSDevice>
  );
}

Object.assign(window, { C, I, Card, Avatar, Field, App });

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
