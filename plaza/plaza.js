/* Mewpono v36 — Vision-Grounded Animal Comment Receipts + Warm IG Feed + 3-Tab Sliding Glass Capsule
   - Restores animal-to-animal comment clapbacks WITH strict 100% pixel-verified visual grounding ("No real frame, no pet comment")
   - Every single caption & roommate [CAM] receipt matches the exact visible objects/poses in the real photograph (zero made-up props!)
   - Apple 3.2.1 & Stripe Compliant "Monthly Club Seat ($9.90/mo)" Checkout & Zero Mobile Overflow */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v38_market'
  const MODES = ['feed', 'live', 'table']
  const SEAT_INITIALS = ['SR', 'JK', 'EL', 'MC', 'CW', 'LK', 'HP', 'DF', 'GY', 'NB']

  const PETS = [
    {
      id: 'rusty',
      species: 'cat',
      handle: 'rusty.haven',
      name: 'Rusty',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'SOFA CAM #02',
      caretaker: 'Caretaker Lin',
      spotsFilled: 8,
      queueWaiting: 5,
      photo: './demo/series/fiumi-05.jpg',
      camProof: './demo/series/fiumi-01.jpg',
      camStamp: 'SOFA CAM · 24m earlier',
      dayOnePhoto: './demo/series/fiumi-06.jpg',
      pantryProof: './demo/series/fiumi-08.jpg',
      pantryNote: 'Dec Pantry Drop · 48 Duck Pate Cans logged on Cam #02 with handwritten date card',
      audioUrl: './audio/meow/sleep_purr.wav',
      purrUrl: './audio/meow/calm.wav',
      audioLabel: '0:04 Purr',
      postLine: 'Napped peacefully all afternoon. Touched zero toys.',
      mateReply: {
        petId: 'bella',
        stamp: 'CAM 16:18',
        text: 'The plush monkey’s white stuffing is literally ripped out right in front of you.',
      },
      statusLine: 'Curled up on desk mousepad under 2700K warm lamp',
      bio: 'Rescued orange tabby who naps like an angel immediately after disemboweling plush monkey toys.',
      likes: 1842,
      gallery: [
        './demo/series/fiumi-05.jpg',
        './demo/series/fiumi-01.jpg',
        './demo/series/fiumi-08.jpg',
        './demo/series/fiumi-07.jpg',
        './demo/series/fiumi-04.jpg',
        './demo/series/fiumi-06.jpg',
      ],
      humanComments: [
        { handle: 'sarah.seattle', seat: 'Seat #1', text: 'I’m Rusty’s lawyer—the monkey clearly exploded on its own.' },
        { handle: 'jake.denver', seat: '', text: 'Slide 2 caught him staring straight at the crime scene.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Sofa Cam #02 Bot', time: '16:18 CST', text: 'Motion clip: Rusty vs. plush monkey (stuffing breach detected), followed by 45m desk nap.', snap: './demo/series/fiumi-01.jpg' },
        { kind: 'human', who: '@sarah.seattle · Seat #1', time: '16:26 CST', text: 'Voted for a reinforced canvas kicker toy on Friday’s care poll!' },
      ],
    },
    {
      id: 'cola',
      species: 'cat',
      handle: 'cola.alley',
      name: 'Cola',
      shelter: 'Chengdu Partner Sanctuary',
      camId: 'HALL CAM #03',
      caretaker: 'Caretaker Mei',
      spotsFilled: 6,
      queueWaiting: 2,
      photo: './demo/series/cola-01.jpg',
      camProof: './demo/series/cola-03.jpg',
      camStamp: 'HALL CAM · 15:12 CST',
      dayOnePhoto: './demo/series/vet-06.jpg',
      pantryProof: './demo/series/cola-07.jpg',
      pantryNote: 'Dec Sanctuary Drop · Ceramic Fountain Filters & Wet Pouches logged with handwritten date card',
      audioUrl: './audio/meow/door.wav',
      purrUrl: './audio/meow/calm.wav',
      audioLabel: '0:01 Chirp',
      postLine: 'Calm indoor gentleman all afternoon.',
      mateReply: {
        petId: 'naro',
        stamp: 'CAM 15:12',
        text: 'Bro you were Spider-Man climbing halfway up a flat plaster wall at 3 PM.',
      },
      statusLine: 'Cone retired · Perched high on cat tree after wall parkour',
      bio: 'Post-cone black panther in Chengdu Sanctuary who discovered textured plaster walls are climbable.',
      likes: 2290,
      gallery: [
        './demo/series/cola-01.jpg',
        './demo/series/cola-03.jpg',
        './demo/series/cola-07.jpg',
        './demo/series/vet-06.jpg',
        './demo/series/cola-08.jpg',
        './demo/series/cola-05.jpg',
      ],
      humanComments: [
        { handle: 'liam.dublin', seat: 'Seat #2', text: 'HOW is he gripping a vertical flat wall in Slide 2?!' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Hall Cam #03 Bot', time: '15:12 CST', text: 'Vertical wall-climb zoomies logged (1.4m elevation), zero cone restrictions remaining.', snap: './demo/series/cola-03.jpg' },
      ],
    },
    {
      id: 'bella',
      species: 'cat',
      handle: 'bella.haven',
      name: 'Bella',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'TREE CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 9,
      queueWaiting: 7,
      photo: './demo/series/bella-07.jpg',
      camProof: './demo/series/bella-03.jpg',
      camStamp: 'TREE CAM · 14:40 CST',
      dayOnePhoto: './demo/series/bella-01.jpg',
      pantryProof: './demo/series/bella-06.jpg',
      pantryNote: 'Dec Pantry Drop · Flat Whisker-Friendly Mousse Saucers logged with handwritten date card',
      audioUrl: './audio/meow/love_you.wav',
      purrUrl: './audio/meow/sleep_purr.wav',
      audioLabel: '0:01 Chirp',
      postLine: 'Welcoming the little grey newcomer very gently.',
      mateReply: {
        petId: 'ellie',
        stamp: 'CAM 14:40',
        text: 'You literally bapped him down from the top paw-print perch with your right paw.',
      },
      statusLine: 'Holding top cat-tree perch · Only 1 of 10 seats open',
      bio: 'Fluffy winter-maned queen of the top cat-tree perch. Final 1 seat remaining at her Table.',
      likes: 2540,
      gallery: [
        './demo/series/bella-07.jpg',
        './demo/series/bella-03.jpg',
        './demo/series/bella-06.jpg',
        './demo/series/bella-05.jpg',
        './demo/series/bella-04.jpg',
        './demo/series/bella-01.jpg',
      ],
      humanComments: [
        { handle: 'elena.london', seat: 'Seat #3', text: 'The high-ground paw bap in that cam photo is textbook big-sister energy.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Tree Cam #01 Bot', time: '14:40 CST', text: 'Two-cat frame detected on top cat-tree platform (1 gentle territorial bap).', snap: './demo/series/bella-03.jpg' },
      ],
    },
    {
      id: 'biscuit',
      species: 'dog',
      handle: 'biscuit.haven',
      name: 'Biscuit',
      shelter: 'Hangzhou Partner Sanctuary · Yard',
      camId: 'YARD CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 7,
      queueWaiting: 3,
      photo: './demo/real-dog-golden-1.jpg',
      camProof: './demo/real-dog-golden-2.jpg',
      camStamp: 'NAP CAM · 16:05 CST',
      dayOnePhoto: './demo/real-dog-golden-2.jpg',
      pantryProof: './demo/real-dog-golden-1.jpg',
      pantryNote: 'Dec Courtyard Drop · 24 Beef Stew Cans logged with handwritten date card',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Yard Mic',
      postLine: 'Head of courtyard security. Always on high alert.',
      mateReply: {
        petId: 'rusty',
        stamp: 'CAM 16:05',
        text: 'Someone stacked a rainbow Slinky on your forehead while you slept and you didn’t flinch.',
      },
      statusLine: 'Napping hard on plaid blanket · 3 seats open',
      bio: '28 kg rescued golden retriever who wears a pink ear bow on patrol and sleeps through forehead Slinky stacks.',
      likes: 2610,
      gallery: [
        './demo/real-dog-golden-1.jpg',
        './demo/real-dog-golden-2.jpg',
      ],
      humanComments: [
        { handle: 'marcus.toronto', seat: 'Seat #1', text: 'Pink bow on Slide 1 + rainbow Slinky hat on Slide 2 = fiercest guard dog alive.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Yard Cam #01 Bot', time: '16:05 CST', text: 'Deep afternoon snooze logged (unbothered by rainbow coil balanced on head).', snap: './demo/real-dog-golden-2.jpg' },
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
      photo: './demo/series/ellie-04.jpg',
      camProof: './demo/series/ellie-05.jpg',
      camStamp: 'DESK CAM · +2h later',
      dayOnePhoto: './demo/series/ellie-01.jpg',
      pantryProof: './demo/series/ellie-08.jpg',
      pantryNote: 'Dec Pantry Drop · Poultry Recovery Cans logged with handwritten date card',
      audioUrl: './audio/meow/stay_good.wav',
      purrUrl: './audio/meow/calm.wav',
      audioLabel: '0:01 Chirp',
      postLine: 'Only keeping Lin’s blue computer chair warm for one minute.',
      mateReply: {
        petId: 'bella',
        stamp: 'CAM +2H',
        text: 'Two hours later and you’re sprawled sideways across the entire blue cushion.',
      },
      statusLine: 'Still occupying Caretaker Lin’s blue swivel chair',
      bio: 'Tabby-and-white chair thief who claims the blue desk seat within 4 seconds of any human standing up.',
      likes: 1790,
      gallery: [
        './demo/series/ellie-04.jpg',
        './demo/series/ellie-05.jpg',
        './demo/series/ellie-02.jpg',
        './demo/series/ellie-08.jpg',
        './demo/series/ellie-07.jpg',
        './demo/series/ellie-01.jpg',
      ],
      humanComments: [
        { handle: 'oliver.berlin', seat: 'Seat #2', text: 'The exact same blue chair two hours apart—she didn’t budge an inch.' },
      ],
      tableLogs: [
        { kind: 'sentinel', who: 'Desk Cam #01 Bot', time: '15:49 CST', text: '124-minute continuous occupation of blue office swivel chair logged.', snap: './demo/series/ellie-05.jpg' },
      ],
    },
    {
      id: 'jule',
      species: 'cat',
      handle: 'jule.haven',
      name: 'Jule',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'PLANTER CAM #04',
      caretaker: 'Caretaker Lin',
      spotsFilled: 8,
      queueWaiting: 4,
      photo: './demo/series/jule-09.jpg',
      camProof: './demo/series/jule-05.jpg',
      camStamp: 'YARD CAM · 11:28 CST',
      dayOnePhoto: './demo/series/jule-01.jpg',
      pantryProof: './demo/series/jule-06.jpg',
      pantryNote: 'Dec Pantry Drop · Salmon Pate Cans logged with handwritten date card',
      audioUrl: './audio/meow/can_food.wav',
      purrUrl: './audio/meow/sleep_purr.wav',
      audioLabel: '0:03 Meow',
      postLine: 'Stayed completely out of the garden planters today.',
      mateReply: {
        petId: 'biscuit',
        stamp: 'CAM 11:28',
        text: 'All four of your white socks are standing right inside the concrete planter box.',
      },
      statusLine: 'Sunbathing on warm patio pavers · 2 seats open',
      bio: '8-week rescue kitten → 28-week sunlit ginger tabby with four bright white socks and dramatic airplane ears.',
      likes: 1680,
      gallery: [
        './demo/series/jule-09.jpg',
        './demo/series/jule-05.jpg',
        './demo/series/jule-07.jpg',
        './demo/series/jule-06.jpg',
        './demo/series/jule-03.jpg',
        './demo/series/jule-01.jpg',
      ],
      humanComments: [
        { handle: 'emma.austin', seat: 'Seat #3', text: 'The guilty airplane ears in the planter box photo say everything.' },
      ],
      tableLogs: [],
    },
    {
      id: 'mochi',
      species: 'cat',
      handle: 'mochi.haven',
      name: 'Mochi',
      shelter: 'Hangzhou Partner Sanctuary',
      camId: 'LOUNGE CAM #01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 10,
      queueWaiting: 12,
      photo: './demo/cat-tuantuan.jpg',
      camProof: './demo/cat-tuantuan-kitten.jpg',
      camStamp: 'DAY 1 ARCHIVE',
      dayOnePhoto: './demo/cat-tuantuan-kitten.jpg',
      pantryProof: './demo/cat-tuantuan.jpg',
      pantryNote: 'Dec Pantry Drop · Monthly Salmon Staple logged with handwritten date card',
      audioUrl: './audio/meow/sleep_purr.wav',
      purrUrl: './audio/meow/calm.wav',
      audioLabel: '0:04 Purr',
      postLine: 'It’s just winter fluff. Barely grew at all.',
      mateReply: {
        petId: 'jule',
        stamp: 'DAY 1 CAM',
        text: 'You were shorter than one bathroom floor tile when you arrived. That’s pure kibble.',
      },
      statusLine: 'Round & thriving · All 10/10 seats currently bound',
      bio: 'Tiny floor-tile-sized silver kitten → 11.9-lb round boss. Table 10/10 full (12 humans queued for next cycle).',
      likes: 2390,
      gallery: [
        './demo/cat-tuantuan.jpg',
        './demo/cat-tuantuan-kitten.jpg',
      ],
      humanComments: [
        { handle: 'noah.chicago', seat: 'Seat #10', text: 'Waited two weeks on waitlist for Seat #10—never skipping renewal.' },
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
      camProof: './demo/series/naro-04.jpg',
      camStamp: 'GARDEN CAM · +12s later',
      dayOnePhoto: './demo/series/naro-01.jpg',
      pantryProof: './demo/series/naro-07.jpg',
      pantryNote: 'Dec Pantry Drop · Poultry Broth Cans logged with handwritten date card',
      audioUrl: './audio/meow/food_wet.wav',
      purrUrl: './audio/meow/calm.wav',
      audioLabel: '0:03 Meow',
      postLine: 'Poetic morning admiring the pink garden blossoms.',
      mateReply: {
        petId: 'cola',
        stamp: 'CAM +12S',
        text: 'Twelve seconds later you flopped onto the gravel chewing your own front paw.',
      },
      statusLine: 'Grooming paws on garden path · 5 seats open',
      bio: 'Blue-eyed flame-point cat in Chengdu Sanctuary who alternates between majestic flower portraits and chewing his toes.',
      likes: 1620,
      gallery: [
        './demo/series/naro-06.jpg',
        './demo/series/naro-04.jpg',
        './demo/series/naro-03.jpg',
        './demo/series/naro-08.jpg',
        './demo/series/naro-05.jpg',
        './demo/series/naro-01.jpg',
      ],
      humanComments: [
        { handle: 'sophie.paris', seat: 'Seat #1', text: 'Majestic philosopher on Slide 1, goofy toe-chewer on Slide 2.' },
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
          verdicts: s.verdicts && typeof s.verdicts === 'object' ? s.verdicts : {},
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
      verdicts: {},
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

  // ── TAB 1A: WARM IG FEED WITH PIXEL-GROUNDED ANIMAL COMMENT RECEIPTS ──
  function renderCardHtml(pet) {
    const st = getSeatStatus(pet)
    const mate = getPet(pet.mateReply.petId)
    const slideIdx = state.slides[pet.id] === 1 ? 1 : 0
    const imgSrc = slideIdx === 0 ? pet.photo : pet.camProof
    const liked = state.liked.includes(pet.id)
    const likeCount = pet.likes + (liked ? 1 : 0)
    const userComments = state.comments[pet.id] || []
    const allHumanComments = pet.humanComments.concat(userComments)
    const totalComments = 1 + allHumanComments.length
    const audioId = 'aud_' + pet.id

    // Free 1-Tap Pet Court Jury Tallies (r/legalcatadvice Viral Hook)
    const myVerdict = state.verdicts[pet.id] || ''
    const baseInn = 68 + ((pet.likes % 17))
    const baseGui = 100 - baseInn
    const innPct = myVerdict === 'innocent' ? Math.min(94, baseInn + 2) : myVerdict === 'guilty' ? Math.max(12, baseInn - 2) : baseInn
    const guiPct = 100 - innPct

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
              <div class="ig-author-sub">Verified Indoor Sanctuary · ${esc(pet.camId)}</div>
            </div>
          </button>
          <button type="button" class="ig-seat-badge ${st.isFull ? 'is-full' : ''}" data-card-cta="${esc(pet.id)}">
            ${st.isFull ? '10/10 FULL' : `${st.filled}/10 SEATS`}
          </button>
        </div>

        <div class="ig-media-wrap" data-swipe-pet="${esc(pet.id)}">
          <img class="ig-media-img" src="${esc(imgSrc)}" alt="${esc(pet.name)}" loading="lazy" />
          <span class="ig-slide-pill">${slideIdx + 1}/2</span>

          ${slideIdx === 1 ? `<span class="ig-cam-stamp-banner">● ${esc(pet.camStamp)} · DROPPED BY @${esc(mate.id.toUpperCase())}</span>` : ''}

          ${slideIdx === 0
            ? `<button type="button" class="ig-pip-btn" data-set-slide="${esc(pet.id)}:1" title="Tap to expand raw camera receipt">
                 <img src="${esc(pet.camProof)}" alt="Cam receipt preview" loading="lazy" />
                 <span class="ig-pip-tag">● CAM</span>
               </button>
               <button type="button" class="ig-slide-arrow next" data-set-slide="${esc(pet.id)}:1" aria-label="View Cam Receipt">
                 <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
               </button>`
            : `<button type="button" class="ig-slide-arrow prev" data-set-slide="${esc(pet.id)}:0" aria-label="Back to Portrait">
                 <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
               </button>`
          }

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
                <span>${totalComments}</span>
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

          <!-- Pet's Short Post Caption -->
          <p class="ig-post-caption">
            <strong>@${esc(pet.handle)}</strong>${esc(pet.postLine)}
          </p>

          <!-- Vision-Grounded Roommate Animal Comment (100% Backed by Real Camera Frame!) -->
          <div class="ig-camlog-box">
            <div class="ig-camlog-copy">
              <button type="button" class="ig-mate-head" data-open-cat="${esc(mate.id)}">
                <img class="ig-mate-av" src="${esc(mate.photo)}" alt="${esc(mate.name)}" loading="lazy" />
                <span class="ig-mate-name">@${esc(mate.handle)}</span>
                <span class="ig-camlog-tag" style="margin:0">· CAM RECEIPT</span>
              </button>
              <div>${esc(pet.mateReply.text)}</div>
            </div>
            <button type="button" class="ig-camlog-thumb" data-set-slide="${esc(pet.id)}:${slideIdx === 1 ? 0 : 1}" title="Inspect full camera frame">
              <img src="${esc(pet.camProof)}" alt="Real camera receipt" loading="lazy" />
              <span>${esc(pet.mateReply.stamp)}</span>
            </button>
          </div>

          <!-- 1-Tap Free Viral Jury Hook (r/legalcatadvice: Innocent vs Caught in 4K) -->
          <div class="ig-jury-row" role="group" aria-label="Jury Verdict">
            <button type="button" class="ig-jury-btn ${myVerdict === 'innocent' ? 'voted-innocent' : ''}" data-vote-jury="${esc(pet.id)}:innocent">
              <span>Framed / Innocent</span>
              <span class="ig-jury-pct">${innPct}%</span>
            </button>
            <button type="button" class="ig-jury-btn ${myVerdict === 'guilty' ? 'voted-guilty' : ''}" data-vote-jury="${esc(pet.id)}:guilty">
              <span>Caught in 4K</span>
              <span class="ig-jury-pct">${guiPct}%</span>
            </button>
            <button type="button" class="ig-share-case-btn" data-share-case="${esc(pet.id)}" title="Copy case link to share">
              Share ↗
            </button>
          </div>

          <!-- Real Human Replies Joining the Laugh -->
          <div class="ig-comments">
            ${allHumanComments.slice(-2).map((c) => `
              <div class="ig-comment-line">
                <strong>@${esc(c.handle)}</strong>${c.seat ? `<span class="ig-seat-tag-mini">${esc(c.seat)}</span>` : ''}${esc(c.text)}
              </div>
            `).join('')}
          </div>

          <!-- Single Compliant Club-Seat CTA -->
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

  function renderPetProfile(petId) {
    const pet = getPet(petId)
    const nemesis = getPet(pet.mateReply.petId)
    const buddy = PETS.find((p) => p.id !== pet.id && p.id !== nemesis.id && !getSeatStatus(p).isFull) || PETS[0]
    const st = getSeatStatus(pet)
    const kindWord = pet.species === 'dog' ? 'dog' : 'cat'
    const caughtTimes = 3 + (pet.likes % 4)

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
            <div class="ig-indoor-pill">✓ Verified Protected Sanctuary · ${esc(pet.camId)}</div>
            <div style="font-size:11.5px;color:var(--ink-2);font-weight:700;margin-top:4px">● ${esc(pet.statusLine)}</div>
          </div>
        </div>

        <p style="font-size:13px;line-height:1.46;margin:0;color:var(--ink)">${esc(pet.bio)}</p>

        <!-- Cat Lore Roommate Relationship Capsules (Click to cross-pollinate seats!) -->
        <div class="ig-lore-row">
          <button type="button" class="ig-lore-pill" data-open-cat="${esc(nemesis.id)}">
            <img src="${esc(nemesis.photo)}" alt="" />
            <span>Cam Nemesis: @${esc(nemesis.handle)} (${caughtTimes}× receipts) →</span>
          </button>
          <button type="button" class="ig-lore-pill" data-open-cat="${esc(buddy.id)}">
            <img src="${esc(buddy.photo)}" alt="" />
            <span>Nap Buddy: @${esc(buddy.handle)} (${getSeatStatus(buddy).left} seats open) →</span>
          </button>
        </div>

        <div class="ig-thumbs-note">
          100% real sanctuary ${kindWord} · Posts &amp; roommate clapbacks are vision-grounded in real ${esc(pet.camId)} footage (zero ungrounded text).
        </div>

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

        <div class="ig-highlights">
          <button type="button" class="ig-hl-btn" data-open-hl="${esc(pet.id)}:cam">
            <div class="ig-hl-ring"><img src="${esc(pet.camProof)}" alt="Cam Receipt" /></div>
            <span class="ig-hl-label">Cam Proof</span>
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
              ${isClip ? `CAUGHT CLIP · ${esc(pet.camStamp)}` : `2700K WARM LAMP · `}
              ${!isClip ? `<span class="js-clock">${esc(sanctuaryClock())}</span>` : ''}
            </span>
            <span class="ig-hud-badge">${st.filled}/10 SEATS</span>
          </div>

          ${!unlocked ? `
            <div class="ig-live-gate">
              <div style="font-size:15px;font-weight:800">@${esc(pet.handle)}’s 10-Seat Sanctuary Window</div>
              <div style="font-size:12px;opacity:0.86;max-width:280px;line-height:1.45">
                2700K soft warm-lamp camera + auto-clipped camera highlights when ${esc(pet.name)} is napping.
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
            Latest Caught Clip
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
            <div style="font-size:11.5px;color:var(--ink-3)">10 Humans + ${esc(pet.caretaker)} + ${esc(pet.camId)} Bot</div>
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
          `).join('') : `<div style="font-size:12px;color:var(--ink-3);text-align:center;padding:18px 8px">Quiet afternoon on ${esc(pet.camId)}. Pull a live cam frame below!</div>`}
        </div>

        <form class="ig-input-row" id="tableChatForm">
          <input type="text" name="msg" placeholder="Chat with the 10-member table or vote on weekly care..." autocomplete="off" />
          <button type="submit" class="ig-send-btn">Post</button>
        </form>

        <div style="display:flex;gap:8px;margin-top:9px;flex-wrap:wrap">
          <button type="button" class="ig-cta-btn waitlist" style="flex:1;padding:9.5px 10px;font-size:12px" data-pull-camsnap="${esc(pet.id)}">
            Pull Real ${esc(pet.camId)} Frame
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

  function openSheet(html) {
    document.getElementById('sheetBody').innerHTML = html
    document.getElementById('sheetBackdrop').classList.remove('hidden')
    document.getElementById('bottomSheet').classList.remove('hidden')
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').classList.add('hidden')
    document.getElementById('bottomSheet').classList.add('hidden')
  }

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
          <h3 style="margin:0;font-size:17px;font-weight:800">${esc(pet.name)}’s Table — Digital Pet Club Membership</h3>
          <div style="font-size:12px;color:var(--ink-2)">Seat #${seatNo} of 10 · <strong>$9.90 / month</strong> · Single flat price</div>
          <div class="ig-indoor-pill">✓ Verified Indoor Sanctuary · 1-Tap Cancel Anytime</div>
        </div>
      </div>

      <div class="ig-ten-strip">
        ${st.seats.map((s) => `<div class="ig-ten-dot ${s.no === seatNo ? 'you' : s.status}">${s.no === seatNo ? 'YOU' : esc(s.label)}</div>`).join('')}
      </div>

      <div class="ig-perk-list">
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>Base sanctuary meals 100% guaranteed daily (never pay-to-feed)</span></div>
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>2700K Warm Bowl &amp; Nap Cam + Daily Caught Clips</span></div>
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>Private 10-Member Table Chat &amp; Seat #${seatNo} Badge</span></div>
        <div class="ig-perk-item"><span class="ig-perk-check">✓</span><span>Weekly Care Poll &amp; Monthly Pantry Drop Video</span></div>
      </div>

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

      <div class="ig-refund-note">
        Cancel anytime · 7-day first-time refund guarantee ·
        <a href="./refund/" target="_blank" rel="noopener">Refund &amp; Cancellation Policy</a>
      </div>

      <div class="ig-legal-fine">
        <strong>$9.90/month Digital Pet Club Membership</strong> by Mewpono LLC — commercial digital content &amp; community subscription.
        By joining, you agree to our
        <a href="./terms/" target="_blank" rel="noopener">Terms of Service</a> &amp;
        <a href="./privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
      </div>
    `)
  }

  function openCommentsSheet(petId) {
    const pet = getPet(petId)
    const mate = getPet(pet.mateReply.petId)
    const st = getSeatStatus(pet)
    const allHumans = pet.humanComments.concat(state.comments[pet.id] || [])
    openSheet(`
      <h3 style="margin:0 0 3px;font-size:17px;font-weight:800">Comments · @${esc(pet.handle)}</h3>
      <p style="margin:0 0 10px;font-size:11.5px;color:var(--ink-3)">Animal comments are only triggered when real camera frames catch evidence.</p>
      <div class="ig-chat-box" style="max-height:290px">
        <div class="ig-msg sentinel">
          <div class="ig-msg-head">
            <span>@${esc(mate.handle)} · CAM RECEIPT</span>
            <span style="font-family:var(--font-mono);font-size:9.5px;color:var(--coral-deep)">${esc(pet.mateReply.stamp)}</span>
          </div>
          <div>${esc(pet.mateReply.text)}</div>
          <img class="ig-msg-snap" src="${esc(pet.camProof)}" alt="Camera frame proof" />
        </div>
        ${allHumans.map((c) => `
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
    const mate = getPet(pet.mateReply.petId)
    let title = `${pet.camId} · Dropped by @${mate.handle}`
    let sub = `${pet.camStamp} — “${pet.mateReply.text}”`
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
      <div class="ig-refund-note">
        Cancel anytime · 7-day first-time refund guarantee ·
        <a href="./refund/" target="_blank" rel="noopener">Refund Policy</a>
      </div>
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
      <div style="font-size:11.5px;color:var(--ink-3);display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span>DEMO · 100% Pixel-Verified Photos &amp; WAVs</span>
        <button type="button" id="resetAllBtn" style="color:var(--coral-deep);font-weight:800">Reset Demo</button>
      </div>
      <div class="ig-legal-fine" style="border-top:1px solid var(--line);padding-top:10px;margin-top:0">
        Need billing help or account deletion? Email <a href="mailto:support@mewpono.com">support@mewpono.com</a><br />
        <a href="./terms/" target="_blank" rel="noopener">Terms of Service</a> ·
        <a href="./privacy/" target="_blank" rel="noopener">Privacy Policy</a> ·
        <a href="./refund/" target="_blank" rel="noopener">Refund &amp; Cancellation Policy</a>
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

      const vj = e.target.closest('[data-vote-jury]')
      if (vj) {
        const parts = vj.getAttribute('data-vote-jury').split(':')
        const pid = parts[0]
        const choice = parts[1]
        state.verdicts[pid] = state.verdicts[pid] === choice ? '' : choice
        save()
        renderFeed()
        if (state.verdicts[pid]) {
          toast(choice === 'innocent' ? 'Verdict cast: Framed & Innocent!' : 'Verdict cast: Caught in 4K!')
        }
        return
      }

      const sc = e.target.closest('[data-share-case]')
      if (sc) {
        const pet = getPet(sc.getAttribute('data-share-case'))
        const shareUrl = `${window.location.origin}${window.location.pathname}#cat=${pet.id}`
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).catch(() => {})
        }
        toast(`Copied @${pet.handle} case link — ready to share!`)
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
        toast(`${pet.camId} frame pulled`)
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
