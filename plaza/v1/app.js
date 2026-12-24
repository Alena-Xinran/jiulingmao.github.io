// Mewpono v1 — 1:1 Web port of native iOS v3
(function () {
  'use strict'

  const D = window.MEWPONO_DATA
  const API_BASE = 'https://api.mewpono.com'
  const STORAGE_KEY = 'mewpono_v1_state_v2'
  const LIVE_PREVIEW_LIMIT = 60

  const TIME_ZONES = [
    { id: 'America/Los_Angeles', label: 'Pacific (PT)' },
    { id: 'America/New_York', label: 'Eastern (ET)' },
    { id: 'Europe/London', label: 'London (GMT)' },
    { id: 'Asia/Shanghai', label: 'Beijing (CST)' },
  ]

  // ==================== SVG ICONS ====================
  const ICONS = {
    back: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
    paw: (size, color) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}"><ellipse cx="12" cy="15.5" rx="4.4" ry="3.5"/><circle cx="7.2" cy="10.4" r="2.1"/><circle cx="11" cy="7.8" r="2.1"/><circle cx="15.2" cy="8.4" r="2.0"/><circle cx="17.8" cy="11.8" r="1.9"/></svg>`,
    heart: (filled) => `<svg viewBox="0 0 24 24" width="19" height="19" fill="${filled ? '#FF7A70' : 'none'}" stroke="${filled ? '#FF7A70' : 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
    comment: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    speaker: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    wave: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M4 12v0M8 8v8M12 5v14M16 8v8M20 12v0"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    timeline: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5v14M8 7h12M8 12h10M8 17h12"/><circle cx="4" cy="7" r="1.4" fill="currentColor"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="4" cy="17" r="1.4" fill="currentColor"/></svg>`,
    play: `<svg viewBox="0 0 16 16" width="9" height="9" fill="currentColor"><path d="M4 2.5l9 5.5-9 5.5V2.5z"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" width="12" height="12" fill="#FF7A70"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8zM7 8.5A1.5 1.5 0 1 0 7 5.5a1.5 1.5 0 0 0 0 3z"/></svg>`,
    cam: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="M16 10l6-3v10l-6-3v-4z"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="#FFD293"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
    sparkles: (color = 'currentColor', size = 13) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}"><path d="M12 2l1.8 5.6L19.4 9.4l-5.6 1.8L12 16.8l-1.8-5.6L4.6 9.4l5.6-1.8L12 2zm7 12l.9 2.7L22.6 17.6l-2.7.9L19 21.2l-.9-2.7-2.7-.9 2.7-.9.9-2.7z"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#FF7A70" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"/></svg>`,
    truck: (color) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="${color}"><path d="M2 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10H2V5zm15 4h3.2a1 1 0 0 1 .8.4l2 2.6a1 1 0 0 1 .2.6V15a2 2 0 0 1-2 2h-1.2a2.5 2.5 0 0 1-4.8 0H9.9a2.5 2.5 0 0 1-4.8 0H4a2 2 0 0 1-2-2v-1h15V9zM7.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>`,
    clock: (color) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    checkCircle: (color = '#FF7A70', size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}"><circle cx="12" cy="12" r="10"/><path d="M8 12.3l2.7 2.7 5.5-5.8" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    emptyCircle: (size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="#998981" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,
    card: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>`,
    butlerBell: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8z"/><path d="M10 19a2 2 0 0 0 4 0M3 5c-.7 1.3-1 2.7-1 4M21 5c.7 1.3 1 2.7 1 4"/></svg>`,
    box: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#FF7A70" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8zM3.3 7.3L12 12l8.7-4.7M12 22V12"/></svg>`,
    eventIcon: (kind, color) => {
      if (kind === 'meal') return `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"><path d="M5 13h14a7 7 0 0 1-14 0zM9 9c0-1.5 1-2.5 1-4M14 9c0-1.5 1-2.5 1-4"/></svg>`
      if (kind === 'play') return ICONS.sparkles(color, 13)
      if (kind === 'nap') return `<svg viewBox="0 0 24 24" width="13" height="13" fill="${color}"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`
      if (kind === 'rival') return `<svg viewBox="0 0 24 24" width="13" height="13" fill="${color}"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>`
      return `<svg viewBox="0 0 24 24" width="13" height="13" fill="${color}"><path d="M5 3v18M5 4h11l-2.5 4.5L16 13H5"/></svg>`
    },
  }

  // ==================== STATE ====================
  function todayKey() {
    const d = new Date()
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }

  function createDefaultState() {
    return {
      selectedTab: 'home', // home | live | clubs | me
      route: null, // null | { type:'profile', petId, tab:'posts'|'timeline', returnTab } | { type:'post', postId, returnRoute } | { type:'petFriends', petId, returnRoute } | { type:'clubChat', petId, scrollToEnd }
      selectedLivePetId: 'rusty',
      liveMenuOpen: false,
      liveActiveMoment: null,
      livePreviewDate: todayKey(),
      previewUsedByPet: {}, // { [petId]: secondsUsedToday }

      pets: D.makePets(),
      memberships: D.makeInitialMemberships(),
      shipments: D.makeInitialShipments(),
      polls: D.makeInitialPolls(),
      clubMessages: D.makeInitialClubMessages(),

      likedPostIds: [],
      userCommentsByPost: {},

      selectedTimeZoneId: 'America/Los_Angeles',
      dailyDigestEnabled: true,
      isFreshUserDemo: false,
      stripeCustomerId: null,
      creditedSessions: [],

      sheet: null, // null | { type:'join', petId, plan:'quarterly', joinedMembership:null } | { type:'naming', petId, candidateId:'nc-1', confirmed:null } | { type:'highlights', petId } | { type:'manageSub' }
    }
  }

  let state = loadState()

  function loadState() {
    const def = createDefaultState()
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return def
      const saved = JSON.parse(raw)
      const sameDay = saved.livePreviewDate === todayKey()
      return Object.assign(def, {
        pets: Array.isArray(saved.pets) && saved.pets.length === 5 ? saved.pets : def.pets,
        memberships: saved.memberships || def.memberships,
        shipments: Array.isArray(saved.shipments) ? saved.shipments : def.shipments,
        polls: saved.polls || def.polls,
        clubMessages: saved.clubMessages || def.clubMessages,
        likedPostIds: Array.isArray(saved.likedPostIds) ? saved.likedPostIds : [],
        userCommentsByPost: saved.userCommentsByPost || {},
        selectedTimeZoneId: saved.selectedTimeZoneId || def.selectedTimeZoneId,
        dailyDigestEnabled: typeof saved.dailyDigestEnabled === 'boolean' ? saved.dailyDigestEnabled : true,
        isFreshUserDemo: !!saved.isFreshUserDemo,
        stripeCustomerId: saved.stripeCustomerId || null,
        creditedSessions: Array.isArray(saved.creditedSessions) ? saved.creditedSessions : [],
        livePreviewDate: todayKey(),
        previewUsedByPet: sameDay && saved.previewUsedByPet ? saved.previewUsedByPet : {},
      })
    } catch (_) {
      return def
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        pets: state.pets,
        memberships: state.memberships,
        shipments: state.shipments,
        polls: state.polls,
        clubMessages: state.clubMessages,
        likedPostIds: state.likedPostIds,
        userCommentsByPost: state.userCommentsByPost,
        selectedTimeZoneId: state.selectedTimeZoneId,
        dailyDigestEnabled: state.dailyDigestEnabled,
        isFreshUserDemo: state.isFreshUserDemo,
        stripeCustomerId: state.stripeCustomerId,
        creditedSessions: state.creditedSessions,
        livePreviewDate: state.livePreviewDate,
        previewUsedByPet: state.previewUsedByPet,
      }))
    } catch (_) {}
  }

  // ==================== HELPERS ====================
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  function mediaUrl(file) {
    return `./media/${file}`
  }

  function getPet(id) {
    return state.pets.find((p) => p.id === id) || state.pets[0]
  }

  function displayName(pet) {
    return pet.isNewArrival && !pet.name ? 'New arrival' : pet.name
  }

  function feedHeaderTitle(pet) {
    return pet.isNewArrival && !pet.name
      ? `New arrival · Day ${pet.daysAtSanctuary}`
      : `${displayName(pet)} · Day ${pet.daysAtSanctuary}`
  }

  function storyShortLabel(pet) {
    return pet.isNewArrival && !pet.name ? `Day ${pet.daysAtSanctuary}` : displayName(pet)
  }

  function allPosts() {
    return state.pets.flatMap((p) => p.posts)
  }

  function getPost(id) {
    return allPosts().find((p) => p.id === id) || null
  }

  function isMember(petId) {
    return !!state.memberships[petId]
  }

  function seatsFilled(pet) {
    return Math.min(10, pet.baseSeatsFilled + (isMember(pet.id) ? 1 : 0))
  }

  function seatsLeft(pet) {
    return Math.max(0, 10 - seatsFilled(pet))
  }

  function myPets() {
    return state.pets.filter((p) => !!state.memberships[p.id])
  }

  function discoverPets() {
    return state.pets.filter((p) => !state.memberships[p.id])
  }

  function allHumanComments(post) {
    return post.humanComments.concat(state.userCommentsByPost[post.id] || [])
  }

  function totalCommentCount(post) {
    return post.petThread.length + allHumanComments(post).length
  }

  function likeCount(post) {
    return post.likesCount + (state.likedPostIds.includes(post.id) ? 1 : 0)
  }

  function beijingTimeString() {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Shanghai',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(new Date())
    } catch (_) {
      return '8:49 PM'
    }
  }

  function remainingPreviewSeconds(petId) {
    const used = Math.max(0, Math.min(LIVE_PREVIEW_LIMIT, Number(state.previewUsedByPet[petId]) || 0))
    return Math.max(0, LIVE_PREVIEW_LIMIT - used)
  }

  function isPreviewEnded(petId) {
    return !isMember(petId) && remainingPreviewSeconds(petId) <= 0
  }

  function formatCountdown(sec) {
    const s = Math.max(0, Math.floor(sec))
    const m = Math.floor(s / 60)
    const r = s % 60
    return `${m}:${String(r).padStart(2, '0')}`
  }

  function shortTime(ts) {
    const parts = String(ts || '').split(' · ')
    return parts[parts.length - 1] || ts
  }

  function lastMessagePreview(pet) {
    const msgs = state.clubMessages[pet.id] || []
    const last = msgs[msgs.length - 1]
    if (!last) return { text: `Say hello to ${displayName(pet)}'s co-parents`, time: 'Today' }
    if (last.type === 'human') return { text: `${last.sender}: ${last.text}`, time: shortTime(last.timestamp) }
    if (last.type === 'petAI') return { text: `${last.petName} Diary: ${last.caption}`, time: shortTime(last.timestamp) }
    if (last.type === 'butler') return { text: `Club Butler: ${last.text}`, time: shortTime(last.timestamp) }
    if (last.type === 'wishVote') {
      const q = (state.polls[last.pollId] && state.polls[last.pollId].question) || 'Monthly wish vote'
      return { text: `Vote: ${q}`, time: shortTime(last.timestamp) }
    }
    if (last.type === 'unboxingVideo') return { text: `Unboxing video: ${last.title}`, time: shortTime(last.timestamp) }
    return { text: '', time: '' }
  }

  function pageBaseUrl() {
    return window.location.origin + window.location.pathname
  }

  // ==================== LIVE 1-MINUTE PREVIEW TIMER ====================
  let previewInterval = null
  function startPreviewTicker() {
    if (previewInterval) return
    previewInterval = setInterval(() => {
      if (state.route || state.selectedTab !== 'live' || state.sheet) return
      const petId = state.selectedLivePetId
      if (!petId || isMember(petId)) return
      const used = Number(state.previewUsedByPet[petId]) || 0
      if (used >= LIVE_PREVIEW_LIMIT) return
      const next = Math.min(LIVE_PREVIEW_LIMIT, used + 1)
      state.previewUsedByPet[petId] = next
      saveState()
      const chip = document.getElementById('livePreviewChip')
      if (next >= LIVE_PREVIEW_LIMIT) {
        render()
      } else if (chip) {
        chip.textContent = `Free preview · ${formatCountdown(LIVE_PREVIEW_LIMIT - next)}`
      }
    }, 1000)
  }

  // ==================== AUDIO PLAYER ====================
  let activeAudio = null
  let playingAudioName = null

  function stopAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0 } catch (_) {}
      activeAudio = null
    }
    playingAudioName = null
  }

  function toggleAudio(audioName) {
    if (!audioName) return
    if (playingAudioName === audioName) {
      stopAudio()
      render()
      return
    }
    stopAudio()
    try {
      const a = new Audio(mediaUrl(audioName))
      activeAudio = a
      playingAudioName = audioName
      a.onended = () => {
        if (playingAudioName === audioName) {
          playingAudioName = null
          activeAudio = null
          render()
        }
      }
      a.onerror = () => {
        playingAudioName = null
        activeAudio = null
        toast('Audio unavailable on this browser')
        render()
      }
      a.play().catch(() => {
        toast('Tap again to enable audio')
      })
      render()
    } catch (_) {
      stopAudio()
    }
  }

  // ==================== TOAST ====================
  let toastTimer = null
  function toast(msg) {
    const el = document.getElementById('mpToast')
    if (!el) return
    el.textContent = msg
    el.classList.add('is-show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      el.classList.remove('is-show')
    }, 2800)
  }

  // ==================== NAVIGATION & ACTIONS ====================
  function openTab(tab) {
    stopAudio()
    state.selectedTab = tab
    state.route = null
    state.liveMenuOpen = false
    render(true)
  }

  function openLive(petId) {
    stopAudio()
    state.selectedLivePetId = petId
    state.selectedTab = 'live'
    state.route = null
    state.liveMenuOpen = false
    state.liveActiveMoment = null
    render(true)
  }

  function openProfile(petId, tab = 'posts') {
    stopAudio()
    state.route = {
      type: 'profile',
      petId,
      tab,
      returnTab: state.selectedTab === 'live' ? 'home' : state.selectedTab,
    }
    if (state.selectedTab === 'live') state.selectedTab = 'home'
    render(true)
  }

  function openPost(postId) {
    stopAudio()
    state.route = {
      type: 'post',
      postId,
      returnRoute: state.route,
    }
    render(true)
  }

  function openPetFriends(petId) {
    state.route = {
      type: 'petFriends',
      petId,
      returnRoute: state.route,
    }
    render(true)
  }

  function openClubChat(petId, scrollToEnd = true) {
    stopAudio()
    state.selectedTab = 'clubs'
    state.route = { type: 'clubChat', petId, scrollToEnd }
    render(true)
  }

  function goBack() {
    if (!state.route) return
    if (state.route.type === 'post' || state.route.type === 'petFriends') {
      state.route = state.route.returnRoute || null
    } else if (state.route.type === 'profile') {
      const rt = state.route.returnTab
      state.route = null
      if (rt) state.selectedTab = rt
    } else if (state.route.type === 'clubChat') {
      state.route = null
      state.selectedTab = 'clubs'
    } else {
      state.route = null
    }
    render(true)
  }

  function toggleLike(postId) {
    const idx = state.likedPostIds.indexOf(postId)
    if (idx >= 0) state.likedPostIds.splice(idx, 1)
    else state.likedPostIds.push(postId)
    saveState()
    render()
  }

  function addPostComment(postId, text) {
    const trimmed = text.trim()
    if (!trimmed) return
    if (!state.userCommentsByPost[postId]) state.userCommentsByPost[postId] = []
    state.userCommentsByPost[postId].push({
      id: 'u-' + Date.now().toString(36),
      username: 'maya.chen',
      text: trimmed,
      timeAgo: 'now',
    })
    saveState()
    render()
  }

  function snapLiveToClub(petId) {
    const pet = getPet(petId)
    if (!pet) return
    if (!state.clubMessages[pet.id]) state.clubMessages[pet.id] = []
    state.clubMessages[pet.id].push({
      id: 'snap-' + Date.now().toString(36),
      timestamp: 'Just now',
      isFromCurrentUser: false,
      type: 'petAI',
      petName: displayName(pet),
      handle: pet.handle,
      avatarName: pet.avatarName,
      photoName: pet.livePosterName || (pet.posts[0] && pet.posts[0].thumbnailName) || pet.avatarName,
      caption: `${pet.camShortLabel} · Live snapshot shared by ${D.CURRENT_USER_HANDLE}.`,
    })
    saveState()
    toast(`Snapshot shared to ${displayName(pet)}'s Club`)
  }

  function joinClubLocal(petId, planId) {
    const pet = getPet(petId)
    const plan = D.PLANS[planId] || D.PLANS.quarterly
    if (!pet) return null

    const nextSeat = Math.min(10, pet.baseSeatsFilled + 1)
    const nextDate = plan.id === 'quarterly' ? 'Mar 24, 2027' : 'Jan 24, 2027'
    const membership = {
      id: 'mem-' + pet.id,
      petId: pet.id,
      seatNumber: nextSeat,
      plan: plan.id,
      joinedDaysAgo: 0,
      nextBillDateText: nextDate,
      hasNewEpisodeToday: true,
    }
    state.memberships[pet.id] = membership
    state.isFreshUserDemo = false
    delete state.previewUsedByPet[pet.id]

    if (plan.id === 'quarterly' && !state.shipments.some((s) => s.petId === pet.id)) {
      state.shipments.unshift({
        id: 'ship-' + pet.id,
        petId: pet.id,
        petName: displayName(pet),
        avatarName: pet.avatarName,
        isShipped: false,
        statusLine: 'Ships after Day 7 · Day 1/7',
        trackingNumber: null,
        dayProgress: 1,
      })
    }

    if (!state.clubMessages[pet.id]) state.clubMessages[pet.id] = []
    state.clubMessages[pet.id].push({
      id: 'join-' + Date.now().toString(36),
      timestamp: 'Just now',
      isFromCurrentUser: false,
      type: 'human',
      sender: 'Caretaker Lin',
      seatLabel: 'Sanctuary',
      text: `Welcome ${D.CURRENT_USER_HANDLE} to Seat #${nextSeat}!`,
    })

    saveState()
    return membership
  }

  function cancelMembership(petId) {
    delete state.memberships[petId]
    state.shipments = state.shipments.filter((s) => s.petId !== petId)
    saveState()
    render()
  }

  function pickCandidateName(petId, candidateId) {
    const pet = getPet(petId)
    if (!pet) return null
    const cand = pet.candidateNames.find((c) => c.id === candidateId)
    if (!cand) return null
    pet.name = cand.name
    pet.namedBy = D.CURRENT_USER_HANDLE
    pet.pendingNameFinalDaysLeft = 7

    state.shipments.forEach((s) => {
      if (s.petId === petId) s.petName = cand.name
    })

    if (!state.clubMessages[petId]) state.clubMessages[petId] = []
    state.clubMessages[petId].push({
      id: 'name-' + Date.now().toString(36),
      timestamp: 'Just now',
      isFromCurrentUser: false,
      type: 'human',
      sender: 'Caretaker Lin',
      seatLabel: 'Sanctuary',
      text: `${D.CURRENT_USER_HANDLE} picked ${cand.name} (pending · 7d).`,
    })
    saveState()
    return cand
  }

  function votePoll(pollId, optionId) {
    const poll = state.polls[pollId]
    if (!poll || poll.selectedOptionId === optionId) return
    if (poll.selectedOptionId) {
      const prev = poll.options.find((o) => o.id === poll.selectedOptionId)
      if (prev) prev.votes = Math.max(0, prev.votes - 1)
    }
    const next = poll.options.find((o) => o.id === optionId)
    if (next) {
      next.votes += 1
      poll.selectedOptionId = optionId
    }
    saveState()
    render()
  }

  function scrollChatToBottom() {
    requestAnimationFrame(() => {
      const vp = document.getElementById('mpViewport')
      if (vp) vp.scrollTop = vp.scrollHeight
      window.scrollTo(0, document.body.scrollHeight)
    })
  }

  function sendClubMessage(petId, text) {
    const trimmed = text.trim()
    if (!trimmed) return
    const seat = (state.memberships[petId] && state.memberships[petId].seatNumber) || 1
    if (!state.clubMessages[petId]) state.clubMessages[petId] = []
    state.clubMessages[petId].push({
      id: 'msg-' + Date.now().toString(36),
      timestamp: 'Just now',
      isFromCurrentUser: true,
      type: 'human',
      sender: D.CURRENT_USER_HANDLE,
      seatLabel: `Seat #${seat}`,
      text: trimmed,
    })
    saveState()
    render()
    scrollChatToBottom()
    scheduleButlerOrPetReply(petId, trimmed)
  }

  function scheduleButlerOrPetReply(petId, userText) {
    const pet = getPet(petId)
    if (!pet) return
    const lower = userText.toLowerCase()

    const asksMeal = lower.includes('meal') || lower.includes('breakfast') || lower.includes('dinner') || lower.includes('eat') || lower.includes('feed')
    if (asksMeal) {
      const snap = (pet.posts[0] && pet.posts[0].thumbnailName) || pet.avatarName
      const stamp = pet.camShortLabel.toUpperCase()
      setTimeout(() => {
        state.clubMessages[petId].push({
          id: 'butler-' + Date.now().toString(36),
          timestamp: 'Just now',
          isFromCurrentUser: false,
          type: 'butler',
          text: `Next sanctuary meal for ${displayName(pet)} is at 6:00 PM Beijing. Live cam is always open to watch!`,
          snapshotImageName: snap,
          camStamp: stamp,
        })
        saveState()
        render()
        scrollChatToBottom()
      }, 1200)
      return
    }

    const nameLower = displayName(pet).toLowerCase()
    const handleLower = pet.handle.toLowerCase()
    const callsPet = lower.includes(nameLower)
      || lower.includes(handleLower)
      || lower.startsWith('hey')
      || lower.startsWith('hi')
      || lower.startsWith('hello')
      || lower.includes('awake')
      || lower.includes('are you')
      || lower.includes('u up')
      || lower.includes('broth')
      || lower.includes('sleep')
      || lower.includes('?')
      || /[\u4e00-\u9fa5]/.test(userText)

    if (!callsPet) return

    // Awake & free pets (Bella, New arrival) reply directly; busy/asleep pets trigger Club Butler AI within ~2.6s
    if (pet.id === 'bella') {
      setTimeout(() => {
        state.clubMessages[petId].push({
          id: 'pet-' + Date.now().toString(36),
          timestamp: 'Just now',
          isFromCurrentUser: false,
          type: 'petAI',
          petName: displayName(pet),
          handle: pet.handle,
          avatarName: pet.avatarName,
          photoName: 'bella-frame-03.jpg',
          caption: 'Wide awake on the top perch — two slow blinks back.',
        })
        saveState()
        render()
        scrollChatToBottom()
      }, 1400)
      return
    }

    if (pet.id === 'arrival042') {
      setTimeout(() => {
        state.clubMessages[petId].push({
          id: 'pet-' + Date.now().toString(36),
          timestamp: 'Just now',
          isFromCurrentUser: false,
          type: 'petAI',
          petName: displayName(pet),
          handle: pet.handle,
          avatarName: pet.avatarName,
          photoName: 'arrival-frame-03.jpg',
          caption: 'Paused kicking the green ball to say hi!',
        })
        saveState()
        render()
        scrollChatToBottom()
      }, 1400)
      return
    }

    const statusByPet = {
      rusty: {
        text: "Rusty is busy lapping broth on the sunroom tile right now — I'll pass your message along as soon as he looks up.",
        snap: 'rusty-frame-02.jpg',
      },
      ellie: {
        text: "Ellie is asleep hugging Cola on the plum quilt (since 2:10 PM Beijing). I'll pass your message on when she wakes.",
        snap: 'ellie-frame-04.jpg',
      },
      biscuit: {
        text: "Biscuit is asleep on the white duvet (since 2:30 PM Beijing). I'll pass your message on when he wakes.",
        snap: 'biscuit-frame-02.jpg',
      },
    }
    const info = statusByPet[pet.id] || {
      text: `${displayName(pet)} is resting right now. I'll pass your message on soon.`,
      snap: pet.livePosterName || pet.avatarName,
    }

    setTimeout(() => {
      state.clubMessages[petId].push({
        id: 'butler-' + Date.now().toString(36),
        timestamp: 'Just now',
        isFromCurrentUser: false,
        type: 'butler',
        text: info.text,
        snapshotImageName: info.snap,
        camStamp: pet.camShortLabel.toUpperCase(),
      })
      saveState()
      render()
      scrollChatToBottom()
    }, 2600)
  }

  function switchToFreshUserDemo() {
    state.isFreshUserDemo = true
    state.memberships = {}
    state.shipments = []
    state.previewUsedByPet = {}
    state.pets = D.makePets()
    state.polls = D.makeInitialPolls()
    state.clubMessages = D.makeInitialClubMessages()
    saveState()
    render()
  }

  function restoreSampleCoParent() {
    state.isFreshUserDemo = false
    state.pets = D.makePets()
    state.memberships = D.makeInitialMemberships()
    state.shipments = D.makeInitialShipments()
    state.polls = D.makeInitialPolls()
    state.clubMessages = D.makeInitialClubMessages()
    state.previewUsedByPet = {}
    saveState()
    render()
  }

  // ==================== STRIPE TEST CHECKOUT & PORTAL ====================
  async function startStripeCheckout(planId, petId, btnEl) {
    const origText = btnEl ? btnEl.textContent : ''
    if (btnEl) {
      btnEl.disabled = true
      btnEl.textContent = 'Opening Stripe Test Checkout...'
    }
    try {
      const base = pageBaseUrl()
      const res = await fetch(`${API_BASE}/api/v1/stripe/checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan_id: planId,
          pet_id: petId,
          success_url: `${base}?checkout=success&plan=${encodeURIComponent(planId)}&pet=${encodeURIComponent(petId)}&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${base}?checkout=canceled&plan=${encodeURIComponent(planId)}&pet=${encodeURIComponent(petId)}`,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.url) {
        throw new Error(data.detail || `Stripe Checkout error (${res.status})`)
      }
      window.location.href = data.url
    } catch (err) {
      if (btnEl) {
        btnEl.disabled = false
        btnEl.textContent = origText
      }
      toast((err && err.message) || 'Unable to reach Stripe Checkout — use Demo Instant Seat')
    }
  }

  async function openBillingPortal(btnEl) {
    if (!state.stripeCustomerId) {
      toast('Complete a Stripe Test Checkout first to open Billing Portal')
      return
    }
    const origText = btnEl ? btnEl.textContent : ''
    if (btnEl) {
      btnEl.disabled = true
      btnEl.textContent = 'Opening Stripe Portal...'
    }
    try {
      const res = await fetch(`${API_BASE}/api/v1/stripe/portal-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_id: state.stripeCustomerId,
          return_url: pageBaseUrl(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.url) throw new Error(data.detail || `Portal error (${res.status})`)
      window.location.href = data.url
    } catch (err) {
      if (btnEl) {
        btnEl.disabled = false
        btnEl.textContent = origText
      }
      toast((err && err.message) || 'Unable to open Stripe Billing Portal')
    }
  }

  async function handleCheckoutReturn() {
    const params = new URLSearchParams(window.location.search)
    const status = params.get('checkout')
    if (!status) return

    const sessionId = params.get('session_id') || ''
    const fallbackPet = params.get('pet') || 'bella'
    const fallbackPlan = params.get('plan') || 'quarterly'
    try { window.history.replaceState({}, document.title, window.location.pathname) } catch (_) {}

    if (status === 'canceled') {
      toast('Checkout canceled — no test charge made')
      return
    }
    if (status === 'success' && sessionId) {
      try {
        const res = await fetch(`${API_BASE}/api/v1/stripe/session/${encodeURIComponent(sessionId)}`)
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data.detail || 'Verification failed')
        if (data.payment_status === 'paid' || data.status === 'complete') {
          if (data.customer_id) state.stripeCustomerId = data.customer_id
          const petId = data.pet_id || fallbackPet
          const planId = data.plan_id || fallbackPlan
          if (!state.creditedSessions.includes(sessionId)) {
            state.creditedSessions.push(sessionId)
            const mem = joinClubLocal(petId, planId)
            const pet = getPet(petId)
            if (pet && pet.isNewArrival && !pet.name && mem && mem.seatNumber === 1) {
              openNamingSheet(pet.id)
            } else {
              openClubChat(petId, true)
            }
            toast(`Stripe Test confirmed! Welcome to ${displayName(pet)}'s Club.`)
          }
          saveState()
          render()
        }
      } catch (_) {
        toast('Returned from Stripe Test Checkout')
      }
    }
  }

  // ==================== SHEETS ====================
  function openJoinSheet(petId) {
    state.sheet = { type: 'join', petId, plan: 'quarterly', joinedMembership: null }
    renderSheet()
  }

  function openNamingSheet(petId) {
    const pet = getPet(petId)
    const firstId = (pet && pet.candidateNames[0] && pet.candidateNames[0].id) || 'nc-1'
    state.sheet = { type: 'naming', petId, candidateId: firstId, confirmed: null }
    renderSheet()
  }

  function openHighlightsSheet(petId) {
    state.sheet = { type: 'highlights', petId }
    renderSheet()
  }

  function openManageSubSheet() {
    state.sheet = { type: 'manageSub' }
    renderSheet()
  }

  function closeSheet() {
    state.sheet = null
    renderSheet()
  }

  // ==================== SHARED RENDERERS ====================
  function renderAvatarRing(pet, size, opts = {}) {
    const ringColor = opts.customRingColor || (pet.isAwake ? '#3AA76D' : '#E59A3E')
    const ringCls = size >= 56 ? 'is-lg' : size <= 32 ? 'is-sm' : ''
    const dotSize = Math.max(11, Math.round(size * 0.19))
    const dotHtml = opts.showStatusDot
      ? `<span class="mp-status-dot ${pet.isAwake ? 'is-awake' : 'is-asleep'}" style="width:${dotSize}px;height:${dotSize}px"></span>`
      : ''
    return `
      <span class="mp-avatar-wrap">
        <span class="mp-avatar-ring ${ringCls}" style="--ring-color:${ringColor}">
          <img class="mp-avatar-img" src="${mediaUrl(pet.avatarName)}" alt="${esc(displayName(pet))}" width="${size}" height="${size}" style="width:${size}px;height:${size}px" />
        </span>
        ${dotHtml}
      </span>
    `
  }

  function renderPawBadge(color, size = 15) {
    return `<span class="mp-paw-badge" style="width:${size}px;height:${size}px;background:${color}29">${ICONS.paw(Math.round(size * 0.58), color)}</span>`
  }

  function renderPetThread(comments, compact) {
    const avatarSize = compact ? 22 : 28
    return `
      <div class="mp-pet-thread ${compact ? '' : 'is-full'}">
        ${comments.map((c) => `
          <div class="mp-pet-comment-row">
            ${c.isReply ? '<span class="mp-reply-rail"></span>' : ''}
            <button type="button" data-open-profile="${esc(c.petId)}" aria-label="Open ${esc(c.handle)}">
              <span class="mp-avatar-ring is-sm" style="--ring-color:${c.ringColor}">
                <img class="mp-avatar-img" src="${mediaUrl(c.avatarName)}" alt="${esc(c.handle)}" width="${avatarSize}" height="${avatarSize}" style="width:${avatarSize}px;height:${avatarSize}px" />
              </span>
            </button>
            <div class="mp-pet-comment-body">
              <div class="mp-pet-comment-head">
                <button type="button" class="mp-pet-handle-btn" data-open-profile="${esc(c.petId)}">
                  <span>${esc(c.handle)}</span>
                  ${renderPawBadge(c.ringColor, compact ? 14 : 15)}
                </button>
                <span class="mp-cam-stamp">${esc(c.camStamp)}</span>
                ${!compact ? `<span class="mp-pet-time">${esc(c.timeAgo)}</span>` : ''}
              </div>
              <p class="mp-pet-comment-text">${esc(c.text)}</p>
            </div>
            <div class="mp-cam-thumb-wrap">
              <img class="mp-cam-thumb-img" src="${mediaUrl(c.snapshotImageName)}" alt="${esc(c.camStamp)}" loading="lazy" />
              <span class="mp-cam-thumb-tag">CAM</span>
            </div>
          </div>
        `).join('')}
      </div>
    `
  }

  // ==================== 1. HOME ====================
  function renderHome() {
    return `
      <div class="mp-screen">
        <header class="mp-home-header">
          <img class="mp-home-logo" src="${mediaUrl('mewpono-logo-lockup.png')}" alt="Mewpono" />
        </header>

        <div class="mp-stories-strip" aria-label="Live Sanctuary Pets">
          ${state.pets.map((pet) => `
            <button type="button" class="mp-story-item" data-open-live="${esc(pet.id)}">
              <span class="mp-story-avatar-box">
                ${renderAvatarRing(pet, 54, { showStatusDot: true })}
                ${pet.isNewArrival && !pet.name ? '<span class="mp-new-badge">NEW</span>' : ''}
              </span>
              <span class="mp-story-name">${esc(storyShortLabel(pet))}</span>
            </button>
          `).join('')}
        </div>

        <div class="mp-divider"></div>

        <section class="mp-feed-list">
          ${state.pets.map((pet) => {
            const post = pet.posts[0]
            if (!post) return ''
            const liked = state.likedPostIds.includes(post.id)
            const humans = allHumanComments(post).slice(0, 2)
            const isPlaying = pet.audioName && playingAudioName === pet.audioName
            return `
              <article class="mp-feed-card">
                <div class="mp-card-header">
                  <button type="button" class="mp-card-author" data-open-profile="${esc(pet.id)}">
                    ${renderAvatarRing(pet, 38, { customRingColor: pet.accentColor })}
                    <span class="mp-card-author-meta">
                      <span class="mp-card-title-row">
                        <span class="mp-card-title">${esc(feedHeaderTitle(pet))}</span>
                        ${renderPawBadge(pet.accentColor, 15)}
                      </span>
                      <span class="mp-card-sub">
                        <span>${esc(pet.handle)}</span>
                        <span class="dot-sep">·</span>
                        <span class="time-ago">${esc(post.timeAgo)}</span>
                      </span>
                    </span>
                  </button>

                  <button type="button" class="mp-live-pill ${pet.isAwake ? 'is-awake' : 'is-asleep'}" data-open-live="${esc(pet.id)}">
                    <span class="mp-dot ${pet.isAwake ? 'is-awake' : 'is-asleep'}"></span>
                    <span>${pet.isAwake ? 'Live' : 'Asleep'}</span>
                  </button>
                </div>

                <div class="mp-media-box" data-open-post="${esc(post.id)}">
                  <video class="mp-media-video" src="${mediaUrl(post.videoName || pet.liveVideoName)}" poster="${mediaUrl(post.thumbnailName)}" autoplay loop muted playsinline preload="metadata"></video>
                  <div class="mp-media-overlays">
                    <span class="mp-cam-chip">${esc(pet.camShortLabel)}</span>
                    ${pet.audioName ? `
                      <button type="button" class="mp-audio-chip ${isPlaying ? 'is-playing' : ''}" data-toggle-audio="${esc(pet.audioName)}" aria-label="${isPlaying ? 'Pause' : 'Play'} ${esc(pet.audioLabel)}">
                        ${isPlaying ? ICONS.wave : ICONS.speaker}
                        <span>${isPlaying ? 'Playing' : esc(pet.audioLabel)}</span>
                      </button>
                    ` : ''}
                  </div>
                </div>

                <div class="mp-action-row">
                  <button type="button" class="mp-action-btn ${liked ? 'is-liked' : ''}" data-toggle-like="${esc(post.id)}" aria-label="Like post">
                    ${ICONS.heart(liked)}
                    <span>${likeCount(post)}</span>
                  </button>
                  <button type="button" class="mp-action-btn" data-open-post="${esc(post.id)}" aria-label="Comments">
                    ${ICONS.comment}
                    <span>${totalCommentCount(post)}</span>
                  </button>
                  <button type="button" class="mp-profile-link" data-open-profile="${esc(pet.id)}">
                    ${pet.isNewArrival && !pet.name ? 'Name →' : 'Profile →'}
                  </button>
                </div>

                <p class="mp-caption">${esc(post.caption)}</p>

                ${post.petThread.length ? renderPetThread(post.petThread.slice(0, 3), true) : ''}

                ${humans.length ? `
                  <div class="mp-human-preview">
                    ${humans.map((h) => `<p class="mp-human-line"><b>@${esc(h.username)}</b> ${esc(h.text)}</p>`).join('')}
                  </div>
                ` : ''}
              </article>
            `
          }).join('')}
        </section>
      </div>
    `
  }

  // ==================== 2. PET PROFILE (Posts + Timeline, no story circles) ====================
  function renderPetProfile(petId, activeTab) {
    const pet = getPet(petId)
    const tab = activeTab === 'timeline' ? 'timeline' : 'posts'
    const filled = seatsFilled(pet)
    const member = isMember(pet.id)
    const isSeatOne = state.memberships[pet.id] && state.memberships[pet.id].seatNumber === 1

    return `
      <div class="mp-screen">
        <header class="mp-subnav">
          <button type="button" class="mp-back-btn" data-go-back="1" aria-label="Back">${ICONS.back}</button>
          <div class="mp-subnav-title">${esc(pet.handle)}</div>
          <span class="mp-subnav-spacer"></span>
        </header>

        <div class="mp-profile-body">
          <div class="mp-profile-top">
            <div class="mp-profile-header-row">
              <button type="button" data-open-live="${esc(pet.id)}" aria-label="Watch ${esc(displayName(pet))} Live">
                ${renderAvatarRing(pet, 74, { showStatusDot: true })}
              </button>

              <div class="mp-profile-stats">
                <div class="mp-stat-col">
                  <span class="mp-stat-val">${pet.posts.length}</span>
                  <span class="mp-stat-lbl">Posts</span>
                </div>
                <div class="mp-stat-col">
                  <span class="mp-stat-val">${filled}/10</span>
                  <span class="mp-stat-lbl">Co-parents</span>
                </div>
                <button type="button" class="mp-stat-col" data-open-friends="${esc(pet.id)}" aria-label="View Pet friends">
                  <span class="mp-stat-val">${pet.petFriends.length}</span>
                  <span class="mp-stat-lbl">Pet friends</span>
                </button>
              </div>
            </div>

            <div class="mp-profile-identity">
              <div class="mp-profile-name-row">
                <span class="mp-profile-name">${esc(displayName(pet))}</span>
                ${renderPawBadge(pet.accentColor, 16)}
                <span class="mp-day-pill">Day ${pet.daysAtSanctuary}</span>
              </div>
              <p class="mp-profile-bio">${esc(pet.bio)}</p>
              ${pet.namedBy ? `
                <div class="mp-named-by">
                  ${ICONS.tag}
                  <span>${pet.pendingNameFinalDaysLeft ? `Named by ${esc(pet.namedBy)} · pending ${pet.pendingNameFinalDaysLeft}d` : `Named by ${esc(pet.namedBy)}`}</span>
                </div>
              ` : pet.isNewArrival ? `
                <div class="mp-named-by is-open">Seat #1 open · Pick 1 of 3 names</div>
              ` : ''}
            </div>
          </div>

          <div class="mp-profile-actions">
            ${member ? `
              <button type="button" class="mp-btn-primary is-cocoa" data-open-club="${esc(pet.id)}">Open Club</button>
            ` : `
              <button type="button" class="mp-btn-primary" data-open-join="${esc(pet.id)}">Join Club</button>
            `}
            <button type="button" class="mp-btn-secondary" data-open-live="${esc(pet.id)}">
              <span class="mp-dot ${pet.isAwake ? 'is-awake' : 'is-asleep'}"></span>
              <span>Live</span>
            </button>
          </div>

          ${pet.isNewArrival && !pet.name ? `
            <div class="mp-naming-strip">
              <div class="mp-candidate-pills">
                ${pet.candidateNames.map((c) => `<span class="mp-candidate-pill">${esc(c.name)}</span>`).join('')}
              </div>
              ${isSeatOne ? `
                <button type="button" class="mp-pick-mini-btn" data-open-naming="${esc(pet.id)}">Pick</button>
              ` : `
                <button type="button" class="mp-pick-mini-btn" data-open-join="${esc(pet.id)}">Seat #1</button>
              `}
            </div>
          ` : ''}

          <div>
            <div class="mp-profile-tabs" role="tablist">
              <button type="button" class="mp-profile-tab ${tab === 'posts' ? 'is-active' : ''}" data-profile-tab="posts">${ICONS.grid}<span>Posts</span></button>
              <button type="button" class="mp-profile-tab ${tab === 'timeline' ? 'is-active' : ''}" data-profile-tab="timeline">${ICONS.timeline}<span>Timeline</span></button>
            </div>

            ${tab === 'posts' ? renderProfilePostsGrid(pet) : renderProfileTimeline(pet)}
          </div>
        </div>
      </div>
    `
  }

  function renderProfilePostsGrid(pet) {
    return `
      <div class="mp-ig-grid">
        ${pet.posts.map((post) => `
          <button type="button" class="mp-grid-tile" data-open-post="${esc(post.id)}">
            <img src="${mediaUrl(post.thumbnailName)}" alt="${esc(post.caption)}" loading="lazy" />
            ${post.isClip && post.durationLabel ? `<span class="mp-tile-duration">${ICONS.play}<span>${esc(post.durationLabel)}</span></span>` : ''}
          </button>
        `).join('')}
      </div>
    `
  }

  function renderProfileTimeline(pet) {
    return `
      <div class="mp-timeline-list">
        ${pet.posts.map((entry, idx) => {
          const isLast = idx === pet.posts.length - 1
          const ev = D.EVENT_META[entry.eventKind] || D.EVENT_META.milestone
          const humans = allHumanComments(entry)
          return `
            <div class="mp-timeline-row">
              <div class="mp-timeline-rail-col">
                <span class="mp-timeline-node" style="background:${ev.color}24">
                  ${ICONS.eventIcon(entry.eventKind, ev.color)}
                </span>
                ${!isLast ? '<span class="mp-timeline-line"></span>' : ''}
              </div>

              <div class="mp-timeline-card">
                <div class="mp-timeline-card-top">
                  <button type="button" style="flex:1;min-width:0;text-align:left;display:flex;flex-direction:column;gap:5px" data-open-post="${esc(entry.id)}">
                    <div class="mp-timeline-meta">
                      <span style="font-weight:700;color:var(--hot-cocoa)">Day ${entry.dayNumber}</span>
                      <span style="color:var(--cocoa-muted)">·</span>
                      <span style="color:var(--cocoa-secondary);font-weight:500">${esc(entry.dateLabel)}</span>
                      <span style="font-size:10px;font-weight:700;padding:1.5px 6px;border-radius:999px;background:${ev.color}1F;color:${ev.color}">${esc(ev.label)}</span>
                    </div>
                    <div style="font-size:13.5px;font-weight:500;line-height:1.36;color:var(--hot-cocoa)">${esc(entry.caption)}</div>
                    <div style="display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;color:var(--cocoa-secondary)">
                      ${ICONS.comment}
                      <span>${totalCommentCount(entry)} comments</span>
                    </div>
                  </button>

                  <div class="mp-timeline-thumb-col">
                    <button type="button" class="mp-timeline-thumb" data-open-post="${esc(entry.id)}" aria-label="Open entry">
                      <img src="${mediaUrl(entry.thumbnailName)}" alt="${esc(entry.caption)}" loading="lazy" />
                      ${entry.isClip ? `<span class="mp-timeline-play-dot">${ICONS.play}</span>` : ''}
                    </button>

                    ${entry.involvedPetIds && entry.involvedPetIds.length ? `
                      <div class="mp-involved-avatars">
                        ${entry.involvedPetIds.map((id) => {
                          const ip = getPet(id)
                          return `
                            <button type="button" data-open-profile="${esc(ip.id)}" aria-label="Open ${esc(displayName(ip))}">
                              <img class="mp-involved-ava" src="${mediaUrl(ip.avatarName)}" style="--ring-color:${ip.accentColor}" alt="${esc(displayName(ip))}" />
                            </button>
                          `
                        }).join('')}
                      </div>
                    ` : ''}
                  </div>
                </div>

                ${entry.petThread && entry.petThread.length ? renderPetThread(entry.petThread, true) : ''}

                ${humans.length ? `
                  <div class="mp-human-preview">
                    ${humans.map((h) => `<p class="mp-human-line"><b>@${esc(h.username)}</b> ${esc(h.text)}</p>`).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          `
        }).join('')}
      </div>
    `
  }

  // ==================== 2b. PET FRIENDS ====================
  function renderPetFriends(petId) {
    const pet = getPet(petId)
    return `
      <div class="mp-screen">
        <header class="mp-subnav">
          <button type="button" class="mp-back-btn" data-go-back="1" aria-label="Back">${ICONS.back}</button>
          <div class="mp-subnav-title">${esc(displayName(pet))}'s Pet Friends</div>
          <span class="mp-subnav-spacer"></span>
        </header>
        <div class="mp-page-pad">
          <div class="mp-section-label">${pet.petFriends.length} pet accounts</div>
          <div class="mp-card-stack">
            ${pet.petFriends.map((f) => {
              const fp = getPet(f.petId)
              return `
                <button type="button" class="mp-club-row" data-open-profile="${esc(fp.id)}">
                  ${renderAvatarRing(fp, 50, { showStatusDot: true, customRingColor: fp.accentColor })}
                  <div class="mp-club-row-main">
                    <div class="mp-card-title-row">
                      <span class="mp-card-title">${esc(displayName(fp))}</span>
                      ${renderPawBadge(fp.accentColor, 15)}
                      <span class="mp-chip-coral">${esc(f.relationship)}</span>
                    </div>
                    <div class="mp-card-sub">
                      <span>${esc(fp.handle)}</span>
                      <span class="dot-sep">·</span>
                      <span class="mp-dot ${fp.isAwake ? 'is-awake' : 'is-asleep'}"></span>
                      <span style="color:${fp.isAwake ? 'var(--awake-green)' : 'var(--nap-amber)'};font-weight:600">${fp.isAwake ? 'Awake' : 'Napping'}</span>
                    </div>
                  </div>
                  <span style="color:var(--cocoa-muted)">${ICONS.chevronRight}</span>
                </button>
              `
            }).join('')}
          </div>
        </div>
      </div>
    `
  }

  // ==================== 3. POST DETAIL ====================
  function renderPostDetail(postId) {
    const post = getPost(postId)
    if (!post) return renderHome()
    const author = getPet(post.authorPetId)
    const liked = state.likedPostIds.includes(post.id)
    const humans = allHumanComments(post)
    const isPortrait = post.aspectRatio < 0.8

    return `
      <div class="mp-screen no-tabbar">
        <header class="mp-subnav">
          <button type="button" class="mp-back-btn" data-go-back="1" aria-label="Back">${ICONS.back}</button>
          <div class="mp-subnav-title">${post.isClip ? 'Clip' : 'Post'}</div>
          <span class="mp-subnav-spacer"></span>
        </header>

        <div class="mp-detail-wrap">
          <div class="mp-card-header">
            <button type="button" class="mp-card-author" data-open-profile="${esc(author.id)}">
              ${renderAvatarRing(author, 38, { customRingColor: author.accentColor })}
              <span class="mp-card-author-meta">
                <span class="mp-card-title-row">
                  <span class="mp-card-title">${esc(author.handle)}</span>
                  ${renderPawBadge(author.accentColor, 15)}
                </span>
                <span class="mp-card-sub">${esc(post.camSourceLabel)}</span>
              </span>
            </button>
            <button type="button" class="mp-live-pill ${author.isAwake ? 'is-awake' : 'is-asleep'}" data-open-live="${esc(author.id)}">
              <span class="mp-dot ${author.isAwake ? 'is-awake' : 'is-asleep'}"></span>
              <span>Live</span>
            </button>
          </div>

          <div class="mp-media-box ${isPortrait ? 'is-tall is-contain' : ''}" style="cursor:default">
            ${post.isClip && post.videoName ? `
              <video class="mp-media-video" src="${mediaUrl(post.videoName)}" poster="${mediaUrl(post.thumbnailName)}" autoplay loop muted playsinline preload="metadata"></video>
              <div class="mp-media-overlays">
                <span class="mp-cam-chip">${ICONS.cam}<span>${esc(post.camSourceLabel)}</span></span>
                <span class="mp-cam-chip">${esc(post.durationLabel || '0:04')}</span>
              </div>
            ` : `
              <img class="mp-media-photo" src="${mediaUrl(post.thumbnailName)}" alt="${esc(post.caption)}" />
              <div class="mp-media-overlays">
                <span class="mp-cam-chip">${esc(post.camSourceLabel)}</span>
              </div>
            `}
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            <div class="mp-action-row">
              <button type="button" class="mp-action-btn ${liked ? 'is-liked' : ''}" data-toggle-like="${esc(post.id)}">
                ${ICONS.heart(liked)}
                <span>${likeCount(post)}</span>
              </button>
              <span class="mp-action-btn">${ICONS.comment}<span>${totalCommentCount(post)}</span></span>
              <span style="margin-left:auto;font-size:12px;color:var(--cocoa-muted)">${esc(post.timeAgo)}</span>
            </div>
            <p class="mp-caption" style="font-size:14.5px">${esc(post.caption)}</p>
          </div>

          ${post.petThread.length ? `
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="mp-section-kicker">${ICONS.paw(13, '#FF7A70')}<span>Pet comments</span></div>
              ${renderPetThread(post.petThread, false)}
            </div>
          ` : ''}

          <div style="display:flex;flex-direction:column;gap:10px">
            <div class="mp-section-kicker is-muted">Co-parents &amp; fans</div>
            <div class="mp-human-list">
              ${humans.map((h) => `
                <div class="mp-human-item">
                  <span class="mp-human-initial">${esc(h.username.slice(0, 1).toUpperCase())}</span>
                  <div style="flex:1;min-width:0">
                    <div class="mp-human-meta">
                      <span class="mp-human-name">@${esc(h.username)}</span>
                      <span class="mp-human-time">${esc(h.timeAgo)}</span>
                    </div>
                    <p class="mp-human-text">${esc(h.text)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <form class="mp-composer" id="postCommentForm" data-post-id="${esc(post.id)}">
          <input type="text" class="mp-composer-input" id="postCommentInput" placeholder="Add a comment..." autocomplete="off" />
          <button type="submit" class="mp-composer-send" id="postCommentSubmit" disabled aria-label="Send comment">${ICONS.arrowUp}</button>
        </form>
      </div>
    `
  }

  // ==================== 4. LIVE ROOM (Ultra-clean + 1-min Free Preview) ====================
  function renderLive() {
    const pet = getPet(state.selectedLivePetId)
    const videoName = state.liveActiveMoment
      ? state.liveActiveMoment.videoName
      : pet.isAwake ? pet.liveVideoName : pet.sleepVideoName
    const posterName = state.liveActiveMoment
      ? state.liveActiveMoment.thumbnailName
      : pet.livePosterName || (pet.posts[0] && pet.posts[0].thumbnailName) || pet.avatarName
    const isPortrait = pet.videoAspectRatio < 0.8
    const member = isMember(pet.id)
    const remSec = remainingPreviewSeconds(pet.id)
    const ended = isPreviewEnded(pet.id)

    return `
      <div class="mp-live-screen" id="liveScreen">
        <video class="mp-live-bg-video" src="${mediaUrl(videoName)}" poster="${mediaUrl(posterName)}" autoplay loop muted playsinline preload="auto"></video>
        <div class="mp-live-bg-scrim ${ended || !pet.isAwake ? 'is-asleep' : ''}"></div>

        ${isPortrait ? `
          <video class="mp-live-portrait-video ${ended ? 'mp-live-blurred' : ''}" src="${mediaUrl(videoName)}" poster="${mediaUrl(posterName)}" autoplay loop muted playsinline preload="auto"></video>
        ` : ''}

        <div class="mp-live-top-grad"></div>
        <div class="mp-live-bot-grad"></div>

        <div class="mp-live-hud">
          <div class="mp-live-topbar">
            <div class="mp-live-topbar-row">
              <button type="button" class="mp-live-pet-pill" data-toggle-live-menu="1">
                <span class="mp-dot ${pet.isAwake ? 'is-awake' : 'is-asleep'}" style="width:8px;height:8px"></span>
                <span>${esc(displayName(pet))}</span>
              </button>

              <div style="display:flex;align-items:center;gap:6px">
                ${!member ? `
                  <button type="button" id="livePreviewChip" class="mp-live-preview-chip ${ended ? 'is-ended' : ''}" data-reset-preview="${esc(pet.id)}" title="Double-tap to reset demo preview">
                    Free preview · ${formatCountdown(remSec)}
                  </button>
                ` : ''}

                ${state.liveActiveMoment && !ended ? `
                  <button type="button" class="mp-live-back-btn" data-live-clear-moment="1">Back to live</button>
                ` : !pet.isAwake && !ended ? `
                  <button type="button" class="mp-live-highlights-btn" data-open-highlights="${esc(pet.id)}">
                    ${ICONS.sparkles('#FBF7F0', 12)}
                    <span>Highlights</span>
                  </button>
                ` : ''}
              </div>
            </div>

            ${!pet.isAwake && !state.liveActiveMoment && !ended ? `
              <div class="mp-live-asleep-chip">
                ${ICONS.moon}
                <span>Asleep · ${esc(beijingTimeString())} Beijing</span>
              </div>
            ` : ''}
          </div>

          ${state.liveMenuOpen ? `
            <div class="mp-live-menu" role="menu">
              ${state.pets.map((p) => `
                <button type="button" class="mp-live-menu-item ${p.id === pet.id ? 'is-selected' : ''}" data-live-switch="${esc(p.id)}">
                  <span class="mp-dot ${p.isAwake ? 'is-awake' : 'is-asleep'}" style="width:7px;height:7px"></span>
                  <span>${esc(displayName(p))}</span>
                  ${p.id === pet.id ? '<span style="margin-left:auto;color:var(--warm-coral)">✓</span>' : ''}
                </button>
              `).join('')}
              <div class="mp-live-menu-sep"></div>
              <button type="button" class="mp-live-menu-item" data-open-profile="${esc(pet.id)}">
                <span>Open ${esc(displayName(pet))}'s Profile →</span>
              </button>
            </div>
          ` : ''}

          ${!isPortrait ? `
            <div class="mp-live-center-frame" style="aspect-ratio:${pet.videoAspectRatio.toFixed(4)}">
              <video class="${ended ? 'mp-live-blurred' : ''}" src="${mediaUrl(videoName)}" poster="${mediaUrl(posterName)}" autoplay loop muted playsinline preload="auto"></video>
            </div>
          ` : '<div style="flex:1"></div>'}

          ${!ended ? `
            <div class="mp-live-dock">
              ${member ? `
                <button type="button" class="mp-live-pill-action" data-snap-club="${esc(pet.id)}">
                  ${ICONS.camera}
                  <span>Snap to Club</span>
                </button>
              ` : `
                <button type="button" class="mp-live-join-cta" data-open-join="${esc(pet.id)}">Join ${esc(displayName(pet))}'s Club</button>
              `}
            </div>
          ` : '<div style="height:24px"></div>'}
        </div>

        ${ended ? `
          <div class="mp-preview-gate">
            <div class="mp-preview-gate-card">
              <div style="font-size:11.5px;font-weight:700;color:var(--warm-coral);text-transform:uppercase;letter-spacing:0.04em">1-min free preview ended</div>
              <div style="font-family:var(--font-rounded);font-size:18px;font-weight:800;color:#FBF7F0;line-height:1.3">
                Join ${esc(displayName(pet))}'s Club to keep watching 24/7
              </div>
              <button type="button" class="mp-live-join-cta" style="width:100%" data-open-join="${esc(pet.id)}">Join Club</button>
            </div>
          </div>
        ` : ''}
      </div>
    `
  }

  // ==================== 5. CLUBS LIST ====================
  function renderClubs() {
    const mine = myPets()
    const discover = discoverPets()

    return `
      <div class="mp-screen">
        <div class="mp-page-pad">
          <div class="mp-page-title-row">
            <h1 class="mp-page-title">Clubs</h1>
          </div>

          ${mine.length === 0 ? renderDiscoverClubs('Discover Clubs', state.pets) : `
            <section class="mp-section-block">
              <div class="mp-section-label">My Clubs</div>
              <div class="mp-card-stack">
                ${mine.map((pet) => {
                  const filled = seatsFilled(pet)
                  const preview = lastMessagePreview(pet)
                  return `
                    <button type="button" class="mp-club-row" data-open-club="${esc(pet.id)}">
                      ${renderAvatarRing(pet, 52, { showStatusDot: true })}
                      <div class="mp-club-row-main">
                        <div class="mp-club-row-top">
                          <span class="mp-club-title">${esc(displayName(pet))}'s Club</span>
                          <span class="mp-club-members">· ${filled}/10 members</span>
                          <span class="mp-club-time">${esc(preview.time)}</span>
                        </div>
                        <p class="mp-club-preview">${esc(preview.text)}</p>
                      </div>
                      <span style="color:var(--cocoa-muted)">${ICONS.chevronRight}</span>
                    </button>
                  `
                }).join('')}
              </div>
            </section>

            ${discover.length ? renderDiscoverClubs('Discover More Clubs', discover) : ''}
          `}
        </div>
      </div>
    `
  }

  function renderDiscoverClubs(title, pets) {
    return `
      <section class="mp-section-block">
        <div class="mp-section-label">${esc(title)}</div>
        <div class="mp-card-stack">
          ${pets.map((pet) => {
            const filled = seatsFilled(pet)
            const left = seatsLeft(pet)
            const heading = pet.isNewArrival && !pet.name
              ? `New arrival · Day ${pet.daysAtSanctuary}`
              : `${displayName(pet)}'s Club`
            return `
              <div class="mp-club-row">
                <button type="button" data-open-profile="${esc(pet.id)}">${renderAvatarRing(pet, 48)}</button>
                <div class="mp-club-row-main" style="cursor:pointer" data-open-profile="${esc(pet.id)}">
                  <span class="mp-club-title" style="font-size:15.5px">${esc(heading)}</span>
                  ${pet.isNewArrival && filled === 0 ? `
                    <span class="mp-club-sub-coral">Seat #1 open · Pick 1 of 3 names</span>
                  ` : `
                    <span style="font-size:12.5px;color:var(--cocoa-secondary)">${filled}/10 members · ${left} ${left === 1 ? 'seat' : 'seats'} left</span>
                  `}
                </div>
                <button type="button" class="mp-join-pill-btn" data-open-join="${esc(pet.id)}">Join</button>
              </div>
            `
          }).join('')}
        </div>
      </section>
    `
  }

  // ==================== 5b. CLUB CHAT (with Club Butler · AI) ====================
  function renderClubChat(petId) {
    const pet = getPet(petId)
    const filled = seatsFilled(pet)
    const messages = state.clubMessages[pet.id] || []

    return `
      <div class="mp-screen no-tabbar">
        <header class="mp-subnav">
          <button type="button" class="mp-back-btn" data-go-back="1" aria-label="Back">${ICONS.back}</button>
          <div class="mp-subnav-title">
            ${esc(displayName(pet))}'s Club
            <span class="mp-subnav-subtitle">${filled}/10 equal co-parents</span>
          </div>
          <button type="button" class="mp-live-pill is-neutral" data-open-live="${esc(pet.id)}">
            <span class="mp-dot ${pet.isAwake ? 'is-awake' : 'is-asleep'}"></span>
            <span>Live</span>
          </button>
        </header>

        <div class="mp-chat-stream" id="clubChatStream">
          ${messages.map((m) => renderClubMessage(m)).join('')}
        </div>

        <form class="mp-composer" id="clubChatForm" data-pet-id="${esc(pet.id)}">
          <input type="text" class="mp-composer-input" id="clubChatInput" placeholder="Message ${esc(displayName(pet))}'s Club..." autocomplete="off" />
          <button type="submit" class="mp-composer-send" id="clubChatSubmit" disabled aria-label="Send message">${ICONS.arrowUp}</button>
        </form>
      </div>
    `
  }

  function renderClubMessage(m) {
    if (m.type === 'human') {
      return `
        <div class="mp-chat-bubble-row ${m.isFromCurrentUser ? 'is-me' : 'is-other'}">
          <div class="mp-chat-sender">${esc(m.sender)} <span>· ${esc(m.seatLabel)}</span></div>
          <div class="mp-chat-bubble">${esc(m.text)}</div>
          <div class="mp-chat-ts">${esc(m.timestamp)}</div>
        </div>
      `
    }

    if (m.type === 'butler') {
      return `
        <div class="mp-butler-card">
          <div class="mp-butler-icon">${ICONS.butlerBell}</div>
          <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:12.5px;font-weight:700;color:var(--hot-cocoa)">Club Butler</span>
              <span class="mp-ai-badge">AI</span>
              <span class="mp-chat-ts" style="margin-left:auto">${esc(m.timestamp)}</span>
            </div>
            <div style="display:flex;align-items:flex-start;gap:10px">
              <div style="flex:1;font-size:13.5px;line-height:1.38;color:var(--hot-cocoa)">${esc(m.text)}</div>
              <div class="mp-butler-snap">
                <img src="${mediaUrl(m.snapshotImageName)}" alt="${esc(m.camStamp)}" loading="lazy" />
                <span class="mp-cam-thumb-tag">${esc(m.camStamp)}</span>
              </div>
            </div>
          </div>
        </div>
      `
    }

    if (m.type === 'unboxingVideo') {
      return `
        <div class="mp-chat-card">
          <div class="mp-chat-card-head">
            ${ICONS.gift}
            <span class="mp-chat-card-title">${esc(m.title)}</span>
            <span class="mp-chip-coral" style="margin-left:auto">Unboxing</span>
          </div>
          <div class="mp-chat-media">
            <video src="${mediaUrl(m.videoName)}" poster="${mediaUrl(m.posterName)}" autoplay loop muted playsinline preload="metadata"></video>
          </div>
          <div style="font-size:13px;color:var(--cocoa-secondary)">${esc(m.caption)}</div>
          <div class="mp-chat-ts">${esc(m.timestamp)}</div>
        </div>
      `
    }

    if (m.type === 'petAI') {
      return `
        <div class="mp-chat-card">
          <div class="mp-chat-card-head">
            <img src="${mediaUrl(m.avatarName)}" alt="${esc(m.petName)}" width="26" height="26" style="width:26px;height:26px;border-radius:50%;object-fit:cover" />
            <span class="mp-chat-card-title">${esc(m.petName)} · ${esc(m.handle)}</span>
            <span class="mp-chip-green">Daily Cam</span>
            <span class="mp-chat-ts" style="margin-left:auto">${esc(m.timestamp)}</span>
          </div>
          <div class="mp-chat-media">
            <img src="${mediaUrl(m.photoName)}" alt="${esc(m.caption)}" loading="lazy" />
          </div>
          <div style="font-size:13.5px;color:var(--hot-cocoa)">${esc(m.caption)}</div>
        </div>
      `
    }

    if (m.type === 'wishVote') {
      const poll = state.polls[m.pollId]
      if (!poll) return ''
      const total = poll.options.reduce((s, o) => s + o.votes, 0)
      return `
        <div class="mp-poll-card" id="poll-${esc(poll.id)}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <span class="mp-chip-coral" style="display:inline-flex;align-items:center;gap:4px;padding:4px 9px;font-size:11.5px">
              ${ICONS.sparkles('#FF7A70', 12)}
              <span>Monthly Wish Vote</span>
            </span>
            <span style="font-size:12px;font-weight:600;color:var(--cocoa-secondary)">${total} ${total === 1 ? 'vote' : 'votes'}</span>
          </div>

          <h3 class="mp-poll-q">${esc(poll.question)}</h3>

          <div class="mp-poll-options">
            ${poll.options.map((opt) => {
              const chosen = poll.selectedOptionId === opt.id
              const pct = total > 0 ? Math.round((opt.votes / total) * 100) : 0
              return `
                <button type="button" class="mp-poll-opt ${chosen ? 'is-chosen' : ''}" data-vote-poll="${esc(poll.id)}:${esc(opt.id)}">
                  <span class="mp-poll-fill" style="width:${pct}%"></span>
                  <span class="mp-poll-opt-inner">
                    ${chosen ? ICONS.checkCircle('#FF7A70', 18) : ICONS.emptyCircle(18)}
                    <span style="display:flex;flex-direction:column;gap:1px;min-width:0">
                      <span class="mp-poll-opt-title">${esc(opt.title)}</span>
                      <span class="mp-poll-opt-detail">${esc(opt.detail)}</span>
                    </span>
                    <span class="mp-poll-opt-votes">${opt.votes}</span>
                  </span>
                </button>
              `
            }).join('')}
          </div>

          <div style="font-size:11.5px;color:var(--cocoa-muted)">
            ${poll.selectedOptionId ? 'Vote recorded · tap another option anytime to switch.' : 'Tap an option to cast your co-parent vote.'}
          </div>
        </div>
      `
    }

    return ''
  }

  // ==================== 6. ME ====================
  function renderMe() {
    const mine = myPets()

    return `
      <div class="mp-screen">
        <div class="mp-page-pad">
          <div class="mp-page-title-row">
            <h1 class="mp-page-title">Me</h1>
            <span class="mp-demo-pill">DEMO</span>
          </div>

          <div class="mp-me-profile-card">
            <div class="mp-mc-circle">MC</div>
            <div>
              <div class="mp-me-name">${esc(D.CURRENT_USER_NAME)}</div>
              <div class="mp-me-handle">${esc(D.CURRENT_USER_HANDLE)}</div>
              <span class="mp-me-badge">${mine.length === 1 ? 'Co-parent of 1 pet' : `Co-parent of ${mine.length} pets`}</span>
            </div>
          </div>

          <section class="mp-section-block">
            <div class="mp-section-label">My Pets</div>
            ${mine.length === 0 ? `
              <div class="mp-doll-card">
                <div style="font-size:15px;font-weight:600">No clubs yet</div>
                <div style="font-size:13px;color:var(--cocoa-secondary)">Join a club from any pet's profile for unlimited 24/7 Live Cam and 10-member Club Chat.</div>
              </div>
            ` : `
              <div class="mp-card-stack">
                ${mine.map((pet) => {
                  const mem = state.memberships[pet.id]
                  const plan = D.PLANS[mem.plan] || D.PLANS.monthly
                  return `
                    <button type="button" class="mp-me-pet-card" data-open-profile="${esc(pet.id)}">
                      ${renderAvatarRing(pet, 50)}
                      <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span style="font-size:16px;font-weight:700">${esc(displayName(pet))}</span>
                          <span class="mp-plan-chip">${esc(plan.title)}</span>
                        </div>
                        <div style="font-size:13px;font-weight:500;color:var(--cocoa-secondary)">Seat #${mem.seatNumber} of 10 · Unlimited 24/7 Live</div>
                        ${mem.hasNewEpisodeToday ? `
                          <div class="mp-new-ep-row"><span class="mp-dot is-coral"></span><span>New diary entry today</span></div>
                        ` : ''}
                      </div>
                      <span style="color:var(--cocoa-muted)">${ICONS.chevronRight}</span>
                    </button>
                  `
                }).join('')}
              </div>
            `}
          </section>

          <section class="mp-section-block">
            <div class="mp-section-label">Welcome Desk Doll</div>
            ${state.shipments.length === 0 ? `
              <div class="mp-doll-card" style="flex-direction:row;align-items:center">
                ${ICONS.box}
                <span style="font-size:13px;color:var(--cocoa-secondary)">Free with your first Quarterly seat · ships after Day 7 with tracking.</span>
              </div>
            ` : `
              <div class="mp-card-stack">
                ${state.shipments.map((s) => `
                  <div class="mp-doll-card">
                    <div style="display:flex;align-items:center;gap:12px">
                      <img src="${mediaUrl(s.avatarName)}" alt="${esc(s.petName)}" width="44" height="44" style="width:44px;height:44px;border-radius:12px;object-fit:cover" />
                      <div style="flex:1;min-width:0">
                        <div style="font-size:15px;font-weight:700">${esc(s.petName)} Welcome Desk Doll</div>
                        <div style="font-size:12.5px;font-weight:600;color:${s.isShipped ? 'var(--awake-green)' : 'var(--nap-amber)'};margin-top:2px">${esc(s.statusLine)}</div>
                      </div>
                      ${s.isShipped ? ICONS.truck('#3AA76D') : ICONS.clock('#E59A3E')}
                    </div>
                    <div class="mp-progress-track">
                      <div class="mp-progress-fill ${s.isShipped ? '' : 'is-pending'}" style="width:${Math.round((s.dayProgress / 7) * 100)}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </section>

          <section class="mp-section-block">
            <div class="mp-section-label">Account &amp; Preferences</div>
            <div class="mp-settings-card">
              <button type="button" class="mp-setting-row" data-open-manage-sub="1">
                <span class="mp-setting-left">${ICONS.card}<span>Manage subscription</span></span>
                <span style="display:inline-flex;align-items:center;gap:6px;color:var(--cocoa-secondary);font-size:13.5px">
                  <span>${mine.length ? `${mine.length} active` : 'None'}</span>
                  ${ICONS.chevronRight}
                </span>
              </button>

              <div class="mp-setting-row">
                <span class="mp-setting-left">${ICONS.globe}<span>Time zone</span></span>
                <select class="mp-select" id="tzSelect" aria-label="Time zone">
                  ${TIME_ZONES.map((tz) => `<option value="${esc(tz.id)}" ${tz.id === state.selectedTimeZoneId ? 'selected' : ''}>${esc(tz.label)}</option>`).join('')}
                </select>
              </div>

              <div class="mp-setting-row">
                <span class="mp-setting-left">${ICONS.bell}<span>Daily digest push</span></span>
                <button type="button" class="mp-switch ${state.dailyDigestEnabled ? 'is-on' : ''}" data-toggle-digest="1" role="switch" aria-checked="${state.dailyDigestEnabled}" aria-label="Toggle daily digest">
                  <span class="mp-switch-knob"></span>
                </button>
              </div>
            </div>
          </section>

          <div class="mp-legal-links">
            <a href="../terms/" target="_blank" rel="noopener">Terms</a>
            <span>·</span>
            <a href="../privacy/" target="_blank" rel="noopener">Privacy</a>
            <span>·</span>
            <a href="../refund/" target="_blank" rel="noopener">Refund Policy</a>
          </div>

          <div class="mp-demo-footer">
            <div style="font-size:11.5px;color:var(--cocoa-muted)">MEWPONO WEB v1 · Preview · No real charge in Demo</div>
            <button type="button" class="mp-demo-toggle-btn" data-toggle-fresh="1">
              ${state.isFreshUserDemo ? 'Restore 2-pet co-parent demo' : 'Preview fresh-user state (0 clubs)'}
            </button>
          </div>
        </div>
      </div>
    `
  }

  // ==================== SHEETS RENDERER ====================
  function renderSheet() {
    const root = document.getElementById('mpSheetRoot')
    if (!root) return
    if (!state.sheet) {
      root.classList.remove('is-open')
      root.setAttribute('aria-hidden', 'true')
      root.innerHTML = ''
      return
    }

    root.classList.add('is-open')
    root.setAttribute('aria-hidden', 'false')

    if (state.sheet.type === 'join') root.innerHTML = renderJoinSheet(state.sheet)
    else if (state.sheet.type === 'naming') root.innerHTML = renderNamingSheet(state.sheet)
    else if (state.sheet.type === 'highlights') root.innerHTML = renderHighlightsSheet(state.sheet)
    else if (state.sheet.type === 'manageSub') root.innerHTML = renderManageSubSheet()
  }

  function renderJoinSheet(sh) {
    const pet = getPet(sh.petId)
    const filled = seatsFilled(pet)
    const left = seatsLeft(pet)
    const nextSeat = Math.min(10, filled + 1)
    const plan = D.PLANS[sh.plan] || D.PLANS.quarterly

    if (sh.joinedMembership) {
      const mem = sh.joinedMembership
      const shouldPickName = pet.isNewArrival && !pet.name && mem.seatNumber === 1
      const joinedPlan = D.PLANS[mem.plan] || D.PLANS.quarterly
      return `
        <div class="mp-sheet-backdrop" data-close-sheet="1"></div>
        <div class="mp-sheet-panel">
          <div class="mp-sheet-handle"></div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:10px 0;text-align:center">
            <div style="width:62px;height:62px;border-radius:50%;background:var(--green-soft);display:flex;align-items:center;justify-content:center">
              ${ICONS.checkCircle('#3AA76D', 34)}
            </div>
            <div style="font-family:var(--font-rounded);font-size:21px;font-weight:800">Welcome to ${esc(displayName(pet))}'s Club!</div>
            <div style="font-size:14px;line-height:1.42;color:var(--cocoa-secondary)">
              You hold Seat #${mem.seatNumber} of 10 (${esc(joinedPlan.title)}). Unlimited 24/7 Live Cam, 10-member Club Chat, and Monthly Wish Votes are now unlocked.
            </div>
            ${mem.plan === 'quarterly' ? `
              <div style="width:100%;display:flex;align-items:center;gap:9px;padding:12px;border-radius:12px;background:var(--coral-soft);text-align:left;font-size:12.5px;font-weight:500">
                ${ICONS.box}
                <span>Welcome Desk Doll queued · Ships after Day 7 with tracking.</span>
              </div>
            ` : ''}
            ${shouldPickName ? `
              <button type="button" class="mp-sheet-cta" data-proceed-naming="${esc(pet.id)}">Pick 1 of 3 Names (Seat #1) →</button>
            ` : `
              <button type="button" class="mp-sheet-cta" data-proceed-club="${esc(pet.id)}">Open ${esc(displayName(pet))}'s Club Chat →</button>
            `}
            <button type="button" style="font-size:14px;font-weight:600;color:var(--cocoa-secondary)" data-close-sheet="1">Done</button>
          </div>
        </div>
      `
    }

    return `
      <div class="mp-sheet-backdrop" data-close-sheet="1"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-handle"></div>
        <div style="display:flex;flex-direction:column;gap:13px">
          <div style="display:flex;align-items:center;gap:12px">
            ${renderAvatarRing(pet, 48)}
            <div style="flex:1;min-width:0">
              <div style="font-family:var(--font-rounded);font-size:19.5px;font-weight:800">Join ${esc(displayName(pet))}'s Club</div>
              <div style="font-size:13px;font-weight:600;color:var(--warm-coral)">Seat #${nextSeat} of 10${pet.isNewArrival && nextSeat === 1 ? ' · Includes naming right' : ''}</div>
            </div>
            <button type="button" class="mp-sheet-close" data-close-sheet="1" aria-label="Close">×</button>
          </div>

          <div style="font-size:13px;color:var(--cocoa-secondary)">
            Club of 10 equal co-parents · ${left} ${left === 1 ? 'seat' : 'seats'} left. Nobody can own a pet alone.
          </div>

          <div style="display:flex;flex-direction:column;gap:10px">
            <button type="button" class="mp-plan-card ${sh.plan === 'monthly' ? 'is-selected' : ''}" data-select-plan="monthly">
              <div class="mp-plan-top">
                ${sh.plan === 'monthly' ? ICONS.checkCircle('#FF7A70', 20) : ICONS.emptyCircle(20)}
                <div style="flex:1">
                  <div style="font-size:16px;font-weight:700">Monthly</div>
                </div>
                <div style="text-align:right">
                  <div style="font-size:18px;font-weight:800">$9.90</div>
                  <div style="font-size:11.5px;color:var(--cocoa-secondary)">/ month</div>
                </div>
              </div>
              <div class="mp-plan-bullets">
                <div><b style="color:var(--warm-coral)">·</b> Unlimited 24/7 Live Cam</div>
                <div><b style="color:var(--warm-coral)">·</b> 1/10 equal Club seat</div>
                <div><b style="color:var(--warm-coral)">·</b> 10-member Club Chat &amp; Monthly Wish Vote</div>
              </div>
            </button>

            <button type="button" class="mp-plan-card ${sh.plan === 'quarterly' ? 'is-selected' : ''}" data-select-plan="quarterly">
              <div class="mp-plan-top">
                ${sh.plan === 'quarterly' ? ICONS.checkCircle('#FF7A70', 20) : ICONS.emptyCircle(20)}
                <div style="flex:1">
                  <div style="font-size:16px;font-weight:700">Quarterly</div>
                  <div class="mp-plan-badges">
                    <span class="mp-chip-coral">Save $1.80 vs monthly</span>
                    <span class="mp-chip-coral">+ Free Welcome Desk Doll (1st quarter)</span>
                  </div>
                </div>
                <div style="text-align:right">
                  <div style="font-size:18px;font-weight:800">$27.90</div>
                  <div style="font-size:11.5px;color:var(--cocoa-secondary)">/ 3 months</div>
                </div>
              </div>
              <div class="mp-plan-bullets">
                <div><b style="color:var(--warm-coral)">·</b> Unlimited 24/7 Live Cam + 1/10 Club Seat</div>
                <div><b style="color:var(--warm-coral)">·</b> 10-member Club Chat &amp; Monthly Wish Vote</div>
              </div>
              <div class="mp-doll-preview">
                <img src="${mediaUrl(pet.avatarName)}" alt="${esc(displayName(pet))} Desk Doll" />
                <div class="mp-doll-preview-copy">
                  <b>${esc(displayName(pet))} Welcome Desk Doll (1st quarter)</b>
                  Ships worldwide after Day 7 with tracking · Renews at $27.90 every 3 months without a new doll.
                </div>
              </div>
            </button>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;padding-top:2px">
            <button type="button" class="mp-sheet-cta" data-confirm-demo-join="1">
              Join ${esc(displayName(pet))}'s Club · ${esc(plan.priceText)} (Demo Instant Seat)
            </button>
            <button type="button" class="mp-sheet-cta is-outline" id="stripeCheckoutBtn" data-confirm-stripe-join="1">
              Pay with Stripe Test Checkout · ${esc(plan.priceText)} →
            </button>
            <div style="font-size:11.5px;color:var(--cocoa-muted);text-align:center;line-height:1.45">
              Cancel anytime · 7-day first-time refund<br />
              <a href="../terms/" target="_blank" rel="noopener" style="color:var(--cocoa-secondary)">Terms</a> ·
              <a href="../privacy/" target="_blank" rel="noopener" style="color:var(--cocoa-secondary)">Privacy</a> ·
              <a href="../refund/" target="_blank" rel="noopener" style="color:var(--cocoa-secondary)">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    `
  }

  function renderNamingSheet(sh) {
    const pet = getPet(sh.petId)
    if (sh.confirmed) {
      return `
        <div class="mp-sheet-backdrop" data-close-sheet="1"></div>
        <div class="mp-sheet-panel">
          <div class="mp-sheet-handle"></div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:13px;padding:10px 0;text-align:center">
            <div style="width:62px;height:62px;border-radius:50%;background:var(--coral-soft);display:flex;align-items:center;justify-content:center">
              ${ICONS.sparkles('#FF7A70', 28)}
            </div>
            <div style="font-family:var(--font-rounded);font-size:26px;font-weight:800">${esc(sh.confirmed.name)}</div>
            <span style="font-size:12.5px;font-weight:600;color:var(--nap-amber);background:var(--amber-soft);padding:5px 12px;border-radius:999px">
              7-day pending → Named by ${esc(D.CURRENT_USER_HANDLE)}
            </span>
            <div style="font-size:14px;color:var(--cocoa-secondary);line-height:1.4">
              Her profile and club now greet everyone as ${esc(sh.confirmed.name)}.
            </div>
            <button type="button" class="mp-sheet-cta is-cocoa" data-finish-naming="${esc(pet.id)}">See ${esc(sh.confirmed.name)}'s Profile</button>
          </div>
        </div>
      `
    }

    const chosen = pet.candidateNames.find((c) => c.id === sh.candidateId) || pet.candidateNames[0]

    return `
      <div class="mp-sheet-backdrop" data-close-sheet="1"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-handle"></div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;align-items:center;gap:12px">
            ${renderAvatarRing(pet, 52)}
            <div style="flex:1;min-width:0">
              <div style="font-size:12.5px;font-weight:600;color:var(--warm-coral)">New arrival · Day ${pet.daysAtSanctuary}</div>
              <div style="font-family:var(--font-rounded);font-size:20px;font-weight:800">Pick her name (Seat #1)</div>
            </div>
            <button type="button" class="mp-sheet-close" data-close-sheet="1" aria-label="Close">×</button>
          </div>

          <div style="font-size:13.5px;color:var(--cocoa-secondary)">
            Seat #1 picks 1 of 3 curated names · final after 7 days.
          </div>

          <div style="display:flex;flex-direction:column;gap:10px">
            ${pet.candidateNames.map((c) => {
              const sel = sh.candidateId === c.id
              return `
                <button type="button" class="mp-candidate-card ${sel ? 'is-selected' : ''}" data-select-candidate="${esc(c.id)}">
                  ${sel ? ICONS.checkCircle('#FF7A70', 20) : ICONS.emptyCircle(20)}
                  <div>
                    <div style="display:flex;align-items:baseline;gap:6px">
                      <span style="font-size:16px;font-weight:700">${esc(c.name)}</span>
                      <span style="font-size:11.5px;color:var(--cocoa-muted)">by ${esc(c.suggestedBy)}</span>
                    </div>
                    <div style="font-size:13px;color:var(--cocoa-secondary);margin-top:2px">${esc(c.note)}</div>
                  </div>
                </button>
              `
            }).join('')}
          </div>

          <button type="button" class="mp-sheet-cta" data-confirm-candidate="${esc(pet.id)}">
            Confirm "${esc(chosen.name)}" as Seat #1
          </button>

          <div style="font-size:11.5px;color:var(--cocoa-muted);text-align:center">
            7-day pending → Named by ${esc(D.CURRENT_USER_HANDLE)}
          </div>
        </div>
      </div>
    `
  }

  function renderHighlightsSheet(sh) {
    const pet = getPet(sh.petId)
    const activeId = state.liveActiveMoment && state.liveActiveMoment.id
    return `
      <div class="mp-sheet-backdrop" data-close-sheet="1"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-handle"></div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-family:var(--font-rounded);font-size:16.5px;font-weight:800">${esc(displayName(pet))} · Today's Top 3 Moments</span>
            <button type="button" style="font-size:14px;font-weight:600;color:var(--warm-coral)" data-close-sheet="1">Done</button>
          </div>
          <div class="mp-moments-grid">
            ${pet.todayBestMoments.slice(0, 3).map((m) => `
              <button type="button" class="mp-moment-card" data-play-moment="${esc(pet.id)}:${esc(m.id)}">
                <div class="mp-moment-thumb ${activeId === m.id ? 'is-selected' : ''}">
                  <img src="${mediaUrl(m.thumbnailName)}" alt="${esc(m.title)}" />
                  <span class="mp-tile-duration" style="top:auto;bottom:5px;right:5px">${esc(m.durationLabel)}</span>
                </div>
                <div style="font-size:12px;font-weight:600;color:var(--hot-cocoa)">${esc(m.title)}</div>
                <div style="font-size:10.5px;color:var(--cocoa-muted)">${esc(m.timeLabel)}</div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `
  }

  function renderManageSubSheet() {
    const mine = myPets()
    return `
      <div class="mp-sheet-backdrop" data-close-sheet="1"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-handle"></div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-family:var(--font-rounded);font-size:18px;font-weight:800">Manage Subscription</span>
            <button type="button" style="font-size:14px;font-weight:600;color:var(--warm-coral)" data-close-sheet="1">Done</button>
          </div>

          ${mine.length === 0 ? `
            <div style="font-size:14px;color:var(--cocoa-secondary);padding:10px 0">You have no active club memberships in this demo.</div>
          ` : `
            <div style="display:flex;flex-direction:column;gap:10px">
              ${mine.map((pet) => {
                const mem = state.memberships[pet.id]
                const plan = D.PLANS[mem.plan] || D.PLANS.monthly
                return `
                  <div class="mp-doll-card">
                    <div style="display:flex;align-items:center;gap:12px">
                      <img src="${mediaUrl(pet.avatarName)}" alt="${esc(displayName(pet))}" width="44" height="44" style="width:44px;height:44px;border-radius:50%;object-fit:cover" />
                      <div>
                        <div style="font-size:15px;font-weight:700">${esc(displayName(pet))}'s Club · Seat #${mem.seatNumber} of 10</div>
                        <div style="font-size:13px;font-weight:600;color:var(--warm-coral)">${esc(plan.summaryLabel)}</div>
                      </div>
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                      <span style="font-size:12.5px;color:var(--cocoa-secondary)">Next bill date: ${esc(mem.nextBillDateText)}</span>
                      <button type="button" class="mp-chip-coral" style="padding:6px 11px;font-size:12px" data-cancel-sub="${esc(pet.id)}">Cancel anytime</button>
                    </div>
                  </div>
                `
              }).join('')}
            </div>
          `}

          ${state.stripeCustomerId ? `
            <button type="button" class="mp-sheet-cta is-outline" data-open-portal="1">Open Stripe Billing Portal →</button>
          ` : ''}

          <div style="font-size:12px;color:var(--cocoa-muted);text-align:center">
            Demo — no real charges · <a href="../refund/" target="_blank" rel="noopener" style="color:var(--cocoa-secondary)">7-day Refund Policy</a>
          </div>
        </div>
      </div>
    `
  }

  // ==================== MAIN RENDER ====================
  function render(resetScroll = false) {
    const phone = document.getElementById('mpPhone')
    const vp = document.getElementById('mpViewport')
    const tabWrap = document.getElementById('mpTabbarWrap')
    const metaTheme = document.getElementById('metaThemeColor')
    const metaApple = document.getElementById('metaAppleBarStyle')
    if (!vp || !phone) return

    const isLive = !state.route && state.selectedTab === 'live'
    const hideTabbar = state.route && (state.route.type === 'post' || state.route.type === 'clubChat')

    phone.setAttribute('data-theme', isLive ? 'dark' : 'light')
    if (metaTheme) metaTheme.setAttribute('content', isLive ? '#140F0C' : '#FBF7F0')
    if (metaApple) metaApple.setAttribute('content', isLive ? 'black-translucent' : 'default')
    if (tabWrap) tabWrap.classList.toggle('is-hidden', !!hideTabbar)

    document.querySelectorAll('.mp-tab').forEach((btn) => {
      const t = btn.getAttribute('data-tab')
      const active = t === state.selectedTab
      btn.classList.toggle('is-active', active)
      btn.setAttribute('aria-selected', active ? 'true' : 'false')
    })

    if (state.route) {
      if (state.route.type === 'profile') vp.innerHTML = renderPetProfile(state.route.petId, state.route.tab || 'posts')
      else if (state.route.type === 'post') vp.innerHTML = renderPostDetail(state.route.postId)
      else if (state.route.type === 'petFriends') vp.innerHTML = renderPetFriends(state.route.petId)
      else if (state.route.type === 'clubChat') vp.innerHTML = renderClubChat(state.route.petId)
    } else {
      if (state.selectedTab === 'home') vp.innerHTML = renderHome()
      else if (state.selectedTab === 'live') vp.innerHTML = renderLive()
      else if (state.selectedTab === 'clubs') vp.innerHTML = renderClubs()
      else if (state.selectedTab === 'me') vp.innerHTML = renderMe()
    }

    if (resetScroll) {
      vp.scrollTop = 0
      window.scrollTo(0, 0)
    }

    if (state.route && state.route.type === 'clubChat' && state.route.scrollToEnd) {
      state.route.scrollToEnd = false
      scrollChatToBottom()
    }

    bindDynamicControls()
    renderSheet()
    ensureVideosPlay()
  }

  function ensureVideosPlay() {
    document.querySelectorAll('#mpViewport video').forEach((v) => {
      v.muted = true
      const p = v.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    })
  }

  function bindDynamicControls() {
    const pf = document.getElementById('postCommentForm')
    const pi = document.getElementById('postCommentInput')
    const ps = document.getElementById('postCommentSubmit')
    if (pf && pi && ps) {
      pi.oninput = () => { ps.disabled = !pi.value.trim() }
      pf.onsubmit = (e) => {
        e.preventDefault()
        if (!pi.value.trim()) return
        addPostComment(pf.getAttribute('data-post-id'), pi.value)
      }
    }

    const cf = document.getElementById('clubChatForm')
    const ci = document.getElementById('clubChatInput')
    const cs = document.getElementById('clubChatSubmit')
    if (cf && ci && cs) {
      ci.oninput = () => { cs.disabled = !ci.value.trim() }
      cf.onsubmit = (e) => {
        e.preventDefault()
        if (!ci.value.trim()) return
        sendClubMessage(cf.getAttribute('data-pet-id'), ci.value)
      }
    }

    const tz = document.getElementById('tzSelect')
    if (tz) {
      tz.onchange = () => {
        state.selectedTimeZoneId = tz.value
        saveState()
        toast('Time zone updated')
      }
    }

    const live = document.getElementById('liveScreen')
    if (live) {
      let startY = null
      let wheelLocked = false
      live.ontouchstart = (e) => {
        if (e.touches && e.touches.length === 1) startY = e.touches[0].clientY
      }
      live.ontouchend = (e) => {
        if (startY == null || !e.changedTouches || !e.changedTouches.length) return
        const dy = e.changedTouches[0].clientY - startY
        startY = null
        if (Math.abs(dy) < 48) return
        stepLivePet(dy < 0 ? 1 : -1)
      }
      live.onwheel = (e) => {
        if (wheelLocked || Math.abs(e.deltaY) < 28) return
        wheelLocked = true
        stepLivePet(e.deltaY > 0 ? 1 : -1)
        setTimeout(() => { wheelLocked = false }, 420)
      }
    }
  }

  function stepLivePet(delta) {
    const idx = state.pets.findIndex((p) => p.id === state.selectedLivePetId)
    const next = (idx + delta + state.pets.length) % state.pets.length
    openLive(state.pets[next].id)
  }

  // ==================== DELEGATED EVENTS ====================
  let lastPreviewTap = 0
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-tab],[data-open-live],[data-open-profile],[data-open-post],[data-open-friends],[data-open-club],[data-open-join],[data-open-naming],[data-open-highlights],[data-open-manage-sub],[data-go-back],[data-toggle-like],[data-toggle-audio],[data-profile-tab],[data-snap-club],[data-reset-preview],[data-toggle-live-menu],[data-live-switch],[data-live-clear-moment],[data-vote-poll],[data-toggle-digest],[data-toggle-fresh],[data-close-sheet],[data-select-plan],[data-confirm-demo-join],[data-confirm-stripe-join],[data-proceed-naming],[data-proceed-club],[data-select-candidate],[data-confirm-candidate],[data-finish-naming],[data-play-moment],[data-cancel-sub],[data-open-portal]')
    if (!target) {
      if (state.liveMenuOpen) {
        state.liveMenuOpen = false
        render()
      }
      return
    }

    if (target.hasAttribute('data-toggle-audio')) {
      e.stopPropagation()
      toggleAudio(target.getAttribute('data-toggle-audio'))
      return
    }
    if (target.hasAttribute('data-tab')) { openTab(target.getAttribute('data-tab')); return }
    if (target.hasAttribute('data-open-live')) { openLive(target.getAttribute('data-open-live')); return }
    if (target.hasAttribute('data-open-profile')) { openProfile(target.getAttribute('data-open-profile'), 'posts'); return }
    if (target.hasAttribute('data-open-post')) { openPost(target.getAttribute('data-open-post')); return }
    if (target.hasAttribute('data-open-friends')) { openPetFriends(target.getAttribute('data-open-friends')); return }
    if (target.hasAttribute('data-open-club')) { openClubChat(target.getAttribute('data-open-club'), true); return }
    if (target.hasAttribute('data-open-join')) { openJoinSheet(target.getAttribute('data-open-join')); return }
    if (target.hasAttribute('data-open-naming')) { openNamingSheet(target.getAttribute('data-open-naming')); return }
    if (target.hasAttribute('data-open-highlights')) { openHighlightsSheet(target.getAttribute('data-open-highlights')); return }
    if (target.hasAttribute('data-open-manage-sub')) { openManageSubSheet(); return }
    if (target.hasAttribute('data-go-back')) { goBack(); return }
    if (target.hasAttribute('data-toggle-like')) { toggleLike(target.getAttribute('data-toggle-like')); return }
    if (target.hasAttribute('data-profile-tab')) {
      if (state.route && state.route.type === 'profile') {
        state.route.tab = target.getAttribute('data-profile-tab')
        render()
      }
      return
    }
    if (target.hasAttribute('data-snap-club')) { snapLiveToClub(target.getAttribute('data-snap-club')); return }
    if (target.hasAttribute('data-reset-preview')) {
      const now = Date.now()
      if (now - lastPreviewTap < 420) {
        const pid = target.getAttribute('data-reset-preview')
        state.previewUsedByPet[pid] = 0
        saveState()
        toast('Demo 1-min preview reset')
        render()
      }
      lastPreviewTap = now
      return
    }
    if (target.hasAttribute('data-toggle-live-menu')) { state.liveMenuOpen = !state.liveMenuOpen; render(); return }
    if (target.hasAttribute('data-live-switch')) { openLive(target.getAttribute('data-live-switch')); return }
    if (target.hasAttribute('data-live-clear-moment')) { state.liveActiveMoment = null; render(); return }
    if (target.hasAttribute('data-vote-poll')) {
      const [pollId, optId] = target.getAttribute('data-vote-poll').split(':')
      votePoll(pollId, optId)
      return
    }
    if (target.hasAttribute('data-toggle-digest')) {
      state.dailyDigestEnabled = !state.dailyDigestEnabled
      saveState()
      render()
      return
    }
    if (target.hasAttribute('data-toggle-fresh')) {
      if (state.isFreshUserDemo) restoreSampleCoParent()
      else switchToFreshUserDemo()
      return
    }
    if (target.hasAttribute('data-close-sheet')) { closeSheet(); return }
    if (target.hasAttribute('data-select-plan')) {
      if (state.sheet && state.sheet.type === 'join') {
        state.sheet.plan = target.getAttribute('data-select-plan')
        renderSheet()
      }
      return
    }
    if (target.hasAttribute('data-confirm-demo-join')) {
      if (state.sheet && state.sheet.type === 'join') {
        const mem = joinClubLocal(state.sheet.petId, state.sheet.plan)
        state.sheet.joinedMembership = mem
        render()
      }
      return
    }
    if (target.hasAttribute('data-confirm-stripe-join')) {
      if (state.sheet && state.sheet.type === 'join') {
        startStripeCheckout(state.sheet.plan, state.sheet.petId, target)
      }
      return
    }
    if (target.hasAttribute('data-proceed-naming')) { openNamingSheet(target.getAttribute('data-proceed-naming')); return }
    if (target.hasAttribute('data-proceed-club')) {
      const pid = target.getAttribute('data-proceed-club')
      closeSheet()
      openClubChat(pid, true)
      return
    }
    if (target.hasAttribute('data-select-candidate')) {
      if (state.sheet && state.sheet.type === 'naming') {
        state.sheet.candidateId = target.getAttribute('data-select-candidate')
        renderSheet()
      }
      return
    }
    if (target.hasAttribute('data-confirm-candidate')) {
      if (state.sheet && state.sheet.type === 'naming') {
        const chosen = pickCandidateName(state.sheet.petId, state.sheet.candidateId)
        state.sheet.confirmed = chosen
        render()
      }
      return
    }
    if (target.hasAttribute('data-finish-naming')) {
      const pid = target.getAttribute('data-finish-naming')
      closeSheet()
      openProfile(pid, 'posts')
      return
    }
    if (target.hasAttribute('data-play-moment')) {
      const [petId, momentId] = target.getAttribute('data-play-moment').split(':')
      const pet = getPet(petId)
      const moment = pet && pet.todayBestMoments.find((m) => m.id === momentId)
      if (moment) {
        state.liveActiveMoment = moment
        closeSheet()
        render()
      }
      return
    }
    if (target.hasAttribute('data-cancel-sub')) {
      cancelMembership(target.getAttribute('data-cancel-sub'))
      toast('Membership canceled in demo')
      return
    }
    if (target.hasAttribute('data-open-portal')) { openBillingPortal(target); return }
  })

  document.addEventListener('keydown', (e) => {
    if (!state.route && state.selectedTab === 'live' && !state.sheet) {
      if (e.key === 'ArrowDown') { e.preventDefault(); stepLivePet(1) }
      if (e.key === 'ArrowUp') { e.preventDefault(); stepLivePet(-1) }
    }
    if (e.key === 'Escape' && state.sheet) closeSheet()
  })

  // ==================== DEEP-LINK / DEMO PARAMS ====================
  function applyInitialParams() {
    const params = new URLSearchParams(window.location.search)
    const screen = params.get('screen')
    const petParam = params.get('pet')
    if (!screen) return

    if (screen === 'home') {
      state.selectedTab = 'home'
      state.route = null
    } else if (screen === 'profile') {
      state.selectedTab = 'home'
      const t = params.get('tab') === 'timeline' ? 'timeline' : 'posts'
      state.route = { type: 'profile', petId: petParam || 'rusty', tab: t, returnTab: 'home' }
    } else if (screen === 'petFriends') {
      state.selectedTab = 'home'
      state.route = { type: 'petFriends', petId: petParam || 'bella', returnRoute: { type: 'profile', petId: petParam || 'bella', tab: 'posts', returnTab: 'home' } }
    } else if (screen === 'post') {
      state.selectedTab = 'home'
      state.route = { type: 'post', postId: params.get('post') || 'post-rusty-1', returnRoute: null }
    } else if (screen === 'live') {
      state.selectedTab = 'live'
      const pid = petParam || 'rusty'
      state.selectedLivePetId = pid
      state.route = null
      if (params.get('previewEnded') === '1') {
        state.previewUsedByPet[pid] = LIVE_PREVIEW_LIMIT
      } else if (params.get('resetPreview') === '1') {
        state.previewUsedByPet[pid] = 0
      }
    } else if (screen === 'clubs') {
      state.selectedTab = 'clubs'
      state.route = null
    } else if (screen === 'clubChat') {
      state.selectedTab = 'clubs'
      state.route = { type: 'clubChat', petId: petParam || 'rusty', scrollToEnd: true }
    } else if (screen === 'me') {
      state.selectedTab = 'me'
      state.route = null
    } else if (screen === 'join') {
      state.selectedTab = 'home'
      const pid = petParam || 'arrival042'
      state.route = { type: 'profile', petId: pid, tab: 'posts', returnTab: 'home' }
      state.sheet = { type: 'join', petId: pid, plan: 'quarterly', joinedMembership: null }
    } else if (screen === 'naming') {
      state.selectedTab = 'home'
      const pid = petParam || 'arrival042'
      if (!isMember(pid)) joinClubLocal(pid, 'quarterly')
      state.route = { type: 'profile', petId: pid, tab: 'posts', returnTab: 'home' }
      state.sheet = { type: 'naming', petId: pid, candidateId: 'nc-1', confirmed: null }
    }
  }

  // ==================== BOOT ====================
  applyInitialParams()
  startPreviewTicker()
  render(true)
  handleCheckoutReturn()
})()
