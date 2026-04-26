// Section components for botanica LP

const Header = () => (
  <header className="nav">
    <div className="nav-inner">
      <a href="#home" className="logo">
        <BotanicaLogo size={40} />
        <span className="logo-text">学習塾ボタニカ</span>
      </a>
      <nav className="nav-links">
        <a href="#home">ホーム</a>
        <a href="#service">サービス</a>
        <a href="#method">教育方針</a>
        <a href="#pricing">料金</a>
        <a href="#faq">FAQ</a>
        <a href="#contact" className="btn-pill">資料請求 <Icon.ChevronRight/></a>
      </nav>
    </div>
  </header>
);

const OrnTitle = ({children}) => (
  <div className="orn">
    <LeafSprig size={70} color="#7da086"/>
    <span className="orn-title">{children}</span>
    <span style={{transform:'scaleX(-1)',display:'inline-flex'}}><LeafSprig size={70} color="#7da086"/></span>
  </div>
);

const Hero = () => (
  <section className="hero" id="home">
    <div style={{position:'absolute',top:60,left:-30,opacity:.5}}><LeafSpray size={260} color="#88a890"/></div>
    <div style={{position:'absolute',top:280,right:0,opacity:.45}}><LeafSpray size={220} color="#88a890" flip={true}/></div>
    <div className="container">
      <div className="hero-grid">
        <div>
          <h1>
            どこにいても、<br/>
            <span className="accent">質の高い学びを。</span>
          </h1>
          <h2>児童養護施設に特化した<br/>完全個別オンライン塾。</h2>
          <p className="lead">
            学習習慣の定着から難関校受験まで。<br/>
            私たちは、子供たちの『自分で選ぶ未来』を<br/>支えます。
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="cta-primary"><Icon.Document/> 資料請求はこちら <Icon.ChevronRight/></a>
            <a href="#contact" className="cta-ghost"><Icon.Sprout/> 無料体験授業 <Icon.ChevronRight/></a>
          </div>
          <div className="hero-tags">
            <span><Icon.Shield size={16}/> 児童養護施設向け</span>
            <span><Icon.Person size={16}/> 完全個別</span>
            <span><Icon.Monitor size={16}/> オンライン対応</span>
          </div>
        </div>
        <div className="hero-photo">
          <img src="assets/hero-girl.jpg?v=2" alt="オンライン授業を受ける生徒" />
        </div>
      </div>
    </div>
  </section>
);

const Reasons = () => (
  <section className="reasons">
    <div className="container">
      <OrnTitle>ボタニカが選ばれる<span style={{fontFamily:'Cormorant Garamond, serif',fontStyle:'italic',padding:'0 6px',color:'var(--green)'}}>3</span>つの理由</OrnTitle>
      <div className="reasons-grid" style={{marginTop:30}}>
        {[
          {n:1, ico:<Icon.House size={64}/>, t:'施設特化', d:'児童養護施設の学習環境や支援現場を理解した設計。'},
          {n:2, ico:<Icon.Lamp size={64}/>, t:'リモート技術', d:'Zoom・iPad・書画カメラを活用し、離れていても手元まで丁寧に指導。'},
          {n:3, ico:<Icon.Chat size={64}/>, t:'対話重視', d:'答えを教えるだけでなく、気持ちや考えを引き出す個別対話を大切にします。'},
        ].map(r => (
          <div className="reason" key={r.n}>
            <div className="reason-num">{r.n}</div>
            <div className="reason-circle">{r.ico}</div>
            <div className="leaf-divider"><LeafSprig size={60}/></div>
            <h3>{r.t}</h3>
            <p>{r.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Issues = () => (
  <section className="issues">
    <div className="container">
      <OrnTitle>解決できる課題</OrnTitle>
      <div className="issues-grid" style={{marginTop:36}}>
        {[
          {ico:<Icon.Clipboard size={48}/>, t:'職員の負担軽減', d:'学習の伴走や接続準備もサポートし、現場の負担を減らします。'},
          {ico:<Icon.Chart size={48}/>, t:'学習意欲の向上', d:'一人ひとりの理解に寄り添い、小さな成功体験を積み重ねます。'},
        ].map((c,i)=>(
          <div className="issue-card" key={i}>
            <div className="issue-icon">{c.ico}</div>
            <div>
              <h4>{c.t}</h4>
              <p>{c.d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const NavyBand = ({children}) => (
  <div className="navy-band">
    <p>{children}</p>
  </div>
);

const Service = () => (
  <section className="service" id="service">
    <div style={{position:'absolute',top:120,left:-20,opacity:.4}}><LeafSpray size={220} color="#88a890"/></div>
    <div className="container">
      <div className="service-hero">
        <div>
          <span className="label-pill"><Icon.Sprout size={14}/> サービス内容</span>
          <h2>リアルに伝わる、<br/><span style={{color:'var(--green)'}}>オンライン個別指導。</span></h2>
          <p>Zoom・iPad・書画カメラを活用し、<br/>離れていても「手元まで見える」学習支援を実現します。</p>
        </div>
        <div className="service-photo"><img src="assets/service-hero.jpg?v=2" alt="オンライン授業の様子"/></div>
      </div>

      <OrnTitle>指導システム</OrnTitle>
      <div className="systems" style={{marginTop:30}}>
        {[
          {n:1, src:'assets/system-zoom.jpg?v=2', t:'Zoomで双方向指導', d:'表情や反応を見ながら、対話を大切に進めます。'},
          {n:2, src:'assets/system-ipad.jpg?v=2', t:'iPadでスムーズ受講', d:'タブレット活用で、場所を選ばず安定して学べます。'},
          {n:3, src:'assets/system-doc.jpg?v=2', t:'書画カメラで手元指導', d:'ノートや問題の途中式まで確認し、つまずきを見逃しません。'},
        ].map(s=>(
          <div className="system-card" key={s.n}>
            <div className="system-num">{s.n}</div>
            <h4>{s.t}</h4>
            <div className="photo"><img src={s.src} alt=""/></div>
            <p>{s.d}</p>
          </div>
        ))}
      </div>

      <div className="friendly">
        <div className="friendly-photo"><img src="assets/service-mid.jpg?v=2" alt="授業を受ける生徒"/></div>
        <div>
          <div style={{textAlign:'center',marginBottom:14}}><LeafSprig size={70}/></div>
          <h3 style={{textAlign:'center'}}>現場で使いやすい、わかりやすい仕組み</h3>
          <ul>
            <li><span style={{color:'var(--green)'}}><Icon.CheckCircle/></span> 接続方法を事前にご案内</li>
            <li><span style={{color:'var(--green)'}}><Icon.CheckCircle/></span> 必要機材の貸出にも対応</li>
            <li><span style={{color:'var(--green)'}}><Icon.CheckCircle/></span> 初回設定も丁寧にサポート</li>
          </ul>
        </div>
      </div>

      <OrnTitle>施設向け導入フロー</OrnTitle>
      <div className="flow">
        <div className="flow-grid">
          {[
            {n:1, ico:<Icon.Mail/>, t:'お問い合わせ・ご相談', d:'ご状況やご希望をお聞かせください。'},
            {n:2, ico:<Icon.ClipCheck/>, t:'環境確認・ご提案', d:'施設の環境を確認し、最適なプランをご提案します。'},
            {n:3, ico:<Icon.Devices/>, t:'機材準備・接続サポート', d:'機材の準備と接続設定をサポートします。'},
            {n:4, ico:<Icon.Chat size={28}/>, t:'授業スタート', d:'万全のサポートで、授業を開始します。'},
          ].map((f,i)=>(
            <div className="flow-step" key={f.n}>
              <div className="flow-num">{f.n}</div>
              <div className="ico">{f.ico}</div>
              <h5>{f.t}</h5>
              <p>{f.d}</p>
              {i<3 && <div className="flow-arrow"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>}
            </div>
          ))}
        </div>
      </div>

      <OrnTitle>導入後も安心</OrnTitle>
      <div className="reassure">
        {[
          {ico:<Icon.Headset/>, t:'操作フォロー', d:'困ったときはすぐにサポートします。'},
          {ico:<Icon.Chart size={28}/>, t:'学習進捗の共有', d:'定期的に学習状況を共有し、連携を深めます。'},
          {ico:<Icon.Chat size={28}/>, t:'継続相談', d:'運用に関するご相談を継続的に承ります。'},
        ].map((r,i)=>(
          <div className="reassure-card" key={i}>
            <div className="ico">{r.ico}</div>
            <h5>{r.t}</h5>
            <p>{r.d}</p>
          </div>
        ))}
      </div>

      <div style={{textAlign:'center',marginTop:50}}>
        <OrnTitle>1ボタンで資料請求できます</OrnTitle>
        <div style={{display:'flex',gap:14,justifyContent:'center',marginTop:24,flexWrap:'wrap'}}>
          <a href="#contact" className="cta-primary"><Icon.Document/> 資料請求はこちら <Icon.ChevronRight/></a>
          <a href="#contact" className="cta-ghost"><Icon.Sprout/> 無料体験授業 <Icon.ChevronRight/></a>
        </div>
      </div>
    </div>
  </section>
);

const Method = () => (
  <section className="method" id="method">
    <div style={{position:'absolute',top:200,left:-10,opacity:.4}}><LeafSpray size={220} color="#88a890"/></div>
    <div className="container">
      <div className="method-hero">
        <div>
          <span className="label-pill"><Icon.Sprout size={14}/> 教育方針・メソッド</span>
          <h2>学びは、<br/><span style={{color:'var(--green)'}}>未来の選択肢を広げる訓練。</span></h2>
          <p>ボタニカは、単に勉強を教える場ではありません。<br/>情報を集め、自分で考え、選び取る力を育てるための<br/>個別学習支援を行います。</p>
        </div>
        <div className="method-photo"><img src="assets/representative.jpg?v=2" alt="代表メッセージ"/></div>
      </div>

      <div className="quote-card">
        <div className="quote-badge">
          <div className="circle"><Icon.Sprout size={28}/></div>
          <span>代表メッセージ</span>
        </div>
        <div className="quote-text">大人が選択肢を提示し、<br/>子供が自ら決定する。</div>
        <div className="quote-body">私たちは、子供たちの主体性を尊重し、「自分で選ぶ未来」につながる学びを支えます。</div>
      </div>

      <OrnTitle>ボタニカの学習メソッド</OrnTitle>
      <div className="method-cards" style={{marginTop:30}}>
        {[
          {n:1, ico:<Icon.Chat size={56}/>, t:'対話で整理する', d:'問いかけを通じて、考えや気持ちを言葉にします。'},
          {n:2, ico:<Icon.Search size={52}/>, t:'情報を集める', d:'進路・学習・社会の情報を一緒に調べ、比較します。'},
          {n:3, ico:<Icon.Sign size={52}/>, t:'自分で選ぶ', d:'選択肢を見比べ、自分で決める経験を積み重ねます。'},
        ].map(m=>(
          <div className="method-card" key={m.n}>
            <div className="num">{m.n}</div>
            <div className="ico">{m.ico}</div>
            <h4>{m.t}</h4>
            <p>{m.d}</p>
          </div>
        ))}
      </div>

      <OrnTitle>単なる「勉強」ではなく</OrnTitle>
      <div className="plus" style={{marginTop:30}}>
        <div className="plus-card">
          <div className="ico"><Icon.Book/></div>
          <h4>知識の習得</h4>
          <p className="sub">学校内容の理解・受験対策・<br/>基礎定着</p>
          <p className="note">すべての土台となる大切な学びです。</p>
        </div>
        <div className="plus-sym">＋</div>
        <div className="plus-card accent">
          <div className="ico"><Icon.Brain/></div>
          <h4>情報収集と<br/>選択の訓練</h4>
          <p className="sub">比較する・考える・決める・伝える</p>
          <p className="note" style={{color:'var(--green-d)'}}>ボタニカが大切にする独自の価値です。</p>
        </div>
      </div>

      <OrnTitle>成長のイメージ</OrnTitle>
      <div className="growth">
        {[
          {n:1, ico:<Icon.Q/>, t:'わからない', d:'不安や疑問をそのままにせず、安心して向き合います。'},
          {n:2, ico:<Icon.Chat size={28}/>, t:'話せる', d:'自分の考えや気持ちを言葉にできるようサポートします。'},
          {n:3, ico:<Icon.Sign size={26}/>, t:'選べる', d:'情報をもとに、自分で選ぶ経験を積み重ねます。'},
          {n:4, ico:<Icon.Sprout size={26}/>, t:'前に進める', d:'自分の選択に自信を持ち、未来へ一歩を踏み出せるようになります。'},
        ].map(g=>(
          <div className="growth-step" key={g.n}>
            <div className="num">{g.n}</div>
            <div className="ico">{g.ico}</div>
            <h5>{g.t}</h5>
            <p>{g.d}</p>
          </div>
        ))}
      </div>

      <div className="closing-banner">
        <SmallLeafIcon color="#2f5d3f" size={22}/>
        一人ひとりの背景に寄り添いながら、学びと自立を支えます。
        <SmallLeafIcon color="#2f5d3f" size={22}/>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section className="pricing" id="pricing">
    <div className="container">
      <div style={{textAlign:'center'}}>
        <span className="label-pill"><Icon.Sprout size={14}/> 料金体系</span>
        <h2 className="section-title">わかりやすく、選びやすい料金設計。</h2>
        <p className="section-sub">施設向け・個人向けの両方に対応。<br/>目的や支援体制に合わせて選べる、明瞭なプランをご用意しています。</p>
      </div>
      <div className="pricing-grid">
        {[
          {ico:<Icon.House size={42}/>, t:'施設向けプラン', items:['1対1オンライン個別指導','導入サポート・機材相談込み','学習進捗共有あり','月額・回数はご相談に応じて設計'], price:'30,000', note:'※人数・回数に応じてお見積り'},
          {ico:<Icon.Person size={42}/>, t:'個人向けプラン', items:['小学生・中学生対象','完全個別授業','学習相談つき','オンライン受講対応'], price:'16,000', note:'※学年・回数により変動'},
        ].map((p,i)=>(
          <div className="price-card" key={i}>
            <div className="head">
              <div className="ico">{p.ico}</div>
              <h3>{p.t}</h3>
            </div>
            <div className="underline"></div>
            <ul className="price-list">
              {p.items.map((it,j)=>(
                <li key={j}><Icon.CheckCircle size={20}/>{it}</li>
              ))}
            </ul>
            <div className="price-row">
              <span className="price-tag">月額目安</span>
              <span className="price-num">{p.price}</span>
              <span className="price-yen">円〜</span>
              <span className="price-note">{p.note}</span>
            </div>
          </div>
        ))}
      </div>

      <OrnTitle>追加サポート</OrnTitle>
      <div className="addons" style={{marginTop:24}}>
        {[
          {ico:<Icon.Monitor size={20}/>, t:'無料体験授業', d:'実際の授業を体験いただけます。お気軽にお申し込みください。'},
          {ico:<Icon.Chat size={20}/>, t:'学習相談', d:'学習の悩みや進路について、専門スタッフが丁寧に対応します。'},
          {ico:<Icon.ClipCheck size={20}/>, t:'導入前ヒアリング', d:'施設の状況やご要望を伺い、最適なプランをご提案します。'},
        ].map((a,i)=>(
          <div className="addon-card" key={i}>
            <div className="head">
              <div className="ico">{a.ico}</div>
              <h5>{a.t}</h5>
            </div>
            <div className="underline"></div>
            <p>{a.d}</p>
          </div>
        ))}
      </div>

      <div className="clarity">
        <div style={{textAlign:'center',marginBottom:8}}><LeafSprig size={70}/></div>
        <h4>不透明さをなくすために</h4>
        <div className="clarity-grid">
          {[
            {ico:<Icon.Document size={20}/>, t:'事前に内容と費用を丁寧にご説明'},
            {ico:<Icon.Calc size={22}/>, t:'必要に応じて個別見積りをご案内'},
            {ico:<Icon.HandHeart size={22}/>, t:'無理な勧誘はありません'},
          ].map((c,i)=>(
            <div className="clarity-cell" key={i}>
              <div className="ico">{c.ico}</div>
              <p>{c.t}</p>
            </div>
          ))}
        </div>
      </div>

      <OrnTitle>よくあるご相談</OrnTitle>
      <div className="mini-qa" style={{marginTop:20}}>
        {[
          {q:'予算に合わせて調整できますか?', a:'はい、可能です。'},
          {q:'少人数から導入できますか?', a:'対応しています。'},
          {q:'まず相談だけでも大丈夫?', a:'もちろんです。'},
        ].map((qa,i)=>(
          <div className="item" key={i}>
            <div className="q"><span className="marker">Q</span><span>{qa.q}</span></div>
            <div className="a"><span className="marker">A</span><span>{qa.a}</span></div>
          </div>
        ))}
      </div>

      <div style={{textAlign:'center'}}>
        <h2 className="section-title" style={{fontSize:32}}>まずは資料をご覧ください</h2>
        <div style={{display:'flex',gap:14,justifyContent:'center',marginTop:18,flexWrap:'wrap'}}>
          <a href="#contact" className="cta-primary"><Icon.Document/> 資料請求はこちら <Icon.ChevronRight/></a>
          <a href="#contact" className="cta-ghost"><Icon.Sprout/> 無料体験授業 <Icon.ChevronRight/></a>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  const faqs = [
    {q:'ネット環境が不安です。', a:'事前に接続確認を行い、通信環境に応じた受講方法をご案内します。'},
    {q:'機材の操作が難しそうです。', a:'初回設定や操作方法を丁寧にサポートし、必要に応じて機材の貸出もご相談いただけます。'},
    {q:'不登校の生徒でも大丈夫ですか?', a:'はい。学習状況や気持ちに寄り添いながら、無理のないペースで個別に進めます。'},
    {q:'施設職員の負担は増えませんか?', a:'接続準備や進め方も含めてサポートし、現場で無理なく続けられる仕組みを整えています。'},
    {q:'まずは相談だけでも可能ですか?', a:'もちろん可能です。資料請求や無料体験授業から、お気軽にご相談ください。'},
  ];
  return (
    <section className="faq" id="faq">
      <div style={{position:'absolute',top:80,left:0,opacity:.4}}><LeafSpray size={220} color="#88a890"/></div>
      <div style={{position:'absolute',top:240,right:0,opacity:.35}}><LeafSpray size={220} color="#88a890" flip/></div>
      <div className="container">
        <div style={{textAlign:'center'}}>
          <span className="label-pill"><Icon.Sprout size={14}/> よくある質問</span>
          <h2 className="section-title">現場の不安に、丁寧にお応えします。</h2>
          <p className="section-sub">施設職員の方や生徒・保護者の皆さまから、よくいただくご質問をまとめました。</p>
        </div>
        <div className="faq-list">
          {faqs.map((f,i)=>(
            <div className={`faq-item ${open===i?'open':''}`} key={i}>
              <button className="faq-q" onClick={()=>setOpen(open===i?-1:i)}>
                <span className="faq-tag">Q{i+1}</span>
                <div className="faq-text">
                  <h4>{f.q}</h4>
                  <p className="preview">{f.a}</p>
                </div>
                <span className="faq-toggle"><Icon.Plus size={16}/></span>
              </button>
              <div className="faq-detail"><div className="faq-detail-inner">{f.a}</div></div>
            </div>
          ))}
        </div>

        <div className="two-col">
          <div className="panel">
            <div className="panel-title"><LeafSprig size={50}/><h4>こんな方におすすめ</h4><span style={{transform:'scaleX(-1)',display:'inline-flex'}}><LeafSprig size={50}/></span></div>
            <ul className="recommend-list">
              <li><div className="ico"><Icon.House size={26}/></div>施設での学習支援を充実させたい</li>
              <li><div className="ico"><Icon.Person size={26}/></div>子供の学習意欲を引き出したい</li>
              <li><div className="ico"><Icon.Shield size={26}/></div>安心して導入できる外部支援を探している</li>
            </ul>
          </div>
          <div className="panel">
            <div className="panel-title"><LeafSprig size={50}/><h4>導入・受講の声</h4><span style={{transform:'scaleX(-1)',display:'inline-flex'}}><LeafSprig size={50}/></span></div>
            <div className="voice">
              <div className="avatar"><Icon.PersonCircle/></div>
              <div>
                <div className="voice-bubble">説明がわかりやすく、現場でも導入しやすかったです。</div>
                <div className="voice-name">児童養護施設 職員様</div>
              </div>
            </div>
            <div className="voice">
              <div className="avatar"><Icon.PersonCircle/></div>
              <div>
                <div className="voice-bubble">一人で抱え込まずに学べるようになりました。</div>
                <div className="voice-name">中学生・受講生</div>
              </div>
            </div>
          </div>
        </div>

        <div className="closing" id="contact">
          <div style={{textAlign:'center',marginBottom:6,color:'#a3c9ad'}}><LeafSprig size={70} color="#a3c9ad"/></div>
          <h3>資料請求・無料体験授業 受付中</h3>
          <p className="meta">児童養護施設向け / 完全個別 / オンライン対応</p>
          <div className="closing-ctas">
            <a href="#" className="cta-primary"><Icon.Document/> 資料請求はこちら <Icon.ChevronRight/></a>
            <a href="#" className="cta-ghost"><Icon.Sprout/> 無料体験授業 <Icon.ChevronRight/></a>
          </div>
          <p style={{textAlign:'center',marginTop:22,color:'#a3c9ad',fontSize:13}}>1ボタンでお問い合わせフォームへ</p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="foot">
    <div className="logo-row">
      <BotanicaLogo size={42} color="#fff"/>
      <span className="logo-text">学習塾ボタニカ</span>
    </div>
    <p className="tag">どこにいても、質の高い学びを。</p>
    <p className="copy">© 2026 Botanica Online Academy. All rights reserved.</p>
  </footer>
);

window.Header = Header;
window.Hero = Hero;
window.Reasons = Reasons;
window.Issues = Issues;
window.NavyBand = NavyBand;
window.Service = Service;
window.Method = Method;
window.Pricing = Pricing;
window.FAQ = FAQ;
window.Footer = Footer;
