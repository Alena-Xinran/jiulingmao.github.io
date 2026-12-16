/* 九龄广场 · 独立前端逻辑（零第三方依赖，微信 H5 极速加载，与 cat_server / cat_web 账号互通） */
(function () {
  'use strict'

  // ── 1. 环境与 API 地址识别 ──
  const params = new URLSearchParams(window.location.search)
  const apiOverride = params.get('api')
  if (apiOverride) {
    try { localStorage.setItem('plaza_api_base', apiOverride.replace(/\/+$/, '')) } catch (e) {}
  }

  function resolveApiBase() {
    if (apiOverride) return apiOverride.replace(/\/+$/, '')
    const host = window.location.hostname
    if (host === 'localhost' || host === '127.0.0.1') {
      try {
        const saved = localStorage.getItem('plaza_api_base')
        if (saved) return saved
      } catch (e) {}
      return 'http://127.0.0.1:8005'
    }
    return 'https://catapi.jiulingmao.com'
  }

  const API_BASE = resolveApiBase()

  // ── 2. 与 cat_web (wx:*) 互通的存储层 ──
  function wxGet(key) {
    try {
      const raw = localStorage.getItem('wx:' + key)
      if (!raw) return ''
      const parsed = JSON.parse(raw)
      return parsed && 'v' in parsed ? parsed.v : ''
    } catch (e) {
      return ''
    }
  }

  function wxSet(key, val) {
    try {
      localStorage.setItem('wx:' + key, JSON.stringify({ v: val }))
    } catch (e) {}
  }

  function wxRemove(key) {
    try {
      localStorage.removeItem('wx:' + key)
    } catch (e) {}
  }

  // ── 3. 中英双语词典 ──
  const I18N = {
    zh: {
      brand_title: '九龄广场',
      brand_badge: '病友互助',
      brand_sub: '真实化验单 · 治疗方案 · 花费避坑',
      nav_ai_scan: 'AI 检测工具',
      cta_publish: '晒报告 / 求支招',
      hero_eyebrow: '九龄管家 AI 全天候驻场一楼解读 · 免登录直接查病例',
      hero_title: '猫生病别慌，先看同指标的猫怎么治好、花了多少钱',
      hero_desc: '上传医院化验单，自动提取核心异常指标，<b>九龄管家</b>秒级翻译人话 + 给出去医院追问避坑清单；也可以把你家猫的康复经验晒出来，帮更多焦虑猫主少走弯路。',
      stat_total: '归档真实病例',
      stat_recovered: '已康复可抄作业',
      stat_help: '正在求支招',
      quick_box_title: '遇到什么情况了？',
      qa_help_title: '刚拿到化验单 / 医院报价求避坑',
      qa_help_sub: '九龄管家一楼秒读异常指标 + 猫友支招',
      qa_rec_title: '我家猫治好了！来交康复作业',
      qa_rec_sub: '记录前后指标对比与真实花费，造福病友',
      sort_latest: '最新发布',
      sort_helpful: '最多有用/抄作业',
      sort_urgent: '优先看求助帖',
      tab_all: '全部病例',
      tab_help: '🆘 求助避坑',
      tab_recovered: '🎉 已康复作业',
      tab_treating: '💊 治疗记录',
      tab_mine: '👤 我的发布',
      loading_cases: '正在加载真实病例库…',
      empty_title: '还没有匹配的病例记录',
      empty_desc: '换个关键词试试，或者成为第一个分享该情况的猫主，九龄管家会在一楼为你详细解读！',
      cta_publish_first: '发布首篇求助/经验',
      load_more: '加载更多病例',
      fab_help: '晒单求支招',
      fab_share: '分享治病经验',
      back_list: '返回广场',
      share_case: '复制分享链接',
      delete_post: '删除',
      pub_modal_title: '晒化验单 / 分享治病经验',
      login_btn: '登录',
      all_tags: '全部病种',
      status_help: '🆘 急求支招',
      status_recovered: '🎉 已康复 · 抄作业',
      status_treating: '💊 治疗记录中',
      demo_label: '精选示范',
      helpful_txt: '有用/抄作业',
      hug_txt: '抱抱接好运',
      search_ph: '搜病种、指标(如 肌酐 / 白球比 / SAA)、药名(441 / 罗硝唑)、城市…',
    },
    en: {
      brand_title: 'NineLives Plaza',
      brand_badge: 'Cat Peer Care',
      brand_sub: 'Real Lab Sheets · Treatments · Cost Transparency',
      nav_ai_scan: 'AI Health Scan',
      cta_publish: 'Share Lab / Ask Help',
      hero_eyebrow: 'AI Butler Pinned Lab Interpretation · Browse Freely Without Login',
      hero_title: 'Cat sick? See how cats with the same lab numbers recovered & what it cost',
      hero_desc: 'Upload vet lab sheets to auto-extract abnormal markers. <b>NineLives Butler</b> explains them in plain words on Floor #1 and lists key questions for your vet.',
      stat_total: 'Archived Cases',
      stat_recovered: 'Recovered Guides',
      stat_help: 'Seeking Advice',
      quick_box_title: 'How can the community help?',
      qa_help_title: 'Just got lab results / vet quote?',
      qa_help_sub: 'Instant AI Butler interpretation + peer tips',
      qa_rec_title: 'My cat recovered! Share our journey',
      qa_rec_sub: 'Log before/after lab markers & real cost',
      sort_latest: 'Latest',
      sort_helpful: 'Most Helpful',
      sort_urgent: 'Urgent Help First',
      tab_all: 'All Cases',
      tab_help: '🆘 Seeking Help',
      tab_recovered: '🎉 Recovered',
      tab_treating: '💊 In Treatment',
      tab_mine: '👤 My Posts',
      loading_cases: 'Loading real feline cases…',
      empty_title: 'No matching cases yet',
      empty_desc: 'Try another keyword or be the first to share—NineLives Butler will interpret your case on Floor #1!',
      cta_publish_first: 'Post First Case',
      load_more: 'Load More Cases',
      fab_help: 'Ask for Help',
      fab_share: 'Share Recovery',
      back_list: 'Back',
      share_case: 'Copy Share Link',
      delete_post: 'Delete',
      pub_modal_title: 'Share Lab Sheet / Treatment Experience',
      login_btn: 'Sign In',
      all_tags: 'All Conditions',
      status_help: '🆘 Seeking Advice',
      status_recovered: '🎉 Recovered',
      status_treating: '💊 In Treatment',
      demo_label: 'Featured Sample',
      helpful_txt: 'Helpful',
      hug_txt: 'Send Hugs',
      search_ph: 'Search condition, marker (CREA / SAA / A/G), medication, city…',
    },
  }

  let currentLang = 'zh'
  try {
    const savedLang = localStorage.getItem('plaza_lang')
    if (savedLang === 'en' || savedLang === 'zh') currentLang = savedLang
  } catch (e) {}

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key
  }

  // ── 4. 全局状态 ──
  const state = {
    diseaseTags: [
      { id: '传腹', zh: '传腹 FIP', en: 'FIP', count: 0 },
      { id: '慢性肾衰', zh: '慢性肾衰/肾病', en: 'CKD / Renal', count: 0 },
      { id: '口炎', zh: '口炎/牙科', en: 'Stomatitis', count: 0 },
      { id: '尿闭/泌尿', zh: '尿闭/膀胱炎', en: 'Urinary / FIC', count: 0 },
      { id: '软便/肠胃', zh: '软便/呕吐肠胃', en: 'GI / Diarrhea', count: 0 },
      { id: '肝胆/胰腺炎', zh: '肝胆/胰腺炎', en: 'Liver / Pancreas', count: 0 },
      { id: '猫鼻支/呼吸道', zh: '猫鼻支/呼吸道', en: 'Respiratory', count: 0 },
      { id: '皮肤/猫藓', zh: '猫藓/皮肤耳螨', en: 'Skin / Ringworm', count: 0 },
      { id: '糖尿病/内分泌', zh: '糖尿病/内分泌', en: 'Diabetes', count: 0 },
      { id: '体检/其他', zh: '体检避坑/其他', en: 'Checkup / Other', count: 0 },
    ],
    filterTag: '',
    filterStatus: '', // '' | 'help' | 'recovered' | 'treating' | 'mine'
    sort: 'latest',
    query: '',
    posts: [],
    offset: 0,
    limit: 20,
    hasMore: false,
    loading: false,

    // 当前详情弹窗
    activePost: null,
    activeComments: [],
    replyToComment: null,
    butlerPollTimer: null,

    // 发帖编辑器状态
    pubStatus: 'help',
    pubTag: '传腹',
    pubImages: [], // [{ url: '/uploads/plaza/xxx.jpg', fullUrl: '...' }]
    pubIndicators: [],

    // 登录回调队列
    pendingAfterLogin: null,
    otpCountdown: 0,
    otpTimer: null,

    // 涂抹打码画板状态
    maskTargetIdx: -1,
    maskBaseImage: null,
  }

  // ── 5. 工具函数 ──
  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  function fullMediaUrl(u) {
    if (!u) return ''
    if (/^https?:\/\//i.test(u) || u.startsWith('data:')) return u
    return API_BASE + (u.startsWith('/') ? u : '/' + u)
  }

  function formatTimeAgo(ts) {
    if (!ts) return ''
    const diff = Math.max(0, Date.now() / 1000 - Number(ts))
    if (diff < 60) return currentLang === 'en' ? 'Just now' : '刚刚'
    if (diff < 3600) return Math.floor(diff / 60) + (currentLang === 'en' ? 'm ago' : '分钟前')
    if (diff < 86400) return Math.floor(diff / 3600) + (currentLang === 'en' ? 'h ago' : '小时前')
    if (diff < 86400 * 30) return Math.floor(diff / 86400) + (currentLang === 'en' ? 'd ago' : '天前')
    const d = new Date(Number(ts) * 1000)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }

  let toastTimer = null
  function showToast(msg, duration = 2600) {
    const el = document.getElementById('toastBox')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => el.classList.add('hidden'), duration)
  }

  function getAuthToken() {
    return wxGet('auth_token') || ''
  }

  function getCurrentUser() {
    return wxGet('user_info') || null
  }

  function isLoggedIn() {
    return Boolean(getAuthToken())
  }

  async function tryRefreshToken() {
    const rt = wxGet('refresh_token')
    if (!rt) return false
    try {
      const resp = await fetch(API_BASE + '/api/v1/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: rt }),
      })
      if (!resp.ok) return false
      const data = await resp.json()
      const newToken = data.access_token || data.token
      if (newToken) {
        wxSet('auth_token', newToken)
        if (data.refresh_token) wxSet('refresh_token', data.refresh_token)
        return true
      }
    } catch (e) {}
    return false
  }

  async function apiFetch(path, opts = {}, retried = false) {
    const headers = Object.assign({}, opts.headers || {})
    const token = getAuthToken()
    if (token) headers['Authorization'] = 'Bearer ' + token
    if (!(opts.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json'
    }
    const resp = await fetch(API_BASE + path, Object.assign({}, opts, { headers }))
    if (resp.status === 401 && !retried && token) {
      const refreshed = await tryRefreshToken()
      if (refreshed) return apiFetch(path, opts, true)
      wxRemove('auth_token')
      wxRemove('user_info')
      wxRemove('refresh_token')
      renderAuthArea()
    }
    let data = null
    try {
      data = await resp.json()
    } catch (e) {
      data = {}
    }
    if (!resp.ok) {
      const err = new Error((data && (data.detail || data.message)) || `请求失败 (${resp.status})`)
      err.status = resp.status
      throw err
    }
    return data
  }

  function requireLoginThen(fn) {
    if (isLoggedIn()) {
      fn()
      return
    }
    state.pendingAfterLogin = fn
    openLoginModal()
  }

  // ── 6. 顶部登录态与双语渲染 ──
  function applyI18nStatic() {
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN'
    document.getElementById('langToggleBtn').textContent = currentLang === 'en' ? '中文' : 'EN'
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n')
      const val = t(key)
      if (key === 'hero_desc') el.innerHTML = val
      else el.textContent = val
    })
    const searchEl = document.getElementById('searchInput')
    if (searchEl) searchEl.placeholder = t('search_ph')
    renderAuthArea()
    renderDiseaseTags()
    renderPubDiseaseChoices()
    renderFeedCards()
  }

  function renderAuthArea() {
    const box = document.getElementById('authArea')
    if (!box) return
    if (isLoggedIn()) {
      const u = getCurrentUser() || {}
      const name = u.nickname || (u.email ? u.email.split('@')[0] : '我的账号')
      const initial = String(name).slice(0, 1).toUpperCase()
      box.innerHTML = `
        <button type="button" class="pz-user-pill" id="userMenuBtn" title="点击可切换我的发布或退出登录">
          <span class="pz-avatar-circle">${escHtml(initial)}</span>
          <span class="hide-xs">${escHtml(name)}</span>
        </button>
      `
      document.getElementById('userMenuBtn').addEventListener('click', () => {
        const msg = currentLang === 'en'
          ? `Signed in as ${name}. Sign out?`
          : `当前登录账号：${name}\n确定要退出登录吗？`
        if (window.confirm(msg)) {
          wxRemove('auth_token')
          wxRemove('user_info')
          wxRemove('refresh_token')
          renderAuthArea()
          if (state.filterStatus === 'mine') {
            setStatusFilter('')
          } else {
            loadPosts(true)
          }
          showToast('已退出登录')
        }
      })
    } else {
      box.innerHTML = `<button type="button" class="pz-btn ghost sm" id="topLoginBtn">${escHtml(t('login_btn'))}</button>`
      document.getElementById('topLoginBtn').addEventListener('click', () => {
        state.pendingAfterLogin = null
        openLoginModal()
      })
    }
  }

  // ── 7. Meta & 病种标签栏 ──
  async function loadMeta() {
    try {
      const data = await apiFetch('/api/v1/plaza/meta', { method: 'GET' })
      if (Array.isArray(data.disease_tags) && data.disease_tags.length) {
        state.diseaseTags = data.disease_tags
      }
      if (data.stats) {
        document.getElementById('statTotal').textContent = data.stats.total_posts ?? 0
        document.getElementById('statRecovered').textContent = data.stats.recovered_posts ?? 0
        document.getElementById('statHelp').textContent = data.stats.help_posts ?? 0
      }
      renderDiseaseTags()
      renderPubDiseaseChoices()
    } catch (e) {
      renderDiseaseTags()
      renderPubDiseaseChoices()
    }
  }

  function tagDisplayName(tagId) {
    const found = state.diseaseTags.find((x) => x.id === tagId)
    if (!found) return tagId
    return currentLang === 'en' ? (found.en || found.id) : (found.zh || found.id)
  }

  function renderDiseaseTags() {
    const bar = document.getElementById('diseaseTagBar')
    if (!bar) return
    let html = `<button type="button" class="pz-tag-chip ${state.filterTag === '' ? 'active' : ''}" data-tag="">${escHtml(t('all_tags'))}</button>`
    state.diseaseTags.forEach((item) => {
      const active = state.filterTag === item.id ? 'active' : ''
      const label = currentLang === 'en' ? item.en : item.zh
      const cnt = item.count ? `<span class="pz-tag-cnt">${item.count}</span>` : ''
      html += `<button type="button" class="pz-tag-chip ${active}" data-tag="${escHtml(item.id)}">#${escHtml(label)}${cnt}</button>`
    })
    bar.innerHTML = html
    bar.querySelectorAll('.pz-tag-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterTag = btn.getAttribute('data-tag') || ''
        renderDiseaseTags()
        loadPosts(true)
      })
    })
  }

  // ── 8. 病例列表加载与卡片渲染 ──
  async function loadPosts(reset = true) {
    if (state.loading) return
    state.loading = true
    const loadingEl = document.getElementById('feedLoading')
    const emptyEl = document.getElementById('feedEmpty')
    const gridEl = document.getElementById('feedGrid')
    const moreBtn = document.getElementById('loadMoreBtn')

    if (reset) {
      state.offset = 0
      state.posts = []
      gridEl.innerHTML = ''
      emptyEl.classList.add('hidden')
      loadingEl.classList.remove('hidden')
      moreBtn.classList.add('hidden')
    }

    try {
      const qs = new URLSearchParams()
      if (state.filterTag) qs.set('disease_tag', state.filterTag)
      if (state.filterStatus === 'mine') {
        qs.set('mine', 'true')
      } else if (state.filterStatus) {
        qs.set('status', state.filterStatus)
      }
      if (state.query) qs.set('q', state.query)
      qs.set('sort', state.sort)
      qs.set('limit', String(state.limit))
      qs.set('offset', String(state.offset))

      const data = await apiFetch('/api/v1/plaza/posts?' + qs.toString(), { method: 'GET' })
      const items = Array.isArray(data.items) ? data.items : []
      state.posts = reset ? items : state.posts.concat(items)
      state.offset = state.posts.length
      state.hasMore = Boolean(data.has_more)

      loadingEl.classList.add('hidden')
      renderFeedCards()
      if (state.posts.length === 0) {
        emptyEl.classList.remove('hidden')
      } else {
        emptyEl.classList.add('hidden')
      }
      if (state.hasMore) moreBtn.classList.remove('hidden')
      else moreBtn.classList.add('hidden')
    } catch (err) {
      loadingEl.classList.add('hidden')
      showToast(err.message || '加载病例失败，请检查网络连接')
    } finally {
      state.loading = false
    }
  }

  function statusBadgeHtml(st) {
    if (st === 'recovered') return `<span class="pz-status-badge recovered">${escHtml(t('status_recovered'))}</span>`
    if (st === 'treating') return `<span class="pz-status-badge treating">${escHtml(t('status_treating'))}</span>`
    return `<span class="pz-status-badge help">${escHtml(t('status_help'))}</span>`
  }

  function indicatorBoxHtml(ind) {
    const flag = ind.flag || 'high'
    let flagTxt = '异常↑'
    if (flag === 'low') flagTxt = '偏低↓'
    else if (flag === 'improved') flagTxt = '好转✓'
    else if (flag === 'normal') flagTxt = '正常'

    const valStr = ind.after_value
      ? `${ind.value} → ${ind.after_value}${ind.unit ? ' ' + ind.unit : ''}`
      : `${ind.value}${ind.unit ? ' ' + ind.unit : ''}`
    const refStr = ind.ref ? ` (参考 ${ind.ref})` : ''

    return `
      <div class="pz-ind-box ${escHtml(flag)}">
        <div class="pz-ind-head">
          <span class="pz-ind-code">${escHtml(ind.short || ind.name)} · ${escHtml(ind.name)}</span>
          <span class="pz-ind-flag">${escHtml(flagTxt)}</span>
        </div>
        <div class="pz-ind-val" title="${escHtml(valStr + refStr)}">${escHtml(valStr)}</div>
      </div>
    `
  }

  function renderFeedCards() {
    const gridEl = document.getElementById('feedGrid')
    if (!gridEl) return
    if (!state.posts.length) {
      gridEl.innerHTML = ''
      return
    }
    gridEl.innerHTML = state.posts.map((p) => {
      const cat = p.cat_profile || {}
      const catBits = [cat.name && `🐱 ${cat.name}`, cat.breed, cat.age, cat.weight, p.city && `📍 ${p.city}`].filter(Boolean)
      const costBits = []
      if (p.total_cost > 0) costBits.push(`¥${p.total_cost.toLocaleString()}`)
      if (p.duration_days > 0) costBits.push(`${p.duration_days}天`)

      const inds = Array.isArray(p.indicators) ? p.indicators.slice(0, 4) : []
      const indHtml = inds.length
        ? `<div class="pz-ind-strip">${inds.map(indicatorBoxHtml).join('')}</div>`
        : ''

      const thumbs = Array.isArray(p.report_images) ? p.report_images.slice(0, 3) : []
      const thumbsHtml = thumbs.length
        ? `<div class="pz-card-thumbs">${thumbs.map((u) => `<img class="pz-card-thumb" src="${escHtml(fullMediaUrl(u))}" alt="报告图" loading="lazy" />`).join('')}</div>`
        : ''

      const medsHtml = p.medications
        ? `<div class="pz-card-meds">💊 方案：${escHtml(p.medications)}</div>`
        : ''

      let butlerMiniHtml = ''
      if (p.butler_reply && p.butler_reply.headline) {
        butlerMiniHtml = `
          <div class="pz-butler-mini">
            <span class="pz-butler-mini-tag">九龄管家1楼</span>
            <span class="pz-butler-mini-text">${escHtml(p.butler_reply.headline)}</span>
          </div>
        `
      } else if (p.butler_status === 'pending') {
        butlerMiniHtml = `
          <div class="pz-butler-mini">
            <span class="pz-butler-mini-tag">九龄管家</span>
            <span class="pz-butler-mini-text">正在阅读化验单生成一楼解读…</span>
          </div>
        `
      }

      const authorInitial = String((p.author && p.author.nickname) || '猫').slice(0, 1)

      return `
        <article class="pz-case-card" data-post-id="${escHtml(p.id)}">
          <div class="pz-card-top">
            ${statusBadgeHtml(p.treatment_status)}
            <span class="pz-disease-pill">#${escHtml(tagDisplayName(p.disease_tag))}</span>
            ${p.is_demo ? `<span class="pz-demo-pill">${escHtml(t('demo_label'))}</span>` : ''}
            ${costBits.length ? `<span class="pz-cost-pill">${escHtml(costBits.join(' · '))}</span>` : ''}
          </div>
          <h2 class="pz-card-title">${escHtml(p.title)}</h2>
          ${catBits.length ? `<div class="pz-cat-meta">${catBits.map((b) => `<span>${escHtml(b)}</span>`).join(' · ')}</div>` : ''}
          ${indHtml}
          <p class="pz-card-story">${escHtml(p.summary_story)}</p>
          ${medsHtml}
          ${thumbsHtml}
          ${butlerMiniHtml}
          <div class="pz-card-footer">
            <div class="pz-card-author">
              <span class="pz-avatar-circle">${escHtml(authorInitial)}</span>
              <span class="pz-card-author-name">${escHtml((p.author && p.author.nickname) || '匿名猫主')}</span>
              <span>· ${escHtml(formatTimeAgo(p.created_at))}</span>
            </div>
            <div class="pz-card-metrics">
              <button type="button" class="pz-metric-btn ${p.my_helpful ? 'active' : ''}" data-react="helpful" data-id="${escHtml(p.id)}">👍 ${p.helpful_count || 0}</button>
              <button type="button" class="pz-metric-btn ${p.my_hug ? 'active' : ''}" data-react="hug" data-id="${escHtml(p.id)}">🫂 ${p.hug_count || 0}</button>
              <span class="pz-metric-btn">💬 ${p.comment_count || 0}</span>
            </div>
          </div>
        </article>
      `
    }).join('')

    gridEl.querySelectorAll('.pz-case-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const reactBtn = e.target.closest('[data-react]')
        if (reactBtn) {
          e.stopPropagation()
          const pid = reactBtn.getAttribute('data-id')
          const kind = reactBtn.getAttribute('data-react')
          handleToggleReaction(pid, kind)
          return
        }
        openPostDetail(card.getAttribute('data-post-id'))
      })
    })
  }

  // ── 9. 点赞/抱抱互动 ──
  async function handleToggleReaction(postId, kind) {
    requireLoginThen(async () => {
      try {
        const res = await apiFetch(`/api/v1/plaza/posts/${encodeURIComponent(postId)}/react`, {
          method: 'POST',
          body: JSON.stringify({ kind }),
        })
        const target = state.posts.find((x) => x.id === postId)
        if (target) {
          target.helpful_count = res.helpful_count
          target.hug_count = res.hug_count
          if (kind === 'helpful') target.my_helpful = res.active
          else target.my_hug = res.active
          renderFeedCards()
        }
        if (state.activePost && state.activePost.id === postId) {
          state.activePost.helpful_count = res.helpful_count
          state.activePost.hug_count = res.hug_count
          if (kind === 'helpful') state.activePost.my_helpful = res.active
          else state.activePost.my_hug = res.active
          renderDetailBody()
        }
      } catch (err) {
        showToast(err.message || '操作失败')
      }
    })
  }

  // ── 10. 病例详情抽屉与评论区 ──
  async function openPostDetail(postId, updateHash = true) {
    if (!postId) return
    clearInterval(state.butlerPollTimer)
    state.replyToComment = null
    const modal = document.getElementById('detailModal')
    const body = document.getElementById('detailBody')
    const delBtn = document.getElementById('detailDeleteBtn')
    modal.classList.remove('hidden')
    document.body.style.overflow = 'hidden'
    delBtn.classList.add('hidden')
    body.innerHTML = `<div class="pz-loading-state"><div class="pz-spinner"></div><p>正在打开病例详情…</p></div>`

    if (updateHash) {
      history.replaceState(null, '', `#post=${encodeURIComponent(postId)}`)
    }

    try {
      const data = await apiFetch(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`, { method: 'GET' })
      state.activePost = data.post
      state.activeComments = data.comments || []
      if (state.activePost.is_mine) delBtn.classList.remove('hidden')
      renderDetailBody()

      // 若九龄管家首评还在后台生成，自动轮询最多6次
      if (!state.activePost.butler_reply && state.activePost.butler_status === 'pending') {
        let tries = 0
        state.butlerPollTimer = setInterval(async () => {
          tries++
          if (tries > 6 || !state.activePost || state.activePost.id !== postId) {
            clearInterval(state.butlerPollTimer)
            return
          }
          try {
            const fresh = await apiFetch(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`, { method: 'GET' })
            if (fresh.post && fresh.post.butler_reply) {
              clearInterval(state.butlerPollTimer)
              state.activePost = fresh.post
              const inList = state.posts.find((x) => x.id === postId)
              if (inList) {
                inList.butler_reply = fresh.post.butler_reply
                inList.butler_status = fresh.post.butler_status
                renderFeedCards()
              }
              renderDetailBody()
            }
          } catch (e) {}
        }, 3500)
      }
    } catch (err) {
      body.innerHTML = `<div class="pz-empty-state"><h3>无法加载该病例</h3><p>${escHtml(err.message)}</p></div>`
    }
  }

  function closePostDetail() {
    clearInterval(state.butlerPollTimer)
    state.activePost = null
    document.getElementById('detailModal').classList.add('hidden')
    document.body.style.overflow = ''
    if (window.location.hash.startsWith('#post=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  function renderDetailBody() {
    const p = state.activePost
    const body = document.getElementById('detailBody')
    if (!p || !body) return
    const cat = p.cat_profile || {}

    const subTagsHtml = (p.sub_tags || []).map((st) => `<span class="pz-demo-pill">#${escHtml(st)}</span>`).join('')

    const dossierItems = [
      { label: '猫咪档案', val: [cat.name, cat.breed, cat.age, cat.weight].filter(Boolean).join(' · ') || '未填' },
      { label: '总花费参考', val: p.total_cost > 0 ? `¥${p.total_cost.toLocaleString()}` : '未填' },
      { label: '治疗周期', val: p.duration_days > 0 ? `${p.duration_days} 天` : '未填' },
      { label: '城市 / 医院提示', val: [p.city, p.hospital_hint].filter(Boolean).join(' · ') || '未填' },
    ]

    const inds = Array.isArray(p.indicators) ? p.indicators : []
    const indSection = inds.length
      ? `
        <div class="pz-detail-section">
          <h4 class="pz-detail-sec-title">📊 化验单核心指标提取</h4>
          <div class="pz-detail-ind-grid">
            ${inds.map((ind) => {
              const refNote = ind.ref ? `<div style="font-size:11px;color:var(--c-muted)">参考区间: ${escHtml(ind.ref)}</div>` : ''
              return `<div>${indicatorBoxHtml(ind)}${refNote}</div>`
            }).join('')}
          </div>
        </div>
      `
      : ''

    const imgs = Array.isArray(p.report_images) ? p.report_images : []
    const gallerySection = imgs.length
      ? `
        <div class="pz-detail-section">
          <h4 class="pz-detail-sec-title">🧾 化验单 / 病历原图（点击放大）</h4>
          <div class="pz-detail-gallery">
            ${imgs.map((u) => `<img class="pz-gallery-img" src="${escHtml(fullMediaUrl(u))}" data-zoom="${escHtml(fullMediaUrl(u))}" alt="报告原图" />`).join('')}
          </div>
        </div>
      `
      : ''

    const medsSection = p.medications
      ? `
        <div class="pz-detail-section">
          <h4 class="pz-detail-sec-title">💊 治疗 / 用药 / 喂养方案明细</h4>
          <div class="pz-detail-med-box">${escHtml(p.medications)}</div>
        </div>
      `
      : ''

    let butlerSection = ''
    if (p.butler_reply && p.butler_reply.headline) {
      const b = p.butler_reply
      const tips = Array.isArray(b.action_tips) ? b.action_tips : []
      butlerSection = `
        <section class="pz-butler-card">
          <div class="pz-butler-header">
            <div class="pz-butler-id">
              <span class="pz-butler-avatar">🐱</span>
              <div>
                <div class="pz-butler-name">九龄管家 · AI 首席病例解读</div>
              </div>
              <span class="pz-butler-floor">1楼置顶</span>
            </div>
            ${b.summary_badge ? `<span class="pz-butler-badge">${escHtml(b.summary_badge)}</span>` : ''}
          </div>
          <h3 class="pz-butler-headline">${escHtml(b.headline)}</h3>
          ${b.indicator_explain ? `<p class="pz-butler-explain">${escHtml(b.indicator_explain)}</p>` : ''}
          ${tips.length ? `
            <ul class="pz-butler-tips">
              ${tips.map((tip, idx) => `<li><span class="pz-tip-num">${idx + 1}</span><span>${escHtml(tip)}</span></li>`).join('')}
            </ul>
          ` : ''}
          <div class="pz-butler-foot">
            <span>⚠️ AI 解读仅供猫友互助与就医避坑参考，急重症请第一时间线下执业兽医面诊</span>
            ${p.is_mine ? `<button type="button" class="pz-link-btn" id="regenButlerBtn">重新解读</button>` : ''}
          </div>
        </section>
      `
    } else {
      butlerSection = `
        <section class="pz-butler-card">
          <div class="pz-butler-id">
            <span class="pz-butler-avatar">🐱</span>
            <div class="pz-butler-name">九龄管家正在仔细核对指标并撰写一楼解读（约需 3-8 秒）…</div>
          </div>
        </section>
      `
    }

    const commentsHtml = state.activeComments.length
      ? state.activeComments.map((c) => {
          const isOp = c.author && c.author.badge === '楼主'
          const badgeHtml = c.author && c.author.badge
            ? `<span class="pz-comment-badge ${isOp ? 'op' : ''}">${escHtml(c.author.badge)}</span>`
            : ''
          const replyPrefix = c.reply_to_nickname
            ? `<span style="color:var(--c-primary-dark);font-weight:600">回复 @${escHtml(c.reply_to_nickname)}：</span>`
            : ''
          return `
            <div class="pz-comment-item">
              <div class="pz-comment-top">
                <span class="pz-comment-author">${escHtml((c.author && c.author.nickname) || '热心猫友')}</span>
                ${badgeHtml}
                <span class="pz-comment-time">${escHtml(formatTimeAgo(c.created_at))}</span>
              </div>
              <p class="pz-comment-text">${replyPrefix}${escHtml(c.content)}</p>
              <div class="pz-comment-actions">
                <button type="button" class="pz-mini-action" data-reply-id="${escHtml(c.id)}" data-reply-nick="${escHtml((c.author && c.author.nickname) || '猫友')}">回复</button>
                ${c.is_mine ? `<button type="button" class="pz-mini-action" data-del-comment="${escHtml(c.id)}">删除</button>` : ''}
              </div>
            </div>
          `
        }).join('')
      : `<p style="color:var(--c-muted);font-size:13.5px;margin:8px 0 14px">还没有猫友补充经验，快来分享你的看法或给楼主加加油吧～</p>`

    const replyBanner = state.replyToComment
      ? `
        <div class="pz-reply-target">
          <span>正在回复 @${escHtml(state.replyToComment.nick)}</span>
          <button type="button" class="pz-mini-action" id="cancelReplyBtn">取消</button>
        </div>
      `
      : ''

    body.innerHTML = `
      <div class="pz-detail-head">
        <div class="pz-card-top">
          ${statusBadgeHtml(p.treatment_status)}
          <span class="pz-disease-pill">#${escHtml(tagDisplayName(p.disease_tag))}</span>
          ${subTagsHtml}
          ${p.is_demo ? `<span class="pz-demo-pill">${escHtml(t('demo_label'))}</span>` : ''}
        </div>
        <h1 class="pz-detail-title">${escHtml(p.title)}</h1>
        <div class="pz-detail-author-bar">
          <span>发布者：<b>${escHtml((p.author && p.author.nickname) || '匿名猫主')}</b> · ${escHtml(formatTimeAgo(p.created_at))}</span>
          <span>浏览 ${p.view_count || 1} 次</span>
        </div>
      </div>

      <div class="pz-summary-dossier">
        ${dossierItems.map((it) => `<div class="pz-dossier-item"><span>${escHtml(it.label)}</span><strong>${escHtml(it.val)}</strong></div>`).join('')}
      </div>

      ${indSection}
      ${gallerySection}

      <div class="pz-detail-section">
        <h4 class="pz-detail-sec-title">📝 病情经过与经验详情</h4>
        <div class="pz-detail-story">${escHtml(p.summary_story)}</div>
      </div>

      ${medsSection}
      ${butlerSection}

      <div class="pz-react-bar">
        <button type="button" class="pz-react-big helpful ${p.my_helpful ? 'active' : ''}" id="detailHelpfulBtn">
          <span>👍</span>
          <span>${escHtml(t('helpful_txt'))} (${p.helpful_count || 0})</span>
        </button>
        <button type="button" class="pz-react-big hug ${p.my_hug ? 'active' : ''}" id="detailHugBtn">
          <span>🫂</span>
          <span>${escHtml(t('hug_txt'))} (${p.hug_count || 0})</span>
        </button>
      </div>

      <div class="pz-comments-box">
        <h4 class="pz-detail-sec-title">💬 猫友护理经验补充 (${state.activeComments.length})</h4>
        <div>${commentsHtml}</div>
        <form id="commentForm" class="pz-comment-form">
          ${replyBanner}
          <textarea id="commentInput" class="pz-textarea" rows="3" maxlength="1200" placeholder="补充你的同病治疗经验、医院花费参考，或者给楼主支招…"></textarea>
          <div style="display:flex;justify-content:flex-end">
            <button type="submit" class="pz-btn primary" id="commentSubmitBtn">发送评论</button>
          </div>
        </form>
      </div>
    `

    // 绑定详情内部交互
    body.querySelectorAll('[data-zoom]').forEach((img) => {
      img.addEventListener('click', () => {
        document.getElementById('lightboxImg').src = img.getAttribute('data-zoom')
        document.getElementById('lightboxModal').classList.remove('hidden')
      })
    })

    document.getElementById('detailHelpfulBtn').addEventListener('click', () => handleToggleReaction(p.id, 'helpful'))
    document.getElementById('detailHugBtn').addEventListener('click', () => handleToggleReaction(p.id, 'hug'))

    const regenBtn = document.getElementById('regenButlerBtn')
    if (regenBtn) {
      regenBtn.addEventListener('click', async () => {
        regenBtn.disabled = true
        regenBtn.textContent = '解读中…'
        try {
          const r = await apiFetch(`/api/v1/plaza/posts/${encodeURIComponent(p.id)}/regenerate-butler`, { method: 'POST' })
          if (r.butler_reply) {
            state.activePost.butler_reply = r.butler_reply
            state.activePost.butler_status = 'done'
            renderDetailBody()
            showToast('九龄管家已更新解读')
          }
        } catch (err) {
          showToast(err.message || '重新解读失败')
          regenBtn.disabled = false
          regenBtn.textContent = '重新解读'
        }
      })
    }

    body.querySelectorAll('[data-reply-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.replyToComment = {
          id: btn.getAttribute('data-reply-id'),
          nick: btn.getAttribute('data-reply-nick'),
        }
        renderDetailBody()
        const inp = document.getElementById('commentInput')
        if (inp) inp.focus()
      })
    })

    const cancelReplyBtn = document.getElementById('cancelReplyBtn')
    if (cancelReplyBtn) {
      cancelReplyBtn.addEventListener('click', () => {
        state.replyToComment = null
        renderDetailBody()
      })
    }

    body.querySelectorAll('[data-del-comment]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!window.confirm('确定删除这条评论吗？')) return
        const cid = btn.getAttribute('data-del-comment')
        try {
          await apiFetch(`/api/v1/plaza/comments/${encodeURIComponent(cid)}`, { method: 'DELETE' })
          state.activeComments = state.activeComments.filter((x) => x.id !== cid)
          state.activePost.comment_count = Math.max(0, (state.activePost.comment_count || 1) - 1)
          renderDetailBody()
          renderFeedCards()
          showToast('评论已删除')
        } catch (err) {
          showToast(err.message || '删除失败')
        }
      })
    })

    document.getElementById('commentForm').addEventListener('submit', (e) => {
      e.preventDefault()
      const inp = document.getElementById('commentInput')
      const content = (inp.value || '').trim()
      if (!content) {
        showToast('请先输入评论内容')
        return
      }
      requireLoginThen(async () => {
        const subBtn = document.getElementById('commentSubmitBtn')
        if (subBtn) subBtn.disabled = true
        try {
          const res = await apiFetch(`/api/v1/plaza/posts/${encodeURIComponent(p.id)}/comments`, {
            method: 'POST',
            body: JSON.stringify({
              content,
              reply_to_id: state.replyToComment ? state.replyToComment.id : '',
            }),
          })
          state.activeComments.push(res.comment)
          state.activePost.comment_count = (state.activePost.comment_count || 0) + 1
          const inList = state.posts.find((x) => x.id === p.id)
          if (inList) inList.comment_count = state.activePost.comment_count
          state.replyToComment = null
          renderDetailBody()
          renderFeedCards()
          showToast('评论已发布！')
        } catch (err) {
          showToast(err.message || '评论发送失败')
          if (subBtn) subBtn.disabled = false
        }
      })
    })
  }

  // ── 11. 发布病例 + 客户端压缩 + 隐私打码 + AI OCR 识别 ──
  function renderPubDiseaseChoices() {
    const wrap = document.getElementById('pubDiseaseChoices')
    if (!wrap) return
    wrap.innerHTML = state.diseaseTags.map((item) => {
      const active = state.pubTag === item.id ? 'active' : ''
      const label = currentLang === 'en' ? item.en : item.zh
      return `<button type="button" class="pz-tag-chip ${active}" data-pub-tag="${escHtml(item.id)}">#${escHtml(label)}</button>`
    }).join('')
    wrap.querySelectorAll('[data-pub-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pubTag = btn.getAttribute('data-pub-tag')
        renderPubDiseaseChoices()
      })
    })
  }

  function openPublishModal(mode = 'help') {
    requireLoginThen(() => {
      state.pubStatus = mode
      document.querySelectorAll('#pubStatusChoices .pz-mode-choice').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-val') === mode)
      })
      if (!state.pubIndicators.length) {
        state.pubIndicators = [{ short: '', name: '', value: '', after_value: '', unit: '', flag: mode === 'recovered' ? 'improved' : 'high' }]
      }
      renderIndicatorEditor()
      renderPubImages()
      document.getElementById('publishModal').classList.remove('hidden')
      document.body.style.overflow = 'hidden'
    })
  }

  function closePublishModal() {
    document.getElementById('publishModal').classList.add('hidden')
    document.body.style.overflow = ''
  }

  function syncIndicatorRowsFromDom() {
    const rows = document.querySelectorAll('#indicatorRowsWrap .pz-ind-row')
    const list = []
    rows.forEach((r) => {
      list.push({
        short: r.querySelector('[data-f="short"]').value.trim(),
        name: r.querySelector('[data-f="name"]').value.trim(),
        value: r.querySelector('[data-f="value"]').value.trim(),
        after_value: r.querySelector('[data-f="after_value"]').value.trim(),
        unit: r.querySelector('[data-f="unit"]').value.trim(),
        flag: r.querySelector('[data-f="flag"]').value,
      })
    })
    state.pubIndicators = list
  }

  function renderIndicatorEditor() {
    const wrap = document.getElementById('indicatorRowsWrap')
    if (!wrap) return
    if (!state.pubIndicators.length) {
      wrap.innerHTML = `<div class="pz-hint">暂无指标行，上传化验单会自动提取，或点击右上角「+ 手动加一项」。</div>`
      return
    }
    wrap.innerHTML = state.pubIndicators.map((ind, idx) => `
      <div class="pz-ind-row" data-idx="${idx}">
        <input type="text" data-f="short" value="${escHtml(ind.short || '')}" placeholder="缩写 如CREA" maxlength="16" />
        <input type="text" data-f="name" value="${escHtml(ind.name || '')}" placeholder="指标名 如肌酐" maxlength="24" />
        <input type="text" data-f="value" value="${escHtml(ind.value || '')}" placeholder="初诊值 如295" maxlength="20" />
        <input type="text" data-f="after_value" value="${escHtml(ind.after_value || '')}" placeholder="复查值(选填)" maxlength="20" />
        <input type="text" data-f="unit" value="${escHtml(ind.unit || '')}" placeholder="单位 μmol/L" maxlength="14" />
        <select data-f="flag">
          <option value="high" ${ind.flag === 'high' ? 'selected' : ''}>偏高 / 阳性 ↑</option>
          <option value="low" ${ind.flag === 'low' ? 'selected' : ''}>偏低 ↓</option>
          <option value="improved" ${ind.flag === 'improved' ? 'selected' : ''}>复查好转 ✓</option>
          <option value="normal" ${ind.flag === 'normal' ? 'selected' : ''}>正常基线</option>
        </select>
        <button type="button" class="pz-ind-del" data-remove-ind="${idx}" title="移除">×</button>
      </div>
    `).join('')

    wrap.querySelectorAll('[data-remove-ind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncIndicatorRowsFromDom()
        const i = Number(btn.getAttribute('data-remove-ind'))
        state.pubIndicators.splice(i, 1)
        renderIndicatorEditor()
      })
    })
  }

  function compressImageToBlob(fileOrImg, maxSide = 1800, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const finishWithImg = (img) => {
        let w = img.naturalWidth || img.width
        let h = img.naturalHeight || img.height
        if (Math.max(w, h) > maxSide) {
          const scale = maxSide / Math.max(w, h)
          w = Math.max(1, Math.round(w * scale))
          h = Math.max(1, Math.round(h * scale))
        }
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('图片压缩失败'))),
          'image/jpeg',
          quality
        )
      }

      if (fileOrImg instanceof HTMLImageElement) {
        finishWithImg(fileOrImg)
        return
      }
      const reader = new FileReader()
      reader.onload = () => {
        const img = new Image()
        img.onload = () => finishWithImg(img)
        img.onerror = () => reject(new Error('无法读取该图片文件'))
        img.src = reader.result
      }
      reader.onerror = () => reject(new Error('读取图片失败'))
      reader.readAsDataURL(fileOrImg)
    })
  }

  async function uploadBlobToPlaza(blob, filename = 'report.jpg') {
    const fd = new FormData()
    fd.append('file', blob, filename)
    return apiFetch('/api/v1/plaza/upload-image', {
      method: 'POST',
      body: fd,
    })
  }

  function renderPubImages() {
    const listEl = document.getElementById('pubImageList')
    const trigger = document.getElementById('pubUploadTrigger')
    const aiBar = document.getElementById('pubAiBar')
    if (!listEl) return

    listEl.querySelectorAll('.pz-upload-thumb-wrap').forEach((n) => n.remove())
    state.pubImages.forEach((item, idx) => {
      const div = document.createElement('div')
      div.className = 'pz-upload-thumb-wrap'
      div.innerHTML = `
        <img src="${escHtml(item.previewUrl || fullMediaUrl(item.url))}" alt="报告图" />
        <button type="button" class="pz-thumb-remove" data-rm-img="${idx}">×</button>
        <button type="button" class="pz-thumb-mask-btn" data-mask-img="${idx}">🛡️ 涂抹打码</button>
      `
      listEl.insertBefore(div, trigger)
    })

    trigger.classList.toggle('hidden', state.pubImages.length >= 4)
    aiBar.classList.toggle('hidden', state.pubImages.length === 0)

    listEl.querySelectorAll('[data-rm-img]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.getAttribute('data-rm-img'))
        state.pubImages.splice(idx, 1)
        renderPubImages()
      })
    })
    listEl.querySelectorAll('[data-mask-img]').forEach((b) => {
      b.addEventListener('click', () => {
        openMaskEditor(Number(b.getAttribute('data-mask-img')))
      })
    })
  }

  async function runAiReportAnalyze() {
    if (!state.pubImages.length) return
    const btn = document.getElementById('pubRunOcrBtn')
    const statusText = document.getElementById('pubAiStatusText')
    const privAlert = document.getElementById('pubPrivacyAlert')
    btn.disabled = true
    btn.textContent = '识别中…'
    statusText.textContent = '✨ 九龄管家正在逐项读取化验单异常指标（约 3~6 秒）…'
    privAlert.classList.add('hidden')

    try {
      const hint = document.getElementById('pubTitle').value || document.getElementById('pubStory').value || ''
      const res = await apiFetch('/api/v1/plaza/analyze-report', {
        method: 'POST',
        body: JSON.stringify({
          image_urls: state.pubImages.map((x) => x.url),
          user_hint: hint.slice(0, 200),
        }),
      })
      if (Array.isArray(res.indicators) && res.indicators.length > 0) {
        state.pubIndicators = res.indicators
        renderIndicatorEditor()
        statusText.textContent = `✅ 已提取 ${res.indicators.length} 项关键指标（${res.report_type || '化验单'}），可核对或微调`
      } else {
        statusText.textContent = res.message || '未在图中识别到标准数值指标，您可手动填写或直接发布'
      }
      if (res.suggested_disease_tag) {
        state.pubTag = res.suggested_disease_tag
        renderPubDiseaseChoices()
      }
      const titleInput = document.getElementById('pubTitle')
      if (res.draft_title && !titleInput.value.trim()) {
        titleInput.value = res.draft_title
      }
      const costInput = document.getElementById('pubCost')
      if (res.total_cost_detected > 0 && !costInput.value) {
        costInput.value = res.total_cost_detected
      }
      if (res.privacy_notice) {
        privAlert.textContent = '🛡️ 隐私提醒：' + res.privacy_notice + '（可点击上方缩略图「涂抹打码」一键遮挡）'
        privAlert.classList.remove('hidden')
      }
    } catch (err) {
      statusText.textContent = '识别暂不可用：' + (err.message || '可手动补充指标后直接发布')
    } finally {
      btn.disabled = false
      btn.textContent = '✨ 重新识别指标'
    }
  }

  // ── 12. 隐私涂抹打码画板 ──
  function openMaskEditor(idx) {
    const item = state.pubImages[idx]
    if (!item) return
    state.maskTargetIdx = idx
    const modal = document.getElementById('maskModal')
    const canvas = document.getElementById('maskCanvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      state.maskBaseImage = img
      canvas.width = img.naturalWidth || img.width
      canvas.height = img.naturalHeight || img.height
      ctx.drawImage(img, 0, 0)
      modal.classList.remove('hidden')
    }
    img.src = item.previewUrl || fullMediaUrl(item.url)
  }

  function initMaskCanvasEvents() {
    const canvas = document.getElementById('maskCanvas')
    const ctx = canvas.getContext('2d')
    let drawing = false
    let lastPt = null

    function getPt(e) {
      const rect = canvas.getBoundingClientRect()
      const clientX = e.touches ? e.touches[0].clientX : e.clientX
      const clientY = e.touches ? e.touches[0].clientY : e.clientY
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height,
      }
    }

    function strokeTo(pt) {
      ctx.save()
      ctx.strokeStyle = '#35271d'
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineWidth = Math.max(22, Math.round(Math.max(canvas.width, canvas.height) * 0.028))
      ctx.beginPath()
      ctx.moveTo(lastPt.x, lastPt.y)
      ctx.lineTo(pt.x, pt.y)
      ctx.stroke()
      ctx.restore()
      lastPt = pt
    }

    const start = (e) => {
      e.preventDefault()
      drawing = true
      lastPt = getPt(e)
      strokeTo({ x: lastPt.x + 0.5, y: lastPt.y + 0.5 })
    }
    const move = (e) => {
      if (!drawing) return
      e.preventDefault()
      strokeTo(getPt(e))
    }
    const end = () => { drawing = false }

    canvas.addEventListener('mousedown', start)
    canvas.addEventListener('mousemove', move)
    window.addEventListener('mouseup', end)
    canvas.addEventListener('touchstart', start, { passive: false })
    canvas.addEventListener('touchmove', move, { passive: false })
    canvas.addEventListener('touchend', end)

    document.getElementById('maskResetBtn').addEventListener('click', () => {
      if (state.maskBaseImage) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(state.maskBaseImage, 0, 0)
      }
    })
    const closeMask = () => document.getElementById('maskModal').classList.add('hidden')
    document.getElementById('maskCloseBtn').addEventListener('click', closeMask)
    document.getElementById('maskCancelBtn').addEventListener('click', closeMask)
    document.getElementById('maskSaveBtn').addEventListener('click', () => {
      const saveBtn = document.getElementById('maskSaveBtn')
      saveBtn.disabled = true
      saveBtn.textContent = '正在上传打码图…'
      canvas.toBlob(async (blob) => {
        try {
          const uploaded = await uploadBlobToPlaza(blob, 'masked_report.jpg')
          const localPreview = URL.createObjectURL(blob)
          if (state.maskTargetIdx >= 0 && state.pubImages[state.maskTargetIdx]) {
            state.pubImages[state.maskTargetIdx] = {
              url: uploaded.url,
              previewUrl: localPreview,
            }
          }
          renderPubImages()
          document.getElementById('pubPrivacyAlert').classList.add('hidden')
          closeMask()
          showToast('已完成隐私打码并更新图片')
        } catch (err) {
          showToast(err.message || '保存打码图片失败')
        } finally {
          saveBtn.disabled = false
          saveBtn.textContent = '完成打码并保存'
        }
      }, 'image/jpeg', 0.88)
    })
  }

  // ── 13. 登录弹窗交互 ──
  function openLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden')
  }

  function closeLoginModal() {
    document.getElementById('loginModal').classList.add('hidden')
  }

  function handleLoginSuccess(data) {
    const token = data.access_token || data.token
    if (!token) {
      showToast('登录返回异常，请重试')
      return
    }
    wxSet('auth_token', token)
    if (data.refresh_token) wxSet('refresh_token', data.refresh_token)
    if (data.user) wxSet('user_info', data.user)
    wxSet('nine_lives_had_account', '1')
    closeLoginModal()
    renderAuthArea()
    showToast('登录成功，欢迎来到九龄广场！')
    const cb = state.pendingAfterLogin
    state.pendingAfterLogin = null
    if (typeof cb === 'function') cb()
    else loadPosts(true)
  }

  // ── 14. 事件初始化绑定 ──
  function setStatusFilter(st) {
    if (st === 'mine' && !isLoggedIn()) {
      requireLoginThen(() => setStatusFilter('mine'))
      return
    }
    state.filterStatus = st
    document.querySelectorAll('#statusTabs .pz-status-tab').forEach((b) => {
      b.classList.toggle('active', (b.getAttribute('data-status') || '') === st)
    })
    loadPosts(true)
  }

  function initEvents() {
    // 语言切换
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      currentLang = currentLang === 'zh' ? 'en' : 'zh'
      try { localStorage.setItem('plaza_lang', currentLang) } catch (e) {}
      applyI18nStatic()
    })

    // 顶部 & 悬浮 & Hero 发帖按钮
    document.getElementById('topPublishBtn').addEventListener('click', () => openPublishModal('help'))
    document.getElementById('emptyPublishBtn').addEventListener('click', () => openPublishModal('help'))
    document.querySelectorAll('[data-publish-mode]').forEach((btn) => {
      btn.addEventListener('click', () => openPublishModal(btn.getAttribute('data-publish-mode') || 'help'))
    })

    // 搜索防抖
    let searchTimer = null
    const searchInput = document.getElementById('searchInput')
    const searchClearBtn = document.getElementById('searchClearBtn')
    searchInput.addEventListener('input', () => {
      const val = searchInput.value.trim()
      searchClearBtn.classList.toggle('hidden', !val)
      clearTimeout(searchTimer)
      searchTimer = setTimeout(() => {
        state.query = val
        loadPosts(true)
      }, 320)
    })
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = ''
      searchClearBtn.classList.add('hidden')
      state.query = ''
      loadPosts(true)
    })

    // 排序
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value
      loadPosts(true)
    })

    // 状态 Tab
    document.querySelectorAll('#statusTabs .pz-status-tab').forEach((btn) => {
      btn.addEventListener('click', () => setStatusFilter(btn.getAttribute('data-status') || ''))
    })

    // 加载更多
    document.getElementById('loadMoreBtn').addEventListener('click', () => loadPosts(false))

    // 详情弹窗关闭 / 分享 / 删除
    document.getElementById('detailBackBtn').addEventListener('click', closePostDetail)
    document.getElementById('detailModal').addEventListener('click', (e) => {
      if (e.target.id === 'detailModal') closePostDetail()
    })
    document.getElementById('detailShareBtn').addEventListener('click', async () => {
      if (!state.activePost) return
      const url = `${window.location.origin}${window.location.pathname}#post=${encodeURIComponent(state.activePost.id)}`
      const shareText = `【九龄广场·猫咪真实化验单与治疗参考】${state.activePost.title}\n👉 点开看指标与九龄管家解读：${url}`
      try {
        await navigator.clipboard.writeText(shareText)
        showToast('已复制分享文案与直达链接，可直接粘贴到微信群！')
      } catch (e) {
        window.prompt('复制以下链接分享到微信群：', shareText)
      }
    })
    document.getElementById('detailDeleteBtn').addEventListener('click', async () => {
      if (!state.activePost) return
      if (!window.confirm('确定要删除这篇病例吗？删除后不可恢复。')) return
      try {
        await apiFetch(`/api/v1/plaza/posts/${encodeURIComponent(state.activePost.id)}`, { method: 'DELETE' })
        const delId = state.activePost.id
        closePostDetail()
        state.posts = state.posts.filter((x) => x.id !== delId)
        renderFeedCards()
        loadMeta()
        showToast('已删除该病例')
      } catch (err) {
        showToast(err.message || '删除失败')
      }
    })

    // Lightbox
    document.getElementById('lightboxCloseBtn').addEventListener('click', () => {
      document.getElementById('lightboxModal').classList.add('hidden')
    })
    document.getElementById('lightboxModal').addEventListener('click', (e) => {
      if (e.target.id === 'lightboxModal') document.getElementById('lightboxModal').classList.add('hidden')
    })

    // 发帖弹窗内交互
    document.getElementById('publishCloseBtn').addEventListener('click', closePublishModal)
    document.getElementById('publishCancelBtn').addEventListener('click', closePublishModal)
    document.querySelectorAll('#pubStatusChoices .pz-mode-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pubStatus = btn.getAttribute('data-val')
        document.querySelectorAll('#pubStatusChoices .pz-mode-choice').forEach((b) => {
          b.classList.toggle('active', b === btn)
        })
      })
    })

    document.getElementById('addIndicatorRowBtn').addEventListener('click', () => {
      syncIndicatorRowsFromDom()
      if (state.pubIndicators.length >= 8) {
        showToast('最多添加 8 项核心指标即可')
        return
      }
      state.pubIndicators.push({
        short: '',
        name: '',
        value: '',
        after_value: '',
        unit: '',
        flag: state.pubStatus === 'recovered' ? 'improved' : 'high',
      })
      renderIndicatorEditor()
    })

    // 上传化验单文件并自动触发 AI 提取
    const fileInput = document.getElementById('pubFileInput')
    fileInput.addEventListener('change', async () => {
      const files = Array.from(fileInput.files || [])
      fileInput.value = ''
      if (!files.length) return
      const slots = 4 - state.pubImages.length
      const picked = files.slice(0, slots)
      showToast('正在压缩并上传报告图…')
      let added = 0
      for (const f of picked) {
        try {
          const blob = await compressImageToBlob(f)
          const previewUrl = URL.createObjectURL(blob)
          const res = await uploadBlobToPlaza(blob, f.name || 'report.jpg')
          state.pubImages.push({ url: res.url, previewUrl })
          added++
        } catch (err) {
          showToast(err.message || '图片上传失败')
        }
      }
      renderPubImages()
      if (added > 0) {
        runAiReportAnalyze()
      }
    })

    document.getElementById('pubRunOcrBtn').addEventListener('click', runAiReportAnalyze)

    // 提交发布表单
    document.getElementById('publishForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      syncIndicatorRowsFromDom()
      const title = document.getElementById('pubTitle').value.trim()
      const summaryStory = document.getElementById('pubStory').value.trim()
      if (title.length < 4) {
        showToast('标题请至少写 4 个字哦')
        return
      }
      if (summaryStory.length < 10) {
        showToast('请多写两句症状经过或治疗感受（至少 10 个字）')
        return
      }

      const rawSub = document.getElementById('pubSubTags').value.trim()
      const subTags = rawSub
        ? rawSub.split(/[,，\s]+/).map((s) => s.trim().replace(/^#/, '')).filter(Boolean).slice(0, 5)
        : []

      const ageWeightRaw = document.getElementById('pubCatAge').value.trim()
      const validIndicators = state.pubIndicators.filter((i) => (i.short || i.name) && i.value)

      const submitBtn = document.getElementById('publishSubmitBtn')
      submitBtn.disabled = true
      submitBtn.textContent = '九龄管家正在生成一楼解读…'

      try {
        const res = await apiFetch('/api/v1/plaza/posts', {
          method: 'POST',
          body: JSON.stringify({
            disease_tag: state.pubTag,
            sub_tags: subTags,
            treatment_status: state.pubStatus,
            title,
            summary_story: summaryStory,
            cat_name: document.getElementById('pubCatName').value.trim(),
            cat_breed: document.getElementById('pubCatBreed').value.trim(),
            cat_age: ageWeightRaw,
            cat_weight: '',
            city: document.getElementById('pubCity').value.trim(),
            hospital_hint: document.getElementById('pubHospital').value.trim(),
            total_cost: Number(document.getElementById('pubCost').value || 0),
            duration_days: Number(document.getElementById('pubDays').value || 0),
            medications: document.getElementById('pubMeds').value.trim(),
            report_images: state.pubImages.map((x) => x.url),
            indicators: validIndicators,
            wait_butler: true,
          }),
        })

        // 重置发帖表单并打开新发布的帖子看九龄管家一楼解读！
        document.getElementById('publishForm').reset()
        state.pubImages = []
        state.pubIndicators = []
        document.getElementById('pubPrivacyAlert').classList.add('hidden')
        closePublishModal()
        await loadMeta()
        await loadPosts(true)
        if (res.post && res.post.id) {
          openPostDetail(res.post.id)
        }
        showToast('发布成功！九龄管家已在一楼就位')
      } catch (err) {
        showToast(err.message || '发布失败，请稍后重试')
      } finally {
        submitBtn.disabled = false
        submitBtn.textContent = '发布并召唤九龄管家解读'
      }
    })

    // 登录弹窗切换与提交
    document.getElementById('loginCloseBtn').addEventListener('click', closeLoginModal)
    document.getElementById('loginModal').addEventListener('click', (e) => {
      if (e.target.id === 'loginModal') closeLoginModal()
    })
    document.querySelectorAll('#loginModeTabs .pz-login-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.getAttribute('data-mode')
        document.querySelectorAll('#loginModeTabs .pz-login-tab').forEach((tEl) => tEl.classList.toggle('active', tEl === tab))
        document.getElementById('loginOtpForm').classList.toggle('hidden', mode !== 'email_otp')
        document.getElementById('loginEmailPwdForm').classList.toggle('hidden', mode !== 'email_pwd')
        document.getElementById('loginPhonePwdForm').classList.toggle('hidden', mode !== 'phone_pwd')
      })
    })

    // 发送邮箱验证码
    const sendOtpBtn = document.getElementById('sendOtpBtn')
    sendOtpBtn.addEventListener('click', async () => {
      if (state.otpCountdown > 0) return
      const email = document.getElementById('otpEmail').value.trim()
      if (!email || !email.includes('@')) {
        showToast('请先输入正确的邮箱地址')
        return
      }
      sendOtpBtn.disabled = true
      sendOtpBtn.textContent = '发送中…'
      try {
        const res = await apiFetch('/api/v1/auth/send_email_code', {
          method: 'POST',
          body: JSON.stringify({ email }),
        })
        if (res.debug_code) {
          document.getElementById('otpCode').value = res.debug_code
          showToast('开发模式验证码已自动填入：' + res.debug_code)
        } else {
          showToast('验证码已发至邮箱，请查收（留意垃圾箱）')
        }
        state.otpCountdown = 60
        clearInterval(state.otpTimer)
        state.otpTimer = setInterval(() => {
          state.otpCountdown--
          if (state.otpCountdown <= 0) {
            clearInterval(state.otpTimer)
            sendOtpBtn.disabled = false
            sendOtpBtn.textContent = '获取验证码'
          } else {
            sendOtpBtn.textContent = `${state.otpCountdown}s 后重发`
          }
        }, 1000)
      } catch (err) {
        sendOtpBtn.disabled = false
        sendOtpBtn.textContent = '获取验证码'
        showToast(err.message || '发送验证码失败')
      }
    })

    document.getElementById('loginOtpForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const email = document.getElementById('otpEmail').value.trim()
      const code = document.getElementById('otpCode').value.trim()
      const nickname = document.getElementById('otpNickname').value.trim()
      const btn = document.getElementById('otpSubmitBtn')
      btn.disabled = true
      try {
        const data = await apiFetch('/api/v1/auth/email_code_login', {
          method: 'POST',
          body: JSON.stringify({ email, code, nickname }),
        })
        handleLoginSuccess(data)
      } catch (err) {
        showToast(err.message || '验证码登录失败')
      } finally {
        btn.disabled = false
      }
    })

    document.getElementById('loginEmailPwdForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const email = document.getElementById('pwdEmail').value.trim()
      const password = document.getElementById('pwdEmailPass').value
      try {
        const data = await apiFetch('/api/v1/auth/email_login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        })
        handleLoginSuccess(data)
      } catch (err) {
        showToast(err.message || '邮箱或密码错误')
      }
    })

    document.getElementById('loginPhonePwdForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const phone = document.getElementById('pwdPhone').value.trim()
      const password = document.getElementById('pwdPhonePass').value
      try {
        const data = await apiFetch('/api/v1/auth/phone_password_login', {
          method: 'POST',
          body: JSON.stringify({ phone, password }),
        })
        handleLoginSuccess(data)
      } catch (err) {
        showToast(err.message || '手机号或密码错误')
      }
    })

    // 支持微信群深链打开特定病例 (#post=plz_xxx)
    window.addEventListener('hashchange', () => {
      const h = window.location.hash || ''
      if (h.startsWith('#post=')) {
        const pid = decodeURIComponent(h.slice(6))
        if (!state.activePost || state.activePost.id !== pid) {
          openPostDetail(pid, false)
        }
      }
    })

    initMaskCanvasEvents()
  }

  // ── 15. 启动入口 ──
  function boot() {
    applyI18nStatic()
    initEvents()
    loadMeta()
    loadPosts(true)

    if ((window.location.hash || '').startsWith('#post=')) {
      const pid = decodeURIComponent(window.location.hash.slice(6))
      if (pid) openPostDetail(pid, false)
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot)
  } else {
    boot()
  }
})()
