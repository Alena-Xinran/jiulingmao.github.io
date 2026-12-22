/* Mewpono v35 — Sealed Final Demo
   1. Warm Sunlit IG Feed + Single-Pet #cat=<id> 9-Grid Profile + 3-Tab Scrubbable IG Glass Capsule
   2. Zero Fake Cat Dialogue: AI acts strictly as 24/7 Bowl-Cam Sentinel; Comments 100% Real Humans
   3. Apple 3.2.1 & Stripe Compliant "Monthly Club Seat ($9.90/mo)" Checkout (Zero Food-Picker Clutter) */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v35_sealed'
  const MODES = ['feed', 'live', 'table']
  const SEAT_INITIALS = ['SR', 'JK', 'EL', 'MC', 'CW', 'LK', 'HP', 'DF', 'GY', 'NB']

  const PETS = [
    {
      id: 'rusty',
      species: 'cat',
      handle: 'rusty.haven',
      name: 'Rusty',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'BOWL CAM #02',
      caretaker: 'Caretaker Lin',
      spotsFilled: 8,
      queueWaiting: 5,
      photo: './demo/series/jule-09.jpg',
      camProof: './demo/series/jule-07.jpg',
      camStamp: '17:42 CST · 14m earlier',
      dayOnePhoto: './demo/series/jule-01.jpg',
      pantryProof: './demo/series/jule-06.jpg',
      pantryNote: 'Dec Pantry Drop · 48 Duck Pate Cans logged on Cam #02 with handwritten date card',
      taggedMate: 'bella.haven',
      audioUrl: '../web/audio/meow/can_food.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: '0:03 Mic',
      camLog: 'Sat vocalizing by empty Bowl #1 — exactly 14 minutes after finishing a full duck meal on Cam #02.',
      statusLine: 'Napping under 2700K warm lamp · Last ate 18m ago',
      bio: '0.65 kg alley rescue → 4.3 kg ginger boss of Bowl #2. Rests chin on the ceramic rim after meals.',
      likes: 1642,
      gallery: [
        './demo/series/jule-09.jpg',
        './demo/series/jule-07.jpg',
        './demo/series/jule-06.jpg',
        './demo/series/jule-05.jpg',
        './demo/series/jule-03.jpg',
        './demo/series/jule-01.jpg',
      ],
      humanComments: [
        { handle: 'sarah.seattle', seat: 'Seat #1', text: 'I’m Rusty’s lawyer, Cam #02 was clearly photoshopped. Feed my client again.' },
        { handle: 'jake.denver', seat: '', text: 'Caught in 4K with duck gravy still on his whiskers.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Cam #02 Bot', time: '17:42 CST', text: 'Bowl #2 visit logged (52s meal). Clipped 4s live mic purr.', snap: './demo/series/jule-07.jpg' },
        { kind: 'human', who: '@sarah.seattle · Seat #1', time: '17:46 CST', text: 'Voted for the ceramic slow-feeder dish on Friday’s care poll so he slows down!' },
        { kind: 'human', who: '@caleb.austin · Seat #4', time: '17:51 CST', text: '+1 on the slow-feeder dish. Watching him nap after work is my daily reset.' },
      ],
    },
    {
      id: 'biscuit',
      species: 'dog',
      handle: 'biscuit.haven',
      name: 'Biscuit',
      shelter: 'Hangzhou Partner Sanctuary · Yard',
      camId: 'PATIO CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 7,
      queueWaiting: 3,
      photo: './demo/real-dog-golden-1.jpg',
      camProof: './demo/real-dog-golden-2.jpg',
      camStamp: '16:20 CST · Patio Glass',
      dayOnePhoto: './demo/real-dog-golden-2.jpg',
      pantryProof: './demo/real-dog-golden-1.jpg',
      pantryNote: 'Dec Courtyard Drop · 24 Beef Stew Cans + 2 Tennis Balls logged with handwritten date card',
      taggedMate: 'cola.alley',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Yard Mic',
      camLog: 'Parked outside the cat sunroom glass for 22 straight minutes with his yellow tennis ball.',
      statusLine: 'Snoozing on shaded patio · Last courtyard fetch 34m ago',
      bio: '28 kg rescued golden retriever in Hangzhou Sanctuary’s sunny courtyard. Greets the cat glass at 8 AM sharp.',
      likes: 2310,
      gallery: [
        './demo/real-dog-golden-1.jpg',
        './demo/real-dog-golden-2.jpg',
      ],
      humanComments: [
        { handle: 'marcus.toronto', seat: 'Seat #1', text: 'Zero thoughts behind those eyes, just pure golden retriever optimism.' },
        { handle: 'hannah.boston', seat: 'Seat #5', text: 'The nose smudges on the sunroom glass every morning kill me.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Patio Cam #01 Bot', time: '16:20 CST', text: '14 courtyard ball retrieves logged with Caretaker Lin.', snap: './demo/real-dog-golden-2.jpg' },
        { kind: 'human', who: '@marcus.toronto · Seat #1', time: '16:29 CST', text: 'Look at that happy grin after fetch!' },
      ],
    },
    {
      id: 'mochi',
      species: 'cat',
      handle: 'mochi.haven',
      name: 'Mochi',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'BOWL CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 10,
      queueWaiting: 12,
      photo: '../media/cat-tuantuan.jpg',
      camProof: './demo/real-cat-bsh-1.jpg',
      camStamp: '17:19 CST · Dish #1',
      dayOnePhoto: '../media/cat-tuantuan-kitten.jpg',
      pantryProof: './demo/real-cat-tabby-1.jpg',
      pantryNote: 'Dec Pantry Drop · Monthly Salmon Staple & Feather Wand logged with handwritten date card',
      taggedMate: 'rusty.haven',
      audioUrl: '../web/audio/meow/sleep_purr.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:04 Purr',
      camLog: 'Fell asleep curled completely inside Ceramic Dish #1 before finishing the last four kibbles.',
      statusLine: 'Loafing inside Ceramic Dish #1 · All 10 seats bound',
      bio: '1.2-lb palm kitten → 11.9-lb silver boss. Table currently 10/10 full (12 humans waiting for next cycle).',
      likes: 2190,
      gallery: [
        '../media/cat-tuantuan.jpg',
        './demo/real-cat-bsh-1.jpg',
        './demo/real-cat-tabby-1.jpg',
        './demo/series/vet-02.jpg',
        './demo/series/vet-01.jpg',
        '../media/cat-tuantuan-kitten.jpg',
      ],
      humanComments: [
        { handle: 'noah.chicago', seat: 'Seat #10', text: 'Waited two weeks on waitlist for Seat #10. Never turning auto-renew off.' },
        { handle: 'chloe.sf', seat: '', text: 'His Day 1 kitten photo vs now in Highlights is unreal.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Bowl Cam #01 Bot', time: '17:19 CST', text: 'Rainy-afternoon dish nap detected (38m continuous purr mic).', snap: './demo/real-cat-bsh-1.jpg' },
      ],
    },
    {
      id: 'bella',
      species: 'cat',
      handle: 'bella.haven',
      name: 'Bella',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'PANTRY CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 9,
      queueWaiting: 7,
      photo: './demo/series/bella-08.jpg',
      camProof: './demo/series/bella-07.jpg',
      camStamp: '17:04 CST · Pantry Door',
      dayOnePhoto: './demo/series/bella-01.jpg',
      pantryProof: './demo/series/bella-06.jpg',
      pantryNote: 'Dec Pantry Drop · Flat Whisker-Friendly Mousse Saucers logged with handwritten date card',
      taggedMate: 'rusty.haven',
      audioUrl: '../web/audio/meow/love_you.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: '0:01 Chirp',
      camLog: 'Patrolled the pantry door for 11 minutes until her flat porcelain saucer was served first.',
      statusLine: 'Grooming winter ruff on sunny sill · 1 seat open',
      bio: '84-day recovery graduate with a full winter chest ruff. Only 1 of 10 seats currently open.',
      likes: 2480,
      gallery: [
        './demo/series/bella-08.jpg',
        './demo/series/bella-07.jpg',
        './demo/series/bella-06.jpg',
        './demo/series/bella-05.jpg',
        './demo/series/bella-03.jpg',
        './demo/series/bella-01.jpg',
      ],
      humanComments: [
        { handle: 'elena.london', seat: 'Seat #3', text: 'Our Table voted her that flat whisker-friendly saucer last Friday!' },
        { handle: 'maya.nyc', seat: '', text: 'That fluffy winter coat glow-up deserves an award.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Pantry Cam #01 Bot', time: '17:04 CST', text: 'Evening mousse meal finished cleanly on flat porcelain saucer.', snap: './demo/series/bella-07.jpg' },
      ],
    },
    {
      id: 'cola',
      species: 'cat',
      handle: 'cola.alley',
      name: 'Cola',
      shelter: 'Chengdu Partner Sanctuary',
      camId: 'FOUNTAIN CAM #03',
      caretaker: 'Caretaker Mei',
      spotsFilled: 6,
      queueWaiting: 2,
      photo: './demo/series/cola-01.jpg',
      camProof: './demo/series/vet-06.jpg',
      camStamp: 'ARCHIVE · Day 2 Cone Check',
      dayOnePhoto: './demo/series/vet-06.jpg',
      pantryProof: './demo/series/cola-07.jpg',
      pantryNote: 'Dec Fountain Drop · Ceramic Filter Pack & Broth Pouches logged with handwritten date card',
      taggedMate: '',
      audioUrl: '../web/audio/meow/door.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:01 Chirp',
      camLog: 'Logged 7 visits to Ceramic Fountain #3 today — 18 days post-cone and jumping onto shelves again.',
      statusLine: 'Watching water bubbles at Fountain #3 · 4 seats open',
      bio: 'Sleek black panther in Chengdu Sanctuary. Plastic recovery cone retired for good; loves running water.',
      likes: 1875,
      gallery: [
        './demo/series/cola-01.jpg',
        './demo/series/vet-06.jpg',
        './demo/series/cola-07.jpg',
        './demo/series/cola-05.jpg',
        './demo/series/cola-04.jpg',
        './demo/series/cola-03.jpg',
      ],
      humanComments: [
        { handle: 'liam.dublin', seat: 'Seat #2', text: 'Seeing him cone-free and drinking so well makes my whole week.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Fountain Cam #03 Bot', time: '18:05 CST', text: '52s hydration visit logged at Ceramic Fountain #3.', snap: './demo/series/cola-07.jpg' },
      ],
    },
    {
      id: 'milo',
      species: 'dog',
      handle: 'milo.haven',
      name: 'Milo',
      shelter: 'Hangzhou Partner Sanctuary · Yard',
      camId: 'LAWN CAM #02',
      caretaker: 'Caretaker Lin',
      spotsFilled: 9,
      queueWaiting: 4,
      photo: './demo/real-dog-corgi-1.jpg',
      camProof: './demo/real-dog-corgi-2.jpg',
      camStamp: '16:02 CST · Shaded Tiles',
      dayOnePhoto: './demo/real-dog-corgi-2.jpg',
      pantryProof: './demo/real-dog-corgi-1.jpg',
      pantryNote: 'Dec Yard Drop · Snuffle Mat & Lamb Kibble logged with handwritten date card',
      taggedMate: 'biscuit.haven',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Lawn Mic',
      camLog: 'Ran three courtyard zoomie laps, then flattened into a full frog-leg sploot on the cool tiles.',
      statusLine: 'Full drumstick sploot on cool patio · 1 seat open',
      bio: 'Rescued pembroke corgi with radar ears. Final 1 of 10 seats open at his Table.',
      likes: 1960,
      gallery: [
        './demo/real-dog-corgi-1.jpg',
        './demo/real-dog-corgi-2.jpg',
      ],
      humanComments: [
        { handle: 'grace.sydney', seat: 'Seat #4', text: '10/10 drumstick sploot form on Slide 2.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Lawn Cam #02 Bot', time: '16:02 CST', text: 'Noon snuffle-mat kibble hunt completed (4m 20s).', snap: './demo/real-dog-corgi-2.jpg' },
      ],
    },
    {
      id: 'ellie',
      species: 'cat',
      handle: 'ellie.haven',
      name: 'Ellie',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'DESK CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 7,
      queueWaiting: 3,
      photo: './demo/series/ellie-07.jpg',
      camProof: './demo/series/ellie-05.jpg',
      camStamp: '15:49 CST · Office Chair',
      dayOnePhoto: './demo/series/vet-04.jpg',
      pantryProof: './demo/series/ellie-08.jpg',
      pantryNote: 'Dec Pantry Drop · Kitten Recovery Cans logged with handwritten date card',
      taggedMate: '',
      audioUrl: '../web/audio/meow/stay_good.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:01 Chirp',
      camLog: 'Claimed Caretaker Lin’s warm office chair 4 seconds after she stood up to refill water bowls.',
      statusLine: 'Curled on warm office cushion · 3 seats open',
      bio: 'Cat-flu recovery graduate (+420g on clinic scale) who steals any warm seat within 4 seconds.',
      likes: 1730,
      gallery: [
        './demo/series/ellie-07.jpg',
        './demo/series/ellie-05.jpg',
        './demo/series/vet-04.jpg',
        './demo/series/ellie-08.jpg',
        './demo/series/ellie-04.jpg',
        './demo/series/ellie-01.jpg',
      ],
      humanComments: [
        { handle: 'oliver.berlin', seat: 'Seat #2', text: 'Caretaker Lin typing from a plastic stool again while Ellie sleeps like royalty.' },
      ],
      tableLogs: [],
    },
    {
      id: 'naro',
      species: 'cat',
      handle: 'naro.alley',
      name: 'Naro',
      shelter: 'Chengdu Partner Sanctuary',
      camId: 'GARDEN CAM #01',
      caretaker: 'Caretaker Mei',
      spotsFilled: 5,
      queueWaiting: 1,
      photo: './demo/series/naro-06.jpg',
      camProof: './demo/series/naro-08.jpg',
      camStamp: '16:58 CST · Supper Bell',
      dayOnePhoto: './demo/series/naro-01.jpg',
      pantryProof: './demo/series/naro-07.jpg',
      pantryNote: 'Dec Pantry Drop · Poultry Broth Cans logged with handwritten date card',
      taggedMate: 'cola.alley',
      audioUrl: '../web/audio/meow/food_wet.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:03 Meow',
      camLog: 'Triggered the garden audio threshold at 16:58 sharp — two minutes before regular supper service.',
      statusLine: 'Sunbathing by garden blossoms · 5 seats open',
      bio: 'Rescued flame-point tenor with ice-blue eyes. Punctual 16:58 supper alarm every afternoon.',
      likes: 1590,
      gallery: [
        './demo/series/naro-06.jpg',
        './demo/series/naro-08.jpg',
        './demo/series/naro-07.jpg',
        './demo/series/naro-05.jpg',
        './demo/series/naro-03.jpg',
        './demo/series/naro-01.jpg',
      ],
      humanComments: [
        { handle: 'sophie.paris', seat: 'Seat #1', text: 'Tap his 0:03 Mic button—most dramatic dinner alarm on earth.' },
      ],
      tableLogs: [],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          theme: s.theme === 'night' ? 'night' : 'warm',
          mode: MODES.includes(s.mode) ? s.mode : 'feed',
          profilePetId: s.profilePetId || null,
          activePetId: s.activePetId || 'rusty',
          meHandle: s.meHandle || 'alex.austin',
          slides: s.slides && typeof s.slides === 'object' ? s.slides : {},
          liked: Array.isArray(s.liked) ? s.liked : [],
          memberships: Array.isArray(s.memberships) ? s.memberships : [],
          waitlist: Array.isArray(s.waitlist) ? s.waitlist : [],
          snatched: s.snatched && typeof s.snatched === 'object' ? s.snatched : {},
          opened10: s.opened10 && typeof s.opened10 === 'object' ? s.opened10 : {},
          peek: s.peek && typeof s.peek === 'object' ? s.peek : {},
          liveClipMode: s.liveClipMode === 'live' ? 'live' : 'clip',
          comments: s.comments && typeof s.comments === 'object' ? s.comments : {},
          tableChat: s.tableChat && typeof s.tableChat === 'object' ? s.tableChat : {},
        }
      }
    } catch (_) {}
    return {
      theme: 'warm',
      mode: 'feed',
      profilePetId: null,
      activePetId: 'rusty',
      meHandle: 'alex.austin',
      slides: {},
      liked: [],
      memberships: [],
      waitlist: [],
      snatched: {},
      opened10: {},
      peek: {},
      liveClipMode: 'clip',
      comments: {},
      tableChat: {},
    }
  }

  let state = loadState()
  let activeAudio = null
  let activeBtnId = null

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch (_) {}
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function getPet(id) {
    const clean = String(id || '').replace(/^@/, '').toLowerCase()
    return PETS.find((p) => p.id === clean || p.handle.toLowerCase() === clean) || PETS[0]
  }

  function getMySeat(petId) {
    return state.memberships.find((m) => m.petId === petId) || null
  }

  function getSeatStatus(pet) {
    const myRec = getMySeat(pet.id)
    const base = state.opened10[pet.id] ? Math.min(9, pet.spotsFilled - 1) : pet.spotsFilled
    const sn = state.snatched[pet.id]
    const seats = []

    for (let i = 1; i <= 10; i++) {
      const init = SEAT_INITIALS[(i - 1 + pet.id.length) % SEAT_INITIALS.length]
      if (myRec && myRec.seatNo === i) {
        seats.push({ no: i, status: 'you', label: 'YOU' })
      } else if (sn && sn.seatNo === i) {
        seats.push({ no: i, status: 'taken', label: 'WL' })
      } else if (i <= base) {
        seats.push({ no: i, status: 'taken', label: init })
      } else {
        seats.push({ no: i, status: 'open', label: '#' + i })
      }
    }

    const filled = seats.filter((s) => s.status !== 'open').length
    const firstOpen = (seats.find((s) => s.status === 'open') || {}).no || null
    const queue = (pet.queueWaiting || 2) + (state.waitlist.includes(pet.id) ? 1 : 0)
    return { seats, filled, left: 10 - filled, isFull: filled >= 10, firstOpen, queue, myRec }
  }

  function sanctuaryClock() {
    try {
      return new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' CST'
    } catch (_) {
      return 'LIVE CST'
    }
  }

  function toast(msg) {
    const el = document.getElementById('igToast')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toast._t)
    toast._t = setTimeout(() => el.classList.add('hidden'), 2400)
  }

  // ── 1. THEME & HEADER SYNC ──
  function applyTheme() {
    const isNight = state.theme === 'night'
    document.documentElement.setAttribute('data-theme', isNight ? 'night' : 'warm')
    const wm = document.getElementById('brandWordmark')
    if (wm) wm.src = isNight ? './brand/mewpono-wordmark-dark.png' : './brand/mewpono-wordmark-light.png'
    const tc = document.getElementById('metaThemeColor')
    if (tc) tc.setAttribute('content', isNight ? '#151210' : '#FBF7F0')
    document.getElementById('iconMoon').classList.toggle('hidden', isNight)
    document.getElementById('iconSun').classList.toggle('hidden', !isNight)
    const hh = document.getElementById('topHumanHandle')
    if (hh) hh.textContent = '@' + state.meHandle
  }

  // ── 2. REAL SANCTUARY MIC AUDIO (100% Real WAV, Zero Robotic TTS) ──
  function playAmbientChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = 280
      g.gain.setValueAtTime(0.001, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.04)
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.26)
    } catch (_) {}
  }

  function stopAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0 } catch (_) {}
      activeAudio = null
    }
    activeBtnId = null
    document.querySelectorAll('.ig-audio-btn.playing').forEach((b) => b.classList.remove('playing'))
  }

  function toggleAudio(petId, btnId, preferPurr) {
    if (activeBtnId === btnId) {
      stopAudio()
      return
    }
    stopAudio()
    const pet = getPet(petId)
    const src = preferPurr ? (pet.purrUrl || pet.audioUrl) : pet.audioUrl
    activeBtnId = btnId
    const btn = document.getElementById(btnId)
    if (btn) btn.classList.add('playing')

    if (src) {
      try {
        const a = new Audio(src)
        a.volume = 0.88
        activeAudio = a
        a.onended = stopAudio
        a.play().catch(() => {
          stopAudio()
          toast('Tap again to play real mic audio')
        })
      } catch (_) {
        stopAudio()
      }
    } else {
      playAmbientChime()
      setTimeout(stopAudio, 900)
    }
  }

  // ── 3. NAVIGATION & DUAL ENTRY (#feed / #cat=rusty / #live / #table) ──
  function setMode(mode, profilePetId) {
    stopAudio()
    const idx = Math.max(0, MODES.indexOf(mode))
    state.mode = MODES[idx]
    state.profilePetId = state.mode === 'feed' ? (profilePetId || null) : null
    if (profilePetId) state.activePetId = getPet(profilePetId).id
    save()

    const glider = document.getElementById('dialGlider')
    if (glider) glider.style.transform = `translateX(${idx * 100}%)`

    document.querySelectorAll('.ig-dial-tab').forEach((t, i) => {
      t.classList.toggle('active', i === idx)
    })

    document.getElementById('viewFeed').classList.toggle('hidden', state.mode !== 'feed')
    document.getElementById('viewLive').classList.toggle('hidden', state.mode !== 'live')
    document.getElementById('viewTable').classList.toggle('hidden', state.mode !== 'table')

    if (state.mode === 'feed') {
      if (state.profilePetId) {
        renderPetProfile(state.profilePetId)
        history.replaceState(null, '', '#cat=' + state.profilePetId)
      } else {
        renderFeed()
        history.replaceState(null, '', '#feed')
      }
    } else if (state.mode === 'live') {
      renderLive()
      history.replaceState(null, '', '#live')
    } else {
      renderTable()
      history.replaceState(null, '', '#table')
    }
  }

  // ── 4. TAB 1A: WARM IG MULTI-PET FEED (Zero Fake Cat Chat!) ──
  function renderCardHtml(pet) {
    const st = getSeatStatus(pet)
    const slideIdx = state.slides[pet.id] === 1 ? 1 : 0
    const imgSrc = slideIdx === 0 ? pet.photo : pet.camProof
    const liked = state.liked.includes(pet.id)
    const likeCount = pet.likes + (liked ? 1 : 0)
    const userComments = state.comments[pet.id] || []
    const allComments = pet.humanComments.concat(userComments)
    const audioId = 'aud_' + pet.id

    let ctaClass = 'ig-cta-btn'
    let ctaLabel = `Claim Seat #${st.firstOpen || 9} of 10 · $9.90/mo`
    if (st.myRec) {
      ctaClass = 'ig-cta-btn joined'
      ctaLabel = `✓ Seat #${st.myRec.seatNo}/10 Active · Open My Table →`
    } else if (st.isFull) {
      ctaClass = 'ig-cta-btn waitlist'
      ctaLabel = `Table Full (10/10) · Join Waitlist (${st.queue} waiting)`
    }

    return `
      <article class="ig-card" data-card-pet="${esc(pet.id)}">
        <div class="ig-card-head">
          <button type="button" class="ig-author-btn" data-open-cat="${esc(pet.id)}">
            <img class="ig-author-av" src="${esc(pet.photo)}" alt="${esc(pet.name)}" loading="lazy" />
            <div class="ig-author-meta">
              <div class="ig-author-handle">
                <span>@${esc(pet.handle)}</span>
                <i class="ig-verified-dot" title="Verified Partner Sanctuary Pet"></i>
              </div>
              <div class="ig-author-sub">${esc(pet.shelter)} · ${esc(pet.camId)}</div>
            </div>
          </button>
          <button type="button" class="ig-seat-badge ${st.isFull ? 'is-full' : ''}" data-card-cta="${esc(pet.id)}">
            ${st.isFull ? '10/10 FULL' : `${st.filled}/10 SEATS`}
          </button>
        </div>

        <div class="ig-media-wrap" data-swipe-pet="${esc(pet.id)}">
          <img class="ig-media-img" src="${esc(imgSrc)}" alt="${esc(pet.name)}" loading="lazy" />
          <span class="ig-slide-pill">${slideIdx + 1}/2</span>

          ${slideIdx === 1 ? `<span class="ig-cam-stamp-banner">● ${esc(pet.camId)} · ${esc(pet.camStamp)}</span>` : ''}

          ${slideIdx === 0
            ? `<button type="button" class="ig-slide-arrow next" data-set-slide="${esc(pet.id)}:1" aria-label="View Bowl Cam Proof">
                 <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
               </button>`
            : `<button type="button" class="ig-slide-arrow prev" data-set-slide="${esc(pet.id)}:0" aria-label="Back to Portrait">
                 <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
               </button>`
          }

          ${pet.taggedMate && slideIdx === 0 ? `
            <button type="button" class="ig-cam-tag" data-open-cat="${esc(pet.taggedMate)}">
              <span>Tagged on cam: @${esc(pet.taggedMate)}</span>
            </button>
          ` : ''}

          <button type="button" class="ig-audio-btn" id="${esc(audioId)}" data-play-audio="${esc(pet.id)}:${esc(audioId)}:0">
            <span class="ig-wave"><i></i><i></i><i></i></span>
            <span>${esc(pet.audioLabel)}</span>
          </button>
        </div>

        <div class="ig-card-body">
          <div class="ig-actions-row">
            <div class="ig-left-acts">
              <button type="button" class="ig-act-btn ${liked ? 'liked' : ''}" data-like-pet="${esc(pet.id)}">
                <span>${liked ? '♥' : '♡'}</span>
                <span>${likeCount.toLocaleString()}</span>
              </button>
              <button type="button" class="ig-act-btn" data-open-comments="${esc(pet.id)}">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                <span>${allComments.length}</span>
              </button>
            </div>

            <div class="ig-dots">
              <button type="button" class="ig-dot ${slideIdx === 0 ? 'on' : ''}" data-set-slide="${esc(pet.id)}:0" aria-label="Slide 1"></button>
              <button type="button" class="ig-dot ${slideIdx === 1 ? 'on' : ''}" data-set-slide="${esc(pet.id)}:1" aria-label="Slide 2"></button>
            </div>

            <button type="button" class="ig-act-btn" style="font-size:11.5px;color:var(--ink-3)" data-open-cat="${esc(pet.id)}">
              Profile →
            </button>
          </div>

          <!-- Deadpan 24/7 Bowl-Cam Auto-Log + Large Readable Cam Receipt -->
          <div class="ig-camlog-box">
            <div class="ig-camlog-copy">
              <span class="ig-camlog-tag">AUTO-LOGGED · ${esc(pet.camId)}</span><br />
              ${esc(pet.camLog)}
            </div>
            <button type="button" class="ig-camlog-thumb" data-set-slide="${esc(pet.id)}:${slideIdx === 1 ? 0 : 1}" title="Toggle raw cam receipt">
              <img src="${esc(pet.camProof)}" alt="Bowl cam proof" loading="lazy" />
              <span>CAM #2</span>
            </button>
          </div>

          <!-- 100% Real-Human-Only Comments (Zero AI-Cat Self-Chat!) -->
          <div class="ig-comments">
            ${allComments.slice(-2).map((c) => `
              <div class="ig-comment-line">
                <strong>@${esc(c.handle)}</strong>${c.seat ? `<span class="ig-seat-tag-mini">${esc(c.seat)}</span>` : ''}${esc(c.text)}
              </div>
            `).join('')}
          </div>

          <!-- Single Compliant Club-Seat Button -->
          <button type="button" class="${ctaClass}" data-card-cta="${esc(pet.id)}">
            ${esc(ctaLabel)}
          </button>
        </div>
      </article>
    `
  }

  function renderFeed() {
    const storiesHtml = PETS.map((p) => {
      const st = getSeatStatus(p)
      return `
        <button type="button" class="ig-story-item" data-open-cat="${esc(p.id)}">
          <div class="ig-story-ring ${st.isFull ? 'full' : ''}">
            <img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" />
            <i class="ig-story-live-dot"></i>
          </div>
          <span class="ig-story-name">${esc(p.name)}</span>
          <span class="ig-story-seats">${st.filled}/10</span>
        </button>
      `
    }).join('')

    document.getElementById('viewFeed').innerHTML = `
      <div class="ig-stories" aria-label="Partner Sanctuary Stories">
        ${storiesHtml}
      </div>
      <div class="ig-feed-list">
        ${PETS.map(renderCardHtml).join('')}
      </div>
    `
    bindCarouselSwipes()
  }

  // ── 5. TAB 1B: SINGLE-PET IG 9-GRID PROFILE (#cat=<id>) ──
  function renderPetProfile(petId) {
    const pet = getPet(petId)
    const st = getSeatStatus(pet)
    const kindWord = pet.species === 'dog' ? 'dog' : 'cat'

    let ctaClass = 'ig-cta-btn'
    let ctaText = `Claim Seat #${st.firstOpen || 9} of 10 · $9.90/mo`
    if (st.myRec) {
      ctaClass = 'ig-cta-btn joined'
      ctaText = `✓ Seat #${st.myRec.seatNo}/10 Active · Enter 10-Member Chat →`
    } else if (st.isFull) {
      ctaClass = 'ig-cta-btn waitlist'
      ctaText = `Table Full (10/10) · Join Waitlist (${st.queue} waiting)`
    }

    document.getElementById('viewFeed').innerHTML = `
      <div class="ig-profile-card">
        <button type="button" class="ig-back-btn" data-back-feed="1">
          ← Back to Sanctuary Feed
        </button>

        <div class="ig-prof-top">
          <img class="ig-prof-av" src="${esc(pet.photo)}" alt="${esc(pet.name)}" />
          <div style="min-width:0">
            <h1 class="ig-prof-handle">@${esc(pet.handle)}</h1>
            <div class="ig-prof-sub">${esc(pet.shelter)} · ${st.filled}/10 Club Seats</div>
            <div style="font-size:11.5px;color:var(--green);font-weight:700;margin-top:3px">● ${esc(pet.statusLine)}</div>
          </div>
        </div>

        <p style="font-size:13px;line-height:1.46;margin:0;color:var(--ink)">${esc(pet.bio)}</p>

        <!-- Transparent Anti-Fake-AI Disclosure (Raya-CFO Spec) -->
        <div class="ig-thumbs-note">
          100% real sanctuary ${kindWord} · Captions auto-logged from ${esc(pet.camId)} (I don’t have thumbs).
        </div>

        <!-- Clean 10-Seat Mini Circles -->
        <div class="ig-ten-strip">
          ${st.seats.map((s) => `
            <button type="button" class="ig-ten-dot ${s.status}" data-card-cta="${esc(pet.id)}" title="Seat #${s.no}">
              ${esc(s.label)}
            </button>
          `).join('')}
        </div>

        <button type="button" class="${ctaClass}" data-card-cta="${esc(pet.id)}">
          ${esc(ctaText)}
        </button>

        <!-- 3 Native IG Highlights (With Handwritten-Date Pantry Drop Verification!) -->
        <div class="ig-highlights">
          <button type="button" class="ig-hl-btn" data-open-hl="${esc(pet.id)}:cam">
            <div class="ig-hl-ring"><img src="${esc(pet.camProof)}" alt="Bowl Cam" /></div>
            <span class="ig-hl-label">Bowl Cam</span>
          </button>
          <button type="button" class="ig-hl-btn" data-open-hl="${esc(pet.id)}:day1">
            <div class="ig-hl-ring"><img src="${esc(pet.dayOnePhoto)}" alt="Day 1" /></div>
            <span class="ig-hl-label">Day 1 → Now</span>
          </button>
          <button type="button" class="ig-hl-btn" data-open-hl="${esc(pet.id)}:drop">
            <div class="ig-hl-ring"><img src="${esc(pet.pantryProof)}" alt="Pantry Drops" /></div>
            <span class="ig-hl-label">Pantry Drops</span>
          </button>
        </div>

        <!-- 3x3 Real Continuous History Photo Grid -->
        <div class="ig-grid-9">
          ${pet.gallery.map((gUrl, idx) => `
            <button type="button" class="ig-grid-tile" data-zoom-img="${esc(gUrl)}:${esc(pet.handle)} · Archive #${idx + 1}">
              <img src="${esc(gUrl)}" alt="${esc(pet.name)} archive" loading="lazy" />
            </button>
          `).join('')}
        </div>
      </div>
    `
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── 6. TAB 2: 2700K WARM-LAMP LIVE CAM + CAUGHT HIGHLIGHT LOOP (Zero Fake Sleep Score!) ──
  function renderLive() {
    const pet = getPet(state.activePetId)
    const st = getSeatStatus(pet)
    const unlocked = !!st.myRec || !!state.peek[pet.id]
    const isClip = state.liveClipMode === 'clip'
    const displayImg = isClip ? pet.camProof : pet.photo
    const audId = 'live_aud_' + pet.id

    document.getElementById('viewLive').innerHTML = `
      <div class="ig-live-card">
        <div class="ig-pet-pills">
          ${PETS.map((p) => `
            <button type="button" class="ig-pet-pill ${p.id === pet.id ? 'active' : ''}" data-select-active="${esc(p.id)}">
              <img src="${esc(p.photo)}" alt="" />
              <span>@${esc(p.id)}</span>
            </button>
          `).join('')}
        </div>

        <div class="ig-live-stage">
          <img src="${esc(displayImg)}" alt="${esc(pet.name)} sanctuary cam" />
          <div class="ig-live-hud">
            <span class="ig-hud-badge">
              <i class="ig-warm-dot"></i>
              ${isClip ? `LAST CAUGHT · ${esc(pet.camStamp)}` : `2700K WARM LAMP · `}
              ${!isClip ? `<span class="js-clock">${esc(sanctuaryClock())}</span>` : ''}
            </span>
            <span class="ig-hud-badge">${st.filled}/10 SEATS</span>
          </div>

          ${!unlocked ? `
            <div class="ig-live-gate">
              <div style="font-size:15px;font-weight:800">@${esc(pet.handle)}’s 10-Seat Sanctuary Window</div>
              <div style="font-size:12px;opacity:0.86;max-width:280px;line-height:1.45">
                2700K soft warm-lamp camera (no harsh night-vision glare) + auto-clipped meal highlights when ${esc(pet.name)} is napping.
              </div>
              <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;justify-content:center">
                <button type="button" class="ig-cta-btn" style="width:auto;padding:9px 16px" data-open-checkout="${esc(pet.id)}">
                  ${st.isFull ? 'Join Waitlist' : `Claim Seat #${st.firstOpen}/10 · $9.90`}
                </button>
                <button type="button" class="ig-cta-btn waitlist" style="width:auto;padding:9px 14px;background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3)" data-peek-live="${esc(pet.id)}">
                  10s Free Peek
                </button>
              </div>
            </div>
          ` : ''}

          <button type="button" class="ig-audio-btn" id="${esc(audId)}" data-play-audio="${esc(pet.id)}:${esc(audId)}:1">
            <span class="ig-wave"><i></i><i></i><i></i></span>
            <span>Ambient Purr Mic</span>
          </button>
        </div>

        <div style="display:flex;gap:8px;margin-top:11px">
          <button type="button" class="ig-cta-btn ${isClip ? '' : 'waitlist'}" style="flex:1;padding:10px" data-live-submode="clip">
            Latest Meal Clip
          </button>
          <button type="button" class="ig-cta-btn ${!isClip ? '' : 'waitlist'}" style="flex:1;padding:10px" data-live-submode="live">
            2700K Live Stream
          </button>
        </div>

        <div style="font-size:12px;color:var(--ink-2);margin-top:10px;line-height:1.45">
          <strong>Status:</strong> ${esc(pet.statusLine)}
        </div>
      </div>
    `
  }

  // ── 7. TAB 3: MY TABLE (10 Humans + Quiet Camera Sentinel Bot — Zero Fake Cat Chat!) ──
  function renderTable() {
    const pet = getPet(state.activePetId)
    const st = getSeatStatus(pet)
    const logs = (pet.tableLogs || []).concat(state.tableChat[pet.id] || [])

    document.getElementById('viewTable').innerHTML = `
      <div class="ig-live-card">
        <div class="ig-pet-pills">
          ${PETS.map((p) => `
            <button type="button" class="ig-pet-pill ${p.id === pet.id ? 'active' : ''}" data-select-active="${esc(p.id)}">
              <img src="${esc(p.photo)}" alt="" />
              <span>@${esc(p.id)}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px">
          <div>
            <div style="font-size:15.5px;font-weight:800">@${esc(pet.handle)}’s Table of 10</div>
            <div style="font-size:11.5px;color:var(--ink-3)">10 Humans + ${esc(pet.caretaker)} + Silent ${esc(pet.camId)} Bot</div>
          </div>
          <span class="ig-seat-badge ${st.isFull ? 'is-full' : ''}">${st.filled}/10 BOUND</span>
        </div>

        <div class="ig-ten-strip">
          ${st.seats.map((s) => `
            <button type="button" class="ig-ten-dot ${s.status}" data-open-checkout="${esc(pet.id)}" title="Seat #${s.no}">
              ${esc(s.label)}
            </button>
          `).join('')}
        </div>

        <div style="font-size:11px;color:var(--ink-2);background:var(--bg-subtle);padding:7px 10px;border-radius:10px;border:1px solid var(--line)">
          No fake AI cat small-talk here: humans chat &amp; vote on weekly care, while <strong>${esc(pet.camId)} Bot</strong> stays silent until ${esc(pet.name)} visits the bowl.
        </div>

        <div class="ig-chat-box" id="tableChatScroll">
          ${logs.length ? logs.map((m) => `
            <div class="ig-msg ${m.kind === 'sentinel' ? 'sentinel' : m.kind === 'me' ? 'me' : ''}">
              <div class="ig-msg-head">
                <span>${esc(m.who)}</span>
                <span style="font-family:var(--font-mono);font-size:9.5px;color:var(--ink-3)">${esc(m.time || 'JUST NOW')}</span>
              </div>
              <div>${esc(m.text)}</div>
              ${m.snap ? `<img class="ig-msg-snap" src="${esc(m.snap)}" alt="Cam snapshot" loading="lazy" />` : ''}
            </div>
          `).join('') : `<div style="font-size:12px;color:var(--ink-3);text-align:center;padding:18px 8px">Quiet afternoon at ${esc(pet.camId)}. Pull a live cam check-in below!</div>`}
        </div>

        <form class="ig-input-row" id="tableChatForm">
          <input type="text" name="msg" placeholder="Chat with the 10-member table or suggest weekly care..." autocomplete="off" />
          <button type="submit" class="ig-send-btn">Post</button>
        </form>

        <div style="display:flex;gap:8px;margin-top:9px;flex-wrap:wrap">
          <button type="button" class="ig-cta-btn waitlist" style="flex:1;padding:9.5px 10px;font-size:12px" data-pull-camsnap="${esc(pet.id)}">
            Pull Latest ${esc(pet.camId)} Snapshot
          </button>
          ${st.myRec
            ? `<button type="button" class="ig-cta-btn waitlist" style="flex:1;padding:9.5px 10px;font-size:12px" data-skip-renewal="${esc(pet.id)}">
                 Demo: Skip Next Cycle → Drop Seat
               </button>`
            : `<button type="button" class="ig-cta-btn" style="flex:1;padding:9.5px 10px;font-size:12px" data-open-checkout="${esc(pet.id)}">
                 ${st.isFull ? `Join Waitlist (#${st.queue + 1})` : `Claim Seat #${st.firstOpen}/10 · $9.90`}
               </button>`
          }
        </div>
      </div>
    `

    const box = document.getElementById('tableChatScroll')
    if (box) box.scrollTop = box.scrollHeight

    const form = document.getElementById('tableChatForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        const v = (form.msg.value || '').trim()
        if (!v) return
        if (!state.tableChat[pet.id]) state.tableChat[pet.id] = []
        const myLabel = st.myRec ? `Seat #${st.myRec.seatNo}` : 'Visitor'
        state.tableChat[pet.id].push({
          kind: 'me',
          who: `@${state.meHandle} · ${myLabel}`,
          time: 'JUST NOW',
          text: v,
        })
        // Only log care suggestions objectively; NEVER pretend to be a talking cat!
        if (/bowl|slow|water|cushion|blanket|brush|toy|play|碗|水|垫|梳|玩/.test(v.toLowerCase())) {
          state.tableChat[pet.id].push({
            kind: 'sentinel',
            who: `Care Poll · ${pet.caretaker}`,
            time: 'AUTO-QUEUED',
            text: `Care suggestion added to Friday’s 10-Member Poll for ${pet.name}.`,
          })
        }
        save()
        renderTable()
      }
    }
  }

  // ── 8. SHEETS: COMPLIANT CLUB-SEAT CHECKOUT, COMMENTS, HIGHLIGHTS & HUMAN ACCOUNT ──
  function openSheet(html) {
    document.getElementById('sheetBody').innerHTML = html
    document.getElementById('sheetBackdrop').classList.remove('hidden')
    document.getElementById('bottomSheet').classList.remove('hidden')
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').classList.add('hidden')
    document.getElementById('bottomSheet').classList.add('hidden')
  }

  // Raya-CFO + Maya-CMO Sealed Checkout Sheet (Zero Food Picker, Pure Digital Club Seat + Pantry Proof)
  function openCheckoutSheet(petId) {
    const pet = getPet(petId)
    state.activePetId = pet.id
    save()
    const st = getSeatStatus(pet)

    if (st.isFull && !st.myRec) {
      const altPet = PETS.find((p) => !getSeatStatus(p).isFull) || PETS[0]
      openSheet(`
        <h3 style="margin:0 0 4px;font-size:18px;font-weight:800">${esc(pet.name)}’s Table — 10/10 Full</h3>
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--ink-2)">
          ${st.queue} members on waitlist. Any unrenewed seat automatically passes to Queue #1 on the 1st of next cycle.
        </p>
        <div class="ig-ten-strip">
          ${st.seats.map((s) => `<div class="ig-ten-dot ${s.status}">${esc(s.label)}</div>`).join('')}
        </div>
        <button type="button" class="ig-cta-btn" data-join-waitlist="${esc(pet.id)}">
          ${state.waitlist.includes(pet.id) ? `✓ On Waitlist (#${st.queue} in Line)` : `Join Waitlist (#${st.queue + 1} in Line)`}
        </button>
        <button type="button" class="ig-cta-btn waitlist" style="margin-top:8px" data-demo-drop10="${esc(pet.id)}">
          Demo: Simulate Seat #10 Non-Renewal → Snatch Open Seat
        </button>
        <button type="button" class="ig-cta-btn waitlist" style="margin-top:8px" data-open-cat="${esc(altPet.id)}">
          Or view @${esc(altPet.handle)} (${getSeatStatus(altPet).left} open seats) →
        </button>
      `)
      return
    }

    const seatNo = st.myRec ? st.myRec.seatNo : (st.firstOpen || 9)
    openSheet(`
      <div style="display:flex;align-items:center;gap:11px;margin-bottom:8px">
        <img src="${esc(pet.photo)}" alt="" style="width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid var(--coral)" />
        <div>
          <h3 style="margin:0;font-size:17px;font-weight:800">${esc(pet.name)}’s Table — Monthly Club Seat</h3>
          <div style="font-size:12px;color:var(--ink-2)">Seat #${seatNo} of 10 · <strong>$9.90 / month</strong> (${st.left} left)</div>
        </div>
      </div>

      <div class="ig-ten-strip">
        ${st.seats.map((s) => `<div class="ig-ten-dot ${s.no === seatNo ? 'you' : s.status}">${s.no === seatNo ? 'YOU' : esc(s.label)}</div>`).join('')}
      </div>

      <div class="ig-perk-list">
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>2700K Warm Bowl &amp; Nap Cam + Daily Caught Clips</span></div>
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>Private 10-Member Table Chat &amp; Seat #${seatNo} Badge</span></div>
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>Weekly Care Poll &amp; Monthly Pantry Drop Video</span></div>
      </div>

      <!-- Maya-CMO Handwritten-Date Pantry Proof Strip -->
      <button type="button" class="ig-proof-bar" data-open-hl="${esc(pet.id)}:drop">
        <img src="${esc(pet.pantryProof)}" alt="Pantry drop proof" />
        <div>
          <div style="font-size:11.5px;font-weight:800;color:var(--ink)">Verified Sanctuary Pantry Drop</div>
          <div style="font-size:11px;color:var(--ink-3)">Logged monthly with handwritten date card · Tap to view</div>
        </div>
      </button>

      <button type="button" class="ig-cta-btn" data-confirm-club="${esc(pet.id)}:${seatNo}">
        Claim Seat #${seatNo} of 10 · $9.90/mo
      </button>

      <div class="ig-legal-fine">
        Digital club membership · Cancel anytime in 1 tap (seat passes to waitlist next cycle).<br />
        Mewpono LLC allocates club revenue toward partner sanctuary meals &amp; care. Commercial service, not a charitable donation.
      </div>
    `)
  }

  function openCommentsSheet(petId) {
    const pet = getPet(petId)
    const st = getSeatStatus(pet)
    const all = pet.humanComments.concat(state.comments[pet.id] || [])
    openSheet(`
      <h3 style="margin:0 0 3px;font-size:17px;font-weight:800">Human Comments · @${esc(pet.handle)}</h3>
      <p style="margin:0 0 10px;font-size:11.5px;color:var(--ink-3)">100% real humans in comments — pets don’t type replies.</p>
      <div class="ig-chat-box" style="max-height:260px">
        ${all.map((c) => `
          <div class="ig-msg">
            <strong>@${esc(c.handle)}</strong> ${c.seat ? `<span class="ig-seat-tag-mini">${esc(c.seat)}</span>` : ''}
            <div style="margin-top:3px">${esc(c.text)}</div>
          </div>
        `).join('')}
      </div>
      <form class="ig-input-row" id="commentSheetForm">
        <input type="text" name="c" placeholder="Comment as @${esc(state.meHandle)}..." autocomplete="off" />
        <button type="submit" class="ig-send-btn">Post</button>
      </form>
    `)
    const form = document.getElementById('commentSheetForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        const v = (form.c.value || '').trim()
        if (!v) return
        if (!state.comments[pet.id]) state.comments[pet.id] = []
        state.comments[pet.id].push({
          handle: state.meHandle,
          seat: st.myRec ? `Seat #${st.myRec.seatNo}` : '',
          text: v,
        })
        save()
        if (state.mode === 'feed' && !state.profilePetId) renderFeed()
        openCommentsSheet(pet.id)
      }
    }
  }

  function openHighlightSheet(petId, kind) {
    const pet = getPet(petId)
    let title = `${pet.camId} · Caught Receipt`
    let sub = `${pet.camStamp} · ${pet.camLog}`
    let img = pet.camProof

    if (kind === 'day1') {
      title = `@${pet.handle} · Day 1 Rescue → Now`
      sub = pet.bio
      img = pet.dayOnePhoto
    } else if (kind === 'drop') {
      title = `${pet.shelter} · Pantry Drop Proof`
      sub = pet.pantryNote
      img = pet.pantryProof
    }

    openSheet(`
      <h3 style="margin:0 0 4px;font-size:17px;font-weight:800">${esc(title)}</h3>
      <p style="margin:0 0 11px;font-size:12px;color:var(--ink-2);line-height:1.45">${esc(sub)}</p>
      <div style="border-radius:16px;overflow:hidden;aspect-ratio:4/3.3;background:#16120F;margin-bottom:12px">
        <img src="${esc(img)}" alt="${esc(title)}" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <button type="button" class="ig-cta-btn" data-open-checkout="${esc(pet.id)}">
        Join ${esc(pet.name)}’s Table of 10 · $9.90/mo
      </button>
    `)
  }

  function openHumanSheet() {
    openSheet(`
      <h3 style="margin:0 0 4px;font-size:17px;font-weight:800">Your Human Account</h3>
      <p style="margin:0 0 12px;font-size:12px;color:var(--ink-2);line-height:1.45">
        Human accounts are open to everyone. Phase-1 Cat &amp; Dog accounts come 100% from founder-verified partner sanctuaries.
      </p>
      <form class="ig-input-row" id="humanForm" style="margin-bottom:12px">
        <input type="text" name="h" value="${esc(state.meHandle)}" placeholder="your.handle" />
        <button type="submit" class="ig-send-btn">Save</button>
      </form>
      <div style="font-size:11.5px;color:var(--ink-3);display:flex;justify-content:space-between;align-items:center">
        <span>DEMO · 100% Real Photos &amp; WAVs</span>
        <button type="button" id="resetAllBtn" style="color:var(--coral-deep);font-weight:800">Reset Demo</button>
      </div>
    `)
    const f = document.getElementById('humanForm')
    if (f) {
      f.onsubmit = (e) => {
        e.preventDefault()
        state.meHandle = (f.h.value || '').trim().replace(/^@/, '') || 'alex.austin'
        save()
        applyTheme()
        closeSheet()
        toast('Signed in as @' + state.meHandle)
      }
    }
    const r = document.getElementById('resetAllBtn')
    if (r) {
      r.onclick = () => {
        localStorage.removeItem(STORAGE_KEY)
        state = loadState()
        applyTheme()
        closeSheet()
        setMode('feed', null)
        toast('Demo reset')
      }
    }
  }

  // ── 9. SCRUBBABLE IG BOTTOM DIAL + PHOTO SWIPE + EVENTS ──
  function bindDialScrub() {
    const dial = document.getElementById('bottomDial')
    const glider = document.getElementById('dialGlider')
    if (!dial || !glider) return

    let down = false
    let captured = false
    let startX = 0

    function idxFromX(clientX) {
      const rect = dial.getBoundingClientRect()
      const rel = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width))
      return Math.floor(rel * 3)
    }

    dial.addEventListener('pointerdown', (e) => {
      down = true
      captured = false
      startX = e.clientX
    })

    dial.addEventListener('pointermove', (e) => {
      if (!down) return
      if (!captured && Math.abs(e.clientX - startX) > 5) {
        captured = true
        dial.classList.add('dragging')
        try { dial.setPointerCapture(e.pointerId) } catch (_) {}
      }
      if (captured) {
        const rect = dial.getBoundingClientRect()
        const slotW = (rect.width - 8) / 3
        const rawX = Math.max(0, Math.min(slotW * 2, e.clientX - rect.left - 4 - slotW / 2))
        glider.style.transform = `translateX(${(rawX / slotW) * 100}%)`
        const hi = idxFromX(e.clientX)
        document.querySelectorAll('.ig-dial-tab').forEach((t, i) => t.classList.toggle('active', i === hi))
      }
    })

    dial.addEventListener('pointerup', (e) => {
      if (!down) return
      down = false
      dial.classList.remove('dragging')
      if (captured) {
        captured = false
        try { dial.releasePointerCapture(e.pointerId) } catch (_) {}
        setMode(MODES[idxFromX(e.clientX)], null)
      } else if (!e.target.closest('.ig-dial-tab')) {
        setMode(MODES[idxFromX(e.clientX)], null)
      }
    })

    dial.addEventListener('pointercancel', () => {
      if (!down) return
      down = false
      captured = false
      dial.classList.remove('dragging')
      setMode(state.mode, state.profilePetId)
    })
  }

  function bindCarouselSwipes() {
    document.querySelectorAll('[data-swipe-pet]').forEach((box) => {
      let sx = 0
      let sy = 0
      const pid = box.getAttribute('data-swipe-pet')
      box.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches[0]) return
        sx = e.touches[0].clientX
        sy = e.touches[0].clientY
      }, { passive: true })
      box.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return
        const dx = e.changedTouches[0].clientX - sx
        const dy = e.changedTouches[0].clientY - sy
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          state.slides[pid] = dx < 0 ? 1 : 0
          save()
          renderFeed()
        }
      }, { passive: true })
    })
  }

  function bindGlobal() {
    bindDialScrub()

    document.querySelectorAll('.ig-dial-tab').forEach((btn) => {
      btn.onclick = () => setMode(btn.getAttribute('data-mode'), null)
    })

    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      setMode('feed', null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    document.getElementById('openHumanBtn').onclick = openHumanSheet
    document.getElementById('themeToggleBtn').onclick = () => {
      state.theme = state.theme === 'night' ? 'warm' : 'night'
      save()
      applyTheme()
      toast(state.theme === 'night' ? '2700K Night-Lamp Mode' : 'Warm Sunlit IG Mode')
    }

    document.getElementById('sheetBackdrop').onclick = closeSheet
    document.getElementById('sheetCloseBtn').onclick = closeSheet

    document.addEventListener('click', (e) => {
      const openCat = e.target.closest('[data-open-cat]')
      if (openCat) {
        closeSheet()
        setMode('feed', getPet(openCat.getAttribute('data-open-cat')).id)
        return
      }

      if (e.target.closest('[data-back-feed]')) {
        setMode('feed', null)
        return
      }

      const sl = e.target.closest('[data-set-slide]')
      if (sl) {
        const parts = sl.getAttribute('data-set-slide').split(':')
        state.slides[parts[0]] = Number(parts[1]) || 0
        save()
        renderFeed()
        return
      }

      const aud = e.target.closest('[data-play-audio]')
      if (aud) {
        const p = aud.getAttribute('data-play-audio').split(':')
        toggleAudio(p[0], p[1], p[2] === '1')
        return
      }

      const lk = e.target.closest('[data-like-pet]')
      if (lk) {
        const pid = lk.getAttribute('data-like-pet')
        const idx = state.liked.indexOf(pid)
        if (idx >= 0) state.liked.splice(idx, 1)
        else state.liked.push(pid)
        save()
        renderFeed()
        return
      }

      const cm = e.target.closest('[data-open-comments]')
      if (cm) {
        openCommentsSheet(cm.getAttribute('data-open-comments'))
        return
      }

      const cta = e.target.closest('[data-card-cta]')
      if (cta) {
        const pid = cta.getAttribute('data-card-cta')
        if (getMySeat(pid)) {
          state.activePetId = pid
          save()
          setMode('table', null)
        } else {
          openCheckoutSheet(pid)
        }
        return
      }

      const co = e.target.closest('[data-open-checkout]')
      if (co) {
        openCheckoutSheet(co.getAttribute('data-open-checkout'))
        return
      }

      const cf = e.target.closest('[data-confirm-club]')
      if (cf) {
        const parts = cf.getAttribute('data-confirm-club').split(':')
        const pet = getPet(parts[0])
        const seatNo = Number(parts[1]) || 9
        delete state.snatched[pet.id]
        state.memberships = state.memberships.filter((m) => m.petId !== pet.id)
        state.memberships.unshift({ petId: pet.id, seatNo })
        state.activePetId = pet.id
        save()
        closeSheet()
        setMode('table', null)
        toast(`Joined @${pet.handle}’s Table (Seat #${seatNo}/10)`)
        return
      }

      const wl = e.target.closest('[data-join-waitlist]')
      if (wl) {
        const pid = wl.getAttribute('data-join-waitlist')
        if (!state.waitlist.includes(pid)) state.waitlist.push(pid)
        save()
        openCheckoutSheet(pid)
        toast('Added to next cycle waitlist')
        return
      }

      const d10 = e.target.closest('[data-demo-drop10]')
      if (d10) {
        const pid = d10.getAttribute('data-demo-drop10')
        state.opened10[pid] = true
        save()
        openCheckoutSheet(pid)
        toast('Seat #10 opened — claim it now!')
        return
      }

      const sel = e.target.closest('[data-select-active]')
      if (sel) {
        state.activePetId = sel.getAttribute('data-select-active')
        save()
        if (state.mode === 'live') renderLive()
        else if (state.mode === 'table') renderTable()
        return
      }

      const pk = e.target.closest('[data-peek-live]')
      if (pk) {
        state.peek[pk.getAttribute('data-peek-live')] = true
        save()
        renderLive()
        toast('10s Live Preview Unlocked')
        return
      }

      const lsm = e.target.closest('[data-live-submode]')
      if (lsm) {
        state.liveClipMode = lsm.getAttribute('data-live-submode')
        save()
        renderLive()
        return
      }

      const snap = e.target.closest('[data-pull-camsnap]')
      if (snap) {
        const pet = getPet(snap.getAttribute('data-pull-camsnap'))
        if (!state.tableChat[pet.id]) state.tableChat[pet.id] = []
        state.tableChat[pet.id].push({
          kind: 'sentinel',
          who: `${pet.camId} Bot`,
          time: sanctuaryClock(),
          text: `Live check-in: ${pet.statusLine}.`,
          snap: pet.camProof,
        })
        save()
        renderTable()
        toast(`${pet.camId} snapshot pulled`)
        return
      }

      const sk = e.target.closest('[data-skip-renewal]')
      if (sk) {
        const pet = getPet(sk.getAttribute('data-skip-renewal'))
        const rec = getMySeat(pet.id)
        if (!rec) return
        state.memberships = state.memberships.filter((m) => m.petId !== pet.id)
        state.snatched[pet.id] = { seatNo: rec.seatNo }
        save()
        renderTable()
        toast(`Seat #${rec.seatNo} unrenewed → Snatched by Waitlist #1`)
        return
      }

      const hl = e.target.closest('[data-open-hl]')
      if (hl) {
        const parts = hl.getAttribute('data-open-hl').split(':')
        openHighlightSheet(parts[0], parts[1])
        return
      }

      const zm = e.target.closest('[data-zoom-img]')
      if (zm) {
        const raw = zm.getAttribute('data-zoom-img')
        const idx = raw.lastIndexOf(':')
        const url = raw.slice(0, idx)
        const cap = raw.slice(idx + 1)
        openSheet(`
          <h3 style="margin:0 0 10px;font-size:16px;font-weight:800">${esc(cap)}</h3>
          <div style="border-radius:16px;overflow:hidden;aspect-ratio:1/1;background:#16120F">
            <img src="${esc(url)}" alt="${esc(cap)}" style="width:100%;height:100%;object-fit:cover;display:block" />
          </div>
        `)
      }
    })

    setInterval(() => {
      document.querySelectorAll('.js-clock').forEach((el) => { el.textContent = sanctuaryClock() })
    }, 1000)
  }

  applyTheme()
  bindGlobal()

  const rawHash = (window.location.hash || '').replace(/^#/, '')
  if (rawHash.startsWith('cat=')) {
    setMode('feed', getPet(rawHash.slice(4)).id)
  } else if (MODES.includes(rawHash)) {
    setMode(rawHash, null)
  } else {
    setMode(state.mode, state.profilePetId)
  }
})()
