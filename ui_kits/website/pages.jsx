/* globals React, Eyebrow, EssayCard, SubscribeBlock, SectionBreak */

const ESSAYS = [
  { id: 'his-cloud', date: '2026.04.12', category: 'Essay', readTime: '10 min',
    title: '當 HIS 上雲：一個為期十八個月的遷移筆記',
    dek: '不是關於雲端多好用的故事。是關於治理、採購流程，以及中階主管在零停機承諾下睡著的故事。',
    tags: ['HIS', 'Azure', 'Migration'] },
  { id: 'sec-governance', date: '2026.03.28', category: 'Case', readTime: '14 min',
    title: '醫院資安治理的三個層級 —— 從 BSI 到 HICP',
    dek: 'ISO 27001 主導稽核員的現場筆記。談政策、標準、程序之間那道真正的縫。',
    tags: ['ISO 27001', 'Zero Trust', 'Governance'] },
  { id: 'ai-poc', date: '2026.03.02', category: 'Opinion', readTime: '8 min',
    title: '為什麼我不再相信「AI 先導專案」這個詞',
    dek: '半年下來，我們辦了三個 PoC。兩個被永久擱置，一個變成正式採購。先導專案真正測試的是組織結構。',
    tags: ['Agentic AI', 'Procurement'] },
  { id: 'dba-to-mgr', date: '2026.02.14', category: 'Note', readTime: '6 min',
    title: '從 DBA 到 IT 主管：我花了三年才學會不自己動手',
    dek: '技術者轉管理者的過渡期。關於放手、授權、以及為什麼每週四晚上還是在改 SQL。',
    tags: ['Leadership'] },
  { id: 'microservices-his', date: '2026.01.20', category: 'Essay', readTime: '12 min',
    title: '下一代 HIS：從單體到平台的五年規劃',
    dek: '把運行二十年的核心系統，切成一百個可獨立部署的服務。這件事值得嗎？',
    tags: ['HIS', 'Microservices'] },
];

const TAGS = ['All', 'HIS', 'ISO 27001', 'Azure', 'Agentic AI', 'Leadership'];

// ---------- Home ---------------------------------------------------------

const Home = ({ onOpen, onNavigate }) => (
  <main style={{ maxWidth: 960, margin: '0 auto', padding: '64px 32px 0' }}>
    <section style={{ marginBottom: 96 }}>
      <div className="eyebrow" style={{ marginBottom: 16, color: 'var(--muted)' }}>
        IT MANAGER · E-DA HOSPITAL · KAOHSIUNG
      </div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 56, lineHeight: 1.1,
                   fontWeight: 500, letterSpacing: '-0.015em', color: 'var(--ink)',
                   margin: 0, marginBottom: 24, maxWidth: 820, textWrap: 'balance' }}>
        在醫療、資安、雲端與 AI 的交會處，寫下一位資深 IT 主管的筆記。
      </h1>
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1.5,
                  color: 'var(--fg-2)', fontStyle: 'italic', maxWidth: 640, margin: 0, marginBottom: 32 }}>
        Twenty years in healthcare IT. Database, architecture, governance, and now — increasingly — AI.
        Writing about the things my peer CIOs wish they'd known earlier.
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn--primary" onClick={() => onNavigate('writing')}>閱讀文章</button>
        <button className="btn btn--ghost" onClick={() => onNavigate('about')}>關於 Slash</button>
      </div>
    </section>

    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                    marginBottom: 8, paddingBottom: 14, borderBottom: '2px solid var(--ink)' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 500,
                     color: 'var(--ink)', margin: 0, letterSpacing: '-0.005em' }}>最新文章</h2>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('writing'); }}
           style={{ fontFamily: 'var(--font-sans)', fontSize: 13,
                    color: 'var(--accent-ink)', textDecoration: 'underline' }}>
          所有文章 →
        </a>
      </div>
      {ESSAYS.slice(0, 3).map(e => <EssayCard key={e.id} essay={e} onOpen={onOpen} />)}
    </section>

    <SectionBreak />

    <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 48 }}>
      <div>
        <div className="eyebrow" style={{ marginBottom: 16 }}>Currently</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, lineHeight: 1.5,
                       color: 'var(--fg-2)' }}>
          規劃下一代 HIS 的微服務化架構 · 推動 Agentic AI 在 IT 營運的落地 ·
          讀《The Phoenix Project》第三次 · 在工作室磨一張胡桃木邊桌。
        </div>
      </div>
      <SubscribeBlock />
    </section>
  </main>
);

// ---------- Writing (index) ---------------------------------------------

const Writing = ({ onOpen }) => {
  const [tag, setTag] = React.useState('All');
  const filtered = tag === 'All' ? ESSAYS : ESSAYS.filter(e => e.tags.includes(tag));
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '64px 32px 0' }}>
      <div className="eyebrow" style={{ marginBottom: 14 }}>Writing · {ESSAYS.length} pieces</div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 48, fontWeight: 500,
                   color: 'var(--ink)', margin: 0, marginBottom: 24, letterSpacing: '-0.01em' }}>
        所有文章
      </h1>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
        {TAGS.map(t => (
          <span key={t} onClick={() => setTag(t)}
            style={{
              display: 'inline-flex', alignItems: 'center', height: 28, padding: '0 12px',
              fontFamily: 'var(--font-mono)', fontSize: 12,
              color: tag === t ? 'var(--paper)' : 'var(--muted)',
              background: tag === t ? 'var(--ink)' : 'transparent',
              border: `1px solid ${tag === t ? 'var(--ink)' : 'var(--rule)'}`,
              borderRadius: 2, cursor: 'pointer',
            }}>{t}</span>
        ))}
      </div>
      {filtered.map(e => <EssayCard key={e.id} essay={e} onOpen={onOpen} />)}
    </main>
  );
};

// ---------- Article -----------------------------------------------------

const Article = ({ essay = ESSAYS[0], onNavigate }) => (
  <main style={{ maxWidth: 640, margin: '0 auto', padding: '64px 32px 0' }}>
    <div className="eyebrow" style={{ marginBottom: 16,
        color: essay.category === 'Opinion' ? 'var(--accent-mark)' : 'var(--muted)' }}>
      {essay.category}
    </div>
    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 44, lineHeight: 1.15,
                 fontWeight: 500, letterSpacing: '-0.01em', color: 'var(--ink)',
                 margin: 0, marginBottom: 20, textWrap: 'balance' }}>
      {essay.title}
    </h1>
    <p style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1.45,
                color: 'var(--fg-2)', fontStyle: 'italic', margin: 0, marginBottom: 28 }}>
      {essay.dek}
    </p>
    <ArticleMeta author="Slash Lin" date={essay.date} readTime={essay.readTime} location="高雄" />

    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.7,
                  color: 'var(--ink)', marginTop: 48 }}>
      <p>2023 年秋天，我們把一個運行了十一年的 HIS 系統從自有機房搬上了公有雲。這不是一個關於雲端多好用的故事。這是一個關於治理、採購流程，以及中階主管如何在零停機承諾下睡著的故事。</p>
      <p>專案正式啟動前，我花了四個月在做一件事：說服採購。不是說服他們採購雲端，而是說服他們，<a href="#">三年期合約不等於三年期風險</a>。這件事後來被我寫成一份十二頁的內部備忘錄，在我們的採購委員會以十比一的票數通過。</p>

      <PullQuote attribution="—— 本文作者，在第七次 Cutover Rehearsal 之後">
        如果你的第一個問題是「雲端划不划算」，那你還沒開始談雲端。你在談的是你部門目前的治理能力，跟你想要的治理能力之間的差距。
      </PullQuote>

      <p>治理先於技術。這是我從這十八個月裡學到最昂貴的一件事。我們的遷移裡有 60% 的工時不是花在技術 —— 是在重寫 SOP、重談 SLA、重設資料分類。剩下那 40% 才是把 bits 從 A 移到 B 的工程。</p>
      <h2 style={{ marginTop: 40 }}>為什麼分兩階段</h2>
      <p>第一階段，非臨床系統（MIS、HR、簽核）先上 Azure。這批系統中斷兩小時沒人會死。我們用它來練 runbook、練 rollback、練凌晨三點叫人的流程。第二階段才碰 HIS，<code>zero downtime</code> 是採購合約裡明寫的字，我們花了九個月才真正準備好。</p>
      <p>剩下的，之後再寫。</p>
    </div>

    <div style={{ marginTop: 64, paddingTop: 24, borderTop: '1px solid var(--rule)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('writing'); }}
         style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--accent-ink)' }}>
        ← 所有文章
      </a>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--faint)' }}>
        ／
      </span>
    </div>

    <div style={{ marginTop: 48 }}>
      <SubscribeBlock />
    </div>
  </main>
);

// ---------- About -------------------------------------------------------

const TIMELINE = [
  { year: '2020—', title: 'IT Manager', org: '義大醫院 · E-DA Hospital',
    note: '由技術轉管理。帶領 MIS 與網路團隊，推動 IT 架構規劃、ISO 27001 符規、雲端導入、跨部門協作。' },
  { year: '2003–2020', title: '資深管理師 · Senior DBA / Systems',
    org: '義大醫院', note: '17 年 1 個月。Oracle / Informix / MSSQL 管理與調校、HA、備份、儲存、監控、BI、Azure 導入。' },
  { year: '1999–2001', title: '資訊管理碩士', org: '大學資管所' },
  { year: '1996–1999', title: '資訊管理學士', org: '大學資管系' },
];

const CERTS = [
  'ISO 27001 資訊安全管理系統主導稽核員',
  'Microsoft Azure Infrastructure — Implementing Solutions (AZ-305)',
  'Oracle 9i — Fundamentals I / II, Performance Tuning',
  'IBM Informix Performance Tuning',
  '衛生福利部資訊人員安全管理訓練',
];

const About = () => (
  <main style={{ maxWidth: 720, margin: '0 auto', padding: '64px 32px 0' }}>
    <div className="eyebrow" style={{ marginBottom: 14 }}>About</div>
    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 44, fontWeight: 500,
                 color: 'var(--ink)', margin: 0, marginBottom: 32, letterSpacing: '-0.01em' }}>
      Slash Lin · 林志聰
    </h1>
    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, lineHeight: 1.65,
                  color: 'var(--ink)' }}>
      <p>在醫療資訊領域服務超過二十年。職涯從資料庫管理開始，逐步走向核心系統的架構規劃與優化。早期專精 Oracle、Informix、Microsoft SQL Server；近年轉為 IT 管理者，負責架構規劃、資安治理、ISO 27001 符規、雲端導入與跨部門協作，並參與下一代 HIS 微服務化 / 平台化的長期規劃。</p>
      <p>我相信 IT 不只是維運系統，而是推動醫療數位轉型的戰略力量。工作之外，以木工自娛 —— 從設計到成品，讓我更重視「把抽象想法轉為具體產出」這件事。</p>
    </div>

    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginTop: 64,
                 paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>經歷</h2>
    <div>
      {TIMELINE.map((t, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr',
                              gap: 24, padding: '20px 0', borderBottom: '1px solid var(--rule)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--faint)', paddingTop: 4 }}>{t.year}</div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--ink)',
                          fontWeight: 500, marginBottom: 4 }}>{t.title}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--muted)',
                          marginBottom: 8 }}>{t.org}</div>
            {t.note && <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14,
                           color: 'var(--fg-2)', lineHeight: 1.6 }}>{t.note}</div>}
          </div>
        </div>
      ))}
    </div>

    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginTop: 64,
                 paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>認證</h2>
    <ul style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.8,
                 color: 'var(--fg-2)', paddingLeft: 20 }}>
      {CERTS.map((c, i) => <li key={i}>{c}</li>)}
    </ul>

    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginTop: 64,
                 paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>業外</h2>
    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, lineHeight: 1.6,
                  color: 'var(--fg-2)', fontStyle: 'italic' }}>
      木工。從設計、選料、到刨光上油，一張桌子做上六週。這個過程讓我更重視「把抽象想法轉為具體產出」這件事 —— 做資訊系統也是。
    </div>
  </main>
);

// ---------- Speaking ----------------------------------------------------

const TALKS = [
  { date: '2025.11', venue: '台灣醫務管理學會年會', title: '從 BSI 到 HICP：醫院資安治理的三個層級', type: 'Keynote' },
  { date: '2025.08', venue: 'HITCON CMT', title: '臨床系統上雲：一個 CIO 的 runbook', type: 'Talk' },
  { date: '2025.04', venue: 'AWS Summit Taipei — Healthcare Track', title: 'Cloud Adoption Under Clinical Pressure', type: 'Panel' },
];

const Speaking = () => (
  <main style={{ maxWidth: 720, margin: '0 auto', padding: '64px 32px 0' }}>
    <div className="eyebrow" style={{ marginBottom: 14 }}>Speaking</div>
    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 44, fontWeight: 500,
                 color: 'var(--ink)', margin: 0, marginBottom: 20, letterSpacing: '-0.01em' }}>
      演講與公開發表
    </h1>
    <p style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--muted)',
                maxWidth: 560, margin: 0, marginBottom: 32, lineHeight: 1.5, fontStyle: 'italic' }}>
      如需邀請演講或主持圓桌，請以 slash410@gmail.com 聯繫。主題優先考量醫療 IT、資安治理、雲端架構。
    </p>
    <div style={{ paddingTop: 16, borderTop: '2px solid var(--ink)' }}>
      {TALKS.map((t, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '100px 1fr 80px',
                              gap: 20, padding: '20px 0', borderBottom: '1px solid var(--rule)',
                              alignItems: 'baseline' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--faint)' }}>{t.date}</div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--ink)',
                          fontWeight: 500, marginBottom: 4, letterSpacing: '-0.005em' }}>{t.title}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--muted)' }}>{t.venue}</div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--faint)',
                        textAlign: 'right' }}>{t.type}</div>
        </div>
      ))}
    </div>
    <div style={{ marginTop: 24, fontFamily: 'var(--font-mono)', fontSize: 11,
                  color: 'var(--faint)' }}>
      * 以上為 UI kit 示意。實際演講清單待使用者提供。
    </div>
  </main>
);

// ---------- Contact -----------------------------------------------------

const Contact = () => (
  <main style={{ maxWidth: 560, margin: '0 auto', padding: '96px 32px 0' }}>
    <div className="eyebrow" style={{ marginBottom: 14 }}>Contact</div>
    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 40, fontWeight: 500,
                 color: 'var(--ink)', margin: 0, marginBottom: 32, letterSpacing: '-0.01em' }}>
      聯繫
    </h1>
    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, lineHeight: 1.65,
                  color: 'var(--ink)', marginBottom: 32 }}>
      歡迎來信。我會讀每一封，但回覆可能需要一兩週 —— 白天有醫院要顧。
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', rowGap: 16,
                  paddingTop: 20, borderTop: '1px solid var(--rule)',
                  fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-2)' }}>
      <span style={{ color: 'var(--muted)' }}>Email</span>
      <a href="mailto:slash410@gmail.com" style={{ color: 'var(--accent-ink)' }}>slash410@gmail.com</a>
      <span style={{ color: 'var(--muted)' }}>LinkedIn</span>
      <a href="#" style={{ color: 'var(--accent-ink)' }}>linkedin.com/in/slash-lin</a>
      <span style={{ color: 'var(--muted)' }}>Location</span>
      <span>Kaohsiung, Taiwan</span>
      <span style={{ color: 'var(--muted)' }}>PGP</span>
      <span style={{ color: 'var(--faint)' }}>on request</span>
    </div>
  </main>
);

Object.assign(window, { Home, Writing, Article, About, Speaking, Contact, ESSAYS });
