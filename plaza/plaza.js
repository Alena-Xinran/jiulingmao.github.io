/* Mewpono v34 — Sleep-Screen Serene Aesthetic + One Screen One Focus + IG Sliding Bottom Dial
   - Strictly ONE calm focus per screen (Moment / Pulse / Table 10 / Profile)
   - True touch/mouse scrubbable Instagram-style Liquid-Glass Bottom Dial
   - 100% Real Sanctuary Cat & Dog Photos + Real Cat Purr/Meow WAVs (Zero Robotic TTS, Stripe-Safe Seat Wording) */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v34_state'
  const MODES = ['moment', 'pulse', 'table', 'profile']

  const CAT_FOODS = [
    { id: 'pate', code: '6× CANS', title: '6 Duck Cans', note: 'Wet recovery pate' },
    { id: 'kibble', code: '1.5 KG', title: '1.5 kg Kibble', note: 'Salmon bowl staple' },
    { id: 'shield', code: 'SHIELD', title: 'Monthly Shield', note: 'Spot-on care' },
  ]

  const DOG_FOODS = [
    { id: 'stew', code: '6× STEW', title: '6 Beef Stew Cans', note: 'Courtyard dinner' },
    { id: 'dogkibble', code: '2.0 KG', title: '2 kg Dog Kibble', note: 'Lamb & rice' },
    { id: 'dogshield', code: 'GUARD', title: 'Outdoor Shield', note: 'Monthly tick guard' },
  ]

  const SEAT_INITIALS = ['SM', 'KS', 'ER', 'MT', 'CW', 'LK', 'HP', 'DF', 'GY', 'NB']

  const PETS = [
    {
      id: 'rusty',
      species: 'cat',
      handle: 'rusty.haven',
      name: 'Rusty',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'BOWL CAM 02',
      caretaker: 'Caretaker Lin',
      spotsFilled: 8,
      queueWaiting: 5,
      restScore: 96,
      restHours: '17.4h',
      purrHz: '42 Hz',
      meals: '4 meals',
      photo: './demo/series/jule-09.jpg',
      camProof: './demo/series/jule-07.jpg',
      camStamp: '17:42',
      beforePhoto: './demo/series/jule-01.jpg',
      audioUrl: '../web/audio/meow/can_food.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: '0:03 Purr',
      headline: 'Haven’t been fed in three days.',
      voiceLine: 'Technically Bowl Two didn’t have Bella’s name on it.',
      bio: '0.65 kg alley kitten → 4.3 kg orange boss of Bowl #2. Rests his chin on the warm ceramic rim after every duck meal.',
      habitNote: 'Rests chin on Bowl #2 rim for 3 quiet minutes after dinner',
      likes: 1642,
      license: 'Wikimedia Commons · Series "Jule" (CC BY-SA 3.0)',
      gallery: [
        './demo/series/jule-09.jpg',
        './demo/series/jule-07.jpg',
        './demo/series/jule-06.jpg',
        './demo/series/jule-05.jpg',
        './demo/series/jule-03.jpg',
        './demo/series/jule-01.jpg',
      ],
      topClap: { petId: 'bella', text: 'You stole my duck bowl 14m ago.', proof: './demo/series/jule-07.jpg', stamp: 'CAM 17:42' },
      extraThread: [
        { who: '@biscuit.haven', text: 'Wait there was duck today??' },
        { who: '@sarah.seattle (Human #1)', text: 'Rusty I literally voted you a slow-feeder bowl yesterday.' },
      ],
      podSeed: [
        { who: '@sarah.seattle · #1', kind: 'human', text: 'Voted for the ceramic slow-feeder bowl so Rusty stops gulping dinner!' },
        { who: 'Care Sync · Lin', kind: 'care', text: 'Slow-feeder dish active at Bowl #2 — eating pace slowed from 35s to 3m 10s.' },
        { who: '@rusty.haven', kind: 'pet', text: 'Nightly habit: chin resting on Bowl #2 rim, purring softly at 42 Hz for all 10 of you.' },
      ],
    },
    {
      id: 'biscuit',
      species: 'dog',
      handle: 'biscuit.haven',
      name: 'Biscuit',
      shelter: 'Hangzhou Partner Sanctuary · Yard',
      camName: 'PATIO CAM 01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 7,
      queueWaiting: 3,
      restScore: 94,
      restHours: '14.2h',
      purrHz: '68 BPM',
      meals: '3 meals',
      photo: './demo/real-dog-golden-1.jpg',
      camProof: './demo/real-dog-golden-2.jpg',
      camStamp: '16:20',
      beforePhoto: './demo/real-dog-golden-2.jpg',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Patio Mic',
      headline: 'Guarding the cats’ snacks for safety.',
      voiceLine: 'Cola hissed at me twice today—pretty sure we’re best friends!',
      bio: '28 kg rescued golden retriever in Hangzhou Sanctuary’s sunny courtyard. Sleeps with his chin on a yellow tennis ball.',
      habitNote: 'Greets the cat sunroom glass every morning at 8:00 AM sharp',
      likes: 2310,
      license: 'Open-License Real Camera Golden Retriever Archive',
      gallery: [
        './demo/real-dog-golden-1.jpg',
        './demo/real-dog-golden-2.jpg',
      ],
      topClap: { petId: 'cola', text: 'Drool on the patio glass says otherwise.', proof: './demo/real-dog-golden-2.jpg', stamp: 'CAM 16:20' },
      extraThread: [
        { who: '@rusty.haven', text: 'He’s alright. He pushes cans closer.' },
        { who: '@marcus.toronto (Human #1)', text: 'Toss the tennis ball twice for Seat #1!' },
      ],
      podSeed: [
        { who: '@marcus.toronto · #1', kind: 'human', text: 'Voted for 10 extra minutes of courtyard ball fetch before dinner.' },
        { who: 'Care Sync · Lin', kind: 'care', text: '14 happy retrieves completed — Biscuit is now snoozing on the cool grass.' },
      ],
    },
    {
      id: 'mochi',
      species: 'cat',
      handle: 'mochi.haven',
      name: 'Mochi',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'FEEDER CAM 01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 10,
      queueWaiting: 12,
      restScore: 98,
      restHours: '18.6h',
      purrHz: '44 Hz',
      meals: '4 meals',
      photo: '../media/cat-tuantuan.jpg',
      camProof: './demo/real-cat-bsh-1.jpg',
      camStamp: '17:19',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
      audioUrl: '../web/audio/meow/sleep_purr.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:04 Purr',
      headline: 'Camera lens adds four pounds.',
      voiceLine: 'Check my Day One mug photo. Being round is a triumph.',
      bio: '1.2-lb palm kitten → 11.9-lb silver boss. All 10 seats currently full (12 humans waiting for next month’s drop).',
      habitNote: 'Curls completely inside his round ceramic dish whenever it rains',
      likes: 2190,
      license: 'NineLivesCat Own Real Archive (Tuantuan) + CC0 Cone Archive',
      gallery: [
        '../media/cat-tuantuan.jpg',
        './demo/real-cat-bsh-1.jpg',
        './demo/real-cat-tabby-1.jpg',
        './demo/series/vet-02.jpg',
        './demo/series/vet-01.jpg',
        '../media/cat-tuantuan-kitten.jpg',
      ],
      topClap: { petId: 'rusty', text: 'Bro you fell asleep inside the dish.', proof: './demo/real-cat-bsh-1.jpg', stamp: 'CAM 17:19' },
      extraThread: [
        { who: '@noah.chicago (Human #10)', text: 'Waited 2 weeks in queue for Seat #10—never skipping renewal!' },
      ],
      podSeed: [
        { who: 'Care Sync · Lin', kind: 'care', text: '5-min pre-dinner feather-wand session done! Mochi did 6 bunny-kicks.' },
        { who: '@mochi.haven', kind: 'pet', text: 'Rainy afternoon loaf shift active — purring nonstop inside Bowl #1.' },
      ],
    },
    {
      id: 'bella',
      species: 'cat',
      handle: 'bella.haven',
      name: 'Bella',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'PANTRY CAM 01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 9,
      queueWaiting: 7,
      restScore: 95,
      restHours: '16.8h',
      purrHz: '40 Hz',
      meals: '4 meals',
      photo: './demo/series/bella-08.jpg',
      camProof: './demo/series/bella-07.jpg',
      camStamp: '17:04',
      beforePhoto: './demo/series/bella-01.jpg',
      audioUrl: '../web/audio/meow/love_you.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: '0:01 Chirp',
      headline: 'Let Rusty eat first. Staying classy.',
      voiceLine: 'Eighty-four days of recovery earned me this winter mane.',
      bio: '84-day Wet FIP survivor (A/G 0.36 → 0.78). Only 1 seat remaining in her 10-person pod.',
      habitNote: 'Grooms her winter chest ruff in the 9 AM sunbeam for 12 minutes',
      likes: 2480,
      license: 'Wikimedia Commons · Series "Bella" (CC BY 2.0)',
      gallery: [
        './demo/series/bella-08.jpg',
        './demo/series/bella-07.jpg',
        './demo/series/bella-06.jpg',
        './demo/series/bella-05.jpg',
        './demo/series/bella-03.jpg',
        './demo/series/bella-01.jpg',
      ],
      topClap: { petId: 'ellie', text: 'You hissed at the pantry door twice.', proof: './demo/series/bella-07.jpg', stamp: 'CAM 17:04' },
      extraThread: [
        { who: '@elena.london (Human #3)', text: 'Enjoy your flat whisker-friendly mousse saucer, Queen Bella.' },
      ],
      podSeed: [
        { who: 'Care Sync · Lin', kind: 'care', text: 'Switched Bella to a flat porcelain saucer — licked spotless!' },
      ],
    },
    {
      id: 'cola',
      species: 'cat',
      handle: 'cola.alley',
      name: 'Cola',
      shelter: 'Chengdu Partner Sanctuary',
      camName: 'FOUNTAIN CAM 03',
      caretaker: 'Caretaker Mei',
      spotsFilled: 6,
      queueWaiting: 2,
      restScore: 93,
      restHours: '16.1h',
      purrHz: '39 Hz',
      meals: '7 drinks',
      photo: './demo/series/cola-01.jpg',
      camProof: './demo/series/vet-06.jpg',
      camStamp: 'DAY 2',
      beforePhoto: './demo/series/vet-06.jpg',
      audioUrl: '../web/audio/meow/door.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:01 Chirp',
      headline: 'Never wore a cone. Fake news.',
      voiceLine: 'That plastic cone ruined my aerodynamics for two weeks.',
      bio: 'Post-urinary surgery black panther. Cone retired forever; visits the running ceramic fountain 7× a day.',
      habitNote: 'Watches fountain water bubbles for 30s before every drink',
      likes: 1875,
      license: 'Wikimedia Commons · Series "Cola" (CC BY-SA 2.0) + Cone (CC BY-SA 4.0)',
      gallery: [
        './demo/series/cola-01.jpg',
        './demo/series/vet-06.jpg',
        './demo/series/cola-07.jpg',
        './demo/series/cola-05.jpg',
        './demo/series/cola-04.jpg',
        './demo/series/cola-03.jpg',
      ],
      topClap: { petId: 'naro', text: 'Explain this lampshade photo then.', proof: './demo/series/vet-06.jpg', stamp: 'DAY 2' },
      extraThread: [
        { who: '@biscuit.haven', text: 'How did you jump onto the fridge??' },
      ],
      podSeed: [
        { who: 'Care Sync · Mei', kind: 'care', text: 'Added 25ml unsalted evening broth — Cola drank for 52 straight seconds.' },
      ],
    },
    {
      id: 'milo',
      species: 'dog',
      handle: 'milo.haven',
      name: 'Milo',
      shelter: 'Hangzhou Partner Sanctuary · Yard',
      camName: 'LAWN CAM 02',
      caretaker: 'Caretaker Lin',
      spotsFilled: 9,
      queueWaiting: 4,
      restScore: 95,
      restHours: '15.0h',
      purrHz: '72 BPM',
      meals: '3 meals',
      photo: './demo/real-dog-corgi-1.jpg',
      camProof: './demo/real-dog-corgi-2.jpg',
      camStamp: '16:02',
      beforePhoto: './demo/real-dog-corgi-2.jpg',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Lawn Mic',
      headline: 'Short legs. Still outran Rusty.',
      voiceLine: 'My ears hear the treat cupboard from forty meters out.',
      bio: 'Rescued pembroke corgi with radar ears & drumstick sploot legs. Final 1 of 10 seats open.',
      habitNote: 'Pancakes into a full frog-leg sploot on cool tiles after zoomies',
      likes: 1960,
      license: 'Open-License Real Camera Pembroke Corgi Archive',
      gallery: [
        './demo/real-dog-corgi-1.jpg',
        './demo/real-dog-corgi-2.jpg',
      ],
      topClap: { petId: 'rusty', text: 'You tripped on a dandelion yesterday.', proof: './demo/real-dog-corgi-2.jpg', stamp: 'CAM 16:02' },
      extraThread: [],
      podSeed: [
        { who: 'Care Sync · Lin', kind: 'care', text: 'Noon snuffle-mat kibble hunt completed on the shaded lawn!' },
      ],
    },
    {
      id: 'ellie',
      species: 'cat',
      handle: 'ellie.haven',
      name: 'Ellie',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'OFFICE CAM 01',
      caretaker: 'Caretaker Lin',
      spotsFilled: 7,
      queueWaiting: 3,
      restScore: 94,
      restHours: '16.5h',
      purrHz: '41 Hz',
      meals: '3 meals',
      photo: './demo/series/ellie-07.jpg',
      camProof: './demo/series/ellie-05.jpg',
      camStamp: '15:49',
      beforePhoto: './demo/series/vet-04.jpg',
      audioUrl: '../web/audio/meow/stay_good.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:01 Chirp',
      headline: 'Volunteer stood up. Chair is mine.',
      voiceLine: 'Four-second rule. I run administration now.',
      bio: 'Cat-flu graduate (+420g on clinic scale) who claims any warm office chair within 4 seconds.',
      habitNote: 'Carries her green toy mouse to the desk cushion every morning',
      likes: 1730,
      license: 'Wikimedia Commons · Series "Ellie" (CC BY 2.0)',
      gallery: [
        './demo/series/ellie-07.jpg',
        './demo/series/ellie-05.jpg',
        './demo/series/vet-04.jpg',
        './demo/series/ellie-08.jpg',
        './demo/series/ellie-04.jpg',
        './demo/series/ellie-01.jpg',
      ],
      topClap: { petId: 'rusty', text: 'Human is typing on a plastic stool.', proof: './demo/series/ellie-05.jpg', stamp: 'CAM 15:49' },
      extraThread: [],
      podSeed: [],
    },
    {
      id: 'naro',
      species: 'cat',
      handle: 'naro.alley',
      name: 'Naro',
      shelter: 'Chengdu Partner Sanctuary',
      camName: 'GARDEN CAM 01',
      caretaker: 'Caretaker Mei',
      spotsFilled: 5,
      queueWaiting: 1,
      restScore: 92,
      restHours: '15.8h',
      purrHz: '43 Hz',
      meals: '4 meals',
      photo: './demo/series/naro-06.jpg',
      camProof: './demo/series/naro-08.jpg',
      camStamp: '16:58',
      beforePhoto: './demo/series/naro-01.jpg',
      audioUrl: '../web/audio/meow/food_wet.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: '0:03 Meow',
      headline: 'Quietly enjoying flowers. Not yelling.',
      voiceLine: 'Supper was two minutes late. Someone had to speak up.',
      bio: 'Found voiceless with a 39.8°C fever → ice-blue-eyed flame-point tenor who sings at 4:58 PM sharp.',
      habitNote: 'Sniffs the pink courtyard blossoms every morning after breakfast',
      likes: 1590,
      license: 'Wikimedia Commons · Series "Naro" (CC BY-SA 4.0)',
      gallery: [
        './demo/series/naro-06.jpg',
        './demo/series/naro-08.jpg',
        './demo/series/naro-07.jpg',
        './demo/series/naro-05.jpg',
        './demo/series/naro-03.jpg',
        './demo/series/naro-01.jpg',
      ],
      topClap: { petId: 'cola', text: 'You screamed at 4:58 PM on the dot.', proof: './demo/series/naro-08.jpg', stamp: 'CAM 16:58' },
      extraThread: [],
      podSeed: [],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          mode: MODES.includes(s.mode) ? s.mode : 'moment',
          petId: s.petId || 'rusty',
          meHandle: s.meHandle || 'alex.austin',
          liked: Array.isArray(s.liked) ? s.liked : [],
          fed: Array.isArray(s.fed) ? s.fed : [],
          waitlist: Array.isArray(s.waitlist) ? s.waitlist : [],
          snatched: s.snatched && typeof s.snatched === 'object' ? s.snatched : {},
          opened10: s.opened10 && typeof s.opened10 === 'object' ? s.opened10 : {},
          peek: s.peek && typeof s.peek === 'object' ? s.peek : {},
          replies: s.replies && typeof s.replies === 'object' ? s.replies : {},
          podChat: s.podChat && typeof s.podChat === 'object' ? s.podChat : {},
        }
      }
    } catch (_) {}
    return {
      mode: 'moment',
      petId: 'rusty',
      meHandle: 'alex.austin',
      liked: [],
      fed: [],
      waitlist: [],
      snatched: {},
      opened10: {},
      peek: {},
      replies: {},
      podChat: {},
    }
  }

  let state = loadState()
  let activeAudio = null
  let voTimer = null
  let isPlaying = false
  let pickedFoodId = 'pate'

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

  function isFed(petId) {
    return state.fed.find((f) => f.petId === petId) || null
  }

  function getSeatStatus(pet) {
    const myRec = isFed(pet.id)
    const base = state.opened10[pet.id] ? Math.min(9, pet.spotsFilled - 1) : pet.spotsFilled
    const sn = state.snatched[pet.id]
    const seats = []

    for (let i = 1; i <= 10; i++) {
      const init = SEAT_INITIALS[(i - 1 + pet.id.length) % SEAT_INITIALS.length]
      if (myRec && myRec.seatNo === i) {
        seats.push({ no: i, status: 'you', label: 'YOU' })
      } else if (sn && sn.seatNo === i) {
        seats.push({ no: i, status: 'taken', label: 'MC' })
      } else if (i <= base) {
        seats.push({ no: i, status: 'taken', label: init })
      } else {
        seats.push({ no: i, status: 'open', label: '+' })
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
    const el = document.getElementById('mpToast')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toast._t)
    toast._t = setTimeout(() => el.classList.add('hidden'), 2300)
  }

  // ── 1. REAL CAT VOCALIZATION ENGINE (Zero Robotic TTS) ──
  function playSoftTone() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = 240
      g.gain.setValueAtTime(0.001, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.04)
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.24)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.25)
    } catch (_) {}
  }

  function stopAudio() {
    clearTimeout(voTimer)
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0 } catch (_) {}
      activeAudio = null
    }
    isPlaying = false
    document.querySelectorAll('.mp-purr-orb.playing').forEach((b) => b.classList.remove('playing'))
    document.querySelectorAll('.mp-vo-sub.show').forEach((s) => s.classList.remove('show'))
  }

  function togglePetAudio(usePurr) {
    if (isPlaying) { stopAudio(); return }
    stopAudio()
    const pet = getPet(state.petId)
    const src = usePurr ? (pet.purrUrl || pet.audioUrl) : pet.audioUrl
    isPlaying = true

    const orb = document.getElementById('momentPurrOrb')
    const sub = document.getElementById('momentVoSub')
    if (orb) orb.classList.add('playing')
    if (sub) sub.classList.add('show')

    if (src) {
      try {
        const a = new Audio(src)
        a.volume = 0.88
        activeAudio = a
        a.onended = () => { voTimer = setTimeout(stopAudio, 1000) }
        a.play().catch(() => toast('Tap again to enable audio'))
      } catch (_) {}
    } else {
      playSoftTone()
    }
    voTimer = setTimeout(stopAudio, 4400)
  }

  // ── 2. HEADER & INSTAGRAM SLIDING BOTTOM DIAL ──
  function syncHeader() {
    const pet = getPet(state.petId)
    const av = document.getElementById('topPetAvatar')
    const hd = document.getElementById('topPetHandle')
    if (av) av.src = pet.photo
    if (hd) hd.textContent = '@' + pet.handle
  }

  function setMode(mode) {
    stopAudio()
    const idx = Math.max(0, MODES.indexOf(mode))
    state.mode = MODES[idx]
    save()
    syncHeader()

    const glider = document.getElementById('dialGlider')
    if (glider) glider.style.transform = `translateX(${idx * 100}%)`

    document.querySelectorAll('.mp-dial-tab').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx)
    })

    document.getElementById('screenMoment').classList.toggle('hidden', state.mode !== 'moment')
    document.getElementById('screenPulse').classList.toggle('hidden', state.mode !== 'pulse')
    document.getElementById('screenTable').classList.toggle('hidden', state.mode !== 'table')
    document.getElementById('screenProfile').classList.toggle('hidden', state.mode !== 'profile')

    if (state.mode === 'moment') renderMoment()
    else if (state.mode === 'pulse') renderPulse()
    else if (state.mode === 'table') renderTable()
    else renderProfile()

    history.replaceState(null, '', '#' + state.mode)
  }

  function cyclePet(delta) {
    stopAudio()
    const curIdx = PETS.findIndex((p) => p.id === state.petId)
    const nextIdx = ((curIdx < 0 ? 0 : curIdx) + delta + PETS.length) % PETS.length
    state.petId = PETS[nextIdx].id
    save()
    setMode(state.mode)
  }

  // ── 3. FOUR SERENE SINGLE-FOCUS SCREENS ──

  // Screen 1: MOMENT — 1 Portrait + 1 Short Headline + 1 [CAM] Clapback
  function renderMoment() {
    const pet = getPet(state.petId)
    const mate = getPet(pet.topClap.petId)
    const liked = state.liked.includes(pet.id)
    const count = pet.likes + (liked ? 1 : 0)
    const extraCount = 1 + (pet.extraThread || []).length + ((state.replies[pet.id] || []).length)

    document.getElementById('screenMoment').innerHTML = `
      <div class="mp-glass-card">
        <div class="mp-moment-media">
          <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" />

          <div class="mp-vo-sub" id="momentVoSub">
            <span style="color:#FF9E96;font-family:var(--font-mono);font-size:10px;font-weight:700;display:block;margin-bottom:2px">REAL MIC · AI TRANSLATED</span>
            “${esc(pet.voiceLine)}”
          </div>

          <button type="button" class="mp-pet-arrow prev" data-cycle-pet="-1" aria-label="Previous pet">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button type="button" class="mp-pet-arrow next" data-cycle-pet="1" aria-label="Next pet">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>

          <button type="button" class="mp-purr-orb" id="momentPurrOrb" data-play-vo="0">
            <span class="mp-eq"><i></i><i></i><i></i><i></i></span>
            <span>${esc(pet.audioLabel)}</span>
          </button>
        </div>

        <h1 class="mp-moment-title">${esc(pet.headline)}</h1>

        <div class="mp-clapback-box">
          <button type="button" class="mp-clap-left" data-switch-pet="${esc(mate.id)}">
            <img src="${esc(mate.photo)}" alt="${esc(mate.name)}" />
            <span class="mp-clap-copy">
              <strong>@${esc(mate.id)}</strong>
              ${esc(pet.topClap.text)}
            </span>
          </button>
          <button type="button" class="mp-cam-card" data-open-cam="1" title="View raw camera receipt">
            <img src="${esc(pet.topClap.proof)}" alt="Cam receipt" />
            <span>${esc(pet.topClap.stamp)}</span>
          </button>
        </div>

        <div class="mp-moment-foot">
          <button type="button" class="mp-quiet-btn ${liked ? 'liked' : ''}" data-toggle-like="1">
            <span>${liked ? '♥' : '♡'}</span>
            <span>${count.toLocaleString()}</span>
          </button>
          <button type="button" class="mp-quiet-btn" data-open-replies="1">
            <span>${extraCount} replies · Join chat →</span>
          </button>
        </div>
      </div>
    `
  }

  // Screen 2: PULSE — Sleep-Quality Comfort Ring + Calm Sanctuary Live Window
  function renderPulse() {
    const pet = getPet(state.petId)
    const st = getSeatStatus(pet)
    const r = 86
    const circ = 2 * Math.PI * r
    const offset = circ * (1 - pet.restScore / 100)
    const unlocked = !!st.myRec || !!state.peek[pet.id]

    document.getElementById('screenPulse').innerHTML = `
      <div class="mp-glass-card mp-pulse-card">
        <div class="mp-ring-stage">
          <svg class="mp-ring-svg" viewBox="0 0 208 208">
            <defs>
              <linearGradient id="mpSleepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#4FD1C5" />
                <stop offset="55%" stop-color="#7F9CF5" />
                <stop offset="100%" stop-color="#FF7A70" />
              </linearGradient>
            </defs>
            <circle cx="104" cy="104" r="${r}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="11" />
            <circle cx="104" cy="104" r="${r}" fill="none" stroke="url(#mpSleepGrad)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" />
          </svg>
          <div class="mp-ring-center">
            <span class="mp-ring-score">${pet.restScore}</span>
            <span class="mp-ring-label">Rest Quality</span>
            <span class="mp-ring-sub">${esc(pet.name)} · Calm</span>
          </div>
        </div>

        <div class="mp-metrics-3">
          <div class="mp-metric-pill">
            <div class="mp-metric-val">${esc(pet.restHours)}</div>
            <div class="mp-metric-key">Deep Rest</div>
          </div>
          <div class="mp-metric-pill">
            <div class="mp-metric-val">${esc(pet.purrHz)}</div>
            <div class="mp-metric-key">${pet.species === 'dog' ? 'Resting HR' : 'Purr Freq'}</div>
          </div>
          <div class="mp-metric-pill">
            <div class="mp-metric-val">${esc(pet.meals)}</div>
            <div class="mp-metric-key">Today</div>
          </div>
        </div>

        <div class="mp-serene-cam">
          <img src="${esc(pet.photo)}" alt="${esc(pet.name)} live monitor" />
          ${!unlocked ? `
            <div class="mp-cam-lock">
              <div style="font-size:13px;font-weight:800">10-Seat Live Sanctuary Stream</div>
              <div style="font-size:11.5px;color:var(--text-2)">${st.filled}/10 seats bound · $9.90/mo</div>
              <div style="display:flex;gap:8px;margin-top:2px">
                <button type="button" class="mp-cam-pill" style="position:static;background:var(--coral);border:none;font-family:var(--font-sans);font-weight:800;font-size:11.5px;padding:6px 13px" data-open-claim="1">Claim Seat</button>
                <button type="button" class="mp-cam-pill" style="position:static;font-family:var(--font-sans);font-weight:700;font-size:11.5px;padding:6px 12px" data-peek-cam="1">10s Peek</button>
              </div>
            </div>
          ` : `
            <span class="mp-cam-pill"><i class="mp-dot-live"></i> ${esc(pet.camName)} · <span class="js-clock">${esc(sanctuaryClock())}</span></span>
          `}
        </div>

        <button type="button" class="mp-secondary-pill" style="margin-top:12px" data-play-vo="1">
          Listen to ${esc(pet.name)}’s Ambient Rest Audio
        </button>
      </div>
    `
  }

  // Screen 3: TABLE 10 — True 360° Circular 10-Seat Constellation Orbit
  function renderTable() {
    const pet = getPet(state.petId)
    const st = getSeatStatus(pet)
    const radius = 104
    const center = 132

    const orbitSeatsHtml = st.seats.map((s, idx) => {
      const angle = (idx / 10) * Math.PI * 2 - Math.PI / 2
      const x = (center + radius * Math.cos(angle)).toFixed(1)
      const y = (center + radius * Math.sin(angle)).toFixed(1)
      const act = s.status === 'open' ? 'data-open-claim="1"' : 'data-open-group="1"'
      return `<button type="button" class="mp-orbit-seat ${s.status}" style="left:${x}px;top:${y}px" ${act} title="Seat #${s.no}">${esc(s.label)}</button>`
    }).join('')

    document.getElementById('screenTable').innerHTML = `
      <div class="mp-glass-card mp-orbit-card">
        <div style="font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--indigo)">The Table of 10</div>
        <h2 style="font-family:var(--font-serif);font-size:22px;font-weight:600;margin:4px 0 2px">@${esc(pet.handle)}</h2>
        <div style="font-size:12px;color:var(--text-2)">
          ${st.isFull ? `10/10 Seats Bound · ${st.queue} waiting for next month’s drop` : `${st.filled}/10 Seats Bound · ${st.left} open ($9.90/mo)`}
        </div>

        <div class="mp-orbit-stage">
          <div class="mp-orbit-track"></div>
          <div class="mp-orbit-pet"><img src="${esc(pet.photo)}" alt="${esc(pet.name)}" /></div>
          ${orbitSeatsHtml}
        </div>

        ${st.myRec
          ? `<button type="button" class="mp-primary-pill" data-open-group="1">Open 10-Seat Family Chat (Seat #${st.myRec.seatNo})</button>
             <button type="button" class="mp-secondary-pill" data-skip-month="1">Demo: Skip Next Month → Queue Snatches Seat</button>`
          : `<button type="button" class="mp-primary-pill" data-open-claim="1">
               ${st.isFull ? `10/10 Full · Join Queue (#${st.queue + 1})` : `Claim Seat #${st.firstOpen}/10 · $9.90/mo`}
             </button>
             <button type="button" class="mp-secondary-pill" data-open-group="1">Preview 10-Seat Family Chat</button>`
        }
      </div>
    `
  }

  // Screen 4: PROFILE — Clean Single-Screen Account Card
  function renderProfile() {
    const pet = getPet(state.petId)
    const st = getSeatStatus(pet)
    const photos = (pet.gallery || [pet.photo]).slice(0, 6)

    document.getElementById('screenProfile').innerHTML = `
      <div class="mp-glass-card">
        <div class="mp-prof-head">
          <img class="mp-prof-av" src="${esc(pet.photo)}" alt="${esc(pet.name)}" />
          <div>
            <div style="font-size:10.5px;font-weight:800;color:var(--mint);text-transform:uppercase;letter-spacing:0.06em">
              Partner Sanctuary ${pet.species === 'dog' ? 'Dog' : 'Cat'}
            </div>
            <h2 style="font-family:var(--font-serif);font-size:21px;margin:2px 0">@${esc(pet.handle)}</h2>
            <div style="font-size:12px;color:var(--text-2)">${esc(pet.shelter)} · ${st.filled}/10 Seats</div>
          </div>
        </div>

        <p style="font-size:13px;line-height:1.48;color:var(--text-2);margin:0 0 10px">${esc(pet.bio)}</p>

        <div style="background:var(--glass-soft);border:1px solid var(--border);border-radius:16px;padding:9px 12px;font-size:12px;color:var(--text-2)">
          <strong style="color:var(--text)">Signature Habit:</strong> ${esc(pet.habitNote)}
        </div>

        <div class="mp-mini-grid">
          ${photos.map((imgUrl) => `
            <div class="mp-mini-tile"><img src="${esc(imgUrl)}" alt="${esc(pet.name)}" loading="lazy" /></div>
          `).join('')}
        </div>

        <button type="button" class="mp-secondary-pill" style="margin-top:12px" data-open-human-sheet="1">
          My Human Account (@${esc(state.meHandle)}) &amp; Sanctuary Rules
        </button>
      </div>
    `
  }

  // ── 4. ON-DEMAND GLASS SHEETS (Zero Main-Screen Clutter!) ──
  function openSheet(html) {
    document.getElementById('sheetContent').innerHTML = html
    document.getElementById('sheetBackdrop').classList.remove('hidden')
    document.getElementById('bottomSheet').classList.remove('hidden')
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').classList.add('hidden')
    document.getElementById('bottomSheet').classList.add('hidden')
  }

  function openPetPickerSheet() {
    openSheet(`
      <h3 class="mp-sheet-title">Partner Sanctuary Accounts</h3>
      <p class="mp-sheet-sub">Phase 1: 100% verified partner-sanctuary cats &amp; dogs</p>
      <div class="mp-picker-list">
        ${PETS.map((p) => {
          const st = getSeatStatus(p)
          return `
            <button type="button" class="mp-picker-row ${p.id === state.petId ? 'active' : ''}" data-switch-pet="${esc(p.id)}">
              <span style="display:flex;align-items:center;gap:10px">
                <img src="${esc(p.photo)}" alt="" style="width:36px;height:36px;border-radius:50%;object-fit:cover" />
                <span>
                  <strong style="display:block;font-size:13.5px">@${esc(p.handle)}</strong>
                  <span style="font-size:11px;color:var(--text-3)">${p.species === 'dog' ? 'Sanctuary Dog' : 'Sanctuary Cat'} · ${esc(p.shelter)}</span>
                </span>
              </span>
              <span style="font-size:11.5px;font-weight:800;color:${st.isFull ? 'var(--coral)' : 'var(--mint)'}">${st.filled}/10</span>
            </button>
          `
        }).join('')}
      </div>
    `)
  }

  function openCamSheet() {
    const pet = getPet(state.petId)
    openSheet(`
      <h3 class="mp-sheet-title">Feeder Cam Receipt</h3>
      <p class="mp-sheet-sub">Dropped by @${esc(pet.topClap.petId)} · ${esc(pet.camName)} (${esc(pet.camStamp)})</p>
      <div style="border-radius:20px;overflow:hidden;aspect-ratio:4/3.1;margin-bottom:14px">
        <img src="${esc(pet.camProof)}" alt="Cam receipt" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <button type="button" class="mp-primary-pill" data-open-claim="1">Join @${esc(pet.id)}’s Table of 10 · $9.90/mo</button>
    `)
  }

  function openRepliesSheet() {
    const pet = getPet(state.petId)
    const mate = getPet(pet.topClap.petId)
    const custom = state.replies[pet.id] || []
    openSheet(`
      <h3 class="mp-sheet-title">@${esc(pet.handle)} · Thread</h3>
      <p class="mp-sheet-sub">“${esc(pet.headline)}”</p>
      <div class="mp-chat-stream">
        <div class="mp-bubble"><strong>@${esc(mate.handle)}</strong>: ${esc(pet.topClap.text)}</div>
        ${(pet.extraThread || []).map((r) => `<div class="mp-bubble"><strong>${esc(r.who)}</strong>: ${esc(r.text)}</div>`).join('')}
        ${custom.map((c) => `<div class="mp-bubble ${c.me ? 'me' : ''}"><strong>${esc(c.who)}</strong>: ${esc(c.text)}</div>`).join('')}
      </div>
      <form class="mp-chat-input-row" id="replySheetForm">
        <input type="text" name="q" placeholder="Comment as @${esc(state.meHandle)}..." autocomplete="off" />
        <button type="submit" class="mp-primary-pill" style="width:auto;padding:10px 16px">Post</button>
      </form>
    `)
    const form = document.getElementById('replySheetForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        const v = (form.q.value || '').trim()
        if (!v) return
        if (!state.replies[pet.id]) state.replies[pet.id] = []
        state.replies[pet.id].push({ me: true, who: '@' + state.meHandle, text: v })
        state.replies[pet.id].push({ me: false, who: '@' + pet.handle, text: '44 grams is legally a taste test, not a meal.' })
        save()
        renderMoment()
        openRepliesSheet()
      }
    }
  }

  function openClaimSheet() {
    const pet = getPet(state.petId)
    const st = getSeatStatus(pet)
    const foods = pet.species === 'dog' ? DOG_FOODS : CAT_FOODS
    if (!foods.some((f) => f.id === pickedFoodId)) pickedFoodId = foods[0].id
    const chosen = foods.find((f) => f.id === pickedFoodId) || foods[0]

    if (st.isFull && !st.myRec) {
      const openMate = PETS.find((p) => !getSeatStatus(p).isFull) || PETS[0]
      openSheet(`
        <h3 class="mp-sheet-title">@${esc(pet.handle)} · 10/10 Full</h3>
        <p class="mp-sheet-sub">${st.queue} humans waiting · Unrenewed seats rotate on the 1st of next month</p>
        <button type="button" class="mp-primary-pill" data-join-waitlist="1">
          ${state.waitlist.includes(pet.id) ? `✓ Queued (#${st.queue} in Line)` : `Join Waitlist (#${st.queue + 1} in Line)`}
        </button>
        <button type="button" class="mp-secondary-pill" data-demo-open10="1">Demo: Seat #10 Skips Renewal → Snatch Now</button>
        <button type="button" class="mp-secondary-pill" data-switch-pet="${esc(openMate.id)}">Or view @${esc(openMate.handle)} (Open Seats) →</button>
      `)
      return
    }

    const seatNo = st.myRec ? st.myRec.seatNo : st.firstOpen || 9
    openSheet(`
      <h3 class="mp-sheet-title">Claim Seat #${seatNo}/10 · $9.90/mo</h3>
      <p class="mp-sheet-sub">Includes 10-Seat Live Cam + Monthly Shelter Food + Family Group Chat</p>
      <div class="mp-food-grid">
        ${foods.map((f) => `
          <button type="button" class="mp-food-opt ${f.id === chosen.id ? 'sel' : ''}" data-pick-food="${esc(f.id)}">
            <div style="font-family:var(--font-mono);font-size:10px;color:var(--coral);font-weight:700">${esc(f.code)}</div>
            <div style="font-size:12px;font-weight:800;margin-top:4px">${esc(f.title)}</div>
            <div style="font-size:10px;color:var(--text-3);margin-top:2px">${esc(f.note)}</div>
          </button>
        `).join('')}
      </div>
      <button type="button" class="mp-primary-pill" data-confirm-seat="${seatNo}">
        Lock Seat #${seatNo}/10 (${esc(chosen.title)}) · $9.90/mo
      </button>
    `)
  }

  function openGroupChatSheet() {
    const pet = getPet(state.petId)
    const st = getSeatStatus(pet)
    const msgs = (pet.podSeed || []).concat(state.podChat[pet.id] || [])

    openSheet(`
      <h3 class="mp-sheet-title">@${esc(pet.handle)} · Table of 10 Chat</h3>
      <p class="mp-sheet-sub">${st.filled}/10 Human Seats + ${esc(pet.caretaker)} Care Sync</p>
      <div class="mp-chat-stream" id="podStreamBox">
        ${msgs.map((m) => `<div class="mp-bubble ${m.kind === 'me' ? 'me' : m.kind === 'care' ? 'care' : ''}"><strong>${esc(m.who)}</strong>: ${esc(m.text)}</div>`).join('')}
      </div>
      <form class="mp-chat-input-row" id="podSheetForm">
        <input type="text" name="msg" placeholder="Vote on weekly care or check in..." autocomplete="off" />
        <button type="submit" class="mp-primary-pill" style="width:auto;padding:10px 16px">Send</button>
      </form>
    `)
    const box = document.getElementById('podStreamBox')
    if (box) box.scrollTop = box.scrollHeight
    const form = document.getElementById('podSheetForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        const v = (form.msg.value || '').trim()
        if (!v) return
        if (!state.podChat[pet.id]) state.podChat[pet.id] = []
        state.podChat[pet.id].push({ kind: 'me', who: '@' + state.meHandle, text: v })
        const isCare = /water|slow|bowl|play|sun|bed|水|碗|玩|晒|窝/.test(v.toLowerCase())
        state.podChat[pet.id].push(
          isCare
            ? { kind: 'care', who: `Care Poll · ${pet.caretaker}`, text: `Logged into this week’s sanctuary care poll for ${pet.name}!` }
            : { kind: 'pet', who: '@' + pet.handle, text: `${pet.habitNote} — sending quiet 42 Hz purrs to your evening.` }
        )
        save()
        openGroupChatSheet()
      }
    }
  }

  function openHumanAccountSheet() {
    openSheet(`
      <h3 class="mp-sheet-title">Human × Pet Symbiosis</h3>
      <p class="mp-sheet-sub">Human accounts are open; Cat &amp; Dog accounts come 100% from verified partner sanctuaries.</p>
      <form id="humanHandleForm" style="display:flex;gap:8px;margin-bottom:12px">
        <input type="text" name="h" value="${esc(state.meHandle)}" style="flex:1;background:var(--glass-soft);border:1px solid var(--border);border-radius:999px;padding:10px 14px;font-size:13px;outline:none" />
        <button type="submit" class="mp-primary-pill" style="width:auto;padding:10px 16px">Save</button>
      </form>
      <div style="font-size:11.5px;color:var(--text-3);line-height:1.5">
        100% real camera photography &amp; real Mixkit cat vocalizations (DEMO).
        <button type="button" style="color:var(--coral);font-weight:700;margin-left:6px" id="resetDemoBtn">Reset Demo</button>
      </div>
    `)
    const form = document.getElementById('humanHandleForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        state.meHandle = (form.h.value || '').trim().replace(/^@/, '') || 'alex.austin'
        save()
        closeSheet()
        renderProfile()
        toast('Saved @' + state.meHandle)
      }
    }
    const rst = document.getElementById('resetDemoBtn')
    if (rst) {
      rst.onclick = () => {
        localStorage.removeItem(STORAGE_KEY)
        state = loadState()
        closeSheet()
        setMode('moment')
        toast('Reset complete')
      }
    }
  }

  // ── 5. SCRUBBABLE IG BOTTOM DIAL + PHOTO SWIPE + GLOBAL EVENTS ──
  function bindDialScrub() {
    const dial = document.getElementById('bottomDial')
    const glider = document.getElementById('dialGlider')
    if (!dial || !glider) return

    let pointerDown = false
    let captured = false
    let startX = 0

    function indexFromClientX(clientX) {
      const rect = dial.getBoundingClientRect()
      const rel = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width))
      return Math.floor(rel * 4)
    }

    dial.addEventListener('pointerdown', (e) => {
      pointerDown = true
      captured = false
      startX = e.clientX
    })

    dial.addEventListener('pointermove', (e) => {
      if (!pointerDown) return
      if (!captured && Math.abs(e.clientX - startX) > 5) {
        captured = true
        dial.classList.add('dragging')
        try { dial.setPointerCapture(e.pointerId) } catch (_) {}
      }
      if (captured) {
        const rect = dial.getBoundingClientRect()
        const slotW = (rect.width - 8) / 4
        const rawX = Math.max(0, Math.min(slotW * 3, e.clientX - rect.left - 4 - slotW / 2))
        glider.style.transform = `translateX(${(rawX / slotW) * 100}%)`
        const hoverIdx = indexFromClientX(e.clientX)
        document.querySelectorAll('.mp-dial-tab').forEach((btn, i) => {
          btn.classList.toggle('active', i === hoverIdx)
        })
      }
    })

    function finish(e) {
      if (!pointerDown) return
      pointerDown = false
      dial.classList.remove('dragging')
      if (captured) {
        captured = false
        try { dial.releasePointerCapture(e.pointerId) } catch (_) {}
        setMode(MODES[indexFromClientX(e.clientX)])
      } else if (e.type === 'pointerup' && !e.target.closest('.mp-dial-tab')) {
        setMode(MODES[indexFromClientX(e.clientX)])
      }
    }

    dial.addEventListener('pointerup', finish)
    dial.addEventListener('pointercancel', () => {
      if (!pointerDown) return
      pointerDown = false
      captured = false
      dial.classList.remove('dragging')
      setMode(state.mode)
    })
  }

  function bindMomentSwipe() {
    const vp = document.getElementById('screenMoment')
    if (!vp) return
    let sx = 0
    let sy = 0
    vp.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches[0]) return
      sx = e.touches[0].clientX
      sy = e.touches[0].clientY
    }, { passive: true })
    vp.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return
      const dx = e.changedTouches[0].clientX - sx
      const dy = e.changedTouches[0].clientY - sy
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        cyclePet(dx < 0 ? 1 : -1)
      }
    }, { passive: true })
  }

  function bind() {
    bindDialScrub()
    bindMomentSwipe()

    document.querySelectorAll('.mp-dial-tab').forEach((btn) => {
      btn.onclick = () => setMode(btn.getAttribute('data-mode'))
    })

    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      setMode('moment')
    }

    document.getElementById('openPetPickerBtn').onclick = openPetPickerSheet
    document.getElementById('sheetBackdrop').onclick = closeSheet
    document.getElementById('sheetCloseBtn').onclick = closeSheet

    document.addEventListener('click', (e) => {
      const cyc = e.target.closest('[data-cycle-pet]')
      if (cyc) {
        cyclePet(Number(cyc.getAttribute('data-cycle-pet')))
        return
      }

      const sw = e.target.closest('[data-switch-pet]')
      if (sw) {
        state.petId = sw.getAttribute('data-switch-pet')
        save()
        closeSheet()
        setMode(state.mode)
        return
      }

      const vo = e.target.closest('[data-play-vo]')
      if (vo) {
        togglePetAudio(vo.getAttribute('data-play-vo') === '1')
        return
      }

      const like = e.target.closest('[data-toggle-like]')
      if (like) {
        const i = state.liked.indexOf(state.petId)
        if (i >= 0) state.liked.splice(i, 1)
        else state.liked.push(state.petId)
        save()
        renderMoment()
        return
      }

      if (e.target.closest('[data-open-cam]')) { openCamSheet(); return }
      if (e.target.closest('[data-open-replies]')) { openRepliesSheet(); return }
      if (e.target.closest('[data-open-claim]')) { openClaimSheet(); return }
      if (e.target.closest('[data-open-group]')) { openGroupChatSheet(); return }
      if (e.target.closest('[data-open-human-sheet]')) { openHumanAccountSheet(); return }

      if (e.target.closest('[data-peek-cam]')) {
        state.peek[state.petId] = true
        save()
        renderPulse()
        toast('Unlocked 10s Live Preview')
        return
      }

      const pf = e.target.closest('[data-pick-food]')
      if (pf) {
        pickedFoodId = pf.getAttribute('data-pick-food')
        openClaimSheet()
        return
      }

      const cs = e.target.closest('[data-confirm-seat]')
      if (cs) {
        const pet = getPet(state.petId)
        const foods = pet.species === 'dog' ? DOG_FOODS : CAT_FOODS
        const chosen = foods.find((f) => f.id === pickedFoodId) || foods[0]
        const seatNo = Number(cs.getAttribute('data-confirm-seat')) || 9
        delete state.snatched[pet.id]
        state.fed = state.fed.filter((f) => f.petId !== pet.id)
        state.fed.unshift({ petId: pet.id, seatNo, foodTitle: chosen.title })
        save()
        closeSheet()
        setMode('table')
        toast(`Locked Seat #${seatNo}/10 on @${pet.handle}`)
        return
      }

      if (e.target.closest('[data-skip-month]')) {
        const pet = getPet(state.petId)
        const rec = isFed(pet.id)
        if (!rec) return
        state.fed = state.fed.filter((f) => f.petId !== pet.id)
        state.snatched[pet.id] = { seatNo: rec.seatNo }
        save()
        renderTable()
        toast(`Seat #${rec.seatNo} dropped → Snatched by Queue #1`)
        return
      }

      if (e.target.closest('[data-join-waitlist]')) {
        if (!state.waitlist.includes(state.petId)) state.waitlist.push(state.petId)
        save()
        openClaimSheet()
        renderTable()
        toast('Added to next month’s seat waitlist')
        return
      }

      if (e.target.closest('[data-demo-open10]')) {
        state.opened10[state.petId] = true
        save()
        openClaimSheet()
        renderTable()
        toast('Seat #10 opened — claim it now!')
      }
    })

    setInterval(() => {
      document.querySelectorAll('.js-clock').forEach((el) => { el.textContent = sanctuaryClock() })
    }, 1000)
  }

  bind()
  const initHash = (window.location.hash || '').replace('#', '')
  setMode(MODES.includes(initHash) ? initHash : state.mode)
})()
