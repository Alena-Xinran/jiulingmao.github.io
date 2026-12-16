/* 九龄广场 · 小红书风极简前端逻辑（底层保留完整 AI 指标结构化入库，前台极致清爽） */
(function () {
  'use strict'

  // ── 1. API 地址 ──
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

  // ── 2. 与 cat_web 互通的存储 ──
  function wxGet(k) {
    try {
      const s = localStorage.getItem('wx:' + k)
      if (!s) return ''
      const o = JSON.parse(s)
      return o && 'v' in o ? o.v : ''
    } catch (e) { return '' }
  }
  function wxSet(k, v) {
    try { localStorage.setItem('wx:' + k, JSON.stringify({ v })) } catch (e) {}
  }
  function wxRemove(k) {
    try { localStorage.removeItem('wx:' + k) } catch (e) {}
  }

  // ── 3. 一级状态 Tab + 二级病种子列表（可组合筛选） ──
  const STATUS_TABS = [
    { id: '', label: '全部' },
    { id: 'help', label: '求助中' },
    { id: 'recovered', label: '已康复' },
    { id: 'treating', label: '治疗中' },
  ]

  const DISEASE_SUBTAGS = [
    { id: '', label: '全部病种' },
    { id: '传腹', label: '传腹' },
    { id: '慢性肾衰', label: '肾衰' },
    { id: '口炎', label: '口炎' },
    { id: '尿闭/泌尿', label: '尿闭' },
    { id: '软便/肠胃', label: '软便肠胃' },
    { id: '肝胆/胰腺炎', label: '肝胆胰腺' },
    { id: '猫鼻支/呼吸道', label: '鼻支' },
    { id: '皮肤/猫藓', label: '猫藓' },
    { id: '糖尿病/内分泌', label: '糖尿病' },
    { id: '体检/其他', label: '体检/其他' },
  ]

  const PUB_TAGS = [
    { id: '传腹', label: '传腹' },
    { id: '慢性肾衰', label: '慢性肾衰' },
    { id: '口炎', label: '口炎牙科' },
    { id: '尿闭/泌尿', label: '尿闭泌尿' },
    { id: '软便/肠胃', label: '软便肠胃' },
    { id: '肝胆/胰腺炎', label: '肝胆胰腺' },
    { id: '猫鼻支/呼吸道', label: '鼻支呼吸' },
    { id: '皮肤/猫藓', label: '猫藓皮肤' },
    { id: '糖尿病/内分泌', label: '糖尿病' },
    { id: '体检/其他', label: '体检/其他' },
  ]

  const state = {
    filterStatus: '', // '' | 'help' | 'recovered' | 'treating' | 'mine'
    filterTag: '',    // '' | '传腹' | '慢性肾衰' | ...
    query: '',
    posts: [],
    offset: 0,
    limit: 24,
    hasMore: false,
    loading: false,

    activePost: null,
    activeComments: [],
    replyTo: null,
    butlerTimer: null,

    // 发帖状态（AI 指标在后台静默存，不拿大表格吓用户）
    pubStatus: 'help',
    pubTag: '体检/其他',
    pubImages: [],
    autoIndicators: [],

    pendingAction: null,
    otpSec: 0,
    otpTimer: null,

    maskIdx: -1,
    maskImg: null,
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  function mediaUrl(u) {
    if (!u) return ''
    if (/^https?:\/\//i.test(u) || u.startsWith('data:')) return u
    return API_BASE + (u.startsWith('/') ? u : '/' + u)
  }

  function timeAgo(ts) {
    if (!ts) return ''
    const d = Math.max(0, Date.now() / 1000 - Number(ts))
    if (d < 60) return '刚刚'
    if (d < 3600) return Math.floor(d / 60) + '分钟前'
    if (d < 86400) return Math.floor(d / 3600) + '小时前'
    if (d < 86400 * 30) return Math.floor(d / 86400) + '天前'
    const dt = new Date(Number(ts) * 1000)
    return `${dt.getMonth() + 1}-${dt.getDate()}`
  }

  let toastT = null
  function toast(msg) {
    const el = document.getElementById('toast')
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toastT)
    toastT = setTimeout(() => el.classList.add('hidden'), 2400)
  }

  function token() { return wxGet('auth_token') || '' }
  function user() { return wxGet('user_info') || null }

  async function tryRefresh() {
    const rt = wxGet('refresh_token')
    if (!rt) return false
    try {
      const r = await fetch(API_BASE + '/api/v1/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: rt }),
      })
      if (!r.ok) return false
      const d = await r.json()
      const tk = d.access_token || d.token
      if (tk) {
        wxSet('auth_token', tk)
        if (d.refresh_token) wxSet('refresh_token', d.refresh_token)
        return true
      }
    } catch (e) {}
    return false
  }

  async function api(path, opts = {}, retried = false) {
    const headers = Object.assign({}, opts.headers || {})
    const tk = token()
    if (tk) headers['Authorization'] = 'Bearer ' + tk
    if (!(opts.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json'
    }
    const resp = await fetch(API_BASE + path, Object.assign({}, opts, { headers }))
    if (resp.status === 401 && tk && !retried) {
      if (await tryRefresh()) return api(path, opts, true)
      wxRemove('auth_token')
      wxRemove('user_info')
      wxRemove('refresh_token')
      renderAuth()
    }
    let data = {}
    try { data = await resp.json() } catch (e) {}
    if (!resp.ok) {
      throw new Error((data && (data.detail || data.message)) || `请求失败 (${resp.status})`)
    }
    return data
  }

  function needLogin(fn) {
    if (token()) {
      fn()
      return
    }
    state.pendingAction = fn
    document.getElementById('loginModal').classList.remove('hidden')
  }

  // ── 4. 顶栏账号与单行频道 ──
  function renderAuth() {
    const box = document.getElementById('authArea')
    if (token()) {
      const u = user() || {}
      const name = u.nickname || (u.email ? u.email.split('@')[0] : '我')
      box.innerHTML = `<button type="button" class="x-user-btn" id="meBtn"><span class="x-ava">${esc(String(name).slice(0, 1))}</span></button>`
      document.getElementById('meBtn').addEventListener('click', () => {
        if (window.confirm(`当前账号：${name}\n确定退出登录吗？`)) {
          wxRemove('auth_token')
          wxRemove('user_info')
          wxRemove('refresh_token')
          renderAuth()
          if (state.filterStatus === 'mine') {
            state.filterStatus = ''
          }
          renderChannels()
          loadFeed(true)
          toast('已退出登录')
        }
      })
    } else {
      box.innerHTML = `<button type="button" class="x-text-btn" id="loginOpenBtn">登录</button>`
      document.getElementById('loginOpenBtn').addEventListener('click', () => {
        state.pendingAction = null
        document.getElementById('loginModal').classList.remove('hidden')
      })
    }
  }

  function renderChannels() {
    const sBar = document.getElementById('statusBar')
    const list = token() ? STATUS_TABS.concat([{ id: 'mine', label: '我的' }]) : STATUS_TABS
    sBar.innerHTML = list.map((c) => `
      <button type="button" class="x-chan ${state.filterStatus === c.id ? 'active' : ''}" data-st="${esc(c.id)}">${esc(c.label)}</button>
    `).join('')
    sBar.querySelectorAll('.x-chan').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterStatus = btn.getAttribute('data-st') || ''
        renderChannels()
        loadFeed(true)
      })
    })

    const dBar = document.getElementById('diseaseBar')
    dBar.innerHTML = DISEASE_SUBTAGS.map((t) => `
      <button type="button" class="x-subtag ${state.filterTag === t.id ? 'active' : ''}" data-tg="${esc(t.id)}">${t.id ? '#' + esc(t.label) : esc(t.label)}</button>
    `).join('')
    dBar.querySelectorAll('.x-subtag').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterTag = btn.getAttribute('data-tg') || ''
        renderChannels()
        loadFeed(true)
      })
    })
  }

  // ── 5. 小红书风极简笔记流（每张卡只有：封面 + 标题 + 作者点赞） ──
  async function loadFeed(reset = true) {
    if (state.loading) return
    state.loading = true
    const loadEl = document.getElementById('feedLoading')
    const emptyEl = document.getElementById('feedEmpty')
    const gridEl = document.getElementById('feedGrid')
    const moreBtn = document.getElementById('loadMoreBtn')

    if (reset) {
      state.offset = 0
      state.posts = []
      gridEl.innerHTML = ''
      emptyEl.classList.add('hidden')
      moreBtn.classList.add('hidden')
      loadEl.classList.remove('hidden')
    }

    try {
      const qs = new URLSearchParams()
      if (state.filterStatus === 'mine') qs.set('mine', 'true')
      else if (state.filterStatus) qs.set('status', state.filterStatus)

      if (state.filterTag) qs.set('disease_tag', state.filterTag)

      if (state.query) qs.set('q', state.query)
      qs.set('limit', String(state.limit))
      qs.set('offset', String(state.offset))

      const data = await api('/api/v1/plaza/posts?' + qs.toString())
      const items = Array.isArray(data.items) ? data.items : []
      state.posts = reset ? items : state.posts.concat(items)
      state.offset = state.posts.length
      state.hasMore = Boolean(data.has_more)

      loadEl.classList.add('hidden')
      renderCards()
      emptyEl.classList.toggle('hidden', state.posts.length > 0)
      moreBtn.classList.toggle('hidden', !state.hasMore)
    } catch (err) {
      loadEl.classList.add('hidden')
      toast(err.message || '加载失败')
    } finally {
      state.loading = false
    }
  }

  function buildCoverHtml(p) {
    const st = p.treatment_status || 'help'
    const badgeTxt = st === 'recovered' ? '已康复' : (st === 'treating' ? '治疗中' : '求支招')

    // 有上传照片：直接展示干净封面图 + 左上角极简胶囊
    if (Array.isArray(p.report_images) && p.report_images.length > 0) {
      return `
        <div class="x-cover">
          <img src="${esc(mediaUrl(p.report_images[0]))}" alt="" loading="lazy" />
          <span class="x-corner-badge ${esc(st)}">${esc(badgeTxt)}</span>
        </div>
      `
    }

    // 无照片：小红书风「清爽大字卡封面」（只突显最核心的 1 个数字变化或短句，绝不堆砌！）
    const firstInd = Array.isArray(p.indicators) && p.indicators.length ? p.indicators[0] : null
    let labelHtml = ''
    let mainText = ''
    if (firstInd) {
      labelHtml = `<div class="x-tc-label">${esc(firstInd.name || firstInd.short)}</div>`
      mainText = firstInd.after_value
        ? `${firstInd.value} → ${firstInd.after_value}`
        : `${firstInd.value}${firstInd.unit ? ' ' + firstInd.unit : ''}`
    } else {
      mainText = (p.title || '').slice(0, 18)
    }

    const footParts = [badgeTxt]
    if (p.total_cost > 0) footParts.push(`¥${p.total_cost.toLocaleString()}`)
    else if (p.butler_reply) footParts.push('管家已解读')

    return `
      <div class="x-cover">
        <div class="x-text-cover ${esc(st)}">
          <div class="x-tc-tag">#${esc(p.disease_tag || '病例')}</div>
          <div class="x-tc-center">
            ${labelHtml}
            <div class="x-tc-main">${esc(mainText)}</div>
          </div>
          <div class="x-tc-foot">${esc(footParts.join(' · '))}</div>
        </div>
      </div>
    `
  }

  function renderCards() {
    const gridEl = document.getElementById('feedGrid')
    gridEl.innerHTML = state.posts.map((p) => {
      const nick = (p.author && p.author.nickname) || '猫友'
      const likes = (p.helpful_count || 0) + (p.hug_count || 0)
      return `
        <article class="x-card" data-id="${esc(p.id)}">
          ${buildCoverHtml(p)}
          <div class="x-card-body">
            <h3 class="x-card-title">${esc(p.title)}</h3>
            <div class="x-card-foot">
              <div class="x-card-user">
                <span class="x-ava">${esc(String(nick).slice(0, 1))}</span>
                <span class="x-card-uname">${esc(nick)}</span>
              </div>
              <button type="button" class="x-like-btn ${p.my_helpful ? 'liked' : ''}" data-like="${esc(p.id)}">
                <span>${p.my_helpful ? '♥' : '♡'}</span>
                <span>${likes}</span>
              </button>
            </div>
          </div>
        </article>
      `
    }).join('')

    gridEl.querySelectorAll('.x-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const likeBtn = e.target.closest('[data-like]')
        if (likeBtn) {
          e.stopPropagation()
          toggleLike(likeBtn.getAttribute('data-like'))
          return
        }
        openDetail(card.getAttribute('data-id'))
      })
    })
  }

  async function toggleLike(postId) {
    needLogin(async () => {
      try {
        const res = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}/react`, {
          method: 'POST',
          body: JSON.stringify({ kind: 'helpful' }),
        })
        const item = state.posts.find((x) => x.id === postId)
        if (item) {
          item.helpful_count = res.helpful_count
          item.hug_count = res.hug_count
          item.my_helpful = res.active
          renderCards()
        }
        if (state.activePost && state.activePost.id === postId) {
          state.activePost.helpful_count = res.helpful_count
          state.activePost.hug_count = res.hug_count
          state.activePost.my_helpful = res.active
          syncBottomBarLike()
        }
      } catch (err) {
        toast(err.message || '操作失败')
      }
    })
  }

  // ── 6. 极简笔记详情页 ──
  function syncBottomBarLike() {
    const p = state.activePost
    if (!p) return
    const btn = document.getElementById('barLikeBtn')
    const ico = document.getElementById('barLikeIcon')
    const cnt = document.getElementById('barLikeCount')
    const likes = (p.helpful_count || 0) + (p.hug_count || 0)
    btn.classList.toggle('liked', Boolean(p.my_helpful))
    ico.textContent = p.my_helpful ? '♥' : '♡'
    cnt.textContent = likes
  }

  async function openDetail(postId, setHash = true) {
    if (!postId) return
    clearInterval(state.butlerTimer)
    state.replyTo = null
    const modal = document.getElementById('detailModal')
    const body = document.getElementById('detailBody')
    modal.classList.remove('hidden')
    document.body.style.overflow = 'hidden'
    document.getElementById('detailDeleteBtn').classList.add('hidden')
    document.getElementById('detailAuthorTop').innerHTML = ''
    document.getElementById('commentBarInput').placeholder = '说点什么，分享同病经验…'
    body.innerHTML = `<div class="x-state"><div class="x-spinner"></div></div>`

    if (setHash) history.replaceState(null, '', `#post=${encodeURIComponent(postId)}`)

    try {
      const data = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`)
      state.activePost = data.post
      state.activeComments = data.comments || []
      renderDetail()

      if (!state.activePost.butler_reply && state.activePost.butler_status === 'pending') {
        let n = 0
        state.butlerTimer = setInterval(async () => {
          n++
          if (n > 6 || !state.activePost || state.activePost.id !== postId) {
            clearInterval(state.butlerTimer)
            return
          }
          try {
            const fresh = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`)
            if (fresh.post && fresh.post.butler_reply) {
              clearInterval(state.butlerTimer)
              state.activePost = fresh.post
              renderDetail()
            }
          } catch (e) {}
        }, 3500)
      }
    } catch (err) {
      body.innerHTML = `<div class="x-state"><p>${esc(err.message || '加载失败')}</p></div>`
    }
  }

  function closeDetail() {
    clearInterval(state.butlerTimer)
    state.activePost = null
    document.getElementById('detailModal').classList.add('hidden')
    document.body.style.overflow = ''
    if (window.location.hash.startsWith('#post=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  function renderDetail() {
    const p = state.activePost
    if (!p) return
    const nick = (p.author && p.author.nickname) || '猫友'
    document.getElementById('detailAuthorTop').innerHTML = `
      <span class="x-ava">${esc(String(nick).slice(0, 1))}</span>
      <span>${esc(nick)}</span>
    `
    document.getElementById('detailDeleteBtn').classList.toggle('hidden', !p.is_mine)
    syncBottomBarLike()

    const imgs = Array.isArray(p.report_images) ? p.report_images : []
    const photosHtml = imgs.length
      ? `<div class="x-note-photos">${imgs.map((u) => `<img src="${esc(mediaUrl(u))}" data-zoom="${esc(mediaUrl(u))}" alt="" />`).join('')}</div>`
      : ''

    // 轻盈胶囊行：把指标、花费、猫咪信息化成一行干净的小标签
    const chips = []
    chips.push(`<span class="x-lchip">#${esc(p.disease_tag)}</span>`)
    if (p.total_cost > 0) chips.push(`<span class="x-lchip">花费 ¥${p.total_cost.toLocaleString()}</span>`)
    if (p.duration_days > 0) chips.push(`<span class="x-lchip">${p.duration_days}天</span>`)
    const cat = p.cat_profile || {}
    const catTxt = [cat.name, cat.breed, cat.age].filter(Boolean).join('·')
    if (catTxt) chips.push(`<span class="x-lchip">🐱 ${esc(catTxt)}</span>`)

    ;(p.indicators || []).forEach((ind) => {
      const cls = ind.flag === 'improved' ? 'good' : (ind.flag === 'normal' ? '' : 'bad')
      const val = ind.after_value ? `${ind.value}→${ind.after_value}` : `${ind.value}${ind.unit ? ind.unit : ''}`
      chips.push(`<span class="x-lchip ${cls}">${esc(ind.name || ind.short)} ${esc(val)}</span>`)
    })

    const medsHtml = p.medications
      ? `<div class="x-note-meds">💊 治疗/用药：${esc(p.medications)}</div>`
      : ''

    const metaBits = [timeAgo(p.created_at), p.city].filter(Boolean).join(' · ')

    // 九龄管家置顶首评（自然融入评论区顶部）
    let butlerHtml = ''
    if (p.butler_reply && p.butler_reply.headline) {
      const b = p.butler_reply
      const tips = Array.isArray(b.action_tips) ? b.action_tips : []
      butlerHtml = `
        <div class="x-butler-pin">
          <div class="x-butler-head">
            <span>🐱 九龄管家</span>
            <span class="x-pin-tag">官方置顶解读</span>
          </div>
          <p class="x-butler-title">${esc(b.headline)}</p>
          ${b.indicator_explain ? `<p class="x-butler-body">${esc(b.indicator_explain)}</p>` : ''}
          ${tips.length ? `<ul class="x-butler-list">${tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        </div>
      `
    } else if (p.butler_status === 'pending') {
      butlerHtml = `
        <div class="x-butler-pin">
          <div class="x-butler-head"><span>🐱 九龄管家正在阅读化验单生成解读…</span></div>
        </div>
      `
    }

    const commentsHtml = state.activeComments.map((c) => {
      const cn = (c.author && c.author.nickname) || '猫友'
      const badge = c.author && c.author.badge ? `<span class="x-cbadge">${esc(c.author.badge)}</span>` : ''
      const prefix = c.reply_to_nickname ? `<span style="color:var(--primary-dark)">回复 @${esc(c.reply_to_nickname)}：</span>` : ''
      const del = c.is_mine ? `<button type="button" class="x-text-btn" style="font-size:12px;padding:0 4px" data-del-c="${esc(c.id)}">删除</button>` : ''
      return `
        <div class="x-citem" data-reply-c="${esc(c.id)}" data-reply-n="${esc(cn)}">
          <div class="x-ctop">
            <span class="x-cname">${esc(cn)}</span>
            ${badge}
            <span class="x-ctime">${esc(timeAgo(c.created_at))} ${del}</span>
          </div>
          <p class="x-ctext">${prefix}${esc(c.content)}</p>
        </div>
      `
    }).join('')

    const body = document.getElementById('detailBody')
    body.innerHTML = `
      ${photosHtml}
      <h1 class="x-note-title">${esc(p.title)}</h1>
      <p class="x-note-story">${esc(p.summary_story)}</p>
      <div class="x-light-chips">${chips.join('')}</div>
      ${medsHtml}
      <div class="x-note-meta">${esc(metaBits)}</div>
      ${butlerHtml}
      <div class="x-comments-title">共 ${state.activeComments.length} 条猫友讨论（点击评论可回复）</div>
      <div>${commentsHtml}</div>
    `

    body.querySelectorAll('[data-zoom]').forEach((img) => {
      img.addEventListener('click', () => {
        document.getElementById('lightboxImg').src = img.getAttribute('data-zoom')
        document.getElementById('lightbox').classList.remove('hidden')
      })
    })

    body.querySelectorAll('[data-reply-c]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-del-c]')) return
        state.replyTo = {
          id: row.getAttribute('data-reply-c'),
          nick: row.getAttribute('data-reply-n'),
        }
        const inp = document.getElementById('commentBarInput')
        inp.placeholder = `回复 @${state.replyTo.nick}：`
        inp.focus()
      })
    })

    body.querySelectorAll('[data-del-c]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation()
        if (!window.confirm('删除这条评论？')) return
        const cid = btn.getAttribute('data-del-c')
        try {
          await api(`/api/v1/plaza/comments/${encodeURIComponent(cid)}`, { method: 'DELETE' })
          state.activeComments = state.activeComments.filter((x) => x.id !== cid)
          renderDetail()
          toast('已删除')
        } catch (err) {
          toast(err.message || '删除失败')
        }
      })
    })
  }

  // ── 7. 极简发帖（图片压缩 + 静默 AI 提取 + 隐私打码） ──
  function renderPubTagPills() {
    const box = document.getElementById('pubTagPills')
    box.innerHTML = PUB_TAGS.map((t) => `
      <button type="button" class="x-pill ${state.pubTag === t.id ? 'active' : ''}" data-pt="${esc(t.id)}">#${esc(t.label)}</button>
    `).join('')
    box.querySelectorAll('[data-pt]').forEach((b) => {
      b.addEventListener('click', () => {
        state.pubTag = b.getAttribute('data-pt')
        renderPubTagPills()
      })
    })
  }

  function openPublish() {
    needLogin(() => {
      renderPubTagPills()
      renderPubThumbs()
      document.getElementById('publishModal').classList.remove('hidden')
      document.body.style.overflow = 'hidden'
    })
  }

  function closePublish() {
    document.getElementById('publishModal').classList.add('hidden')
    document.body.style.overflow = ''
  }

  function compressImg(file, maxSide = 1800) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const img = new Image()
        img.onload = () => {
          let w = img.naturalWidth || img.width
          let h = img.naturalHeight || img.height
          if (Math.max(w, h) > maxSide) {
            const r = maxSide / Math.max(w, h)
            w = Math.round(w * r)
            h = Math.round(h * r)
          }
          const c = document.createElement('canvas')
          c.width = w
          c.height = h
          const ctx = c.getContext('2d')
          ctx.fillStyle = '#fff'
          ctx.fillRect(0, 0, w, h)
          ctx.drawImage(img, 0, 0, w, h)
          c.toBlob((b) => (b ? resolve(b) : reject(new Error('压缩失败'))), 'image/jpeg', 0.86)
        }
        img.onerror = () => reject(new Error('图片读取失败'))
        img.src = reader.result
      }
      reader.onerror = () => reject(new Error('图片读取失败'))
      reader.readAsDataURL(file)
    })
  }

  async function uploadBlob(blob) {
    const fd = new FormData()
    fd.append('file', blob, 'report.jpg')
    return api('/api/v1/plaza/upload-image', { method: 'POST', body: fd })
  }

  function renderPubThumbs() {
    const wrap = document.getElementById('pubImageList')
    const trig = document.getElementById('pubUploadTrigger')
    wrap.querySelectorAll('.x-thumb').forEach((n) => n.remove())

    state.pubImages.forEach((it, i) => {
      const d = document.createElement('div')
      d.className = 'x-thumb'
      d.innerHTML = `
        <img src="${esc(it.preview || mediaUrl(it.url))}" alt="" />
        <button type="button" class="x-thumb-del" data-rm="${i}">×</button>
        <button type="button" class="x-thumb-mask" data-mk="${i}">打码</button>
      `
      wrap.insertBefore(d, trig)
    })
    trig.classList.toggle('hidden', state.pubImages.length >= 4)

    wrap.querySelectorAll('[data-rm]').forEach((b) => {
      b.addEventListener('click', () => {
        state.pubImages.splice(Number(b.getAttribute('data-rm')), 1)
        renderPubThumbs()
      })
    })
    wrap.querySelectorAll('[data-mk]').forEach((b) => {
      b.addEventListener('click', () => openMask(Number(b.getAttribute('data-mk'))))
    })
  }

  async function silentAnalyzeImages() {
    const hintBox = document.getElementById('pubAiHint')
    if (!state.pubImages.length) {
      hintBox.classList.add('hidden')
      return
    }
    hintBox.textContent = '✨ 九龄管家正在后台识别化验单指标…'
    hintBox.classList.remove('hidden')
    try {
      const res = await api('/api/v1/plaza/analyze-report', {
        method: 'POST',
        body: JSON.stringify({
          image_urls: state.pubImages.map((x) => x.url),
          user_hint: document.getElementById('pubTitle').value.trim(),
        }),
      })
      if (Array.isArray(res.indicators) && res.indicators.length) {
        state.autoIndicators = res.indicators
      }
      if (res.suggested_disease_tag) {
        state.pubTag = res.suggested_disease_tag
        renderPubTagPills()
      }
      const titleInp = document.getElementById('pubTitle')
      if (res.draft_title && !titleInp.value.trim()) {
        titleInp.value = res.draft_title
      }
      if (res.privacy_notice) {
        hintBox.textContent = `🛡️ 提醒：${res.privacy_notice}（点照片下方「打码」可涂掉姓名电话）`
      } else if (state.autoIndicators.length) {
        hintBox.textContent = `✨ 已自动识别 ${state.autoIndicators.length} 项化验单指标，发布后九龄管家将置顶解读`
      } else {
        hintBox.classList.add('hidden')
      }
    } catch (e) {
      hintBox.classList.add('hidden')
    }
  }

  // ── 8. 隐私涂抹打码 ──
  function openMask(idx) {
    const item = state.pubImages[idx]
    if (!item) return
    state.maskIdx = idx
    const canvas = document.getElementById('maskCanvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      state.maskImg = img
      canvas.width = img.naturalWidth || img.width
      canvas.height = img.naturalHeight || img.height
      ctx.drawImage(img, 0, 0)
      document.getElementById('maskModal').classList.remove('hidden')
    }
    img.src = item.preview || mediaUrl(item.url)
  }

  function bindMaskEvents() {
    const canvas = document.getElementById('maskCanvas')
    const ctx = canvas.getContext('2d')
    let drawing = false
    let prev = null

    function pt(e) {
      const r = canvas.getBoundingClientRect()
      const cx = e.touches ? e.touches[0].clientX : e.clientX
      const cy = e.touches ? e.touches[0].clientY : e.clientY
      return {
        x: ((cx - r.left) / r.width) * canvas.width,
        y: ((cy - r.top) / r.height) * canvas.height,
      }
    }
    function line(p) {
      ctx.save()
      ctx.strokeStyle = '#26211d'
      ctx.lineCap = 'round'
      ctx.lineWidth = Math.max(22, Math.round(Math.max(canvas.width, canvas.height) * 0.028))
      ctx.beginPath()
      ctx.moveTo(prev.x, prev.y)
      ctx.lineTo(p.x, p.y)
      ctx.stroke()
      ctx.restore()
      prev = p
    }
    const start = (e) => { e.preventDefault(); drawing = true; prev = pt(e); line({ x: prev.x + 0.5, y: prev.y + 0.5 }) }
    const move = (e) => { if (!drawing) return; e.preventDefault(); line(pt(e)) }
    const end = () => { drawing = false }

    canvas.addEventListener('mousedown', start)
    canvas.addEventListener('mousemove', move)
    window.addEventListener('mouseup', end)
    canvas.addEventListener('touchstart', start, { passive: false })
    canvas.addEventListener('touchmove', move, { passive: false })
    canvas.addEventListener('touchend', end)

    document.getElementById('maskResetBtn').addEventListener('click', () => {
      if (state.maskImg) ctx.drawImage(state.maskImg, 0, 0)
    })
    document.getElementById('maskCancelBtn').addEventListener('click', () => {
      document.getElementById('maskModal').classList.add('hidden')
    })
    document.getElementById('maskSaveBtn').addEventListener('click', () => {
      const btn = document.getElementById('maskSaveBtn')
      btn.disabled = true
      canvas.toBlob(async (blob) => {
        try {
          const up = await uploadBlob(blob)
          state.pubImages[state.maskIdx] = { url: up.url, preview: URL.createObjectURL(blob) }
          renderPubThumbs()
          document.getElementById('maskModal').classList.add('hidden')
          toast('已保存打码图片')
        } catch (err) {
          toast(err.message || '保存失败')
        } finally {
          btn.disabled = false
        }
      }, 'image/jpeg', 0.88)
    })
  }

  // ── 9. 事件绑定 ──
  function bindEvents() {
    document.getElementById('topPublishBtn').addEventListener('click', openPublish)
    document.getElementById('emptyPublishBtn').addEventListener('click', openPublish)
    document.getElementById('mobileFabBtn').addEventListener('click', openPublish)

    // 搜索
    let st = null
    const sInp = document.getElementById('searchInput')
    const sClr = document.getElementById('searchClearBtn')
    sInp.addEventListener('input', () => {
      const v = sInp.value.trim()
      sClr.classList.toggle('hidden', !v)
      clearTimeout(st)
      st = setTimeout(() => {
        state.query = v
        loadFeed(true)
      }, 300)
    })
    sClr.addEventListener('click', () => {
      sInp.value = ''
      sClr.classList.add('hidden')
      state.query = ''
      loadFeed(true)
    })

    document.getElementById('loadMoreBtn').addEventListener('click', () => loadFeed(false))

    // 详情弹窗
    document.getElementById('detailCloseBtn').addEventListener('click', closeDetail)
    document.getElementById('detailModal').addEventListener('click', (e) => {
      if (e.target.id === 'detailModal') closeDetail()
    })
    document.getElementById('barLikeBtn').addEventListener('click', () => {
      if (state.activePost) toggleLike(state.activePost.id)
    })
    document.getElementById('detailShareBtn').addEventListener('click', async () => {
      if (!state.activePost) return
      const url = `${window.location.origin}${window.location.pathname}#post=${encodeURIComponent(state.activePost.id)}`
      const txt = `${state.activePost.title} - 九龄广场\n${url}`
      try {
        await navigator.clipboard.writeText(txt)
        toast('分享链接已复制，可直接发微信群')
      } catch (e) {
        window.prompt('复制链接分享：', txt)
      }
    })
    document.getElementById('detailDeleteBtn').addEventListener('click', async () => {
      if (!state.activePost || !window.confirm('确定删除这篇笔记吗？')) return
      try {
        const id = state.activePost.id
        await api(`/api/v1/plaza/posts/${encodeURIComponent(id)}`, { method: 'DELETE' })
        closeDetail()
        state.posts = state.posts.filter((x) => x.id !== id)
        renderCards()
        toast('已删除')
      } catch (err) {
        toast(err.message || '删除失败')
      }
    })

    // 底部一句发评论
    document.getElementById('commentBarForm').addEventListener('submit', (e) => {
      e.preventDefault()
      if (!state.activePost) return
      const inp = document.getElementById('commentBarInput')
      const content = inp.value.trim()
      if (!content) return
      needLogin(async () => {
        const btn = document.getElementById('barSendBtn')
        btn.disabled = true
        try {
          const res = await api(`/api/v1/plaza/posts/${encodeURIComponent(state.activePost.id)}/comments`, {
            method: 'POST',
            body: JSON.stringify({
              content,
              reply_to_id: state.replyTo ? state.replyTo.id : '',
            }),
          })
          inp.value = ''
          inp.placeholder = '说点什么，分享同病经验…'
          state.replyTo = null
          state.activeComments.push(res.comment)
          renderDetail()
          toast('评论成功')
        } catch (err) {
          toast(err.message || '发送失败')
        } finally {
          btn.disabled = false
        }
      })
    })

    // 极简发帖
    document.getElementById('publishCloseBtn').addEventListener('click', closePublish)
    document.querySelectorAll('#pubStatusPills .x-pill').forEach((b) => {
      b.addEventListener('click', () => {
        state.pubStatus = b.getAttribute('data-val')
        document.querySelectorAll('#pubStatusPills .x-pill').forEach((x) => x.classList.toggle('active', x === b))
      })
    })

    const fInp = document.getElementById('pubFileInput')
    fInp.addEventListener('change', async () => {
      const files = Array.from(fInp.files || []).slice(0, 4 - state.pubImages.length)
      fInp.value = ''
      if (!files.length) return
      toast('上传中…')
      let ok = 0
      for (const f of files) {
        try {
          const blob = await compressImg(f)
          const up = await uploadBlob(blob)
          state.pubImages.push({ url: up.url, preview: URL.createObjectURL(blob) })
          ok++
        } catch (err) {
          toast(err.message || '图片上传失败')
        }
      }
      renderPubThumbs()
      if (ok > 0) silentAnalyzeImages()
    })

    async function submitPost() {
      const title = document.getElementById('pubTitle').value.trim()
      const story = document.getElementById('pubStory').value.trim()
      if (title.length < 4) { toast('标题至少写 4 个字哦'); return }
      if (story.length < 10) { toast('正文多写两句吧（至少 10 个字）'); return }

      const topBtn = document.getElementById('publishSubmitTopBtn')
      topBtn.disabled = true
      topBtn.textContent = '发布中…'
      try {
        const res = await api('/api/v1/plaza/posts', {
          method: 'POST',
          body: JSON.stringify({
            disease_tag: state.pubTag,
            treatment_status: state.pubStatus,
            title,
            summary_story: story,
            total_cost: Number(document.getElementById('pubCost').value || 0),
            city: document.getElementById('pubCity').value.trim(),
            cat_name: document.getElementById('pubCatInfo').value.trim(),
            medications: document.getElementById('pubMeds').value.trim(),
            report_images: state.pubImages.map((x) => x.url),
            indicators: state.autoIndicators,
            wait_butler: true,
          }),
        })
        document.getElementById('publishForm').reset()
        state.pubImages = []
        state.autoIndicators = []
        document.getElementById('pubAiHint').classList.add('hidden')
        closePublish()
        await loadFeed(true)
        if (res.post && res.post.id) openDetail(res.post.id)
        toast('已发布！')
      } catch (err) {
        toast(err.message || '发布失败')
      } finally {
        topBtn.disabled = false
        topBtn.textContent = '发布'
      }
    }

    document.getElementById('publishSubmitTopBtn').addEventListener('click', submitPost)
    document.getElementById('publishForm').addEventListener('submit', (e) => {
      e.preventDefault()
      submitPost()
    })

    // 登录
    document.getElementById('loginCloseBtn').addEventListener('click', () => {
      document.getElementById('loginModal').classList.add('hidden')
    })
    document.querySelectorAll('#loginTabs button').forEach((b) => {
      b.addEventListener('click', () => {
        const m = b.getAttribute('data-mode')
        document.querySelectorAll('#loginTabs button').forEach((x) => x.classList.toggle('active', x === b))
        document.getElementById('loginOtpForm').classList.toggle('hidden', m !== 'otp')
        document.getElementById('loginPwdForm').classList.toggle('hidden', m !== 'pwd')
      })
    })

    function finishLogin(d) {
      const tk = d.access_token || d.token
      if (!tk) { toast('登录异常'); return }
      wxSet('auth_token', tk)
      if (d.refresh_token) wxSet('refresh_token', d.refresh_token)
      if (d.user) wxSet('user_info', d.user)
      document.getElementById('loginModal').classList.add('hidden')
      renderAuth()
      renderChannels()
      toast('登录成功')
      const fn = state.pendingAction
      state.pendingAction = null
      if (typeof fn === 'function') fn()
      else loadFeed(true)
    }

    const otpBtn = document.getElementById('sendOtpBtn')
    otpBtn.addEventListener('click', async () => {
      if (state.otpSec > 0) return
      const email = document.getElementById('otpEmail').value.trim()
      if (!email.includes('@')) { toast('请输入正确邮箱'); return }
      otpBtn.disabled = true
      try {
        const r = await api('/api/v1/auth/send_email_code', {
          method: 'POST',
          body: JSON.stringify({ email }),
        })
        if (r.debug_code) {
          document.getElementById('otpCode').value = r.debug_code
          toast('测试验证码已填入')
        } else {
          toast('验证码已发送至邮箱')
        }
        state.otpSec = 60
        clearInterval(state.otpTimer)
        state.otpTimer = setInterval(() => {
          state.otpSec--
          if (state.otpSec <= 0) {
            clearInterval(state.otpTimer)
            otpBtn.disabled = false
            otpBtn.textContent = '发验证码'
          } else {
            otpBtn.textContent = state.otpSec + 's'
          }
        }, 1000)
      } catch (err) {
        otpBtn.disabled = false
        toast(err.message || '发送失败')
      }
    })

    document.getElementById('loginOtpForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      try {
        const d = await api('/api/v1/auth/email_code_login', {
          method: 'POST',
          body: JSON.stringify({
            email: document.getElementById('otpEmail').value.trim(),
            code: document.getElementById('otpCode').value.trim(),
          }),
        })
        finishLogin(d)
      } catch (err) {
        toast(err.message || '验证码错误')
      }
    })

    document.getElementById('loginPwdForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const acc = document.getElementById('pwdAccount').value.trim()
      const password = document.getElementById('pwdPass').value
      const isEmail = acc.includes('@')
      try {
        const d = await api(isEmail ? '/api/v1/auth/email_login' : '/api/v1/auth/phone_password_login', {
          method: 'POST',
          body: JSON.stringify(isEmail ? { email: acc, password } : { phone: acc, password }),
        })
        finishLogin(d)
      } catch (err) {
        toast(err.message || '账号或密码错误')
      }
    })

    document.getElementById('lightbox').addEventListener('click', () => {
      document.getElementById('lightbox').classList.add('hidden')
    })

    window.addEventListener('hashchange', () => {
      const h = window.location.hash || ''
      if (h.startsWith('#post=')) {
        const pid = decodeURIComponent(h.slice(6))
        if (!state.activePost || state.activePost.id !== pid) openDetail(pid, false)
      }
    })

    bindMaskEvents()
  }

  function boot() {
    renderAuth()
    renderChannels()
    bindEvents()
    loadFeed(true)
    if ((window.location.hash || '').startsWith('#post=')) {
      openDetail(decodeURIComponent(window.location.hash.slice(6)), false)
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
  else boot()
})()
