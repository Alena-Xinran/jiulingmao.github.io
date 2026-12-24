/* Mewpono v43 — Real sanctuary pets, life diary kept by AI, shared by 10 equal co-parents
   1. Warm Treat Unit: 1 Salmon Spoon (1 free welcome spoon; monthly 15 / quarterly 45)
   2. Only two plans, both 1-of-10 shared seats (no one can own a pet alone): Monthly $9.90 · Quarterly $27.90 + free desk doll
   3. Sunlit real camera videos + roommate 1st-floor cam receipt + real human replies */

(function () {
  'use strict'

  // macOS HeadlessChrome enforces a 500px NSWindow minimum width even when --window-size=390,900 is passed and crops at 390px
  if (/HeadlessChrome/.test(navigator.userAgent) && window.innerWidth === 500) {
    document.documentElement.style.maxWidth = '390px'
    document.body.style.maxWidth = '390px'
  }

  const STORAGE_KEY = 'mewpono_v43_coparent'
  const API_BASE = 'https://api.mewpono.com'

  // Only two plans. Both are 1 of 10 equal shared seats — nobody can own a pet alone.
  const PLANS = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: '$9.90',
      unit: '/ month',
      spoons: 15,
      perks: ['1 of 10 co-parent seats', '15 salmon spoons each month', '10-member family chat'],
      ctaFn: (seatNo, pet) => `Join ${pet.name}’s Table · Seat #${seatNo} · $9.90/mo`,
    },
    {
      id: 'quarterly',
      name: 'Quarterly',
      price: '$27.90',
      unit: '/ 3 months',
      spoons: 45,
      gift: true,
      perks: ['Everything in Monthly', '45 salmon spoons per quarter', 'Free desk doll with your first quarter'],
      ctaFn: (seatNo, pet) => `Join ${pet.name}’s Table + Desk Doll · $27.90`,
    },
  ]

  const PETS = [
    {
      id: 'rusty',
      name: 'Rusty',
      handle: 'rusty.haven',
      daysOnCam: 68,
      location: 'Indoor Sanctuary',
      awake: true,
      camLabel: 'Sunroom Cam #02 · Awake right now',
      seatsFilled: 8,
      avatar: './demo/series/fiumi-05.jpg',
      audioUrl: './audio/meow/can_food.wav',
      audioLabel: '0:03 Purr',
      treatTitle: 'Drop a salmon spoon',
      treatSubFree: '1 free welcome treat · sends back 8s live clip',
      treatSubPaid: 'Drops 3 freeze-dried salmon cubes & films 8s clip',
      reaction: {
        ate: true,
        video: './demo/video/rusty-sunroom-lap.mp4',
        caption: '<b>Live Reaction (0:06):</b> Fresh salmon broth dropped! Rusty leaned right in and lapped every drop in the sunbeam.',
      },
      chapters: [
        {
          label: 'Day 1',
          sub: '0.7kg shy',
          video: '',
          poster: './demo/series/fiumi-06.jpg',
          caption: '<b>Day 1 (0.7 kg):</b> Rescued behind a bakery, hiding 6 feet from the dish until everyone stepped out.',
        },
        {
          label: 'Day 24',
          sub: 'Door trick',
          video: './demo/video/rusty-jump-reaction.mp4',
          poster: './demo/series/fiumi-07.jpg',
          caption: '<b>Day 24 (2.3 kg):</b> Figured out how to leap straight up and pull the pantry door lever open himself.',
        },
        {
          label: 'Day 49',
          sub: 'Toy thief',
          video: '',
          poster: './demo/series/fiumi-01.jpg',
          caption: '<b>Day 49 (3.4 kg):</b> Caught sitting proudly beside a plush monkey with its white stuffing pulled out.',
        },
        {
          label: 'Today',
          sub: '4.1kg boss',
          video: './demo/video/rusty-sunroom-lap.mp4',
          poster: './demo/series/fiumi-05.jpg',
          caption: '<b>Day 68 (Today · 4.1 kg):</b> Enjoying his afternoon salmon broth in the warm sunroom.',
        },
      ],
      momentTime: '14m ago',
      likes: 218,
      clapback: {
        mateId: 'bella',
        mateHandle: 'bella.haven',
        mateAvatar: './demo/series/bella-07.jpg',
        stamp: 'CAM 02',
        proofImg: './demo/series/fiumi-01.jpg',
        text: 'Acting innocent? The plush monkey’s stuffing is literally hanging out right in front of you.',
      },
      humanReplies: [
        { user: 'sarah_ny', text: 'Not Bella pulling the Sofa Cam security footage on him' },
        { user: 'jake_denver', text: 'From 0.7kg on Day 1 to opening doors on Day 24—best glow-up ever.' },
      ],
      groupMessages: [
        { who: '@sarah_ny · Seat #1', text: 'Just sent Rusty an afternoon salmon spoon from Brooklyn!' },
        { who: 'Caretaker Lin', text: 'Switched his sunroom dish to the wide ceramic saucer the table voted for.' },
      ],
    },
    {
      id: 'bella',
      name: 'Bella',
      handle: 'bella.haven',
      daysOnCam: 84,
      location: 'Indoor Sanctuary',
      awake: false,
      camLabel: 'Perch Cam #01 · Curled up napping',
      seatsFilled: 9,
      avatar: './demo/series/bella-07.jpg',
      audioUrl: './audio/meow/sleep_purr.wav',
      audioLabel: '0:04 Purr',
      treatTitle: 'Ring gentle treat bell',
      treatSubFree: 'Unscripted cam · free spoon stays saved if she sleeps',
      treatSubPaid: 'Rings soft chime · no spoon deducted if she keeps sleeping',
      reaction: {
        ate: false,
        video: './demo/video/tabby-sleepy-ignore.mp4',
        caption: '<b>Live Reaction (0:06):</b> Bella gave two slow sleepy blinks and stayed put — <b>your spoon was kept!</b>',
      },
      chapters: [
        {
          label: 'Day 1',
          sub: 'Quiet intake',
          video: '',
          poster: './demo/series/bella-01.jpg',
          caption: '<b>Day 1:</b> Tucked quietly behind the warm wooden shelf during her first sanctuary evening.',
        },
        {
          label: 'Day 36',
          sub: 'Top perch',
          video: '',
          poster: './demo/series/bella-03.jpg',
          caption: '<b>Day 36:</b> Claimed the top paw-print cat tree platform and gently bapped challengers down.',
        },
        {
          label: 'Day 65',
          sub: 'Winter coat',
          video: '',
          poster: './demo/series/bella-06.jpg',
          caption: '<b>Day 65:</b> Full fluffy chest ruff grown in, stretching out in the morning sunbeam.',
        },
        {
          label: 'Today',
          sub: 'Slow blinks',
          video: './demo/video/tabby-sleepy-ignore.mp4',
          poster: './demo/series/bella-07.jpg',
          caption: '<b>Day 84 (Today):</b> Resting on her favorite perch giving slow green-eyed blinks at the lens.',
        },
      ],
      momentTime: '28m ago',
      likes: 342,
      clapback: {
        mateId: 'ellie',
        mateHandle: 'ellie.haven',
        mateAvatar: './demo/series/ellie-04.jpg',
        stamp: 'CAM 01',
        proofImg: './demo/series/bella-03.jpg',
        text: '“Sweet big sister”? You bapped the grey newcomer right off the top cat-tree perch.',
      },
      humanReplies: [
        { user: 'elena_uk', text: 'Love that it keeps your spoon when she’s too sleepy to get up—so honest.' },
      ],
      groupMessages: [
        { who: '@elena_uk · Seat #3', text: 'Her winter coat looks so soft on Perch Cam today.' },
      ],
    },
    {
      id: 'ellie',
      name: 'Ellie',
      handle: 'ellie.haven',
      daysOnCam: 54,
      location: 'Indoor Sanctuary',
      awake: true,
      camLabel: 'Quilt Cam #03 · Cuddling with Cola',
      seatsFilled: 7,
      avatar: './demo/series/ellie-04.jpg',
      audioUrl: './audio/meow/love_you.wav',
      audioLabel: '0:02 Chirp',
      treatTitle: 'Drop a salmon spoon',
      treatSubFree: '1 free welcome treat · sends back 8s live clip',
      treatSubPaid: 'Drops 3 freeze-dried salmon cubes for Ellie & Cola',
      reaction: {
        ate: true,
        video: './demo/video/cat-eat-treat.mp4',
        caption: '<b>Live Reaction (0:07):</b> 3 salmon cubes dropped on the wooden board — trotted right up and finished every bite!',
      },
      chapters: [
        {
          label: 'Day 1',
          sub: 'First cushion',
          video: '',
          poster: './demo/series/ellie-01.jpg',
          caption: '<b>Day 1:</b> Curled onto the soft sanctuary cushion within ten minutes of arriving.',
        },
        {
          label: 'Day 19',
          sub: 'Toy mouse',
          video: '',
          poster: './demo/series/ellie-02.jpg',
          caption: '<b>Day 19:</b> Started carrying her plush mouse onto every warm seat in the room.',
        },
        {
          label: 'Day 37',
          sub: 'Chair thief',
          video: '',
          poster: './demo/series/ellie-05.jpg',
          caption: '<b>Day 37:</b> Took over Caretaker Lin’s blue swivel chair four seconds after she stood up.',
        },
        {
          label: 'Today',
          sub: 'Best friends',
          video: './demo/video/two-cats-hug.mp4',
          poster: './demo/series/ellie-04.jpg',
          caption: '<b>Day 54 (Today):</b> Wrapped both front paws around roommate @cola for an afternoon cuddle.',
        },
      ],
      momentTime: '9m ago',
      likes: 289,
      clapback: {
        mateId: 'rusty',
        mateHandle: 'rusty.haven',
        mateAvatar: './demo/series/fiumi-05.jpg',
        stamp: 'DESK CAM',
        proofImg: './demo/series/ellie-05.jpg',
        text: '“Just warming Lin’s blue chair for a minute”? Two hours later you were sprawled sideways across it.',
      },
      humanReplies: [
        { user: 'oliver_berlin', text: 'Ellie hugging Cola on Today’s cam just melted my entire week.' },
      ],
      groupMessages: [
        { who: '@oliver_berlin · Seat #2', text: 'Best roommate duo in the whole sanctuary!' },
      ],
    },
    {
      id: 'biscuit',
      name: 'Biscuit',
      handle: 'biscuit.yard',
      daysOnCam: 64,
      location: 'Sanctuary Courtyard',
      awake: false,
      camLabel: 'Blanket Cam #04 · Deep afternoon nap',
      seatsFilled: 7,
      avatar: './demo/real-dog-golden-1.jpg',
      audioUrl: '',
      audioLabel: 'Room Mic',
      treatTitle: 'Queue wake-up biscuit',
      treatSubFree: 'Deep asleep · free spoon stays saved while he snores',
      treatSubPaid: 'Queues 1 crunchy salmon biscuit for wake-up',
      reaction: {
        ate: false,
        video: './demo/video/dog-snoring-nap.mp4',
        caption: '<b>Live Reaction (0:06):</b> Sound asleep snoring on his white blanket — <b>free spoon saved!</b>',
      },
      chapters: [
        {
          label: 'Day 1',
          sub: 'Gentle giant',
          video: '',
          poster: './demo/real-dog-golden-1.jpg',
          caption: '<b>Day 1:</b> Trotted into the sunny courtyard and greeted every cat through the glass door.',
        },
        {
          label: 'Day 29',
          sub: 'Slinky nap',
          video: '',
          poster: './demo/real-dog-golden-2.jpg',
          caption: '<b>Day 29:</b> Slept peacefully with a rainbow toy coil balanced right on his forehead.',
        },
        {
          label: 'Day 48',
          sub: 'Ear bow',
          video: '',
          poster: './demo/real-dog-golden-1.jpg',
          caption: '<b>Day 48:</b> Wore his little pink gingham bow proudly on afternoon patrol.',
        },
        {
          label: 'Today',
          sub: 'Snoring',
          video: './demo/video/dog-snoring-nap.mp4',
          poster: './demo/real-dog-golden-2.jpg',
          caption: '<b>Day 64 (Today):</b> Snoring deeply after morning fetch in the courtyard.',
        },
      ],
      momentTime: '19m ago',
      likes: 274,
      clapback: {
        mateId: 'rusty',
        mateHandle: 'rusty.haven',
        mateAvatar: './demo/series/fiumi-05.jpg',
        stamp: 'NAP CAM',
        proofImg: './demo/real-dog-golden-2.jpg',
        text: '“Courtyard security chief”? Someone stacked a rainbow coil on your head while you snoozed.',
      },
      humanReplies: [
        { user: 'marcus_to', text: 'Fiercest guard dog in history right there.' },
      ],
      groupMessages: [],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          petId: s.petId || 'rusty',
          dayIdx: typeof s.dayIdx === 'number' ? s.dayIdx : 3,
          freeAvailable: typeof s.freeAvailable === 'boolean' ? s.freeAvailable : true,
          spoons: typeof s.spoons === 'number' ? s.spoons : 0,
          selectedPlanId: PLANS.some((p) => p.id === s.selectedPlanId) ? s.selectedPlanId : 'quarterly',
          memberByPet: s.memberByPet && typeof s.memberByPet === 'object' ? s.memberByPet : {},
          reactedByPet: s.reactedByPet && typeof s.reactedByPet === 'object' ? s.reactedByPet : {},
          liked: Array.isArray(s.liked) ? s.liked : [],
          repliesByPet: s.repliesByPet && typeof s.repliesByPet === 'object' ? s.repliesByPet : {},
          groupByPet: s.groupByPet && typeof s.groupByPet === 'object' ? s.groupByPet : {},
          stripeCustomerId: typeof s.stripeCustomerId === 'string' ? s.stripeCustomerId : '',
          creditedSessions: Array.isArray(s.creditedSessions) ? s.creditedSessions : [],
        }
      }
    } catch (_) {}
    return {
      petId: 'rusty',
      dayIdx: 3,
      freeAvailable: true,
      spoons: 0,
      selectedPlanId: 'quarterly',
      memberByPet: {},
      reactedByPet: {},
      liked: [],
      repliesByPet: {},
      groupByPet: {},
      stripeCustomerId: '',
      creditedSessions: [],
    }
  }

  let state = loadState()
  let activeAudio = null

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
    return PETS.find((p) => p.id === id) || PETS[0]
  }

  function toast(msg) {
    const el = document.getElementById('mpToast')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toast._t)
    toast._t = setTimeout(() => el.classList.add('hidden'), 2500)
  }

  // Gentle ceramic dish clink (soft & warm)
  function playGentleDishTone() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(740, now)
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.09)
      g.gain.setValueAtTime(0.001, now)
      g.gain.exponentialRampToValueAtTime(0.08, now + 0.015)
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.24)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.25)
    } catch (_) {}
  }

  function stopAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0 } catch (_) {}
      activeAudio = null
    }
    document.querySelectorAll('.mp-sound-pill.playing').forEach((b) => b.classList.remove('playing'))
  }

  function togglePetSound(pet) {
    const btn = document.getElementById('soundBtn')
    if (activeAudio) {
      stopAudio()
      return
    }
    if (btn) btn.classList.add('playing')
    if (pet.audioUrl) {
      try {
        const a = new Audio(pet.audioUrl)
        a.volume = 0.85
        activeAudio = a
        a.onended = stopAudio
        a.play().catch(() => {
          stopAudio()
          toast('Tap again to hear sanctuary mic')
        })
      } catch (_) {
        stopAudio()
      }
    } else {
      playGentleDishTone()
      setTimeout(stopAudio, 600)
    }
  }

  // ── 1. RENDER TOP PET PILLS ──
  function renderPetsNav() {
    const cur = getPet(state.petId)
    document.getElementById('petsNav').innerHTML = PETS.map((p) => `
      <button type="button" class="mp-pet-pill ${p.id === cur.id ? 'active' : ''}" data-pick-pet="${esc(p.id)}">
        <span class="mp-dot ${p.awake ? '' : 'sleep'}"></span>
        <span>${esc(p.name)}</span>
      </button>
    `).join('')
  }

  // ── 2. RENDER WARM MAIN COLUMN (0 Price Cards on Feed!) ──
  function renderMain() {
    const pet = getPet(state.petId)
    const idx = Math.max(0, Math.min(3, state.dayIdx))
    const chap = pet.chapters[idx]
    const reacted = idx === 3 && state.reactedByPet[pet.id]
    const videoSrc = reacted ? pet.reaction.video : chap.video
    const captionHtml = reacted ? pet.reaction.caption : chap.caption

    const isMember = !!state.memberByPet[pet.id]
    const coParents = Math.min(10, pet.seatsFilled + (isMember ? 1 : 0))
    const isLiked = state.liked.includes(pet.id)
    const likeCount = pet.likes + (isLiked ? 1 : 0)
    const replies = pet.humanReplies.concat(state.repliesByPet[pet.id] || [])

    // Warm Treat Spoon Bar copy
    let btnLabel = 'Send Free'
    let subCopy = pet.treatSubFree
    let btnClass = 'mp-treat-btn'

    if (!state.freeAvailable) {
      if (state.spoons > 0) {
        btnLabel = `Send 1 Spoon (${state.spoons})`
        subCopy = pet.treatSubPaid
      } else {
        btnLabel = isMember ? 'More Treats →' : 'Join Table →'
        subCopy = 'Welcome treat used · get monthly spoons & co-parent chat'
        btnClass = 'mp-treat-btn subtle'
      }
    }

    document.getElementById('mpMain').innerHTML = `
      <div class="mp-story-head">
        <h1 class="mp-pet-title">${esc(pet.name)} · ${pet.daysOnCam} days on cam</h1>
        <span class="mp-sanctuary-tag">${esc(pet.location)}</span>
      </div>
      <p class="mp-diary-line">Real sanctuary ${pet.id === 'biscuit' ? 'dog' : 'cat'}. AI keeps ${esc(pet.name)}’s diary from the camera, so you never miss a day.</p>

      <!-- 4-Step Growth Timeline -->
      <div class="mp-timeline" role="tablist" aria-label="Growth Timeline">
        ${pet.chapters.map((c, i) => `
          <button type="button" class="mp-step ${i === idx ? 'active' : ''}" data-pick-day="${i}">
            <strong>${esc(c.label)}</strong>
            <span>${esc(c.sub)}</span>
          </button>
        `).join('')}
      </div>

      <!-- Warm Rounded Video Stage -->
      <div class="mp-video-frame">
        <div class="mp-hud-row">
          <div class="mp-cam-pill">
            <span class="mp-live-pulse ${pet.awake ? '' : 'sleep'}"></span>
            <span>${esc(idx === 3 ? pet.camLabel : `${pet.name} · ${chap.label} archive`)}</span>
          </div>
          <button type="button" class="mp-sound-pill" id="soundBtn" data-toggle-sound="1">
            <span>🔊 ${esc(pet.audioLabel)}</span>
          </button>
        </div>

        ${videoSrc
          ? `<video class="mp-media-el" src="${esc(videoSrc)}" poster="${esc(chap.poster)}" autoplay loop muted playsinline webkit-playsinline></video>`
          : `<img class="mp-media-el" src="${esc(chap.poster)}" alt="${esc(pet.name)}" />`
        }

        <div class="mp-caption-overlay ${reacted ? 'reacted' : ''}">
          ${captionHtml}
        </div>
      </div>

      <!-- Warm Salmon Spoon Bar -->
      <div class="mp-treat-bar">
        <div class="mp-treat-info">
          <div class="mp-spoon-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6.5 12c3.5-4 8.5-4.5 12.5-1.5-4 3-9 2.5-12.5-1.5Z"/>
              <path d="M6.5 12 3 9.5v5L6.5 12Z"/>
              <circle cx="15.5" cy="11.2" r="0.8" fill="currentColor"/>
            </svg>
          </div>
          <div class="mp-treat-text">
            <h2>${esc(pet.treatTitle)}</h2>
            <p>${esc(subCopy)}</p>
          </div>
        </div>
        <button type="button" class="${btnClass}" data-send-spoon="1">${esc(btnLabel)}</button>
      </div>

      <!-- Roommate 1st-Floor Cam Receipt + Human Replies -->
      <section class="mp-social-card" aria-label="Sanctuary Community">
        <div class="mp-social-label">
          <span>Latest bowl moment · ${esc(pet.momentTime)}</span>
          <button type="button" class="mp-like-btn ${isLiked ? 'liked' : ''}" data-toggle-like="1">
            <span>${isLiked ? '♥' : '♡'}</span>
            <span>${likeCount}</span>
          </button>
        </div>

        <div class="mp-clapback">
          <button type="button" class="mp-cam-thumb-btn" data-open-proof="1" title="View full camera snapshot">
            <img src="${esc(pet.clapback.proofImg)}" alt="Cam snapshot" loading="lazy" />
            <span>${esc(pet.clapback.stamp)}</span>
          </button>
          <div class="mp-clap-copy">
            <button type="button" class="mp-clap-author" data-switch-mate="${esc(pet.clapback.mateId)}">
              <img src="${esc(pet.clapback.mateAvatar)}" alt="" />
              <span>@${esc(pet.clapback.mateHandle)}</span>
            </button>
            <div>${esc(pet.clapback.text)}</div>
          </div>
        </div>

        <div class="mp-human-replies">
          ${replies.slice(-3).map((r) => `
            <div class="mp-human-line"><b>@${esc(r.user)}:</b>${esc(r.text)}</div>
          `).join('')}
        </div>

        <form class="mp-comment-form" id="replyForm">
          <input type="text" name="comment" placeholder="Write a comment for ${esc(pet.name)}..." autocomplete="off" />
          <button type="submit">Post</button>
        </form>
      </section>

      <!-- Subtle Care Table Footer Trigger -->
      <button type="button" class="mp-seat-footer" data-open-table="1">
        <span class="mp-seat-left">
          <span class="mp-seat-dots" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < coParents ? 'on' : ''}"></i>`).join('')}</span>
          ${esc(pet.name)}’s Table of 10 · <b>${coParents}/10 co-parents</b>
        </span>
        <span class="mp-seat-link">${isMember ? 'Open Group Chat →' : 'Join Table →'}</span>
      </button>
    `

    const form = document.getElementById('replyForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        const val = (form.comment.value || '').trim()
        if (!val) return
        if (!state.repliesByPet[pet.id]) state.repliesByPet[pet.id] = []
        state.repliesByPet[pet.id].push({ user: 'you', text: val })
        save()
        renderMain()
      }
    }
  }

  // ── 3. TRIGGER SALMON SPOON (OR OPEN DRAWER WHEN USED) ──
  function handleSendSpoon() {
    const pet = getPet(state.petId)
    const hasAllowance = state.freeAvailable || state.spoons > 0

    if (!hasAllowance) {
      openPlansDrawer()
      return
    }

    playGentleDishTone()
    state.dayIdx = 3
    state.reactedByPet[pet.id] = true

    if (pet.reaction.ate) {
      if (state.freeAvailable) {
        state.freeAvailable = false
      } else {
        state.spoons = Math.max(0, state.spoons - 1)
      }
      if (pet.audioUrl) togglePetSound(pet)
      toast(`Sent 1 salmon spoon to ${pet.name}!`)
    } else {
      // Sleeping pet: honest cam shows sleepy blink and does NOT deduct the spoon!
      toast(`${pet.name} stayed asleep — your spoon was saved!`)
    }

    save()
    renderMain()
  }

  // ── 4. BOTTOM SHEET DRAWERS (Care Table Plans / 10-Member Chat / Cam Photo) ──
  function showDrawer(html) {
    document.getElementById('drawerContent').innerHTML = html
    document.getElementById('drawerBackdrop').classList.remove('hidden')
  }

  function closeDrawer() {
    document.getElementById('drawerBackdrop').classList.add('hidden')
  }

  function openPlansDrawer() {
    const pet = getPet(state.petId)
    const seatsLeft = Math.max(1, 10 - pet.seatsFilled)
    const seatNo = Math.min(10, pet.seatsFilled + 1)
    const activePlan = PLANS.find((p) => p.id === state.selectedPlanId) || PLANS[1]

    showDrawer(`
      <div class="mp-drawer-top">
        <h3>Join ${esc(pet.name)}’s Table of 10</h3>
        <button type="button" class="mp-close-btn" data-close-drawer="1" aria-label="Close">✕</button>
      </div>
      <p class="mp-drawer-sub">
        Every pet is shared by 10 equal co-parents — nobody owns a pet alone. ${seatsLeft} ${seatsLeft === 1 ? 'seat' : 'seats'} left for ${esc(pet.name)}.
      </p>

      <div class="mp-plan-pair">
        ${PLANS.map((plan) => {
          const isSel = plan.id === activePlan.id
          return `
            <button type="button" class="mp-plan ${isSel ? 'selected' : ''}" data-select-plan="${esc(plan.id)}">
              ${plan.gift ? '<span class="mp-plan-flag">+ Desk doll · 1st quarter</span>' : ''}
              <span class="mp-plan-name">${esc(plan.name)}</span>
              <span class="mp-plan-price"><b>${esc(plan.price)}</b> <small>${esc(plan.unit)}</small></span>
              <span class="mp-plan-perks">
                ${plan.perks.map((pk) => `<span>${esc(pk)}</span>`).join('')}
              </span>
            </button>
          `
        }).join('')}
      </div>

      ${activePlan.gift ? `
        <div class="mp-doll-card">
          <img src="${esc(pet.avatar)}" alt="${esc(pet.name)}" />
          <div>
            <b>${esc(pet.name)} desk doll · free with your first quarter</b>
            <span>A small plush of ${esc(pet.name)} with your co-parent seat card. Ships worldwide after Day 7, with tracking. One doll per seat; renews at $27.90 every 3 months without a new doll.</span>
          </div>
        </div>
      ` : ''}

      <button type="button" class="mp-checkout-btn" data-confirm-plan="${esc(activePlan.id)}">
        ${esc(activePlan.ctaFn(seatNo, pet))}
      </button>

      <div class="mp-trust-line">
        Base meals are guaranteed daily · Cancel in 1 tap anytime · 7-day first-time refund<br />
        <a href="./terms/">Terms</a> · <a href="./privacy/">Privacy</a> · <a href="./refund/">Refund Policy</a> · Stripe test mode
      </div>
    `)
  }

  function openGroupChatDrawer() {
    const pet = getPet(state.petId)
    const msgs = (pet.groupMessages || []).concat(state.groupByPet[pet.id] || [])
    showDrawer(`
      <div class="mp-drawer-top">
        <h3>${esc(pet.name)}’s Table of 10 Chat</h3>
        <button type="button" class="mp-close-btn" data-close-drawer="1" aria-label="Close">✕</button>
      </div>
      <p class="mp-drawer-sub">
        Co-parent Seat #${Math.min(10, pet.seatsFilled + 1)} active · ${state.spoons} salmon spoons available
      </p>
      <div style="display:flex;flex-direction:column;gap:7px;max-height:220px;overflow-y:auto;margin-bottom:10px">
        ${msgs.map((m) => `
          <div style="background:var(--soft);padding:8px 10px;border-radius:11px;font-size:12px;line-height:1.4">
            <b>${esc(m.who)}:</b> ${esc(m.text)}
          </div>
        `).join('')}
      </div>
      <form class="mp-comment-form" id="groupChatForm">
        <input type="text" name="gmsg" placeholder="Message ${esc(pet.name)}’s co-parents..." autocomplete="off" />
        <button type="submit">Send</button>
      </form>
      <button type="button" class="mp-checkout-btn" style="margin-top:10px;background:var(--muted);color:var(--ink)" data-switch-plans="1">
        Add More Salmon Spoons
      </button>
      ${state.stripeCustomerId ? `
        <button type="button" class="mp-checkout-btn" style="margin-top:8px;background:transparent;color:var(--ink-2);border:1px solid var(--line)" data-open-portal="1">
          Manage Billing · 1-Tap Cancel (Stripe Portal)
        </button>
      ` : ''}
    `)

    const gf = document.getElementById('groupChatForm')
    if (gf) {
      gf.onsubmit = (e) => {
        e.preventDefault()
        const v = (gf.gmsg.value || '').trim()
        if (!v) return
        if (!state.groupByPet[pet.id]) state.groupByPet[pet.id] = []
        state.groupByPet[pet.id].push({ who: '@you · Co-Parent', text: v })
        save()
        openGroupChatDrawer()
      }
    }
  }

  function openProofDrawer() {
    const pet = getPet(state.petId)
    showDrawer(`
      <div class="mp-drawer-top">
        <h3>Snapshot by @${esc(pet.clapback.mateHandle)}</h3>
        <button type="button" class="mp-close-btn" data-close-drawer="1" aria-label="Close">✕</button>
      </div>
      <p class="mp-drawer-sub">${esc(pet.clapback.text)}</p>
      <div style="border-radius:14px;overflow:hidden;background:#1c1815">
        <img src="${esc(pet.clapback.proofImg)}" alt="Sanctuary camera snapshot" style="width:100%;height:auto;display:block" />
      </div>
    `)
  }

  function pageBaseUrl() {
    return window.location.origin + window.location.pathname
  }

  async function startStripeCheckout(plan, pet, btnEl) {
    const origText = btnEl ? btnEl.textContent : ''
    if (btnEl) {
      btnEl.disabled = true
      btnEl.textContent = 'Opening Stripe Checkout...'
    }
    try {
      const base = pageBaseUrl()
      const res = await fetch(`${API_BASE}/api/v1/stripe/checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan_id: plan.id,
          pet_id: pet.id,
          success_url: `${base}?checkout=success&plan=${encodeURIComponent(plan.id)}&pet=${encodeURIComponent(pet.id)}&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${base}?checkout=canceled&plan=${encodeURIComponent(plan.id)}&pet=${encodeURIComponent(pet.id)}`,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.url) {
        throw new Error(data.detail || `Checkout error (${res.status})`)
      }
      window.location.href = data.url
    } catch (err) {
      if (btnEl) {
        btnEl.disabled = false
        btnEl.textContent = origText
      }
      toast(err && err.message ? err.message : 'Unable to reach Stripe Checkout — please retry')
    }
  }

  async function openBillingPortal(btnEl) {
    if (!state.stripeCustomerId) {
      toast('Complete a test checkout first to open your Stripe Billing Portal')
      return
    }
    const origText = btnEl ? btnEl.textContent : ''
    if (btnEl) {
      btnEl.disabled = true
      btnEl.textContent = 'Opening Billing Portal...'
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
      if (!res.ok || !data.url) {
        throw new Error(data.detail || `Portal error (${res.status})`)
      }
      window.location.href = data.url
    } catch (err) {
      if (btnEl) {
        btnEl.disabled = false
        btnEl.textContent = origText
      }
      toast(err && err.message ? err.message : 'Unable to open Stripe Billing Portal')
    }
  }

  async function handleCheckoutReturn() {
    const params = new URLSearchParams(window.location.search)
    const status = params.get('checkout')
    if (!status) return

    const sessionId = params.get('session_id') || ''
    const fallbackPet = params.get('pet') || state.petId
    const cleanUrl = window.location.pathname + (window.location.hash || '')
    try { window.history.replaceState({}, document.title, cleanUrl) } catch (_) {}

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
          const pet = getPet(data.pet_id || fallbackPet)
          state.petId = pet.id
          if (data.customer_id) state.stripeCustomerId = data.customer_id
          if (!state.creditedSessions.includes(sessionId)) {
            state.creditedSessions.push(sessionId)
            state.freeAvailable = false
            state.spoons += Number(data.spoons) || 15
            if (data.plan_id) {
              state.memberByPet[pet.id] = data.plan_id
            }
          }
          save()
          renderAll()
          playGentleDishTone()
          toast(`Stripe Test confirmed! Added ${data.spoons || 15} salmon spoons for ${pet.name}.`)
          if (data.plan_id) openGroupChatDrawer()
        }
      } catch (_) {
        toast('Returned from Stripe Test Checkout')
      }
    }
  }

  function renderAll() {
    renderPetsNav()
    renderMain()
  }

  function bind() {
    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    document.getElementById('resetDemoBtn').onclick = () => {
      localStorage.removeItem(STORAGE_KEY)
      state = loadState()
      stopAudio()
      closeDrawer()
      renderAll()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      toast('Welcome free salmon spoon restored')
    }

    document.getElementById('drawerBackdrop').onclick = (e) => {
      if (e.target.id === 'drawerBackdrop') closeDrawer()
    }

    document.addEventListener('click', (e) => {
      const pp = e.target.closest('[data-pick-pet]')
      if (pp) {
        stopAudio()
        state.petId = pp.getAttribute('data-pick-pet')
        state.dayIdx = 3
        save()
        renderAll()
        return
      }

      const sw = e.target.closest('[data-switch-mate]')
      if (sw) {
        const targetId = sw.getAttribute('data-switch-mate')
        if (PETS.some((p) => p.id === targetId)) {
          stopAudio()
          state.petId = targetId
          state.dayIdx = 3
          save()
          renderAll()
        }
        return
      }

      const pd = e.target.closest('[data-pick-day]')
      if (pd) {
        stopAudio()
        state.dayIdx = Number(pd.getAttribute('data-pick-day')) || 0
        save()
        renderMain()
        return
      }

      if (e.target.closest('[data-toggle-sound]')) {
        togglePetSound(getPet(state.petId))
        return
      }

      if (e.target.closest('[data-send-spoon]')) {
        handleSendSpoon()
        return
      }

      if (e.target.closest('[data-toggle-like]')) {
        const i = state.liked.indexOf(state.petId)
        if (i >= 0) state.liked.splice(i, 1)
        else state.liked.push(state.petId)
        save()
        renderMain()
        return
      }

      if (e.target.closest('[data-open-proof]')) {
        openProofDrawer()
        return
      }

      if (e.target.closest('[data-open-table]')) {
        if (state.memberByPet[state.petId]) openGroupChatDrawer()
        else openPlansDrawer()
        return
      }

      if (e.target.closest('[data-switch-plans]')) {
        openPlansDrawer()
        return
      }

      if (e.target.closest('[data-close-drawer]')) {
        closeDrawer()
        return
      }

      const sp = e.target.closest('[data-select-plan]')
      if (sp) {
        state.selectedPlanId = sp.getAttribute('data-select-plan')
        save()
        openPlansDrawer()
        return
      }

      const op = e.target.closest('[data-open-portal]')
      if (op) {
        openBillingPortal(op)
        return
      }

      const cp = e.target.closest('[data-confirm-plan]')
      if (cp) {
        const plan = PLANS.find((p) => p.id === cp.getAttribute('data-confirm-plan')) || PLANS[1]
        const pet = getPet(state.petId)
        startStripeCheckout(plan, pet, cp)
      }
    })
  }

  bind()
  renderAll()
  handleCheckoutReturn()
})()
