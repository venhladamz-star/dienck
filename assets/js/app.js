/* ============================================================
   APP LOGIC
   ============================================================ */
(function () {
  'use strict';

  /* ---------- data ---------- */
  const THEORY = window.THEORY || [];
  const QUIZ = window.QUIZ || [];              // 55 câu chính thức (đề cương) — giữ riêng
  const QUIZ_BANK = window.QUIZ_BANK || [];     // ngân hàng luyện thêm (cùng dạng câu hỏi)
  const ALL_QUIZ = QUIZ.concat(QUIZ_BANK);
  const EXERCISES = window.EXERCISES || [];
  const FORMULAS = window.FORMULAS || [];

  const TYPE_LABELS = {
    'khai-niem':'Khái niệm', 'phan-loai':'Phân loại', 'cau-tao':'Cấu tạo',
    'nguyen-ly':'Nguyên lý', 'cong-thuc':'Công thức', 'thong-so':'Thông số',
    'ung-dung':'Ứng dụng', 'so-sanh':'So sánh', 'tinh-huong':'Tình huống'
  };

  const CHAPTERS = [
    { id:'C0',  name:'Nền tảng khí cụ điện', short:'Nền tảng' },
    { id:'C1',  name:'Hồ quang điện',        short:'Hồ quang' },
    { id:'C2',  name:'Tiếp xúc điện',        short:'Tiếp xúc' },
    { id:'C3',  name:'Sự phát nóng',         short:'Phát nóng' },
    { id:'C4',  name:'Nam châm điện',        short:'Nam châm' },
    { id:'C5',  name:'Rơ le',                short:'Rơ le' },
    { id:'C6',  name:'Cảm biến',             short:'Cảm biến' },
    { id:'C7',  name:'Thiết bị phân phối',   short:'Phân phối' },
    { id:'C8',  name:'Thiết bị điều khiển',  short:'Điều khiển' },
    { id:'C9',  name:'Nguồn dự phòng',       short:'Dự phòng' },
    { id:'C10', name:'Thiết bị cao áp',      short:'Cao áp' }
  ];
  const CH = Object.fromEntries(CHAPTERS.map(c => [c.id, c]));

  // Video bài giảng: mỗi câu một file trong assets/video
  const VIDEO_IDS = Array.from({ length: 36 }, (_, i) => i + 1);
  const VIDEOS = Object.fromEntries(VIDEO_IDS.map(id => [id, {
    src: `assets/video/cau-${String(id).padStart(2, '0')}.mp4`,
    note: 'Video bao gồm toàn bộ nội dung của câu: từng mục, từng ý và phần ý chính.',
  }]));

  /* ---------- state ---------- */
  const KEY = 'tbd_ema3131_v1';
  const DEFAULT = { v:1, theme:'dark', learned:{}, book:{}, days:[], attempts:[], q:{}, videoOn:true, sidebar:'full' };
  let S = load();

  function load () {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...DEFAULT };
      const p = JSON.parse(raw);
      return { ...DEFAULT, ...p, learned:p.learned||{}, book:p.book||{}, q:p.q||{}, days:p.days||[], attempts:p.attempts||[] };
    } catch (e) { return { ...DEFAULT }; }
  }
  function save () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  const todayKey = () => new Date().toISOString().slice(0,10);
  function touchDay () {
    const d = todayKey();
    if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); save(); }
  }
  function streak () {
    if (!S.days.length) return 0;
    const set = new Set(S.days);
    let n = 0, cur = new Date();
    for (let i = 0; i < 400; i++) {
      const k = cur.toISOString().slice(0,10);
      if (!set.has(k)) {
        if (i === 0) { cur.setDate(cur.getDate()-1); continue; }
        break;
      }
      n++; cur.setDate(cur.getDate()-1);
    }
    return n;
  }

  function qStat (id) { return S.q[id] || { s:0, c:0 }; }
  function markAnswer (id, ok) {
    const st = qStat(id);
    st.s++; if (ok) st.c++;
    S.q[id] = st; save();
  }
  const quizAnswered = () => Object.values(S.q).reduce((a,x) => a + (x.s>0?1:0), 0);
  const quizCorrect  = () => Object.values(S.q).reduce((a,x) => a + (x.c||0), 0);
  const quizSeen     = () => Object.values(S.q).reduce((a,x) => a + (x.s||0), 0);
  const theoryDone   = () => THEORY.filter(t => S.learned[t.id]).length;

  /* ---------- helpers ---------- */
  const $  = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  const view = $('#view');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const noAccent = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
  const pct = (a,b) => b ? Math.round(a/b*100) : 0;
  const chColor = id => `var(--${id.toLowerCase()})`;

  function shuffle (arr) {
    const a = arr.slice();
    for (let i = a.length-1; i > 0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function toast (msg) {
    const w = $('#toastWrap');
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<svg class="ic"><use href="#i-check"/></svg><span>' + esc(msg) + '</span>';
    w.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; }, 1900);
    setTimeout(() => t.remove(), 2300);
  }

  /* ---------- theme ---------- */
  function applyTheme (t) {
    document.documentElement.setAttribute('data-theme', t);
    const use = $('#themeBtn use');
    if (use) use.setAttribute('href', t === 'dark' ? '#i-sun' : '#i-moon');
    S.theme = t; save();
  }

  /* ---------- sidebar rail ---------- */
  let autoRailDone = false;

  function applySidebar () {
    const hidden = S.sidebar === 'hidden' || S.sidebar === 'rail';
    $('#shell').classList.toggle('hide-side', hidden);
    const b = $('#collapseBtn');
    if (b) b.setAttribute('aria-pressed', String(hidden));
  }

  function toggleSidebar () {
    const hidden = S.sidebar === 'hidden' || S.sidebar === 'rail';
    S.sidebar = hidden ? 'full' : 'hidden';
    save(); applySidebar();
  }

  function autoRail () {
    if (autoRailDone) return;
    if (window.innerWidth >= 1400) return;
    if (S.sidebar === 'hidden' || S.sidebar === 'rail') { autoRailDone = true; return; }
    autoRailDone = true;
    S.sidebar = 'hidden'; save(); applySidebar();
  }

  /* ---------- scroll progress ---------- */
  function bindScroll () {
    const bar = $('#scrollProgress');
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY/h*100) : 0) + '%';
    }, { passive:true });
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  let route = 'home';
  let quizState = null;

  function go (hash) { location.hash = hash; }

  function parse () {
    const raw = (location.hash || '#/home').slice(2);
    const [path, ...rest] = raw.split('/');
    return { name: path || 'home', param: rest[0] ? decodeURIComponent(rest[0]) : null };
  }

  function render () {
    const { name, param } = parse();
    route = name;
    stopTimer();
    $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === name));

    const titles = { home:'Tổng quan', theory:'Lý thuyết', quiz:'Trắc nghiệm', exercises:'Bài tập', formulas:'Sổ tay công thức', progress:'Tiến độ học tập' };
    $('#crumb').innerHTML = '<b>' + (titles[name] || 'Tổng quan') + '</b>';

    switch (name) {
      case 'theory':    param ? renderTheoryDetail(param) : renderTheoryList(); break;
      case 'quiz':      renderQuiz(); break;
      case 'exercises': renderExercises(); break;
      case 'formulas':  renderFormulas(); break;
      case 'progress':  renderProgress(); break;
      default:          renderHome();
    }
    window.scrollTo({ top:0, behavior:'instant' in window ? 'instant' : 'auto' });
    updateSide();
    closeSidebar();
  }

  window.addEventListener('hashchange', render);

  /* ============================================================
     SIDEBAR / TOP
     ============================================================ */
  function updateSide () {
    $('#navTheory').textContent = theoryDone() + '/' + THEORY.length;
    const acc = quizSeen() ? pct(quizCorrect(), quizSeen()) : 0;
    $('#navQuiz').textContent = acc + '%';
    const st = streak();
    $('#streakText').textContent = 'Chuỗi ' + st + ' ngày';
    const done = overall();
    $('#sideBarFill').style.width = done + '%';
    $('#sideHint').textContent = done >= 80 ? 'Sắp sẵn sàng — ôn lại các câu đánh dấu và làm đề thử.'
      : done >= 40 ? 'Đà tốt. Ưu tiên phần còn trống trong bảng chương.'
      : 'Bắt đầu từ 5 câu lý thuyết, sau đó làm 10 câu trắc nghiệm.';
    $('#qCount').textContent = QUIZ.length + (QUIZ_BANK.length ? '+' + QUIZ_BANK.length : '');
  }

  function overall () {
    const t = pct(theoryDone(), THEORY.length);
    const q = quizSeen() ? pct(quizCorrect(), quizSeen()) : 0;
    return Math.round(t*0.5 + q*0.5);
  }

  function openSidebar () {
    $('#sidebar').classList.add('open');
    if (!$('.share-scrim')) {
      const s = document.createElement('div');
      s.className = 'share-scrim';
      s.onclick = closeSidebar;
      document.body.appendChild(s);
    }
  }
  function closeSidebar () {
    $('#sidebar').classList.remove('open');
    const s = $('.share-scrim'); if (s) s.remove();
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome () {
    const done = overall();
    const tDone = theoryDone(), tAll = THEORY.length;
    const acc = quizSeen() ? pct(quizCorrect(), quizSeen()) : 0;
    const st = streak();
    const answered = quizAnswered();

    const chapRows = CHAPTERS.map(c => {
      const ts = THEORY.filter(t => t.ch === c.id);
      const qs = ALL_QUIZ.filter(q => q.ch === c.id);
      const tl = ts.filter(t => S.learned[t.id]).length;
      const qc = qs.reduce((a,q) => a + qStat(q.id).c, 0);
      const qa = qs.reduce((a,q) => a + qStat(q.id).s, 0);
      const score = (tl + qc), total = (ts.length + (qa || qs.length));
      const p = total ? Math.round(score/total*100) : 0;
      return `<a class="chap-row" href="#/theory">
        <span class="chap-dot" style="background:${chColor(c.id)};color:#08110a">${c.id.replace('C','')}</span>
        <span class="chap-name">${c.name}<small>${ts.length} câu lý thuyết · ${qs.length} câu trắc nghiệm</small></span>
        <span class="chap-track"><i style="width:${p}%;background:${chColor(c.id)}"></i></span>
        <span class="chap-pct">${p}%</span>
      </a>`;
    }).join('');

    view.innerHTML = `
      <section class="hero">
        <div class="card hero-copy">
          <span class="eyebrow">EMA 3131 · Học kỳ 2024–2025</span>
          <h1 class="display">Ôn đúng chỗ,<br><em>nhớ đúng câu.</em></h1>
          <p class="lead">Bộ đáp án 36 câu lý thuyết, ${QUIZ.length} câu trắc nghiệm chính thức${QUIZ_BANK.length ? ' + ' + QUIZ_BANK.length + ' câu luyện thêm cùng dạng' : ''}, lời giải 4 bài tập tính toán và 2 mạch điều khiển.</p>
          <div class="hero-meta">
            <span class="tag lime">36 câu tự luận</span>
            <span class="tag">${QUIZ.length} câu chính thức</span>
            ${QUIZ_BANK.length ? `<span class="tag">${QUIZ_BANK.length} câu luyện thêm</span>` : ''}
            <span class="tag">9 bài tập</span>
            <span class="tag">Sổ tay công thức</span>
          </div>
          <div class="hero-cta">
            <button class="btn primary" data-go="#/quiz">Thi thử ngay <svg class="ic"><use href="#i-arrow"/></svg></button>
            <button class="btn ghost" data-go="#/theory">Xem lý thuyết</button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><b>${tDone}<span style="font-size:14px;color:var(--dim)">/${tAll}</span></b><span>Câu lý thuyết đã nắm</span></div>
            <div class="hero-stat"><b>${acc}<span style="font-size:14px;color:var(--dim)">%</span></b><span>Độ chính xác trắc nghiệm</span></div>
            <div class="hero-stat"><b>${st}</b><span>Ngày liên tiếp</span></div>
          </div>
        </div>

        <div class="card orb-card">
          <div class="ring" style="--p:${done}">
            <div class="ring-in"><b>${done}</b><i>%</i><small>Tổng tiến độ</small></div>
          </div>
          <div class="orb-legend">
            <span><i style="background:var(--lime)"></i>Lý thuyết ${pct(tDone,tAll)}%</span>
            <span><i style="background:var(--cyan)"></i>Trắc nghiệm ${acc}%</span>
          </div>
          <p style="font-size:11.5px;color:var(--dim);text-align:center;margin:0">${answered}/${ALL_QUIZ.length} câu trắc nghiệm đã làm ít nhất một lần</p>
        </div>
      </section>

      <div class="stats">
        <div class="stat">
          <div class="stat-top"><svg class="ic"><use href="#i-book"/></svg>Lý thuyết</div>
          <b>${tDone}<span>/${tAll}</span></b>
          <div class="stat-bar"><i style="width:${pct(tDone,tAll)}%"></i></div>
        </div>
        <div class="stat">
          <div class="stat-top"><svg class="ic"><use href="#i-quiz"/></svg>Đã làm</div>
          <b>${quizSeen()}<span>lượt</span></b>
          <div class="stat-bar"><i style="width:${pct(quizSeen(), ALL_QUIZ.length*2)}%"></i></div>
        </div>
        <div class="stat">
          <div class="stat-top"><svg class="ic"><use href="#i-check"/></svg>Trả lời đúng</div>
          <b>${quizCorrect()}<span>/${quizSeen()||0}</span></b>
          <div class="stat-bar"><i style="width:${quizSeen()?pct(quizCorrect(),quizSeen()):0}%"></i></div>
        </div>
        <div class="stat">
          <div class="stat-top"><svg class="ic"><use href="#i-flame"/></svg>Chuỗi ngày</div>
          <b>${st}<span>ngày</span></b>
          <div class="stat-bar"><i style="width:${Math.min(100, st/7*100)}%"></i></div>
        </div>
      </div>

      <div class="section-head">
        <div><h2>Ba cách ôn</h2><p>Chọn theo thời gian bạn có</p></div>
      </div>
      <div class="modes">
        <a class="card card-hover mode" href="#/theory">
          <span class="mode-icon"><svg class="ic"><use href="#i-book"/></svg></span>
          <h3>Đọc – hiểu – nhớ</h3>
          <p>36 câu tự luận có dàn ý, công thức và phần “ý chính” để học nhanh trước giờ thi.</p>
          <div class="mode-foot"><span>${tDone}/${tAll} câu đã nắm</span><svg class="ic"><use href="#i-arrow"/></svg></div>
        </a>
        <a class="card card-hover mode" href="#/quiz">
          <span class="mode-icon"><svg class="ic"><use href="#i-quiz"/></svg></span>
          <h3>Trắc nghiệm</h3>
          <p>Luyện theo chương hoặc thi thử toàn bộ. Mỗi câu đều có giải thích ngay sau khi chọn.</p>
          <div class="mode-foot"><span>${QUIZ.length} chính thức${QUIZ_BANK.length ? ' + ' + QUIZ_BANK.length + ' luyện thêm' : ''} · ${CHAPTERS.length} chương</span><svg class="ic"><use href="#i-arrow"/></svg></div>
        </a>
        <a class="card card-hover mode" href="#/exercises">
          <span class="mode-icon"><svg class="ic"><use href="#i-tools"/></svg></span>
          <h3>Bài tập</h3>
          <p>4 bài tính toán có lời giải từng bước và 2 mạch điều khiển kinh điển của môn.</p>
          <div class="mode-foot"><span>Dạng 1 &amp; dạng 2</span><svg class="ic"><use href="#i-arrow"/></svg></div>
        </a>
      </div>

      <div class="section-head">
        <div><h2>Tiến độ theo chương</h2><p>Tính cả câu lý thuyết đã nắm và câu trắc nghiệm đúng</p></div>
        <a class="chip" href="#/progress">Chi tiết <svg class="ic" style="width:14px;height:14px"><use href="#i-arrow"/></svg></a>
      </div>
      <div class="chap-list">${chapRows}</div>

      <div class="section-head"><div><h2>Trước khi vào phòng thi</h2><p>Ba điểm hay mất điểm nhất</p></div></div>
      <div class="modes">
        <div class="card pad"><h3 style="font-size:14px;margin-bottom:6px">Đọc kỹ đơn vị</h3><p style="font-size:12.6px;color:var(--muted);margin:0">R<sub>tx</sub> dùng Ω, công thức Maxwell trả về N còn dạng thực dụng trả về kg. Đổi đơn vị trước khi kết luận.</p></div>
        <div class="card pad"><h3 style="font-size:14px;margin-bottom:6px">Vẽ sơ đồ trước khi viết</h3><p style="font-size:12.6px;color:var(--muted);margin:0">Mạch sao/tam giác, đảo chiều, tuần tự: vẽ đủ contactor và khóa liên động rồi mới thuyết minh.</p></div>
        <div class="card pad"><h3 style="font-size:14px;margin-bottom:6px">Nêu ý chính trước</h3><p style="font-size:12.6px;color:var(--muted);margin:0">Mỗi câu tự luận mở đầu bằng 1 câu định nghĩa, sau đó mới liệt kê — thầy chấm theo ý, không theo độ dài.</p></div>
      </div>
    `;
  }

  /* ============================================================
     THEORY LIST
     ============================================================ */
  let tFilter = { q:'', ch:'all', only:false };

  function renderTheoryList () {
    const total = THEORY.length;
    const chips = [`<button class="chip ${tFilter.ch==='all'?'on':''}" data-ch="all">Tất cả <span class="n">${total}</span></button>`]
      .concat(CHAPTERS.map(c => {
        const n = THEORY.filter(t => t.ch === c.id).length;
        if (!n) return '';
        return `<button class="chip ${tFilter.ch===c.id?'on':''}" data-ch="${c.id}">${c.short} <span class="n">${n}</span></button>`;
      }).join(''));

    view.innerHTML = `
      <div class="toolbar">
        <div class="search-mini" style="width:300px;height:40px">
          <svg class="ic"><use href="#i-search"/></svg>
          <input id="tSearch" type="search" placeholder="Tìm theo tiêu đề, từ khoá…" value="${esc(tFilter.q)}" autocomplete="off" />
        </div>
        <button class="chip ${tFilter.only?'on':''}" id="onlyBtn">Chỉ câu chưa nắm</button>
        <span class="grow"></span>
        <span class="result-count" id="tCount"></span>
      </div>
      <div class="chips" style="margin-bottom:18px">${chips.join('')}</div>
      <div class="theory-grid" id="tList"></div>
    `;

    const paint = () => {
      const qn = noAccent(tFilter.q.trim());
      const list = THEORY.filter(t => {
        if (tFilter.ch !== 'all' && t.ch !== tFilter.ch) return false;
        if (tFilter.only && S.learned[t.id]) return false;
        if (!qn) return true;
        const hay = noAccent(t.title + ' ' + t.q + ' ' + t.tags.join(' ') + ' ' + CH[t.ch].name);
        return hay.includes(qn);
      });
      $('#tCount').textContent = list.length + ' câu';
      $('#tList').innerHTML = list.length ? list.map(t => `
        <article class="t-card" data-id="${t.id}">
          <div class="t-num">${String(t.id).padStart(2,'0')}</div>
          <div class="t-main">
            <h3>${t.title}</h3>
            <p>${t.q}</p>
          </div>
          <div class="t-side">
            <span class="tag" style="color:${chColor(t.ch)};border-color:${chColor(t.ch)}33">${CH[t.ch].short}</span>
            ${VIDEOS[t.id] ? '<span class="tag video">▶ Video</span>' : ''}
            <button class="bookmark ${S.book[t.id]?'on':''}" data-book="${t.id}" aria-label="Đánh dấu">
              <svg class="ic" style="width:17px;height:17px"><use href="#i-star"/></svg>
            </button>
            <span class="status-dot ${S.learned[t.id]?'done':''}" title="${S.learned[t.id]?'Đã nắm':'Chưa nắm'}"></span>
          </div>
        </article>`).join('')
        : `<div class="empty"><strong>Không có câu phù hợp</strong>Thử bỏ bộ lọc hoặc từ khoá khác.</div>`;
    };
    paint();

    $('#tSearch').addEventListener('input', e => { tFilter.q = e.target.value; paint(); });
    $$('.chip[data-ch]').forEach(b => b.onclick = () => {
      tFilter.ch = b.dataset.ch;
      $$('.chip[data-ch]').forEach(x => x.classList.toggle('on', x === b));
      paint();
    });
    $('#onlyBtn').onclick = () => {
      tFilter.only = !tFilter.only;
      $('#onlyBtn').classList.toggle('on', tFilter.only);
      paint();
    };
    $('#tList').addEventListener('click', e => {
      const bm = e.target.closest('[data-book]');
      if (bm) {
        e.stopPropagation();
        const id = bm.dataset.book;
        S.book[id] = !S.book[id]; save();
        bm.classList.toggle('on', !!S.book[id]);
        toast(S.book[id] ? 'Đã đánh dấu câu ' + id : 'Bỏ đánh dấu');
        return;
      }
      const card = e.target.closest('[data-id]');
      if (card) go('#/theory/' + card.dataset.id);
    });
  }

  function renderTheoryDetail (id) {
    const idx = THEORY.findIndex(t => String(t.id) === String(id));
    if (idx < 0) { go('#/theory'); return; }
    const t = THEORY[idx];
    const prev = THEORY[idx-1], next = THEORY[idx+1];
    const done = !!S.learned[t.id];

    const vid = VIDEOS[t.id];
    view.innerHTML = `
      <div class="read-layout ${vid ? 'split' : 'single'}" id="readLayout">
        <div class="read-main">
          <div class="read-top">
            <a class="btn sm ghost" href="#/theory"><svg class="ic"><use href="#i-left"/></svg> Danh sách</a>
            <span class="tag" style="color:${chColor(t.ch)};border-color:${chColor(t.ch)}44">${CH[t.ch].name}</span>
            ${vid ? `<button class="chip video-chip" id="videoChip"><span class="vdot"></span> Video bài giảng</button>` : ''}
          </div>

          <header class="read-head">
            <span class="eyebrow">Câu ${t.id} / ${THEORY.length}</span>
            <h1>${t.title}</h1>
            <p class="qline">${t.q}</p>
            <div class="read-meta">
              ${t.tags.map(x => `<span class="tag">${x}</span>`).join('')}
            </div>
          </header>

          <article class="prose">${t.html}</article>

          <div class="keybox">
            <h4>Ý chính cần nhớ</h4>
            <ul>${t.key.map(k => `<li>${k}</li>`).join('')}</ul>
          </div>

          <div class="read-actions">
            <button class="btn sm done-btn ${done?'on':''}" id="doneBtn">
              <svg class="ic" style="width:16px;height:16px"><use href="#i-check"/></svg>
              ${done ? 'Đã nắm' : 'Đánh dấu đã nắm'}
            </button>
            <button class="btn sm ghost ${S.book[t.id]?'':''}" id="bookBtn">
              <svg class="ic" style="width:16px;height:16px;color:${S.book[t.id]?'var(--amber)':'currentColor'}"><use href="#i-star"/></svg>
              ${S.book[t.id] ? 'Bỏ đánh dấu' : 'Đánh dấu'}
            </button>
            <button class="btn sm ghost" id="printBtn">In / PDF</button>
          </div>

          <nav class="read-nav">
            ${prev ? `<a class="btn ghost" href="#/theory/${prev.id}"><svg class="ic"><use href="#i-left"/></svg> Câu ${prev.id}: ${prev.title}</a>` : '<span></span>'}
            ${next ? `<a class="btn primary" href="#/theory/${next.id}">Câu ${next.id}: ${next.title} <svg class="ic"><use href="#i-arrow"/></svg></a>` : '<span></span>'}
          </nav>
        </div>

        ${vid ? `
        <aside class="video-dock" id="videoDock">
          <div class="video-head"><span class="vdot"></span> VIDEO BÀI GIẢNG <span class="vtag">HD · 1080p</span></div>
          <video id="theoryVideo" controls playsinline preload="metadata" src="${vid.src}"></video>
          <div class="video-meta">
            <b>Câu ${t.id} · ${t.title}</b>
            <p>${vid.note}</p>
          </div>
          <div class="video-foot">
            <button class="chip" id="videoHide">Thu gọn</button>
            <a class="chip" href="${vid.src}" target="_blank" rel="noopener">Mở tab riêng</a>
          </div>
          <div class="video-error" id="videoError" hidden>
            Chưa tìm thấy tệp video. Render bằng <code>python -X utf8 -B make.py ${t.id}</code>.
          </div>
        </aside>` : ''}
      </div>
    `;

    if (vid) {
      const layout = $('#readLayout');
      const chip = $('#videoChip');
      const video = $('#theoryVideo');

      const applySplit = (on) => {
        layout.classList.toggle('split', on);
        layout.classList.toggle('single', !on);
        S.videoOn = on; save();
        chip.classList.toggle('on', on);
        chip.innerHTML = `<span class="vdot"></span> ${on ? 'Đang bật video' : 'Video bài giảng'}`;
        if (!on && video && !video.paused) video.pause();
        if (on) autoRail();
      };
      applySplit(S.videoOn !== false);

      chip.onclick = () => applySplit(!layout.classList.contains('split'));
      const hide = $('#videoHide');
      if (hide) hide.onclick = () => applySplit(false);

      if (video) {
        video.onerror = () => {
          video.style.display = 'none';
          const err = $('#videoError');
          if (err) err.hidden = false;
        };
      }
    }

    $('#doneBtn').onclick = () => {
      S.learned[t.id] = !S.learned[t.id];
      if (!S.learned[t.id]) delete S.learned[t.id];
      save(); updateSide();
      $('#doneBtn').classList.toggle('on', !!S.learned[t.id]);
      $('#doneBtn').innerHTML = `<svg class="ic" style="width:16px;height:16px"><use href="#i-check"/></svg>${S.learned[t.id] ? 'Đã nắm' : 'Đánh dấu đã nắm'}`;
      toast(S.learned[t.id] ? 'Đã đánh dấu nắm câu ' + t.id : 'Bỏ đánh dấu câu ' + t.id);
    };
    $('#bookBtn').onclick = () => {
      S.book[t.id] = !S.book[t.id]; save();
      $('#bookBtn').innerHTML = `<svg class="ic" style="width:16px;height:16px;color:${S.book[t.id]?'var(--amber)':'currentColor'}"><use href="#i-star"/></svg>${S.book[t.id] ? 'Bỏ đánh dấu' : 'Đánh dấu'}`;
    };
    $('#printBtn').onclick = () => window.print();
  }

  /* ============================================================
     QUIZ
     ============================================================ */
  let qSetup = { ch:new Set(), count:20, instant:true, shuffle:true };
  let qBank = 'official'; // 'official' = 55 câu đề cương | 'extra' = ngân hàng luyện thêm
  const bankList = () => qBank === 'extra' ? QUIZ_BANK : QUIZ;
  const bankName = b => b === 'extra' ? 'Luyện thêm' : 'Đề cương';
  function bankStats (pool) {
    let seen = 0, correct = 0;
    pool.forEach(q => { const st = qStat(q.id); seen += st.s || 0; correct += st.c || 0; });
    return { seen, correct, acc: seen ? pct(correct, seen) : 0 };
  }

  function renderQuiz () {
    if (quizState && quizState.phase === 'run') { renderQuizRun(); return; }
    if (quizState && quizState.phase === 'result') { renderQuizResult(); return; }

    const pool = bankList();
    const stBank = bankStats(pool);
    const chaptersWithCount = CHAPTERS.map(c => ({ c, n:pool.filter(q => q.ch === c.id).length })).filter(x => x.n);
    const countChoices = pool.length > 60 ? [10,20,30,50,80,100] : [10,20,30,50];
    if (qSetup.count !== 0 && !countChoices.includes(qSetup.count)) qSetup.count = 20;

    view.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div><h2 style="font-size:22px">Trắc nghiệm</h2><p>Hai ngân hàng tách riêng: 55 câu chính thức và bộ luyện thêm cùng dạng</p></div>
        <span class="tag lime">${bankName(qBank)} · ${pool.length} câu</span>
      </div>

      <div class="setup-grid">
        <div class="card pad">
          <div class="setup-block">
            <h4>1 · Ngân hàng câu hỏi</h4>
            <div class="seg" id="qBankTabs">
              <button data-bank="official" class="${qBank==='official'?'on':''}">Đề cương · ${QUIZ.length} câu chính thức</button>
              <button data-bank="extra" class="${qBank==='extra'?'on':''}">Luyện thêm · ${QUIZ_BANK.length} câu cùng dạng</button>
            </div>
            <p style="font-size:11.5px;color:var(--dim);margin:9px 0 0;line-height:1.55">Ngân hàng <b>Đề cương</b> giữ nguyên 55 câu gốc. Ngân hàng <b>Luyện thêm</b> gồm các câu cùng kiểu (khái niệm, phân loại, cấu tạo, nguyên lý, công thức, thông số, so sánh, ứng dụng) trải đủ 11 chương, đã đối chiếu bài giảng.</p>
          </div>

          <div class="setup-block">
            <h4>2 · Chọn chương</h4>
            <div class="chips" id="qChaps">
              <button class="chip on" data-qch="all">Tất cả <span class="n">${pool.length}</span></button>
              ${chaptersWithCount.map(({c,n}) => `<button class="chip" data-qch="${c.id}">${c.short} <span class="n">${n}</span></button>`).join('')}
            </div>
          </div>

          <div class="setup-block">
            <h4>3 · Số câu</h4>
            <div class="seg" id="qCountSeg">
              ${countChoices.map(n => `<button data-n="${n}" class="${n===qSetup.count?'on':''}">${n} câu</button>`).join('')}
              <button data-n="0" class="${qSetup.count===0?'on':''}">Tất cả</button>
            </div>
          </div>

          <div class="setup-block">
            <h4>4 · Chế độ</h4>
            <div class="seg" id="qMode">
              <button data-mode="practice" class="on">Luyện tập · hiện đáp án ngay</button>
              <button data-mode="exam">Thi thử · chỉ chấm cuối</button>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">
            <button class="btn primary" id="startQuiz">Bắt đầu <svg class="ic"><use href="#i-arrow"/></svg></button>
            <button class="btn ghost" id="reviewWrong">Làm lại câu đã sai</button>
          </div>
        </div>

        <aside class="card pad setup-summary">
          <h4 style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--dim);margin-bottom:12px">Tóm tắt</h4>
          <div class="summary-row"><span>Ngân hàng</span><b>${bankName(qBank)}</b></div>
          <div class="summary-row"><span>Phạm vi</span><b id="sumCh">Tất cả</b></div>
          <div class="summary-row"><span>Số câu</span><b id="sumN">20</b></div>
          <div class="summary-row"><span>Chế độ</span><b id="sumMode">Luyện tập</b></div>
          <div class="summary-row"><span>Độ chính xác ngân hàng này</span><b>${stBank.acc}%</b></div>
          <p style="font-size:11.5px;color:var(--dim);margin:14px 0 0;line-height:1.6">${qBank==='official' ? 'Đây là 55 câu chính thức trong đề cương, tách riêng để bạn luyện kỹ.' : 'Cùng dạng với đề cương nhưng trải rộng đủ 11 chương; dùng sau khi đã làm quen 55 câu chính thức.'}</p>
        </aside>
      </div>

      <div class="section-head"><div><h2>Ôn theo chương</h2><p>Chọn nhanh một chương của ngân hàng đang chọn</p></div></div>
      <div class="modes">
        ${chaptersWithCount.map(({c,n}) => {
          const qs = pool.filter(q => q.ch === c.id);
          const bs = bankStats(qs);
          return `
          <a class="card card-hover pad" href="#/quiz" data-quick="${c.id}" style="padding:16px 18px">
            <div style="display:flex;align-items:center;gap:9px;margin-bottom:4px">
              <span class="chap-dot" style="background:${chColor(c.id)};color:#08110a">${c.id.replace('C','')}</span>
              <h3 style="font-size:14px">${c.name}</h3>
            </div>
            <p style="font-size:12px;color:var(--dim);margin:0">${n} câu · ${bs.acc}% đúng</p>
          </a>`;
        }).join('')}
      </div>
    `;

    const refresh = () => {
      const pl = bankList();
      $('#sumCh').textContent = qSetup.ch.size ? Array.from(qSetup.ch).map(x => CH[x].short).join(', ') : 'Tất cả';
      const poolN = qSetup.ch.size ? pl.filter(q => qSetup.ch.has(q.ch)).length : pl.length;
      $('#sumN').textContent = qSetup.count === 0 ? poolN : Math.min(qSetup.count, poolN);
      $('#sumMode').textContent = qSetup.instant ? 'Luyện tập' : 'Thi thử';
    };
    refresh();

    $('#qBankTabs').addEventListener('click', e => {
      const b = e.target.closest('[data-bank]'); if (!b || b.dataset.bank === qBank) return;
      qBank = b.dataset.bank;
      qSetup.ch.clear();
      if (qSetup.count !== 0 && !(qBank === 'extra' ? [10,20,30,50,80,100] : [10,20,30,50]).includes(qSetup.count)) qSetup.count = 20;
      renderQuiz();
    });
    $('#qChaps').addEventListener('click', e => {
      const b = e.target.closest('[data-qch]'); if (!b) return;
      const v = b.dataset.qch;
      if (v === 'all') { qSetup.ch.clear(); }
      else {
        qSetup.ch.has(v) ? qSetup.ch.delete(v) : qSetup.ch.add(v);
        if (!qSetup.ch.size) qSetup.ch.clear();
      }
      $$('#qChaps .chip').forEach(x => {
        const id = x.dataset.qch;
        x.classList.toggle('on', id === 'all' ? qSetup.ch.size === 0 : qSetup.ch.has(id));
      });
      refresh();
    });
    $('#qCountSeg').addEventListener('click', e => {
      const b = e.target.closest('[data-n]'); if (!b) return;
      qSetup.count = +b.dataset.n;
      $$('#qCountSeg button').forEach(x => x.classList.toggle('on', x === b));
      refresh();
    });
    $('#qMode').addEventListener('click', e => {
      const b = e.target.closest('[data-mode]'); if (!b) return;
      qSetup.instant = b.dataset.mode === 'practice';
      $$('#qMode button').forEach(x => x.classList.toggle('on', x === b));
      refresh();
    });
    $('#startQuiz').onclick = () => startQuiz();
    $('#reviewWrong').onclick = () => {
      const wrong = bankList().filter(q => qStat(q.id).s > 0 && qStat(q.id).c < qStat(q.id).s).map(q => q.id);
      if (!wrong.length) { toast('Chưa có câu sai nào trong ngân hàng này — làm một đề trước nhé'); return; }
      startQuiz(wrong);
    };
    $$('[data-quick]').forEach(card => card.onclick = e => {
      e.preventDefault();
      qSetup.ch = new Set([card.dataset.quick]);
      qSetup.count = 0;
      startQuiz();
    });
  }

  function startQuiz (ids) {
    let pool, runBank = qBank;
    if (ids) {
      pool = ALL_QUIZ.filter(q => ids.includes(q.id));
      if (pool.length) runBank = QUIZ.some(q => q.id === pool[0].id) ? 'official' : 'extra';
    } else {
      pool = bankList().filter(q => (!qSetup.ch.size || qSetup.ch.has(q.ch)));
    }
    if (!pool.length) { toast('Không có câu nào trong phạm vi đã chọn'); return; }
    const list = qSetup.shuffle ? shuffle(pool) : pool;
    const take = ids ? list.length : (qSetup.count === 0 ? list.length : Math.min(qSetup.count, list.length));
    quizState = {
      phase:'run', bank:runBank, list:list.slice(0, take), idx:0, answers:new Array(take).fill(null),
      revealed:new Array(take).fill(false), instant:qSetup.instant, start:Date.now(), timer:null
    };
    stopTimer();
    quizState.timer = setInterval(tickTimer, 500);
    go('#/quiz');
    renderQuizRun();
  }

  function tickTimer () {
    const el = $('#qTimer'); if (!el || !quizState) return;
    const s = Math.floor((Date.now() - quizState.start)/1000);
    el.textContent = String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  }
  function stopTimer () { if (quizState && quizState.timer) { clearInterval(quizState.timer); quizState.timer = null; } }

  function renderQuizRun () {
    const st = quizState;
    const q = st.list[st.idx];
    const answered = st.revealed[st.idx];
    const chosen = st.answers[st.idx];
    const correct = st.answers.filter((a,i) => a !== null && a === st.list[i].a).length;
    const practice = st.instant;

    view.innerHTML = `
      <div class="quiz-top">
        <span class="q-index" id="qCounter" style="min-width:64px">${st.idx+1} / ${st.list.length}</span>
        <div class="quiz-progress"><i style="width:${(st.idx)/st.list.length*100}%"></i></div>
        <div class="quiz-meta">
          <span><svg class="ic" style="width:14px;height:14px;display:inline;vertical-align:-2px"><use href="#i-clock"/></svg> <b id="qTimer">00:00</b></span>
          <span>Đúng <b id="qScore">${practice?correct:'—'}</b></span>
        </div>
        <button class="chip" id="quitQuiz">Thoát</button>
      </div>

      <div class="q-card" id="qBody"></div>
    `;

    paintQuestion();

    $('#quitQuiz').onclick = () => {
      if (confirm('Thoát bài làm? Kết quả chưa hoàn thành sẽ không được lưu.')) {
        stopTimer(); quizState = null; go('#/quiz'); renderQuiz();
      }
    };
    if (!st.timer) st.timer = setInterval(tickTimer, 500);
    tickTimer();
  }

  function paintQuestion () {
    const st = quizState; if (!st) return;
    const q = st.list[st.idx];
    const chosen = st.answers[st.idx];
    const revealed = st.revealed[st.idx];
    const body = $('#qBody'); if (!body) return;

    const opts = q.opts.map((o,i) => {
      const isCorrect = i === q.a;
      const isChosen = chosen === i;
      let cls = 'opt';
      if (revealed) {
        if (isCorrect) cls += ' correct';
        else if (isChosen) cls += ' wrong';
        else cls += ' dim';
      } else if (isChosen) cls += ' chosen';
      return `<button class="${cls}" data-opt="${i}" ${revealed?'disabled':''}>
        <span class="letter">${'ABCD'[i]}</span>
        <span>${o}</span>
        <svg class="ic mark"><use href="#i-check"/></svg>
      </button>`;
    }).join('');

    body.innerHTML = `
      <div class="q-head">
        <span class="q-index">CÂU ${st.idx+1} · ${CH[q.ch].short.toUpperCase()} · ${q.src==='Đề cương'?'ĐỀ CƯƠNG':'LUYỆN THÊM'}${q.type && TYPE_LABELS[q.type] ? ' · ' + TYPE_LABELS[q.type].toUpperCase() : ''}</span>
        <span class="tag ${q.lvl===3?'amber':'lime'}">${q.lvl===3?'Khó':q.lvl===2?'Trung bình':'Cơ bản'}</span>
      </div>
      <h2 class="q-text">${q.q}</h2>
      ${q.img ? `<img class="q-img ${q.img.includes('nut-an')?'narrow':''}" src="${q.img}" alt="Hình minh hoạ câu hỏi" />` : ''}
      <div id="opts">${opts}</div>
      ${revealed ? renderExpl(q) : ''}
      <div class="quiz-foot">
        <span class="hintline">${revealed ? 'Nhấn Enter để sang câu tiếp' : (st.instant ? 'Chọn một đáp án — giải thích hiện ngay' : 'Có thể đổi đáp án trước khi sang câu sau')}</span>
        <div style="display:flex;gap:8px">
          ${st.idx > 0 && st.instant ? '<button class="btn sm ghost" id="prevQ">Quay lại</button>' : ''}
          <button class="btn sm primary" id="nextQ" ${(!revealed && st.instant) ? 'disabled' : ''}>
            ${st.idx === st.list.length-1 ? 'Xem kết quả' : 'Tiếp'} <svg class="ic" style="width:15px;height:15px"><use href="#i-arrow"/></svg>
          </button>
        </div>
      </div>
    `;

    $$('#opts .opt').forEach(b => b.onclick = () => choose(+b.dataset.opt));
    const nx = $('#nextQ'); if (nx) nx.onclick = nextQ;
    const pv = $('#prevQ'); if (pv) pv.onclick = () => { st.idx--; paintQuestion(); };
    const bar = $('.quiz-progress i');
    if (bar) bar.style.width = ((st.idx + (revealed?1:0))/st.list.length*100) + '%';
    const ctr = $('#qCounter');
    if (ctr) ctr.textContent = (st.idx+1) + ' / ' + st.list.length;
    const sc = $('#qScore');
    if (sc) sc.textContent = st.instant
      ? st.list.reduce((a,q,i) => a + (st.answers[i] === q.a ? 1 : 0), 0)
      : '—';
  }

  function renderExpl (q) {
    return `<div class="expl">
      <div class="expl-head"><svg class="ic" style="width:14px;height:14px"><use href="#i-check"/></svg>Giải thích</div>
      <p>${q.ex}</p>
      ${q.note ? `<div class="note"><b>Lưu ý:</b> ${q.note}</div>` : ''}
    </div>`;
  }

  function choose (i) {
    const st = quizState; if (!st) return;
    if (st.revealed[st.idx]) return;
    st.answers[st.idx] = i;
    if (st.instant) {
      st.revealed[st.idx] = true;
      markAnswer(st.list[st.idx].id, i === st.list[st.idx].a);
      paintQuestion();
      updateSide();
    } else {
      const opts = $$('#opts .opt');
      opts.forEach((b, k) => {
        b.classList.toggle('chosen', k === i);
        const mk = b.querySelector('.mark');
        if (mk) mk.style.color = k === i ? 'var(--lime)' : 'transparent';
      });
    }
  }

  function nextQ () {
    const st = quizState; if (!st) return;
    const q = st.list[st.idx];
    if (!st.instant && st.answers[st.idx] === null) { toast('Chưa chọn đáp án'); return; }
    if (!st.instant) {
      markAnswer(q.id, st.answers[st.idx] === q.a);
      st.revealed[st.idx] = true;
    }
    if (st.idx < st.list.length - 1) { st.idx++; paintQuestion(); }
    else finishQuiz();
  }

  function finishQuiz () {
    const st = quizState; if (!st) return;
    stopTimer();
    const total = st.list.length;
    const correct = st.list.reduce((a,q,i) => a + (st.answers[i] === q.a ? 1 : 0), 0);
    const byCh = {};
    st.list.forEach((q,i) => {
      byCh[q.ch] = byCh[q.ch] || { t:0, c:0 };
      byCh[q.ch].t++;
      if (st.answers[i] === q.a) byCh[q.ch].c++;
    });
    st.phase = 'result';
    st.result = { total, correct, byCh, dur: Math.floor((Date.now()-st.start)/1000) };
    S.attempts.push({ d: new Date().toISOString(), total, correct, mode: st.instant ? 'practice' : 'exam', bank: st.bank || 'official' });
    S.attempts = S.attempts.slice(-40);
    save(); updateSide();
    renderQuizResult();
  }

  function renderQuizResult () {
    const st = quizState; if (!st || !st.result) { go('#/quiz'); return; }
    const r = st.result;
    const p = pct(r.correct, r.total);
    const wrong = st.list.map((q,i) => ({ q, a: st.answers[i] })).filter(x => x.a !== x.q.a);
    const grade = p >= 90 ? 'Xuất sắc' : p >= 75 ? 'Tốt' : p >= 50 ? 'Trung bình' : 'Cần ôn lại';
    const color = p >= 75 ? 'var(--green)' : p >= 50 ? 'var(--amber)' : 'var(--rose)';

    view.innerHTML = `
      <div class="card result-hero">
        <div class="result-score">
          <div class="ring" style="--p:${p};--size:132px">
            <div class="ring-in"><b>${p}</b><i>%</i><small>${grade}</small></div>
          </div>
          <span class="tag" style="color:${color};border-color:${color}55">${r.correct}/${r.total} câu đúng</span>
        </div>
        <div>
          <span class="eyebrow">Kết quả</span>
          <h1 class="display" style="font-size:30px;margin:8px 0 6px">${p>=75?'Giữ phong độ này.':'Còn ' + (r.total-r.correct) + ' câu cần xem lại.'}</h1>
          <p class="lead" style="font-size:13.5px">Thời gian ${Math.floor(r.dur/60)} phút ${r.dur%60} giây · ${st.instant?'Luyện tập':'Thi thử'} · ${st.bank==='extra'?'Ngân hàng luyện thêm':'55 câu đề cương'}</p>
          <div class="chips" style="margin-top:12px">
            ${Object.entries(r.byCh).map(([ch,v]) => `<span class="tag">${CH[ch].short}: ${v.c}/${v.t}</span>`).join('')}
          </div>
          <div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:18px">
            <button class="btn primary" id="againBtn">Làm lại <svg class="ic"><use href="#i-refresh"/></svg></button>
            ${wrong.length ? '<button class="btn ghost" id="redoWrong">Làm lại câu sai ('+wrong.length+')</button>' : ''}
            <a class="btn ghost" href="#/theory">Xem lý thuyết</a>
          </div>
        </div>
      </div>

      ${wrong.length ? `
      <div class="section-head"><div><h2>Câu cần xem lại</h2><p>${wrong.length} câu · đọc giải thích rồi làm lại</p></div></div>
      <div class="result-list">
        ${wrong.map(({q,a}) => `
          <div class="r-item">
            <div class="rq">${q.q}</div>
            <div class="ra">Bạn chọn: <span style="color:var(--rose)">${a===null?'không trả lời':'ABCD'[a]+'. '+q.opts[a]}</span> · Đáp án: <b>${'ABCD'[q.a]}. ${q.opts[q.a]}</b></div>
            <div class="rx">${q.ex}</div>
          </div>`).join('')}
      </div>` : `<div class="card pad" style="margin-top:18px;text-align:center"><h3 style="font-size:16px">Không có câu sai 🎯</h3><p style="font-size:12.8px;color:var(--muted);margin:6px 0 0">Thử tăng số câu hoặc chọn chương khó hơn để kiểm tra lại.</p></div>`}
    `;

    $('#againBtn').onclick = () => { if (st.bank) qBank = st.bank; quizState = null; renderQuiz(); };
    const rw = $('#redoWrong');
    if (rw) rw.onclick = () => {
      const ids = wrong.map(x => x.q.id);
      quizState = null;
      startQuiz(ids);
    };
  }

  /* ============================================================
     EXERCISES
     ============================================================ */
  let exGroup = 'D1';

  function renderExercises () {
    const list = EXERCISES.filter(e => e.group === exGroup);
    view.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div><h2 style="font-size:22px">Bài tập</h2><p>Lời giải từng bước, có công thức và lưu ý chấm điểm</p></div>
        <span class="tag lime">${EXERCISES.length} bài</span>
      </div>
      <div class="ex-tabs">
        <button class="chip ${exGroup==='D1'?'on':''}" data-ex="D1">Dạng 1 · Tính toán</button>
        <button class="chip ${exGroup==='D2'?'on':''}" data-ex="D2">Dạng 2 · Mạch điều khiển</button>
      </div>
      <div id="exList"></div>
    `;
    paintEx(list);
    $$('.chip[data-ex]').forEach(b => b.onclick = () => {
      exGroup = b.dataset.ex;
      $$('.chip[data-ex]').forEach(x => x.classList.toggle('on', x === b));
      paintEx(EXERCISES.filter(e => e.group === exGroup));
    });
  }

  function paintEx (list) {
    $('#exList').innerHTML = list.map(e => `
      <article class="ex-card">
        <div class="ex-head">
          <span class="tag amber">${e.tag}</span>
          <h3>${e.title}</h3>
        </div>
        <div class="ex-q">${e.q}</div>
        ${e.intro || ''}
        <div class="acc">
          ${e.steps.map((s,i) => `
            <div class="acc-item">
              <button class="acc-btn" aria-expanded="${i===0?'true':'false'}">
                <span class="idx">${String(i+1).padStart(2,'0')}</span>
                <span>${s.h}</span>
                <svg class="ic chev" style="width:16px;height:16px"><use href="#i-arrow"/></svg>
              </button>
              <div class="acc-panel" style="display:${i===0?'block':'none'}">${s.html}</div>
            </div>`).join('')}
        </div>
        <div class="ex-result"><b>Kết luận:</b> ${e.result}</div>
        ${e.tips && e.tips.length ? `<div class="tips">${e.tips.map(t => `<div class="tip">${t}</div>`).join('')}</div>` : ''}
      </article>`).join('');

    $$('.acc-btn').forEach(btn => btn.onclick = () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      const panel = btn.nextElementSibling;
      panel.style.display = open ? 'none' : 'block';
    });
  }

  /* ============================================================
     FORMULAS
     ============================================================ */
  function renderFormulas () {
    view.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div><h2 style="font-size:22px">Sổ tay công thức</h2><p>Toàn bộ công thức cần cho đề thi, gom theo nhóm</p></div>
        <button class="btn sm ghost" onclick="window.print()">In / PDF</button>
      </div>
      <div class="f-grid">
        ${FORMULAS.map(g => `
          <section class="f-group">
            <h3><svg class="ic"><use href="#i-formula"/></svg>${g.group}</h3>
            ${g.items.map(it => `
              <div class="f-item">
                <div class="f-name">${it.name}</div>
                <div class="f-body">${it.f}</div>
                <div class="f-note">${it.note}</div>
              </div>`).join('')}
          </section>`).join('')}
      </div>
    `;
  }

  /* ============================================================
     PROGRESS
     ============================================================ */
  function renderProgress () {
    const tDone = theoryDone(), tAll = THEORY.length;
    const seen = quizSeen(), corr = quizCorrect();
    const acc = seen ? pct(corr, seen) : 0;
    const attempts = S.attempts.slice().reverse().slice(0, 8);
    const best = S.attempts.reduce((a,x) => Math.max(a, pct(x.correct, x.total)), 0);

    const rows = CHAPTERS.map(c => {
      const ts = THEORY.filter(t => t.ch === c.id);
      const qs = ALL_QUIZ.filter(q => q.ch === c.id);
      const tl = ts.filter(t => S.learned[t.id]).length;
      const qa = qs.reduce((a,q) => a + qStat(q.id).s, 0);
      const qc = qs.reduce((a,q) => a + qStat(q.id).c, 0);
      const p = ts.length ? Math.round(((tl/ts.length) + (qa?qc/qa:0))/2*100) : (qa?pct(qc,qa):0);
      return `<div class="hist-row" style="grid-template-columns:150px 1fr 92px">
        <span style="color:${chColor(c.id)};font-weight:600">${c.short}</span>
        <span class="bar"><i style="width:${p}%;background:${chColor(c.id)}"></i></span>
        <span style="text-align:right">${tl}/${ts.length} · ${qa?pct(qc,qa):0}%</span>
      </div>`;
    }).join('');

    view.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div><h2 style="font-size:22px">Tiến độ học tập</h2><p>Lưu tự động trên trình duyệt này</p></div>
      </div>

      <div class="p-grid">
        <div class="p-card"><div class="lbl">Lý thuyết đã nắm</div><b>${tDone}<span style="font-size:14px;color:var(--dim)">/${tAll}</span></b></div>
        <div class="p-card"><div class="lbl">Độ chính xác</div><b>${acc}<span style="font-size:14px;color:var(--dim)">%</span></b></div>
        <div class="p-card"><div class="lbl">Điểm thử cao nhất</div><b>${best}<span style="font-size:14px;color:var(--dim)">%</span></b></div>
      </div>

      <div class="section-head"><div><h2>Mức độ nắm theo chương</h2><p>Trái: lý thuyết đã đánh dấu · Phải: tỉ lệ đúng trắc nghiệm</p></div></div>
      <div class="card pad hist">${rows}</div>

      <div class="section-head"><div><h2>Lịch sử làm bài</h2><p>${S.attempts.length} lượt</p></div></div>
      ${attempts.length ? `<div class="card pad hist">
        ${attempts.map(a => {
          const p = pct(a.correct, a.total);
          const d = new Date(a.d);
          const ds = d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
          const bk = a.bank === 'extra' ? ' · Luyện thêm' : (a.bank === 'official' ? ' · Đề cương' : '');
          return `<div class="hist-row" style="grid-template-columns:190px 1fr 112px">
            <span>${ds}${bk}</span>
            <span class="bar"><i style="width:${p}%"></i></span>
            <span style="text-align:right">${a.correct}/${a.total} · ${p}%</span>
          </div>`;
        }).join('')}
      </div>` : `<div class="empty"><strong>Chưa có lượt làm bài nào</strong>Bắt đầu một đề 20 câu để ghi lại tiến độ.</div>`}

      <div class="danger-zone">
        <p><b style="color:var(--rose)">Xoá toàn bộ tiến độ</b> — đánh dấu, lịch sử, thống kê câu hỏi. Không thể hoàn tác.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn sm ghost" id="exportBtn">Xuất tiến độ</button>
          <button class="btn sm ghost" id="importBtn">Nhập tiến độ</button>
          <button class="btn sm danger" id="resetAll">Xoá tiến độ</button>
        </div>
        <input type="file" id="importFile" accept="application/json,.json" hidden />
      </div>
    `;

    $('#exportBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type:'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tien-do-thiet-bi-dien.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast('Đã xuất tệp tiến độ');
    };
    $('#importBtn').onclick = () => $('#importFile').click();
    $('#importFile').onchange = e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result);
          S = { ...DEFAULT, ...data, learned:data.learned||{}, book:data.book||{}, q:data.q||{}, days:data.days||[], attempts:data.attempts||[] };
          save(); toast('Đã nhập tiến độ'); render();
        } catch (err) { toast('Tệp không hợp lệ'); }
      };
      rd.readAsText(f);
      e.target.value = '';
    };

    $('#resetAll').onclick = () => {
      if (!confirm('Xoá toàn bộ tiến độ học tập?')) return;
      S = { ...DEFAULT, theme:S.theme, days:[] };
      save(); toast('Đã xoá tiến độ'); render();
    };
  }

  /* ============================================================
     GLOBAL EVENTS
     ============================================================ */
  function bindGlobal () {
    document.addEventListener('click', e => {
      const g = e.target.closest('[data-go]');
      if (g) { go(g.dataset.go); }
      const scrim = e.target.closest('.share-scrim');
      if (scrim) closeSidebar();
    });

    $('#themeBtn').onclick = () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    const cb = $('#collapseBtn');
    if (cb) cb.onclick = toggleSidebar;
    $('#menuBtn').onclick = () => $('#sidebar').classList.contains('open') ? closeSidebar() : openSidebar();

    const gs = $('#globalSearch');
    gs.addEventListener('keydown', e => {
      if (e.key === 'Enter' && gs.value.trim()) {
        tFilter.q = gs.value.trim(); tFilter.ch = 'all'; tFilter.only = false;
        go('#/theory'); renderTheoryList(); gs.blur();
      }
    });

    document.addEventListener('keydown', e => {
      const tag = (e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === '/' && !typing) { e.preventDefault(); gs.focus(); return; }
      if (e.key === 'Escape') { closeSidebar(); gs.blur(); return; }

      if (route === 'quiz' && quizState && quizState.phase === 'run' && !typing) {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= 4) {
          e.preventDefault();
          const opts = $$('#opts .opt');
          if (opts[n-1] && !opts[n-1].disabled) opts[n-1].click();
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          const nx = $('#nextQ');
          if (nx && !nx.disabled) nx.click();
        }
      }
    });
  }

  /* ---------- boot ---------- */
  function boot () {
    applyTheme(S.theme || 'dark');
    applySidebar();
    touchDay();
    bindScroll();
    bindGlobal();
    updateSide();
    render();
  }

  boot();
})();
