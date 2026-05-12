// Additional screens: Welcome, Register, Login, Profile, EditProfile, ProUpgrade
// Uses tokens (C), icons (I), components (Card, Avatar, Field) defined in app.jsx
// (loaded via Babel — must come AFTER app.jsx)

const { useState: useS2 } = React;

/* ───────────────── shared bits ───────────────── */
function PrimaryBtn({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', height: 52, borderRadius: 14, border: 'none', cursor: 'pointer',
      background: C.primary, color: '#fff',
      fontFamily: 'inherit', fontWeight: 700, fontSize: 15,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      boxShadow: '0 10px 22px -10px rgba(13,92,58,0.55), 0 2px 6px rgba(13,92,58,0.18)',
      ...style,
    }}>{children}</button>
  );
}
function SecondaryBtn({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', height: 52, borderRadius: 14, cursor: 'pointer',
      background: '#fff', color: C.primary,
      border: `1.5px solid ${C.primary}`,
      fontFamily: 'inherit', fontWeight: 700, fontSize: 15,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      ...style,
    }}>{children}</button>
  );
}
function TopNav({ title, onBack, onClose, right, dark = false }) {
  return (
    <div style={{
      padding: '6px 18px 14px', display: 'flex', alignItems: 'center', gap: 10,
    }}>
      {onBack && (
        <button onClick={onBack} style={{
          width: 36, height: 36, borderRadius: 11, border: `1px solid ${C.border}`,
          background: C.card, display: 'grid', placeItems: 'center', cursor: 'pointer',
          color: C.ink, flexShrink: 0,
        }}>{I.back}</button>
      )}
      {onClose && (
        <button onClick={onClose} style={{
          width: 36, height: 36, borderRadius: 11, border: `1px solid ${C.border}`,
          background: C.card, display: 'grid', placeItems: 'center', cursor: 'pointer',
          color: C.ink, flexShrink: 0,
        }}>{I.close}</button>
      )}
      <div style={{
        flex: 1, textAlign: 'center', fontSize: 17, fontWeight: 700, color: C.ink,
        letterSpacing: -0.2,
      }}>{title}</div>
      <div style={{ minWidth: 36, display: 'flex', justifyContent: 'flex-end' }}>{right}</div>
    </div>
  );
}
function SectionHeader({ children }) {
  return (
    <div style={{
      padding: '20px 24px 8px', fontSize: 10.5, fontWeight: 700, letterSpacing: 0.6,
      textTransform: 'uppercase', color: C.inkSoft,
    }}>{children}</div>
  );
}
function TextInput({ value, onChange, placeholder, type = 'text', trailing }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: C.card, border: `1px solid ${C.border}`, borderRadius: 14,
      padding: '12px 14px', boxSizing: 'border-box',
    }}>
      <input
        value={value} onChange={e => onChange && onChange(e.target.value)}
        placeholder={placeholder} type={type}
        style={{
          flex: 1, minWidth: 0, border: 'none', outline: 'none',
          fontFamily: 'inherit', fontSize: 14.5, fontWeight: 500, color: C.ink,
          background: 'transparent',
        }} />
      {trailing}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 5 — WELCOME / SPLASH
   ═════════════════════════════════════════════════════════════ */
function WelcomeScreen({ lang, t, go }) {
  const isEL = lang === 'el';
  return (
    <div style={{
      width: '100%', height: '100%', background: '#f8f6f0',
      display: 'flex', flexDirection: 'column', padding: '56px 0 38px',
      boxSizing: 'border-box',
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px' }}>
        {/* App icon */}
        <div style={{
          width: 80, height: 80, borderRadius: 99,
          background: `linear-gradient(155deg, ${C.primary} 0%, #0a4a2f 100%)`,
          color: '#fff', display: 'grid', placeItems: 'center',
          boxShadow: '0 14px 30px -10px rgba(13,92,58,0.5), 0 2px 6px rgba(13,92,58,0.2)',
        }}>
          {React.cloneElement(I.bolt, { size: 38, stroke: '#fff', sw: 2 })}
        </div>
        <div style={{
          marginTop: 16, fontFamily: 'Newsreader, serif', fontWeight: 500,
          fontSize: 36, color: C.primary, letterSpacing: -0.8,
        }}>ελεύθερος</div>
        <div style={{ marginTop: 8, fontSize: 14.5, color: C.inkSoft, textAlign: 'center', maxWidth: 280 }}>
          {isEL ? 'Τιμολόγια & φόροι, απλά.' : 'Invoices & taxes, simply.'}
        </div>
      </div>

      <div style={{ padding: '0 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryBtn onClick={() => go('register')}>
          {isEL ? 'Δημιουργία Λογαριασμού' : 'Create Account'}
        </PrimaryBtn>
        <SecondaryBtn onClick={() => go('login')}>
          {isEL ? 'Σύνδεση' : 'Sign in'}
        </SecondaryBtn>
      </div>

      <div style={{
        marginTop: 22, padding: '0 32px', textAlign: 'center',
        fontSize: 11, color: C.inkFaint, lineHeight: 1.55,
      }}>
        {isEL ? (
          <>Συνεχίζοντας, αποδέχεστε τους <span style={{ color: C.primary, fontWeight: 600 }}>Όρους Χρήσης</span> και την <span style={{ color: C.primary, fontWeight: 600 }}>Πολιτική Απορρήτου</span></>
        ) : (
          <>By continuing, you accept the <span style={{ color: C.primary, fontWeight: 600 }}>Terms</span> and <span style={{ color: C.primary, fontWeight: 600 }}>Privacy Policy</span></>
        )}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 6 — REGISTER
   ═════════════════════════════════════════════════════════════ */
function RegisterScreen({ lang, t, go }) {
  const isEL = lang === 'el';
  const [name, setName] = useS2('');
  const [afm, setAfm] = useS2('');
  const [email, setEmail] = useS2('');
  const [pw, setPw] = useS2('');
  const [pw2, setPw2] = useS2('');
  const [showPw, setShowPw] = useS2(false);
  const [showPw2, setShowPw2] = useS2(false);
  const afmOk = /^\d{9}$/.test(afm);

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', paddingTop: 50, boxSizing: 'border-box' }} className="nostbar">
      <TopNav title={isEL ? 'Δημιουργία Λογαριασμού' : 'Create Account'} onBack={() => go('welcome')} />
      <div style={{ padding: '0 24px 8px', fontSize: 13, color: C.inkSoft, textAlign: 'center', lineHeight: 1.45 }}>
        {isEL ? 'Συνδέστε τον TaxisNet λογαριασμό σας για αυτόματη συμπλήρωση' : 'Connect your TaxisNet account for autofill'}
      </div>

      {/* TaxisNet card */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          background: C.primarySoft, borderRadius: 16, padding: 18,
          border: `1px solid ${C.primaryGlow}`,
        }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12, background: '#dceae0',
              color: C.primary, display: 'grid', placeItems: 'center', flexShrink: 0,
            }}>{React.cloneElement(I.shield, { size: 20, sw: 2 })}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: C.ink }}>
                {isEL ? 'Σύνδεση μέσω TaxisNet' : 'Connect via TaxisNet'}
              </div>
              <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 3, lineHeight: 1.4 }}>
                {isEL ? 'Αυτόματη εισαγωγή ΑΦΜ, επωνυμίας & διεύθυνσης' : 'Auto-import VAT ID, name & address'}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <PrimaryBtn style={{ height: 44, fontSize: 13.5 }}>
              {isEL ? 'Σύνδεση TaxisNet' : 'Connect TaxisNet'} <span>→</span>
            </PrimaryBtn>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 24px 14px' }}>
        <div style={{ flex: 1, height: 1, background: C.border }} />
        <div style={{ fontSize: 11.5, color: C.inkFaint, fontWeight: 600 }}>
          {isEL ? 'ή συμπληρώστε χειροκίνητα' : 'or fill in manually'}
        </div>
        <div style={{ flex: 1, height: 1, background: C.border }} />
      </div>

      {/* Form */}
      <div style={{ padding: '0 20px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <TextInput value={name} onChange={setName} placeholder={isEL ? 'Ονοματεπώνυμο' : 'Full name'} />
        <TextInput
          value={afm} onChange={v => setAfm(v.replace(/\D/g, '').slice(0,9))}
          placeholder={isEL ? 'ΑΦΜ (9 ψηφία)' : 'VAT ID (9 digits)'}
          type="text"
          trailing={afmOk && (
            <div style={{
              width: 22, height: 22, borderRadius: 99, background: C.success,
              color: '#fff', display: 'grid', placeItems: 'center',
            }}>{React.cloneElement(I.check, { size: 13, sw: 2.6 })}</div>
          )}
        />
        <TextInput value={email} onChange={setEmail} placeholder="Email" type="email" />
        <TextInput
          value={pw} onChange={setPw} type={showPw ? 'text' : 'password'}
          placeholder={isEL ? 'Κωδικός πρόσβασης' : 'Password'}
          trailing={
            <button onClick={() => setShowPw(s => !s)} style={{
              background: 'none', border: 'none', cursor: 'pointer', color: C.inkSoft, padding: 0,
            }}>{React.cloneElement(I.eye, { size: 18 })}</button>
          }
        />
        <TextInput
          value={pw2} onChange={setPw2} type={showPw2 ? 'text' : 'password'}
          placeholder={isEL ? 'Επιβεβαίωση κωδικού' : 'Confirm password'}
          trailing={
            <button onClick={() => setShowPw2(s => !s)} style={{
              background: 'none', border: 'none', cursor: 'pointer', color: C.inkSoft, padding: 0,
            }}>{React.cloneElement(I.eye, { size: 18 })}</button>
          }
        />
      </div>

      <div style={{ padding: '6px 20px 14px' }}>
        <PrimaryBtn onClick={() => go('app')}>
          {isEL ? 'Δημιουργία Λογαριασμού' : 'Create Account'}
        </PrimaryBtn>
      </div>

      <div style={{ padding: '4px 20px 28px', textAlign: 'center', fontSize: 13, color: C.inkSoft }}>
        {isEL ? 'Έχετε ήδη λογαριασμό; ' : 'Already have an account? '}
        <button onClick={() => go('login')} style={{
          background: 'none', border: 'none', color: C.primary, fontWeight: 700,
          fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
        }}>{isEL ? 'Σύνδεση →' : 'Sign in →'}</button>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 7 — LOGIN
   ═════════════════════════════════════════════════════════════ */
function LoginScreen({ lang, t, go }) {
  const isEL = lang === 'el';
  const [email, setEmail] = useS2('');
  const [pw, setPw] = useS2('');
  const [showPw, setShowPw] = useS2(false);
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', paddingTop: 50, boxSizing: 'border-box' }} className="nostbar">
      <TopNav title={isEL ? 'Σύνδεση' : 'Sign in'} onBack={() => go('welcome')} />

      <div style={{ padding: '12px 24px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 99,
            background: `linear-gradient(155deg, ${C.primary} 0%, #0a4a2f 100%)`,
            color: '#fff', display: 'grid', placeItems: 'center',
          }}>{React.cloneElement(I.bolt, { size: 22, sw: 2, stroke: '#fff' })}</div>
          <div style={{ fontFamily: 'Newsreader, serif', fontSize: 24, fontWeight: 500, color: C.primary, letterSpacing: -0.4 }}>
            ελεύθερος
          </div>
        </div>
        <div style={{ marginTop: 18, fontSize: 21, fontWeight: 700, color: C.ink, letterSpacing: -0.3 }}>
          {isEL ? 'Καλώς ήρθατε πίσω' : 'Welcome back'}
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: C.inkSoft }}>
          {isEL ? 'Συνδεθείτε για να συνεχίσετε' : 'Sign in to continue'}
        </div>
      </div>

      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <TextInput value={email} onChange={setEmail} placeholder="Email" type="email" />
        <TextInput
          value={pw} onChange={setPw} type={showPw ? 'text' : 'password'}
          placeholder={isEL ? 'Κωδικός πρόσβασης' : 'Password'}
          trailing={
            <button onClick={() => setShowPw(s => !s)} style={{
              background: 'none', border: 'none', cursor: 'pointer', color: C.inkSoft, padding: 0,
            }}>{React.cloneElement(I.eye, { size: 18 })}</button>
          }
        />
        <div style={{ textAlign: 'right' }}>
          <button style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: C.primary, fontWeight: 600, fontSize: 12, fontFamily: 'inherit',
          }}>{isEL ? 'Ξεχάσατε τον κωδικό;' : 'Forgot password?'}</button>
        </div>
        <PrimaryBtn onClick={() => go('app')}>
          {isEL ? 'Σύνδεση' : 'Sign in'}
        </PrimaryBtn>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 24px 14px' }}>
        <div style={{ flex: 1, height: 1, background: C.border }} />
        <div style={{ fontSize: 12, color: C.inkFaint, fontWeight: 600 }}>{isEL ? 'ή' : 'or'}</div>
        <div style={{ flex: 1, height: 1, background: C.border }} />
      </div>

      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button style={{
          width: '100%', height: 52, borderRadius: 12, border: `1px solid #e2ddd6`,
          background: '#fff', cursor: 'pointer', fontFamily: 'inherit',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          fontSize: 15, fontWeight: 600, color: C.ink, position: 'relative',
        }}>
          <span style={{ position: 'absolute', left: 18 }}>{I.google}</span>
          {isEL ? 'Συνέχεια με Google' : 'Continue with Google'}
        </button>
        <button style={{
          width: '100%', height: 52, borderRadius: 12, border: `1px solid #e2ddd6`,
          background: '#000', cursor: 'pointer', fontFamily: 'inherit',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          fontSize: 15, fontWeight: 600, color: '#fff', position: 'relative',
        }}>
          <span style={{ position: 'absolute', left: 18, color: '#fff' }}>{React.cloneElement(I.apple, { size: 20 })}</span>
          {isEL ? 'Συνέχεια με Apple' : 'Continue with Apple'}
        </button>
      </div>

      <div style={{ padding: '24px 20px 28px', textAlign: 'center', fontSize: 13, color: C.inkSoft }}>
        {isEL ? 'Νέος χρήστης; ' : 'New here? '}
        <button onClick={() => go('register')} style={{
          background: 'none', border: 'none', color: C.primary, fontWeight: 700,
          fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
        }}>{isEL ? 'Δημιουργία Λογαριασμού →' : 'Create account →'}</button>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 8 — PROFILE
   ═════════════════════════════════════════════════════════════ */
function ProfileScreen({ lang, t, onEdit, onUpgrade, onLogout }) {
  const isEL = lang === 'el';
  return (
    <div className="fade-in" style={{ paddingBottom: 110 }}>
      <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.inkSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            {isEL ? 'Λογαριασμός' : 'Account'}
          </div>
          <div style={{ fontFamily: 'Newsreader, serif', fontSize: 24, fontWeight: 500, marginTop: 2, letterSpacing: -0.3, color: C.ink }}>
            {isEL ? 'Προφίλ' : 'Profile'}
          </div>
        </div>
      </div>

      {/* Profile card */}
      <div style={{ padding: '0 22px 14px' }}>
        <Card style={{ padding: '20px', position: 'relative' }}>
          <button onClick={onEdit} style={{
            position: 'absolute', top: 14, right: 14,
            background: '#fff', border: `1px solid ${C.primary}`, color: C.primary,
            fontFamily: 'inherit', fontWeight: 700, fontSize: 11, padding: '5px 10px',
            borderRadius: 8, cursor: 'pointer',
          }}>{isEL ? 'Επεξεργασία' : 'Edit'}</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar initials="ΓΠ" size={64} />
            <div style={{ flex: 1, minWidth: 0, paddingRight: 80 }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: C.ink, lineHeight: 1.25 }}>
                {isEL ? 'Γιώργης Παπαδόπουλος' : 'George Papadopoulos'}
              </div>
              <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 3, fontFeatureSettings: '"tnum"' }}>
                {isEL ? 'ΑΦΜ: 123456789' : 'VAT ID: 123456789'}
              </div>
              <div style={{ fontSize: 12, color: C.inkFaint, marginTop: 1 }}>
                georgios@email.com
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Plan row */}
      <div style={{ padding: '0 22px 4px' }}>
        <button onClick={onUpgrade} style={{
          width: '100%', background: C.primarySoft, borderRadius: 14,
          padding: '14px 16px', border: `1px solid ${C.primaryGlow}`, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'inherit',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 99, background: '#fff', color: C.primary,
            display: 'grid', placeItems: 'center',
          }}>{React.cloneElement(I.bolt, { size: 15, sw: 2, fill: C.primary, stroke: C.primary })}</div>
          <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: C.ink }}>Starter Plan</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: C.primary, fontWeight: 700, fontSize: 13 }}>
            {isEL ? 'Αναβάθμιση σε Pro' : 'Upgrade to Pro'}
            {React.cloneElement(I.chevR, { size: 14, sw: 2.4 })}
          </div>
        </button>
      </div>

      <SectionHeader>{isEL ? 'ΛΟΓΑΡΙΑΣΜΟΣ' : 'ACCOUNT'}</SectionHeader>
      <SettingsGroup items={[
        { icon: I.person, label: isEL ? 'Προσωπικά Στοιχεία' : 'Personal Details' },
        { icon: I.invoice, label: isEL ? 'Στοιχεία Επιχείρησης' : 'Business Details' },
        { icon: I.lock, label: isEL ? 'Κωδικός & Ασφάλεια' : 'Password & Security' },
        { icon: I.alert, label: isEL ? 'Ειδοποιήσεις' : 'Notifications' },
      ]}/>

      <SectionHeader>{isEL ? 'ΕΦΑΡΜΟΓΗ' : 'APP'}</SectionHeader>
      <SettingsGroup items={[
        { icon: I.sun, label: isEL ? 'Γλώσσα' : 'Language', value: isEL ? 'Ελληνικά' : 'English' },
        { icon: I.invoice, label: isEL ? 'Λογιστής / Εξαγωγή' : 'Accountant Export' },
        { icon: I.other, label: isEL ? 'Βοήθεια & Υποστήριξη' : 'Help & Support' },
        { icon: I.bolt, label: isEL ? 'Αξιολογήστε μας' : 'Rate us' },
      ]}/>

      <div style={{ padding: '18px 22px 0' }}>
        <button onClick={onLogout} style={{
          width: '100%', background: '#fff', border: `1px solid ${C.dangerSoft}`,
          padding: '14px 16px', borderRadius: 14, cursor: 'pointer',
          color: C.danger, fontFamily: 'inherit', fontWeight: 700, fontSize: 14.5,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          ↩  {isEL ? 'Αποσύνδεση' : 'Sign out'}
        </button>
      </div>
    </div>
  );
}
function SettingsGroup({ items }) {
  return (
    <div style={{ padding: '0 22px' }}>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.map((it, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '13px 14px',
            borderBottom: i < items.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
            cursor: 'pointer',
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 11, background: C.cardSoft, color: C.primary,
              display: 'grid', placeItems: 'center', flexShrink: 0,
            }}>{React.cloneElement(it.icon, { size: 18 })}</div>
            <div style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 14, color: C.ink }}>
              {it.label}
            </div>
            {it.value && (
              <div style={{ fontSize: 12.5, color: C.inkFaint }}>{it.value}</div>
            )}
            <div style={{ color: C.inkFaint }}>{React.cloneElement(I.chevR, { size: 16, sw: 2 })}</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 9 — EDIT PROFILE (modal full-screen overlay)
   ═════════════════════════════════════════════════════════════ */
function EditProfileScreen({ lang, t, onClose }) {
  const isEL = lang === 'el';
  const [name, setName] = useS2(isEL ? 'Γιώργης Παπαδόπουλος' : 'George Papadopoulos');
  const [email, setEmail] = useS2('georgios@email.com');
  const [phone, setPhone] = useS2('+30 697 000 0000');
  const [afm] = useS2('123456789');
  const [doy, setDoy] = useS2(isEL ? "Α' Αθηνών" : 'A Athens');
  const [biz, setBiz] = useS2('Freelance Designer');
  const [addr, setAddr] = useS2(isEL ? 'Αθήνα, Αττική' : 'Athens, Attica');

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 70, background: C.bg,
      overflow: 'auto', WebkitOverflowScrolling: 'touch', paddingTop: 50,
    }} className="nostbar fade-in">
      <TopNav
        title={isEL ? 'Επεξεργασία Προφίλ' : 'Edit Profile'}
        onClose={onClose}
        right={<button onClick={onClose} style={{
          background: 'none', border: 'none', color: C.primary, fontWeight: 700,
          fontSize: 14, cursor: 'pointer', fontFamily: 'inherit',
        }}>{isEL ? 'Αποθήκευση' : 'Save'}</button>}
      />

      {/* Avatar */}
      <div style={{ padding: '8px 0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Avatar initials="ΓΠ" size={80} />
        <button style={{
          marginTop: 10, background: 'none', border: 'none', color: C.primary,
          fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
        }}>{isEL ? 'Αλλαγή φωτογραφίας' : 'Change photo'}</button>
      </div>

      <SectionHeader>{isEL ? 'ΠΡΟΣΩΠΙΚΑ ΣΤΟΙΧΕΙΑ' : 'PERSONAL'}</SectionHeader>
      <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <TextInput value={name} onChange={setName} />
        <TextInput value={email} onChange={setEmail} type="email" />
        <TextInput value={phone} onChange={setPhone} />
      </div>

      <SectionHeader>{isEL ? 'ΣΤΟΙΧΕΙΑ ΕΠΙΧΕΙΡΗΣΗΣ' : 'BUSINESS'}</SectionHeader>
      <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <TextInput
          value={afm}
          trailing={
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              background: C.successSoft, color: '#0f6a39', fontSize: 11, fontWeight: 700,
              padding: '4px 8px', borderRadius: 99,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: 99, background: C.success }}/>
              {isEL ? 'Επαληθευμένο' : 'Verified'}
            </div>
          }
        />
        <TextInput value={doy} onChange={setDoy} />
        <TextInput value={biz} onChange={setBiz} />
        <TextInput value={addr} onChange={setAddr} />
      </div>

      <SectionHeader>{isEL ? 'ΛΟΓΑΡΙΑΣΜΟΣ' : 'ACCOUNT'}</SectionHeader>
      <div style={{ padding: '0 22px 18px' }}>
        <div style={{
          background: C.card, border: `1px solid ${C.border}`, borderRadius: 14,
          padding: '14px', display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <div style={{ flex: 1, fontFamily: 'monospace', letterSpacing: 2, color: C.ink, fontSize: 16 }}>••••••••</div>
          <button style={{
            background: 'none', border: 'none', color: C.primary, fontWeight: 700,
            fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
          }}>{isEL ? 'Αλλαγή →' : 'Change →'}</button>
        </div>
      </div>

      <div style={{ padding: '6px 22px 32px' }}>
        <PrimaryBtn onClick={onClose}>
          {isEL ? 'Αποθήκευση Αλλαγών' : 'Save Changes'}
        </PrimaryBtn>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SCREEN 10 — PRO UPGRADE — bottom sheet modal
   ═════════════════════════════════════════════════════════════ */
function ProUpgradeSheet({ lang, t, onClose }) {
  const isEL = lang === 'el';
  const [period, setPeriod] = useS2('annual'); // 'monthly' | 'annual'
  const features = isEL ? [
    'Απεριόριστα τιμολόγια',
    'Πλήρης φορολογική ανάλυση & προβλέψεις',
    'OCR καταχώρηση εξόδων',
    'ΕΦΚΑ & ΦΠΑ υπολογιστής',
    'Εξαγωγή για λογιστή (PDF / CSV)',
    'Ειδοποιήσεις φορολογικών προθεσμιών',
  ] : [
    'Unlimited invoices',
    'Full tax analysis & forecasts',
    'OCR expense capture',
    'EFKA & VAT calculator',
    'Accountant export (PDF / CSV)',
    'Tax deadline reminders',
  ];
  const price = period === 'monthly' ? '€9,99' : '€8,25';
  const per = isEL ? '/μήνα' : '/mo';

  return (
    <>
      {/* dim/blur backdrop */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 70,
        background: 'rgba(15,25,20,0.42)',
        backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
        animation: 'fadeUp 220ms ease-out both',
      }} />
      {/* sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 71,
        background: '#fff', borderRadius: '24px 24px 0 0',
        maxHeight: '78%', overflow: 'auto',
        boxShadow: '0 -20px 50px rgba(0,0,0,0.25)',
        paddingBottom: 26, animation: 'fadeUp 260ms cubic-bezier(.2,.7,.2,1) both',
      }} className="nostbar">
        {/* handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}>
          <div style={{ width: 40, height: 5, borderRadius: 99, background: '#dcd6c6' }} />
        </div>
        {/* close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 14, right: 14,
          width: 30, height: 30, borderRadius: 99, background: C.cardSoft,
          border: 'none', cursor: 'pointer', color: C.inkSoft,
          display: 'grid', placeItems: 'center',
        }}>{React.cloneElement(I.close, { size: 16 })}</button>

        <div style={{ padding: '8px 24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            width: 52, height: 52, borderRadius: 99,
            background: C.primarySoft, color: C.primary,
            display: 'grid', placeItems: 'center',
          }}>{React.cloneElement(I.bolt, { size: 26, sw: 2, fill: C.primary, stroke: C.primary })}</div>
          <div style={{ marginTop: 12, fontSize: 22, fontWeight: 800, color: C.ink, letterSpacing: -0.4 }}>
            {isEL ? 'Αναβάθμιση σε Pro' : 'Upgrade to Pro'}
          </div>
          <div style={{ marginTop: 6, fontSize: 13.5, color: C.inkSoft, textAlign: 'center', lineHeight: 1.45, maxWidth: 280 }}>
            {isEL ? 'Ξεκλείδωσε πλήρη φορολογική εικόνα & ανάλυση εσόδων' : 'Unlock the full tax picture & revenue analytics'}
          </div>
        </div>

        {/* period toggle */}
        <div style={{ padding: '16px 24px 8px', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'inline-flex', background: C.cardSoft, borderRadius: 99, padding: 3,
            border: `1px solid ${C.border}`,
          }}>
            {[
              { k: 'monthly', label: isEL ? 'Μηνιαία' : 'Monthly' },
              { k: 'annual',  label: isEL ? 'Ετήσια' : 'Annual'  },
            ].map(o => {
              const active = period === o.k;
              return (
                <button key={o.k} onClick={() => setPeriod(o.k)} style={{
                  padding: '8px 16px', borderRadius: 99, border: 'none', cursor: 'pointer',
                  background: active ? C.primary : 'transparent',
                  color: active ? '#fff' : C.inkSoft,
                  fontFamily: 'inherit', fontWeight: 700, fontSize: 12.5,
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                }}>
                  {o.label}
                  {o.k === 'annual' && (
                    <span style={{
                      background: active ? 'rgba(255,255,255,0.2)' : C.successSoft,
                      color: active ? '#fff' : C.success,
                      fontSize: 10, padding: '2px 6px', borderRadius: 99, fontWeight: 700,
                    }}>−17%</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* price */}
        <div style={{ padding: '8px 24px 4px', textAlign: 'center' }}>
          <div style={{ fontSize: 40, fontWeight: 900, color: C.ink, letterSpacing: -1.4, fontFeatureSettings: '"tnum"' }}>
            {price}<span style={{ fontSize: 16, fontWeight: 500, color: C.inkSoft, letterSpacing: 0 }}>{per}</span>
          </div>
          <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 2 }}>
            {period === 'annual'
              ? (isEL ? 'ή €99 ετήσια — εξοικονόμηση €21' : 'or €99/year — save €21')
              : (isEL ? 'χρέωση μηνιαία' : 'billed monthly')}
          </div>
        </div>

        {/* features */}
        <div style={{ padding: '16px 22px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {features.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{
                width: 22, height: 22, borderRadius: 99, background: C.successSoft, color: C.success,
                display: 'grid', placeItems: 'center', flexShrink: 0,
              }}>{React.cloneElement(I.check, { size: 13, sw: 2.6, stroke: C.success })}</div>
              <div style={{ fontSize: 14, color: C.ink, lineHeight: 1.35 }}>{f}</div>
            </div>
          ))}
        </div>

        <div style={{ margin: '18px 22px 0', height: 1, background: C.border }} />

        <div style={{ padding: '12px 22px 0', textAlign: 'center', fontSize: 12, color: C.inkSoft }}>
          <span style={{ fontWeight: 600 }}>Starter</span> — {isEL ? '5 τιμολόγια/μήνα' : '5 invoices/mo'}  ·  <span style={{ color: C.inkFaint }}>{isEL ? 'Τρέχον πλάνο' : 'Current plan'}</span>
        </div>

        <div style={{ padding: '14px 22px 0' }}>
          <PrimaryBtn onClick={onClose}>
            {isEL ? 'Δοκίμασε Pro — 7 μέρες δωρεάν' : 'Try Pro — 7 days free'}
          </PrimaryBtn>
        </div>
        <div style={{ padding: '8px 22px 0', textAlign: 'center', fontSize: 11, color: C.inkFaint }}>
          {isEL ? 'Ακύρωση οποιαδήποτε στιγμή · Χωρίς χρέωση σήμερα' : 'Cancel anytime · No charge today'}
        </div>
      </div>
    </>
  );
}

Object.assign(window, {
  WelcomeScreen, RegisterScreen, LoginScreen,
  ProfileScreen, EditProfileScreen, ProUpgradeSheet,
});
