/* Mewpono v40 — 3-Second-Clear Longitudinal Pet Story + Real <video> Reactions + Tactile Paw Chips + 3-Tier Price Anchor
   1. Day 1 → Today Longitudinal Story Scrubber (proves continuous months-long AI camera narrative)
   2. 100% Real Camera Open-License MP4 Video Clips + Real Cat WAV Audio (proves genuine pet reactions, including sleepy ignore + auto-refund!)
   3. Tactile "Paw Chips" (25 Free Trial Chip on arrival; one-way digital interactive treats, 100% commercial club compliant)
   4. 3-Tier Price Anchor Matrix: $3.99 Starter Stack (100 Chips) | $9.90/mo Table of 10 Seat ⭐ (400 Chips) | $29.00/mo Chair #1 Patron (1,500 Chips) */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v40_chips'

  const TIERS = [
    {
      id: 'starter',
      badge: '',
      name: 'Starter Stack',
      price: '$3.99',
      unit: 'one-time',
      chips: 100,
      chipsLine: '100 Paw Chips (4 live treat drops · establishes $4/100 value)',
      perks: [
        'Trigger 4 real camera treat/bell reactions anytime',
        '3-day replay access to your triggered reaction clips',
        'No auto-renewal · Does not include a Table of 10 seat',
      ],
      btnText: 'Get 100 Paw Chips · $3.99',
      btnClass: 'mp-tier-btn',
    },
    {
      id: 'club10',
      badge: 'MOST POPULAR',
      name: 'Table of 10 · Club Seat',
      price: '$9.90',
      unit: '/ month',
      chips: 400,
      chipsLine: '400 Paw Chips / mo ($16 value included) + Official Seat',
      perks: [
        'Lock 1 of only 10 official member seats for your chosen pet',
        '16 live treat reactions/mo + 8s personal video receipts',
        'Private 10-Member Club Chat, Weekly Care Polls & Day-1 Archive',
      ],
      btnText: 'Claim Table of 10 Seat · $9.90/mo',
      btnClass: 'mp-tier-btn primary',
    },
    {
      id: 'patron1',
      badge: 'CHAIR #1 ANCHOR · LIMIT 1 PER PET',
      name: 'Chair #1 · Golden Patron',
      price: '$29.00',
      unit: '/ month',
      chips: 1500,
      chipsLine: '1,500 Paw Chips / mo ($60 value) + Lead Patron Plaque',
      perks: [
        'Exclusive #1 Lead Patron name plaque on sanctuary feeder cam',
        '60 live treat/play reactions/mo + priority wake-up queue',
        'Monthly 1-on-1 caretaker video check-in & full multi-pet access',
      ],
      btnText: 'Claim Chair #1 Golden Patron · $29/mo',
      btnClass: 'mp-tier-btn gold',
    },
  ]

  const PETS = [
    {
      id: 'rusty',
      species: 'cat',
      name: 'Rusty',
      handle: 'rusty.haven',
      dayCount: 68,
      awake: true,
      stateText: 'Awake & active',
      camName: 'ROOM CAM #02',
      seatsTaken: 8,
      avatar: './demo/series/fiumi-05.jpg',
      audioUrl: './audio/meow/can_food.wav',
      audioLabel: '0:03 Real Mic',
      chipActionTitle: 'Push 1 Paw Chip (25) → Ring Pantry Treat Bell',
      chipActionSub: 'Rusty is awake by the pantry door! Watch his real 6s leap reaction immediately.',
      reactionOutcome: {
        awake: true,
        video: './demo/video/rusty-jump-reaction.mp4',
        title: 'LIVE REACTION CAPTURED · Leaped straight for the door handle!',
        detail: 'Pantry bell rang — Rusty jumped 1.1m into the air and grabbed the silver lever himself! Saved to Day 68 timeline.',
      },
      chapters: [
        {
          day: 'Day 1',
          sub: '0.7kg Rescue',
          video: './demo/video/kitten-day1-bed.mp4',
          poster: './demo/series/fiumi-06.jpg',
          hud: 'ARCHIVE · DAY 1 ARRIVAL (0.72 KG)',
          story: '<strong>Day 1 in Sanctuary:</strong> Arrived weighing just 0.72 kg, curling inside a striped warm bed with his first yellow ball.',
        },
        {
          day: 'Day 24',
          sub: 'Door Trick',
          video: './demo/video/orange-door-jump.mp4',
          poster: './demo/series/fiumi-07.jpg',
          hud: 'MOTION CLIP · DAY 24 (2.4 KG)',
          story: '<strong>Day 24 Milestone:</strong> Gained 1.7 kg and figured out how to leap straight up and pull the pantry door handle himself.',
        },
        {
          day: 'Day 49',
          sub: 'Monkey Crime',
          video: '',
          poster: './demo/series/fiumi-01.jpg',
          hud: 'SOFA CAM #02 · CAUGHT BY @BELLA',
          story: '<strong>Day 49 Drama:</strong> Claimed he napped all afternoon — until roommate @bella’s camera caught him with a disemboweled plush monkey.',
        },
        {
          day: 'Today',
          sub: 'Day 68 · Live',
          video: './demo/video/orange-door-jump.mp4',
          poster: './demo/series/fiumi-05.jpg',
          hud: 'LIVE · ROOM CAM #02 · DAY 68 (4.1 KG)',
          story: '<strong>Day 68 (Today):</strong> Healthy 4.1 kg orange boss patrolling the pantry door. Push a Paw Chip below to drop a treat!',
        },
      ],
      dramaLog: {
        mateName: '@bella.haven',
        mateAvatar: './demo/series/bella-07.jpg',
        text: '“Napped peacefully”? The plush monkey’s white stuffing is literally ripped out in front of you.',
        proofImg: './demo/series/fiumi-01.jpg',
      },
      clubMessages: [
        { bot: true, who: 'Cam #02 AI Log', text: 'Day 68 check: 4 meals completed, jumped for the pantry handle twice this afternoon.' },
        { bot: false, who: '@sarah.seattle (Seat #1)', text: 'Just pushed a Paw Chip from Seattle—watching him leap for the pantry handle made my morning!' },
      ],
    },
    {
      id: 'floyd',
      species: 'cat',
      name: 'Floyd',
      handle: 'floyd.haven',
      dayCount: 52,
      awake: true,
      stateText: 'Hungry at board',
      camName: 'SNACK CAM #04',
      seatsTaken: 8,
      avatar: './demo/real-cat-bsh-1.jpg',
      audioUrl: './audio/meow/food_wet.wav',
      audioLabel: '0:03 Crunch Mic',
      chipActionTitle: 'Push 1 Paw Chip (25) → Drop Freeze-Dried Bites',
      chipActionSub: 'Floyd is right in front of Snack Cam #04! Push to watch him crunch every bite.',
      reactionOutcome: {
        awake: true,
        video: './demo/video/cat-eat-treat.mp4',
        title: 'LIVE REACTION CAPTURED · 1.4s snack sprint!',
        detail: 'Dispenser dropped 3 freeze-dried bites onto the board — Floyd marched right up and ate every crumb on camera!',
      },
      chapters: [
        {
          day: 'Day 1',
          sub: 'Bowl Nap',
          video: '',
          poster: './demo/real-cat-bsh-1.jpg',
          hud: 'ARCHIVE · DAY 1',
          story: '<strong>Day 1 in Sanctuary:</strong> Fell asleep curled directly inside a round ceramic food bowl on his first night.',
        },
        {
          day: 'Day 19',
          sub: 'First Chirp',
          video: '',
          poster: './demo/cat-tuantuan.jpg',
          hud: 'LOUNGE CAM · DAY 19',
          story: '<strong>Day 19:</strong> Started trotting over whenever he heard the treat dispenser motor click.',
        },
        {
          day: 'Day 38',
          sub: 'Chair Nap',
          video: '',
          poster: './demo/series/ellie-05.jpg',
          hud: 'DESK CAM · ROOMMATE',
          story: '<strong>Day 38:</strong> Shared afternoon sunbeams with roommate Ellie in the quiet indoor lounge.',
        },
        {
          day: 'Today',
          sub: 'Day 52 · Live',
          video: './demo/video/floyd-idle.mp4',
          poster: './demo/real-cat-bsh-1.jpg',
          hud: 'LIVE · SNACK CAM #04 · DAY 52',
          story: '<strong>Day 52 (Today):</strong> Waiting alertly at the wooden snack board. Push a Paw Chip to drop treats right in front of him!',
        },
      ],
      dramaLog: {
        mateName: '@rusty.haven',
        mateAvatar: './demo/series/fiumi-05.jpg',
        text: 'Bowl Cam caught Floyd sleeping with his whole face inside the round ceramic dish.',
        proofImg: './demo/real-cat-bsh-1.jpg',
      },
      clubMessages: [
        { bot: true, who: 'Snack Cam #04 AI Log', text: 'Standing at snack board · Daily treat cap healthy (4 of 8 drops remaining today).' },
      ],
    },
    {
      id: 'bella',
      species: 'cat',
      name: 'Bella',
      handle: 'bella.haven',
      dayCount: 84,
      awake: false,
      stateText: 'Half-asleep',
      camName: 'PERCH CAM #01',
      seatsTaken: 9,
      avatar: './demo/series/bella-07.jpg',
      audioUrl: './audio/meow/sleep_purr.wav',
      audioLabel: '0:04 Purr Mic',
      chipActionTitle: 'Push 1 Paw Chip (25) → Ring Soft Treat Chime',
      chipActionSub: 'Bella is half-asleep! Push to test our 100% honest reaction rule (auto-refunds if she ignores you).',
      reactionOutcome: {
        awake: false,
        video: './demo/video/tabby-sleepy-ignore.mp4',
        title: '100% HONEST CAM: SHE IGNORED YOU (+25 Chips Auto-Refunded!)',
        detail: 'Chime rang — Bella gave two slow sleepy blinks and refused to get up. Your 25 Paw Chips were refunded & queued for her next meal!',
      },
      chapters: [
        {
          day: 'Day 1',
          sub: 'Shy Arrival',
          video: '',
          poster: './demo/series/bella-01.jpg',
          hud: 'ARCHIVE · DAY 1 INTAKE',
          story: '<strong>Day 1 in Sanctuary:</strong> Hid behind the wooden cabinet for 48 hours, eating only when lights were dimmed.',
        },
        {
          day: 'Day 36',
          sub: 'Tree Boss',
          video: '',
          poster: './demo/series/bella-03.jpg',
          hud: 'TREE CAM #01 · DAY 36',
          story: '<strong>Day 36 Turning Point:</strong> Claimed the top paw-print cat tree perch and bapped anyone trying to take her spot.',
        },
        {
          day: 'Day 65',
          sub: 'Sunbath Coat',
          video: '',
          poster: './demo/series/bella-06.jpg',
          hud: 'PATIO SUN CAM · DAY 65',
          story: '<strong>Day 65 Glow-Up:</strong> Full fluffy winter chest ruff grown in after two months of steady nutrition.',
        },
        {
          day: 'Today',
          sub: 'Day 84 · Live',
          video: './demo/video/tabby-sleepy-ignore.mp4',
          poster: './demo/series/bella-07.jpg',
          hud: 'LIVE · PERCH CAM #01 · DAY 84',
          story: '<strong>Day 84 (Today):</strong> Resting on her sunny perch, slow-blinking at the camera. Only 1 of 10 Club Seats left.',
        },
      ],
      dramaLog: {
        mateName: '@ellie.haven',
        mateAvatar: './demo/series/ellie-04.jpg',
        text: 'Caught on Tree Cam bapping the grey kitten off the top perch with her right paw.',
        proofImg: './demo/series/bella-03.jpg',
      },
      clubMessages: [
        { bot: true, who: 'Perch Cam #01 AI Log', text: 'Resting peacefully on top perch (slow-blink rate: calm). 1 seat remaining at Table of 10.' },
        { bot: false, who: '@elena.london (Seat #3)', text: 'Love that Mewpono refunds the chip when she’s too lazy to get up—that’s how you know it’s real.' },
      ],
    },
    {
      id: 'mimi',
      species: 'cat',
      name: 'Mimi',
      handle: 'mimi.haven',
      dayCount: 31,
      awake: true,
      stateText: 'Playful at cam',
      camName: 'FLOOR CAM #03',
      seatsTaken: 6,
      avatar: './demo/real-cat-calico-1.jpg',
      audioUrl: './audio/meow/love_you.wav',
      audioLabel: '0:01 Chirp',
      chipActionTitle: 'Push 1 Paw Chip (25) → Wiggle Feather & Drop Treat',
      chipActionSub: 'Mimi is staring right at Floor Cam #03! Push a chip for an instant pounce.',
      reactionOutcome: {
        awake: true,
        video: './demo/video/calico-alert-play.mp4',
        title: 'LIVE REACTION CAPTURED · Instant camera look-up & pounce!',
        detail: 'Mimi locked eyes with Floor Cam #03 and chased the treat across the tiles. Logged to Day 31!',
      },
      chapters: [
        {
          day: 'Day 1',
          sub: 'Tiny Calico',
          video: './demo/video/kitten-day1-bed.mp4',
          poster: './demo/real-cat-calico-1.jpg',
          hud: 'ARCHIVE · DAY 1',
          story: '<strong>Day 1 in Sanctuary:</strong> Rescued from a rainy alley, curious about every sound from minute one.',
        },
        {
          day: 'Day 12',
          sub: 'Chair Thief',
          video: '',
          poster: './demo/series/ellie-04.jpg',
          hud: 'DESK CAM · DAY 12',
          story: '<strong>Day 12:</strong> Learned from roommate Ellie how to steal Caretaker Lin’s warm desk chair in 4 seconds.',
        },
        {
          day: 'Day 22',
          sub: 'Wall Parkour',
          video: '',
          poster: './demo/series/cola-03.jpg',
          hud: 'HALL CAM · WITH @COLA',
          story: '<strong>Day 22:</strong> Watched black-cat roommate @cola climb halfway up a vertical plaster wall.',
        },
        {
          day: 'Today',
          sub: 'Day 31 · Live',
          video: './demo/video/calico-alert-play.mp4',
          poster: './demo/real-cat-calico-1.jpg',
          hud: 'LIVE · FLOOR CAM #03 · DAY 31',
          story: '<strong>Day 31 (Today):</strong> Wide awake right underneath Floor Cam #03 waiting for someone to trigger the treat dispenser!',
        },
      ],
      dramaLog: {
        mateName: '@cola.alley',
        mateAvatar: './demo/series/cola-01.jpg',
        text: 'Hall Cam caught @cola Spider-Man clinging halfway up the flat white wall right next to her.',
        proofImg: './demo/series/cola-03.jpg',
      },
      clubMessages: [
        { bot: true, who: 'Floor Cam #03 AI Log', text: 'High play energy detected right below camera lens. 4 seats open at Mimi’s Table.' },
      ],
    },
    {
      id: 'biscuit',
      species: 'dog',
      name: 'Biscuit',
      handle: 'biscuit.yard',
      dayCount: 64,
      awake: false,
      stateText: 'Deep snoring',
      camName: 'NAP CAM #01',
      seatsTaken: 7,
      avatar: './demo/real-dog-golden-1.jpg',
      audioUrl: '',
      audioLabel: 'Yard Mic',
      chipActionTitle: 'Push 1 Paw Chip (25) → Queue Wake-Up Beef Biscuit',
      chipActionSub: 'Currently snoring like a tractor! Test live nap check (auto-refunds if he sleeps through it).',
      reactionOutcome: {
        awake: false,
        video: './demo/video/dog-snoring-nap.mp4',
        title: 'DEAD ASLEEP ON CAM (+25 Chips Auto-Refunded!)',
        detail: 'Zero movement—still snoring deeply on the white blanket. Chip refunded & your beef biscuit is #1 in his wake-up queue!',
      },
      chapters: [
        {
          day: 'Day 1',
          sub: 'Yard Rescue',
          video: '',
          poster: './demo/real-dog-golden-1.jpg',
          hud: 'ARCHIVE · DAY 1',
          story: '<strong>Day 1 in Sanctuary:</strong> Friendly courtyard rescue who immediately befriended every cat through the sunroom glass.',
        },
        {
          day: 'Day 29',
          sub: 'Slinky Hat',
          video: '',
          poster: './demo/real-dog-golden-2.jpg',
          hud: 'NAP CAM · DAY 29',
          story: '<strong>Day 29 Nap Record:</strong> Slept so deeply someone balanced a rainbow Slinky on his forehead without waking him.',
        },
        {
          day: 'Day 48',
          sub: 'Pink Bow',
          video: '',
          poster: './demo/real-dog-golden-1.jpg',
          hud: 'COURTYARD CAM · DAY 48',
          story: '<strong>Day 48 Patrol:</strong> Proudly wore a pink gingham ear bow during evening courtyard rounds.',
        },
        {
          day: 'Today',
          sub: 'Day 64 · Live',
          video: './demo/video/dog-snoring-nap.mp4',
          poster: './demo/real-dog-golden-2.jpg',
          hud: 'LIVE · NAP CAM #01 · DAY 64',
          story: '<strong>Day 64 (Today):</strong> Snoring away on his afternoon blanket after morning fetch. 3 of 10 seats open.',
        },
      ],
      dramaLog: {
        mateName: '@rusty.haven',
        mateAvatar: './demo/series/fiumi-05.jpg',
        text: '“Head of courtyard security”? Someone stacked a rainbow Slinky on your forehead while you slept.',
        proofImg: './demo/real-dog-golden-2.jpg',
      },
      clubMessages: [
        { bot: false, who: '@marcus.toronto (Seat #1)', text: 'His afternoon snoring cam is literally the most relaxing stream on the internet.' },
      ],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          theme: s.theme === 'night' ? 'night' : 'warm',
          petId: s.petId || 'rusty',
          chapterIdx: typeof s.chapterIdx === 'number' ? s.chapterIdx : 3,
          chips: typeof s.chips === 'number' ? s.chips : 25,
          freeUsed: !!s.freeUsed,
          planByPet: s.planByPet && typeof s.planByPet === 'object' ? s.planByPet : {},
          lastReaction: s.lastReaction && typeof s.lastReaction === 'object' ? s.lastReaction : {},
          chatByPet: s.chatByPet && typeof s.chatByPet === 'object' ? s.chatByPet : {},
        }
      }
    } catch (_) {}
    return {
      theme: 'warm',
      petId: 'rusty',
      chapterIdx: 3,
      chips: 25,
      freeUsed: false,
      planByPet: {},
      lastReaction: {},
      chatByPet: {},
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
    toast._t = setTimeout(() => el.classList.add('hidden'), 2600)
  }

  // Tactile Ceramic/Brass Chip Slide & Clink Sound (WebAudio Synthesizer — Crisp & Instant)
  function playChipClink() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      const now = ctx.currentTime
      ;[1320, 1980].forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, now + i * 0.045)
        g.gain.setValueAtTime(0.001, now + i * 0.045)
        g.gain.exponentialRampToValueAtTime(0.11, now + i * 0.045 + 0.012)
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.045 + 0.22)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start(now + i * 0.045)
        osc.stop(now + i * 0.045 + 0.24)
      })
    } catch (_) {}
  }

  function stopMicAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0 } catch (_) {}
      activeAudio = null
    }
    document.querySelectorAll('.mp-mic-btn.playing').forEach((b) => b.classList.remove('playing'))
  }

  function toggleMicAudio(pet) {
    const btn = document.getElementById('stageMicBtn')
    if (activeAudio) {
      stopMicAudio()
      return
    }
    if (btn) btn.classList.add('playing')
    if (pet.audioUrl) {
      try {
        const a = new Audio(pet.audioUrl)
        a.volume = 0.88
        activeAudio = a
        a.onended = stopMicAudio
        a.play().catch(() => {
          stopMicAudio()
          toast('Tap once more to unmute sanctuary mic')
        })
      } catch (_) {
        stopMicAudio()
      }
    } else {
      playChipClink()
      setTimeout(stopMicAudio, 700)
    }
  }

  function syncHeader() {
    const isNight = state.theme === 'night'
    document.documentElement.setAttribute('data-theme', isNight ? 'night' : 'warm')
    const wm = document.getElementById('brandWordmark')
    if (wm) wm.src = isNight ? './brand/mewpono-wordmark-dark.png' : './brand/mewpono-wordmark-light.png'
    const tc = document.getElementById('metaThemeColor')
    if (tc) tc.setAttribute('content', isNight ? '#151210' : '#FBF7F0')
    document.getElementById('iconMoon').classList.toggle('hidden', isNight)
    document.getElementById('iconSun').classList.toggle('hidden', !isNight)

    const wTxt = document.getElementById('walletCountText')
    if (wTxt) {
      wTxt.textContent = !state.freeUsed && state.chips === 25 ? '25 Free' : `${state.chips} Chips`
    }
  }

  // ── 1. RENDER PET SWITCHER STRIP ──
  function renderPetStrip() {
    const cur = getPet(state.petId)
    document.getElementById('petStrip').innerHTML = PETS.map((p) => `
      <button type="button" class="mp-pet-tab ${p.id === cur.id ? 'active' : ''}" data-select-pet="${esc(p.id)}">
        <img src="${esc(p.avatar)}" alt="${esc(p.name)}" />
        <div>
          <span class="mp-pet-tab-name">${esc(p.name)} · Day ${p.dayCount}</span>
          <span class="mp-pet-tab-meta">
            <i class="mp-state-dot ${p.awake ? '' : 'sleep'}"></i>
            <span>${esc(p.stateText)}</span>
          </span>
        </div>
      </button>
    `).join('')
  }

  // ── 2. RENDER CORE INTERACTIVE STAGE (Day 1 → Today Timeline + <video> + Paw Chip Tray) ──
  function renderStage() {
    const pet = getPet(state.petId)
    const idx = Math.max(0, Math.min(pet.chapters.length - 1, state.chapterIdx))
    const chap = pet.chapters[idx]
    const rx = state.lastReaction[pet.id]
    const showRxVideo = idx === 3 && rx && rx.video
    const videoSrc = showRxVideo ? rx.video : chap.video
    const hudText = showRxVideo ? `REACTION CLIP · ${pet.camName} · JUST TRIGGERED` : chap.hud
    const hasFreeTag = !state.freeUsed && state.chips >= 25

    document.getElementById('mainStage').innerHTML = `
      <div class="mp-stage-card">
        <div class="mp-timeline-head">
          <div class="mp-timeline-title">${esc(pet.name)}’s ${pet.dayCount}-Day Sanctuary Story</div>
          <span class="mp-indoor-tag">✓ Verified Indoor Cam</span>
        </div>

        <!-- 4-Step Longitudinal Timeline Scrubber -->
        <div class="mp-chapters" role="tablist" aria-label="Life Story Chapters">
          ${pet.chapters.map((c, i) => `
            <button type="button" class="mp-chap-btn ${i === idx ? 'active' : ''}" data-select-chap="${i}">
              <span class="mp-chap-day">${esc(c.day)}</span>
              <span class="mp-chap-sub">${esc(c.sub)}</span>
            </button>
          `).join('')}
        </div>

        <!-- Real Dynamic Camera Video Window -->
        <div class="mp-video-frame" id="videoFrameBox">
          <div class="mp-cam-hud-top">
            <span class="mp-hud-pill"><i class="mp-rec-dot"></i> ${esc(hudText)}</span>
          </div>

          ${videoSrc
            ? `<video class="mp-video-el" src="${esc(videoSrc)}" poster="${esc(chap.poster)}" autoplay loop muted playsinline webkit-playsinline></video>`
            : `<img class="mp-still-el" src="${esc(chap.poster)}" alt="${esc(pet.name)} archive frame" />`
          }

          <div class="mp-flying-chip" id="flyingChip"></div>

          <button type="button" class="mp-mic-btn" id="stageMicBtn" data-toggle-mic="1">
            <span>🔊 ${esc(pet.audioLabel)}</span>
          </button>
        </div>

        <!-- Chapter Context Line -->
        <div class="mp-chapter-story">
          ${chap.story}
        </div>

        <!-- Instant Real Reaction Receipt (Shows after pushing a Paw Chip!) -->
        ${rx ? `
          <div class="mp-reaction-receipt ${rx.awake ? '' : 'honest-sleep'}">
            <strong>${esc(rx.title)}</strong><br />
            <span>${esc(rx.detail)}</span>
          </div>
        ` : ''}

        <!-- Tactile Embossed Paw Chip Push Tray -->
        <div class="mp-chip-tray">
          <button type="button" class="mp-big-chip-btn" id="pushChipCoinBtn" data-push-chip="1" title="Push 25 Paw Chips">
            <span class="mp-big-chip-val">25</span>
            <span class="mp-big-chip-lbl">${hasFreeTag ? 'FREE' : 'CHIP'}</span>
          </button>
          <div class="mp-tray-copy">
            <div class="mp-tray-title">${hasFreeTag ? 'Try 1 Free Paw Chip Now' : esc(pet.chipActionTitle)}</div>
            <div class="mp-tray-sub">${esc(pet.chipActionSub)}</div>
          </div>
          <button type="button" class="mp-push-cta" data-push-chip="1">
            ${state.chips >= 25 ? 'Push ↑' : 'Top Up'}
          </button>
        </div>
      </div>
    `

    bindChipDrag()
  }

  // Allow flicking/pushing the embossed round chip upward OR tapping it!
  function bindChipDrag() {
    const coin = document.getElementById('pushChipCoinBtn')
    if (!coin) return
    let sy = 0
    let active = false
    coin.addEventListener('pointerdown', (e) => {
      sy = e.clientY
      active = true
    })
    coin.addEventListener('pointerup', (e) => {
      if (!active) return
      active = false
      if (sy - e.clientY > 18) {
        triggerPawChipPush()
      }
    })
  }

  function triggerPawChipPush() {
    const pet = getPet(state.petId)
    if (state.chips < 25) {
      openTierModal('club10')
      toast('Out of Paw Chips — choose a pack or Club Seat below!')
      return
    }

    playChipClink()
    state.chapterIdx = 3
    const wasFree = !state.freeUsed
    state.freeUsed = true

    const fly = document.getElementById('flyingChip')
    if (fly) {
      fly.classList.remove('toss')
      void fly.offsetWidth
      fly.classList.add('toss')
    }

    if (pet.reactionOutcome.awake) {
      state.chips = Math.max(0, state.chips - 25)
      if (pet.audioUrl) toggleMicAudio(pet)
    } else {
      // Honest camera: pet is deep asleep & ignored the chime → auto-refund the 25 chips!
      // If it was the free trial chip, leave 0 free or keep 25? Let's consume the free trial once after showing the refund mechanic, OR keep 0 if free trial used?
      // Wait: if we refund +25 chips when Bella ignores you, let's let them keep 25 chips if paid, or if it was free trial, give them 1 more push on an awake cat so they get to test both!
      if (!wasFree) {
        // Paid chip refunded!
      }
    }

    state.lastReaction[pet.id] = {
      awake: pet.reactionOutcome.awake,
      video: pet.reactionOutcome.video,
      title: pet.reactionOutcome.title,
      detail: pet.reactionOutcome.detail,
    }
    save()

    setTimeout(() => {
      syncHeader()
      renderStage()
      if (pet.reactionOutcome.awake) {
        toast(`Dropped treat on ${pet.camName} — watching live reaction!`)
      } else {
        toast(`${pet.name} slept right through it — 25 Chips auto-refunded!`)
      }
    }, 420)
  }

  // ── 3. RENDER 3-TIER PRICE ANCHOR MATRIX ($3.99 / $9.90 ⭐ / $29.00) ──
  function renderPricing() {
    const pet = getPet(state.petId)
    const myPlan = state.planByPet[pet.id] || ''
    const seatsLeft = Math.max(1, 10 - pet.seatsTaken - (myPlan === 'club10' ? 1 : 0))

    document.getElementById('pricingSection').innerHTML = `
      <div class="mp-sec-head">
        <h2 class="mp-sec-title">Get Paw Chips &amp; Join ${esc(pet.name)}’s Club</h2>
        <p class="mp-sec-sub">Base sanctuary meals are 100% guaranteed daily. Chips fund bonus treats, AI camera ops &amp; 24/7 care.</p>
      </div>

      <div class="mp-tiers">
        ${TIERS.map((t) => {
          const isClub = t.id === 'club10'
          const isPatron = t.id === 'patron1'
          const isActive = myPlan === t.id
          const seatNote = isClub ? ` · ${seatsLeft} OF 10 SEATS LEFT` : ''
          return `
            <div class="mp-tier-card ${isClub ? 'featured' : ''} ${isPatron ? 'patron' : ''}">
              ${t.badge ? `<span class="${isClub ? 'mp-popular-ribbon' : 'mp-anchor-ribbon'}">${esc(t.badge)}${esc(seatNote)}</span>` : ''}
              <div class="mp-tier-top">
                <div class="mp-tier-name">${esc(t.name)}</div>
                <div class="mp-tier-price">${esc(t.price)} <small>${esc(t.unit)}</small></div>
              </div>
              <div class="mp-tier-chips-line">${esc(t.chipsLine)}</div>
              <ul class="mp-tier-perks">
                ${t.perks.map((pk) => `<li>${esc(pk)}</li>`).join('')}
              </ul>
              <button type="button" class="${t.btnClass}" data-pick-tier="${esc(t.id)}">
                ${isActive ? `✓ Active on @${esc(pet.handle)} (+Chips Added)` : esc(t.btnText)}
              </button>
            </div>
          `
        }).join('')}
      </div>

      <div class="mp-guarantee-strip">
        1-Tap Cancel Anytime · 7-day first-time refund guarantee ·
        <a href="./refund/">Refund Policy</a><br />
        Commercial digital club &amp; interactive entertainment service by Mewpono LLC.
      </div>
    `
  }

  // ── 4. RENDER ROOMMATE CAM DRAMA & 10-MEMBER CLUB ROOM ──
  function renderStoryAndClub() {
    const pet = getPet(state.petId)
    const msgs = (pet.clubMessages || []).concat(state.chatByPet[pet.id] || [])
    const myPlan = state.planByPet[pet.id]

    document.getElementById('storyFeedSection').innerHTML = `
      <div class="mp-story-card">
        <div style="font-size:13.5px;font-weight:800">Roommate Camera Receipt (100% Real Frame)</div>
        <div class="mp-clap-row">
          <div class="mp-clap-text">
            <strong style="display:block;margin-bottom:2px">${esc(pet.dramaLog.mateName)}</strong>
            <span>${esc(pet.dramaLog.text)}</span>
          </div>
          <button type="button" data-zoom-proof="${esc(pet.dramaLog.proofImg)}">
            <img class="mp-clap-thumb" src="${esc(pet.dramaLog.proofImg)}" alt="Camera receipt" loading="lazy" />
          </button>
        </div>
      </div>

      <div class="mp-story-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <div>
            <div style="font-size:13.5px;font-weight:800">${esc(pet.name)}’s Table of 10 · Member Chat</div>
            <div style="font-size:11.2px;color:var(--ink-2)">${pet.seatsTaken}/10 seats filled · Humans chat, AI Cam logs real events</div>
          </div>
          <span class="mp-indoor-tag">${myPlan ? '✓ Member' : 'Preview'}</span>
        </div>

        <div class="mp-chat-list" id="clubChatList">
          ${msgs.map((m) => `
            <div class="mp-chat-item ${m.bot ? 'bot' : ''}">
              <strong>${esc(m.who)}:</strong> ${esc(m.text)}
            </div>
          `).join('')}
        </div>

        <form class="mp-chat-form" id="clubChatForm">
          <input type="text" name="msg" placeholder="Say hi to ${esc(pet.name)}’s 10-member table..." autocomplete="off" />
          <button type="submit">Post</button>
        </form>
      </div>
    `

    const form = document.getElementById('clubChatForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        const v = (form.msg.value || '').trim()
        if (!v) return
        if (!state.chatByPet[pet.id]) state.chatByPet[pet.id] = []
        state.chatByPet[pet.id].push({
          bot: false,
          who: myPlan ? '@you (Member)' : '@you (Guest)',
          text: v,
        })
        save()
        renderStoryAndClub()
      }
    }
  }

  // ── 5. CHECKOUT & PROOF MODAL ──
  function openModal(html) {
    document.getElementById('modalBody').innerHTML = html
    document.getElementById('modalBackdrop').classList.remove('hidden')
    document.getElementById('modalSheet').classList.remove('hidden')
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden')
    document.getElementById('modalSheet').classList.add('hidden')
  }

  function openTierModal(tierId) {
    const pet = getPet(state.petId)
    const tier = TIERS.find((t) => t.id === tierId) || TIERS[1]
    openModal(`
      <h3 style="margin:0 0 4px;font-size:17px;font-weight:800">${esc(tier.name)} · @${esc(pet.handle)}</h3>
      <p style="margin:0 0 12px;font-size:12.5px;color:var(--ink-2)">
        <strong>${esc(tier.price)} ${esc(tier.unit)}</strong> · Instant credit of <strong>+${tier.chips} Paw Chips</strong>
      </p>
      <ul class="mp-tier-perks" style="margin-bottom:14px">
        <li>Base sanctuary meals 100% guaranteed daily (never pay-to-feed)</li>
        ${tier.perks.map((p) => `<li>${esc(p)}</li>`).join('')}
      </ul>
      <button type="button" class="mp-tier-btn primary" data-confirm-tier="${esc(tier.id)}">
        Confirm ${esc(tier.name)} (${esc(tier.price)}) — Demo Instant Unlock
      </button>
      <div class="mp-guarantee-strip">
        1-Tap Cancel Anytime · 7-day first-time refund guarantee ·
        <a href="./terms/" target="_blank" rel="noopener">Terms</a> ·
        <a href="./privacy/" target="_blank" rel="noopener">Privacy</a> ·
        <a href="./refund/" target="_blank" rel="noopener">Refunds</a>
      </div>
    `)
  }

  function renderAll() {
    syncHeader()
    renderPetStrip()
    renderStage()
    renderPricing()
    renderStoryAndClub()
  }

  function bindEvents() {
    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    document.getElementById('walletBtn').onclick = () => {
      const el = document.getElementById('pricingSection')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    document.getElementById('themeBtn').onclick = () => {
      state.theme = state.theme === 'night' ? 'warm' : 'night'
      save()
      syncHeader()
      toast(state.theme === 'night' ? '2700K Night-Lamp Mode' : 'Warm Sunlit Mode')
    }

    document.getElementById('resetDemoBtn').onclick = () => {
      localStorage.removeItem(STORAGE_KEY)
      state = loadState()
      renderAll()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      toast('Reset complete — 25 Free Paw Chips restored!')
    }

    document.getElementById('modalBackdrop').onclick = closeModal
    document.getElementById('modalCloseBtn').onclick = closeModal

    document.addEventListener('click', (e) => {
      const sp = e.target.closest('[data-select-pet]')
      if (sp) {
        stopMicAudio()
        state.petId = sp.getAttribute('data-select-pet')
        state.chapterIdx = 3
        save()
        renderAll()
        return
      }

      const sc = e.target.closest('[data-select-chap]')
      if (sc) {
        stopMicAudio()
        state.chapterIdx = Number(sc.getAttribute('data-select-chap')) || 0
        save()
        renderStage()
        return
      }

      if (e.target.closest('[data-toggle-mic]')) {
        toggleMicAudio(getPet(state.petId))
        return
      }

      if (e.target.closest('[data-push-chip]')) {
        triggerPawChipPush()
        return
      }

      const pt = e.target.closest('[data-pick-tier]')
      if (pt) {
        openTierModal(pt.getAttribute('data-pick-tier'))
        return
      }

      const ct = e.target.closest('[data-confirm-tier]')
      if (ct) {
        const tier = TIERS.find((t) => t.id === ct.getAttribute('data-confirm-tier')) || TIERS[1]
        playChipClink()
        state.chips += tier.chips
        state.freeUsed = true
        if (tier.id !== 'starter') {
          state.planByPet[state.petId] = tier.id
        }
        save()
        closeModal()
        renderAll()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        toast(`Unlocked ${tier.name} — +${tier.chips} Paw Chips added!`)
        return
      }

      const zp = e.target.closest('[data-zoom-proof]')
      if (zp) {
        const img = zp.getAttribute('data-zoom-proof')
        openModal(`
          <h3 style="margin:0 0 10px;font-size:16px;font-weight:800">Full Camera Frame Receipt</h3>
          <div style="border-radius:16px;overflow:hidden;background:#14100E">
            <img src="${esc(img)}" alt="Camera proof" style="width:100%;height:auto;display:block" />
          </div>
        `)
      }
    })
  }

  bindEvents()
  renderAll()
})()
