/* Mewpono v30 — Zero-Noise Animal-to-Animal Social Feed
   Where AI Works for Pets:
   - Ultra-short 4–6 word headlines
   - Animals talk directly to animals (and snitch on each other with real bowl-cam snapshots!)
   - Zero HUD clutter on photos, zero badge soup */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v30_state'

  const FOODS = [
    { id: 'pate', emoji: '🥫', title: '6 Duck Cans', note: 'Wet recovery favorite' },
    { id: 'kibble', emoji: '🥣', title: '1.5 kg Kibble', note: 'Salmon bowl staple' },
    { id: 'shield', emoji: '🛡️', title: 'Monthly Shield', note: '1× spot-on dewormer' },
  ]

  // 8 Real Sanctuary Pets (7 Rescue Cats + 1 Courtyard Golden Retriever Neighbor — 100% Real Camera Photos)
  const PETS = [
    {
      id: 'rusty',
      name: 'Rusty',
      timeAgo: '14m',
      spotsFilled: 8,
      photo: './demo/series/jule-09.jpg',
      camProof: './demo/series/jule-07.jpg',
      camStamp: 'BOWL CAM #2 · 17:42:08',
      beforePhoto: './demo/series/jule-01.jpg',
      beforeTag: 'Day 1 · 0.65 kg',
      afterTag: 'Now · 4.30 kg',
      headline: 'Haven’t been fed in three days.',
      voiceLine: 'Technically Bowl Two didn’t have Bella’s name on it.',
      likes: 1642,
      vetSummary: '杭州西湖猫科诊所 HZ-014 → AI Translated: Rescued at 0.65 kg with sore gums; now 4.30 kg and fastest sprinter at Bowl #2.',
      license: 'Wikimedia Commons · Series "Jule" (CC BY-SA 3.0)',
      thread: [
        { petId: 'bella', text: 'You stole my duck bowl 14m ago.', proof: './demo/series/jule-07.jpg', stamp: 'BOWL CAM #2 · 17:42' },
        { petId: 'mochi', text: 'We all heard you burp on the rug.' },
        { petId: 'biscuit', text: 'Wait there was duck today??' },
      ],
      clapbacks: [
        'Wide-angle camera lens. Doesn’t count.',
        '44 grams is legally a sample, not a meal.',
      ],
    },
    {
      id: 'mochi',
      name: 'Mochi',
      timeAgo: '32m',
      spotsFilled: 9,
      photo: '../media/cat-tuantuan.jpg',
      camProof: './demo/real-cat-bsh-1.jpg',
      camStamp: 'BOWL CAM #1 · 17:19:44',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
      beforeTag: 'Day 1 · 1.2 lb',
      afterTag: 'Now · 11.9 lb',
      headline: 'Camera lens adds four pounds.',
      voiceLine: 'Check my Day One mug photo. Being round is a triumph.',
      likes: 2190,
      vetSummary: '杭州基地成长档案 (团团) → AI Translated: Grew from 1.2-lb palm kitten & recovery cone graduate into an 11.9-lb healthy boss.',
      license: 'NineLivesCat Own Real Archive (Tuantuan)',
      thread: [
        { petId: 'rusty', text: 'Bro you fell asleep inside the dish.', proof: './demo/real-cat-bsh-1.jpg', stamp: 'FEEDER #1 · 17:19' },
        { petId: 'tiedan', text: 'Save three kibbles for night shift.' },
        { petId: 'biscuit', text: 'Round means more to hug honestly.' },
      ],
      clapbacks: [
        'Pure winter fluff. Zero Evidence.',
        'The ceramic dish simply fits my chin.',
      ],
    },
    {
      id: 'bella',
      name: 'Bella',
      timeAgo: '51m',
      spotsFilled: 8,
      photo: './demo/series/bella-08.jpg',
      camProof: './demo/series/bella-07.jpg',
      camStamp: 'PANTRY CAM · 17:04:19',
      beforePhoto: './demo/series/bella-01.jpg',
      beforeTag: 'Day 1 · A/G 0.36',
      afterTag: 'Day 84 · FIP Free',
      headline: 'Let Rusty eat first. Staying classy.',
      voiceLine: 'Eighty-four days of recovery earned me this winter mane.',
      likes: 2480,
      vetSummary: '传腹84天停针毕业单 HZ-009 → AI Translated: Officially graduated 84-day Wet FIP treatment! A/G jumped 0.36 → 0.78.',
      license: 'Wikimedia Commons · Series "Bella" (CC BY 2.0)',
      thread: [
        { petId: 'ellie', text: 'You hissed at the pantry door twice.', proof: './demo/series/bella-07.jpg', stamp: 'PANTRY CAM · 17:04' },
        { petId: 'rusty', text: 'Fine, Bowl #1 is yours tomorrow.' },
      ],
      clapbacks: [
        'A queen never wrestles over crumbs.',
        'Chicken mousse was worth the wait.',
      ],
    },
    {
      id: 'cola',
      name: 'Cola',
      timeAgo: '1h',
      spotsFilled: 6,
      photo: './demo/series/cola-01.jpg',
      camProof: './demo/series/vet-06.jpg',
      camStamp: 'VET ARCHIVE · DAY 2 CONE',
      beforePhoto: './demo/series/vet-06.jpg',
      beforeTag: 'Day 2 · Post-Op Cone',
      afterTag: 'Day 30 · Cone Off',
      headline: 'Never wore a cone. Fake news.',
      voiceLine: 'That plastic cone ruined my aerodynamics for two weeks.',
      likes: 1875,
      vetSummary: '猫科泌尿急诊单 HZ-021 → AI Translated: 30 days post-urinary surgery, cone retired forever, hitting 7 fountain visits/day.',
      license: 'Wikimedia Commons · Series "Cola" (CC BY-SA 2.0) + Cone (CC BY-SA 4.0)',
      thread: [
        { petId: 'naro', text: 'Explain this lampshade photo then.', proof: './demo/series/vet-06.jpg', stamp: 'CLINIC CAM · DAY 2' },
        { petId: 'biscuit', text: 'How did you get on the fridge??' },
        { petId: 'cola', text: 'None of your business, dog.' },
      ],
      clapbacks: [
        'Delete that cone photo or the mug drops.',
        'Top shelf belongs to the void now.',
      ],
    },
    {
      id: 'biscuit',
      name: 'Biscuit',
      timeAgo: '1h',
      spotsFilled: 7,
      photo: './demo/real-dog-golden-1.jpg',
      camProof: './demo/real-dog-golden-2.jpg',
      camStamp: 'PATIO CAM · 16:20:11',
      beforePhoto: './demo/real-dog-golden-2.jpg',
      beforeTag: 'Day 1 · Muddy Paws',
      afterTag: 'Now · Patio Peacekeeper',
      headline: 'Guarding the cats’ snacks for safety.',
      voiceLine: 'Everyone here hisses at me, yet I still love them all.',
      likes: 2310,
      vetSummary: '院落救助金毛档案 HZ-D01 → AI Translated: Rescued courtyard peacekeeper; 28 kg healthy boy who desperately wants Cola to like him.',
      license: 'Open-License Real Camera Golden Retriever Archive',
      thread: [
        { petId: 'cola', text: 'Drool on the floor says otherwise.', proof: './demo/real-dog-golden-2.jpg', stamp: 'PATIO CAM · 16:20' },
        { petId: 'mochi', text: 'Stay on your side of the glass, big guy.' },
        { petId: 'rusty', text: 'He’s alright. He pushes cans closer.' },
      ],
      clapbacks: [
        'Tail wagging intensifies!! Are we best friends now?!',
        'I only sniffed the salmon bag for quality assurance.',
      ],
    },
    {
      id: 'ellie',
      name: 'Ellie',
      timeAgo: '2h',
      spotsFilled: 7,
      photo: './demo/series/ellie-07.jpg',
      camProof: './demo/series/ellie-05.jpg',
      camStamp: 'DESK CAM · 15:49:12',
      beforePhoto: './demo/series/vet-04.jpg',
      beforeTag: 'Day 10 · Vet Scale',
      afterTag: 'Day 45 · Chair Boss',
      headline: 'Volunteer stood up. Chair is mine.',
      voiceLine: 'Four-second rule. I run administration now.',
      likes: 1730,
      vetSummary: '鼻支转阴 & 上秤单 HZ-018 → AI Translated: Cleared cat flu (FHV-1) with nebulizer care; gained +420g on the clinic scale.',
      license: 'Wikimedia Commons · Series "Ellie" (CC BY 2.0)',
      thread: [
        { petId: 'rusty', text: 'Human is typing on a plastic stool.', proof: './demo/series/ellie-05.jpg', stamp: 'OFFICE CAM · 15:49' },
        { petId: 'bella', text: 'Never surrender lumbar support.' },
      ],
      clapbacks: [
        'Pay rent in salmon cubes for chair access.',
        'Zero sneezes, 100% executive authority.',
      ],
    },
    {
      id: 'naro',
      name: 'Naro',
      timeAgo: '3h',
      spotsFilled: 5,
      photo: './demo/series/naro-06.jpg',
      camProof: './demo/series/naro-08.jpg',
      camStamp: 'COURTYARD CAM · 16:58:00',
      beforePhoto: './demo/series/naro-01.jpg',
      beforeTag: 'Day 1 · 39.8°C Fever',
      afterTag: 'Day 24 · Full Opera',
      headline: 'Quietly enjoying flowers. Not yelling.',
      voiceLine: 'Supper was two minutes late. Someone had to speak up.',
      likes: 1590,
      vetSummary: '呼吸道救助记录 HZ-025 → AI Translated: Found voiceless with 39.8°C fever; lungs now crystal clear and loudest purr in Hangzhou.',
      license: 'Wikimedia Commons · Series "Naro" (CC BY-SA 4.0)',
      thread: [
        { petId: 'cola', text: 'You screamed at 4:58 PM on the dot.', proof: './demo/series/naro-08.jpg', stamp: 'PATIO MIC · 16:58' },
        { petId: 'mochi', text: 'Bro thinks he’s in a cologne ad.' },
      ],
      clapbacks: [
        'Two minutes late is practically famine.',
        'My lungs work now and everyone will hear me.',
      ],
    },
    {
      id: 'tiedan',
      name: 'Tiedan',
      timeAgo: '4h',
      spotsFilled: 7,
      photo: '../media/cat-tiedan-1.jpg',
      camProof: '../media/cat-tiedan-2.jpg',
      camStamp: 'PANTRY CAM · 13:05:27',
      beforePhoto: '../media/cat-tiedan-2.jpg',
      beforeTag: 'Archive · Stare Mode',
      afterTag: 'Today · 4.9 kg Boss',
      headline: 'Just checking the cabinet latch.',
      voiceLine: 'Eleven minutes of eye contact opens any treat jar.',
      likes: 1680,
      vetSummary: '九龄自有实拍档案 (铁蛋) → AI Translated: 4.90 kg prime health, vaccines & monthly shield complete, undefeated staring champion.',
      license: 'NineLivesCat Own Real Archive (Tiedan)',
      thread: [
        { petId: 'mochi', text: 'Stared 11 mins till volunteer caved.', proof: '../media/cat-tiedan-2.jpg', stamp: 'PANTRY CAM · 13:05' },
        { petId: 'biscuit', text: 'Teach me that stare please.' },
      ],
      clapbacks: [
        'Patience beats barking, Biscuit.',
        'Latch passed inspection. Chicken was great.',
      ],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          tab: s.tab === 'mine' ? 'mine' : 'today',
          petId: s.petId || 'rusty',
          liked: Array.isArray(s.liked) ? s.liked : [],
          fed: Array.isArray(s.fed) ? s.fed : [],
          replies: s.replies && typeof s.replies === 'object' ? s.replies : {},
        }
      }
    } catch (_) {}
    return { tab: 'today', petId: 'rusty', liked: [], fed: [], replies: {} }
  }

  let state = loadState()
  let playingPetId = null
  let voTimer = null
  let pickedFoodId = 'pate'

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (_) {}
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

  function isFed(id) {
    return state.fed.find((f) => f.petId === id) || null
  }

  function toast(msg) {
    const el = document.getElementById('mpToast')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toast._t)
    toast._t = setTimeout(() => el.classList.add('hidden'), 2200)
  }

  function stopVoice() {
    clearTimeout(voTimer)
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel() } catch (_) {}
    }
    if (playingPetId) {
      const btn = document.querySelector(`[data-vo="${playingPetId}"]`)
      const sub = document.getElementById(`vo_${playingPetId}`)
      if (btn) btn.classList.remove('playing')
      if (sub) sub.classList.remove('show')
      playingPetId = null
    }
  }

  function toggleVoice(petId, customText) {
    if (playingPetId === petId && !customText) {
      stopVoice()
      return
    }
    stopVoice()
    const pet = getPet(petId)
    const line = customText || pet.voiceLine
    playingPetId = petId

    const btn = document.querySelector(`[data-vo="${petId}"]`)
    const sub = document.getElementById(`vo_${petId}`)
    if (btn) btn.classList.add('playing')
    if (sub) {
      sub.innerHTML = `<span>“${esc(line)}”</span>`
      sub.classList.add('show')
    }

    if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
      try {
        const u = new SpeechSynthesisUtterance(line)
        u.lang = 'en-US'
        u.rate = 0.98
        u.pitch = pet.id === 'biscuit' ? 0.82 : pet.id === 'bella' || pet.id === 'ellie' ? 1.1 : 0.9
        u.onend = () => { if (playingPetId === petId) stopVoice() }
        window.speechSynthesis.speak(u)
      } catch (_) {}
    }
    voTimer = setTimeout(stopVoice, 4600)
  }

  function syncNav() {
    const isToday = state.tab === 'today'
    document.getElementById('tabBtnToday').classList.toggle('active', isToday)
    document.getElementById('tabBtnMine').classList.toggle('active', !isToday)
    document.getElementById('viewToday').classList.toggle('hidden', !isToday)
    document.getElementById('viewMine').classList.toggle('hidden', isToday)
    document.getElementById('myPetsBadge').classList.toggle('hidden', state.fed.length === 0)

    const pet = getPet(state.petId)
    const rec = isFed(pet.id)
    document.getElementById('stickyFeedLabel').textContent = rec
      ? `✓ Feeding ${pet.name}`
      : `Feed ${pet.name} · $9.90`
  }

  function renderStories() {
    const el = document.getElementById('petStoriesTrack')
    if (!el) return
    el.innerHTML = PETS.map((p) => `
      <button type="button" class="mp-pet-chip ${p.id === state.petId ? 'active' : ''}" data-pick-pet="${esc(p.id)}">
        <span class="mp-pet-ring"><img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" /></span>
        <span class="mp-pet-label">${esc(p.name)}</span>
      </button>
    `).join('')
  }

  function renderPostCard(pet, eager) {
    const liked = state.liked.includes(pet.id)
    const count = pet.likes + (liked ? 1 : 0)
    const userReplies = state.replies[pet.id] || []

    return `
      <article class="mp-post" data-card-pet="${esc(pet.id)}">
        <div class="mp-post-top">
          <button type="button" data-open-story="${esc(pet.id)}">
            <h2 class="mp-post-name">${esc(pet.name)}</h2>
          </button>
          <span class="mp-post-time">${esc(pet.timeAgo)}</span>
        </div>

        <div class="mp-photo-box" data-dbl="${esc(pet.id)}">
          <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" loading="${eager ? 'eager' : 'lazy'}" />
          <div class="mp-vo-toast" id="vo_${esc(pet.id)}"></div>
          <button type="button" class="mp-sound-dot" data-vo="${esc(pet.id)}" aria-label="Hear ${esc(pet.name)}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
        </div>

        <!-- Crisp 4-6 Word Title -->
        <h3 class="mp-headline">${esc(pet.headline)}</h3>

        <!-- Animal-to-Animal Chat Thread (With Roommate Cam Snapshot!) -->
        <div class="mp-thread">
          ${pet.thread.map((m) => {
            const mate = getPet(m.petId)
            return `
              <div class="mp-msg">
                <div class="mp-msg-left">
                  <button type="button" data-pick-pet="${esc(mate.id)}">
                    <img class="mp-msg-avatar" src="${esc(mate.photo)}" alt="${esc(mate.name)}" loading="lazy" />
                  </button>
                  <div class="mp-msg-line">
                    <button type="button" data-pick-pet="${esc(mate.id)}"><strong>${esc(mate.name)}</strong></button>
                    <span>${esc(m.text)}</span>
                  </div>
                </div>
                ${m.proof ? `
                  <button type="button" class="mp-cam-thumb" data-open-cam="${esc(pet.id)}" data-cam-by="${esc(mate.name)}" title="Tap to view feeder cam proof">
                    <img src="${esc(m.proof)}" alt="Feeder cam receipt" loading="lazy" />
                  </button>
                ` : ''}
              </div>
            `
          }).join('')}

          ${userReplies.map((r) => {
            if (r.petId) {
              const p = getPet(r.petId)
              return `
                <div class="mp-msg">
                  <div class="mp-msg-left">
                    <img class="mp-msg-avatar" src="${esc(p.photo)}" alt="${esc(p.name)}" />
                    <div class="mp-msg-line"><strong>${esc(p.name)}</strong><span>${esc(r.text)}</span></div>
                  </div>
                </div>
              `
            }
            return `
              <div class="mp-msg">
                <div class="mp-msg-left">
                  <span class="mp-msg-you">YOU</span>
                  <div class="mp-msg-line"><strong>You</strong><span>${esc(r.text)}</span></div>
                </div>
              </div>
            `
          }).join('')}
        </div>

        <div class="mp-card-foot">
          <div class="mp-foot-actions">
            <button type="button" class="mp-heart-btn ${liked ? 'liked' : ''}" data-like="${esc(pet.id)}">
              <span>${liked ? '♥' : '♡'}</span>
              <span>${count.toLocaleString()}</span>
            </button>
            <button type="button" class="mp-story-link" data-open-story="${esc(pet.id)}">Rescue story</button>
          </div>

          <form class="mp-quick-input" data-chat-form="${esc(pet.id)}">
            <input type="text" name="q" placeholder="Join the chat..." autocomplete="off" />
          </form>
        </div>
      </article>
    `
  }

  function renderToday() {
    const stage = document.getElementById('todayStage')
    if (!stage) return
    const top = getPet(state.petId)
    const rest = PETS.filter((p) => p.id !== top.id)
    stage.innerHTML = renderPostCard(top, true) + rest.map((p) => renderPostCard(p, false)).join('')
  }

  function renderMine() {
    const stage = document.getElementById('mineStage')
    if (!stage) return
    const rec = state.fed[0] || null
    const wPet = rec ? getPet(rec.petId) : getPet(state.petId)

    stage.innerHTML = `
      <div class="mp-widget-card">
        <img src="${esc(wPet.photo)}" alt="${esc(wPet.name)}" />
        <div class="mp-widget-overlay">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:700">
            <span>● ${esc(wPet.name)} · iPhone Widget</span>
            <span>${esc(wPet.timeAgo)}</span>
          </div>
          <div>
            <div style="font-family:var(--font-serif);font-size:16px;margin-bottom:2px">
              “${esc(rec ? `Thanks for the ${rec.foodTitle.toLowerCase()}. Bella gets zero.` : wPet.headline)}”
            </div>
            <div style="font-size:11px;opacity:0.78">Live from Hangzhou Sanctuary</div>
          </div>
        </div>
      </div>

      <div class="mp-post">
        <div class="mp-post-top">
          <h3 class="mp-post-name" style="font-size:17px">Monthly Food Drop Proof</h3>
          <span class="mp-post-time">Verified</span>
        </div>
        <div style="position:relative;border-radius:16px;overflow:hidden;aspect-ratio:16/10;margin-bottom:10px">
          <img src="./demo/series/jule-06.jpg" style="width:100%;height:100%;object-fit:cover;display:block" alt="Unboxed food batch" />
          <div class="mp-hand-placard">Hangzhou Haven · Dec 2026 ✓</div>
        </div>
        <p style="font-size:13px;color:var(--ink-2);margin:0">
          264 wet cans &amp; 22 kibble bags unboxed on camera. 100% real food, 0% cash middlemen.
        </p>
      </div>
    `
  }

  function openSheet(html) {
    document.getElementById('sheetContent').innerHTML = html
    document.getElementById('sheetBackdrop').classList.remove('hidden')
    document.getElementById('bottomSheet').classList.remove('hidden')
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').classList.add('hidden')
    document.getElementById('bottomSheet').classList.add('hidden')
  }

  function openCamReceipt(petId, byName) {
    const pet = getPet(petId)
    openSheet(`
      <h3 class="mp-sheet-h">Posted by ${esc(byName)}</h3>
      <p class="mp-sheet-p">Unfiltered feeder camera receipt · ${esc(pet.camStamp)}</p>
      <div style="border-radius:18px;overflow:hidden;aspect-ratio:4/3.2;margin-bottom:14px">
        <img src="${esc(pet.camProof)}" alt="Raw cam proof" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <button type="button" class="mp-cta-btn" data-feed="${esc(pet.id)}">Feed ${esc(pet.name)} · $9.90</button>
    `)
  }

  function openRescueStory(petId) {
    const pet = getPet(petId)
    openSheet(`
      <h3 class="mp-sheet-h">${esc(pet.name)}’s Rescue Arc</h3>
      <p class="mp-sheet-p">Drag to compare Day 1 intake vs. today</p>
      <div class="mp-ba-wrap">
        <img src="${esc(pet.photo)}" alt="Today" />
        <div class="mp-ba-before" id="baBefore"><img src="${esc(pet.beforePhoto)}" alt="Day 1" /></div>
        <div class="mp-ba-line" id="baLine"></div>
        <input type="range" class="mp-ba-range" min="6" max="94" value="50" id="baSlider" />
        <span class="mp-ba-tag" style="left:10px">${esc(pet.beforeTag)}</span>
        <span class="mp-ba-tag" style="right:10px">${esc(pet.afterTag)}</span>
      </div>
      <p style="font-size:12.5px;line-height:1.48;color:var(--ink-2);background:var(--surface);padding:10px 12px;border-radius:14px;border:1px solid var(--line);margin:0 0 14px">
        ${esc(pet.vetSummary)}
      </p>
      <button type="button" class="mp-cta-btn" data-feed="${esc(pet.id)}">Feed ${esc(pet.name)} · $9.90</button>
    `)
    const slider = document.getElementById('baSlider')
    if (slider) {
      slider.oninput = () => {
        const v = Number(slider.value)
        document.getElementById('baBefore').style.clipPath = `inset(0 ${100 - v}% 0 0)`
        document.getElementById('baLine').style.left = `${v}%`
      }
    }
  }

  function openFeedSheet(petId) {
    const pet = getPet(petId)
    state.petId = pet.id
    save()
    renderStories()
    syncNav()
    const seat = Math.min(10, pet.spotsFilled + (isFed(pet.id) ? 0 : 1))
    const chosen = FOODS.find((f) => f.id === pickedFoodId) || FOODS[0]

    openSheet(`
      <h3 class="mp-sheet-h">Feed ${esc(pet.name)}</h3>
      <p class="mp-sheet-p">Co-Parent #${seat} of 10 · Unlocks iPhone widget &amp; personal voice thank-you</p>
      <div class="mp-food-row">
        ${FOODS.map((f) => `
          <button type="button" class="mp-food-card ${f.id === chosen.id ? 'sel' : ''}" data-pick-food="${esc(f.id)}" data-pet="${esc(pet.id)}">
            <div style="font-size:24px;margin-bottom:4px">${f.emoji}</div>
            <div style="font-size:12px;font-weight:800">${esc(f.title)}</div>
            <div style="font-size:10.5px;color:var(--ink-3);margin-top:2px">${esc(f.note)}</div>
          </button>
        `).join('')}
      </div>
      <button type="button" class="mp-cta-btn" data-confirm-feed="${esc(pet.id)}">
        Send ${esc(chosen.title)} · $9.90
      </button>
    `)
  }

  function confirmFeed(petId) {
    const pet = getPet(petId)
    const chosen = FOODS.find((f) => f.id === pickedFoodId) || FOODS[0]
    if (!isFed(pet.id)) {
      state.fed.unshift({ petId: pet.id, foodTitle: chosen.title })
    }
    save()
    renderMine()
    syncNav()

    const thanksLine = `Thanks for the ${chosen.title.toLowerCase()}. Don’t tell my roommates, I’m not sharing.`
    openSheet(`
      <div style="text-align:center;padding:6px 0">
        <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" style="width:76px;height:76px;border-radius:50%;object-fit:cover;border:2.5px solid var(--coral);margin-bottom:8px" />
        <h3 class="mp-sheet-h">${esc(pet.name)} says thanks</h3>
        <p style="font-family:var(--font-serif);font-size:15px;color:var(--ink);margin:8px 0 16px">“${esc(thanksLine)}”</p>
        <button type="button" class="mp-cta-btn" data-go-mine="1">View My iPhone Widget →</button>
      </div>
    `)
    toggleVoice(pet.id, thanksLine)
  }

  function bind() {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => {
        stopVoice()
        state.tab = b.getAttribute('data-tab') === 'mine' ? 'mine' : 'today'
        save()
        if (state.tab === 'mine') renderMine()
        syncNav()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })

    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      state.tab = 'today'
      save()
      syncNav()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    document.getElementById('stickyFeedBtn').onclick = () => openFeedSheet(state.petId)
    document.getElementById('sheetBackdrop').onclick = closeSheet
    document.getElementById('sheetCloseBtn').onclick = closeSheet

    document.getElementById('openCreditsBtn').onclick = () => {
      openSheet(`
        <h3 class="mp-sheet-h">100% Real Camera Photos</h3>
        <p class="mp-sheet-p">Zero AI pet imagery. Open-licensed &amp; NineLives own real pet archives:</p>
        <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--ink-2);margin-bottom:14px">
          ${PETS.map((p) => `<div><strong>${esc(p.name)}</strong> — ${esc(p.license)}</div>`).join('')}
        </div>
      `)
    }

    document.getElementById('resetStateBtn').onclick = () => {
      localStorage.removeItem(STORAGE_KEY)
      state = loadState()
      renderStories()
      renderToday()
      renderMine()
      syncNav()
      toast('Reset complete')
    }

    document.addEventListener('click', (e) => {
      const pick = e.target.closest('[data-pick-pet]')
      if (pick) {
        stopVoice()
        state.petId = pick.getAttribute('data-pick-pet')
        state.tab = 'today'
        save()
        renderStories()
        renderToday()
        syncNav()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const vo = e.target.closest('[data-vo]')
      if (vo) {
        toggleVoice(vo.getAttribute('data-vo'))
        return
      }

      const cam = e.target.closest('[data-open-cam]')
      if (cam) {
        openCamReceipt(cam.getAttribute('data-open-cam'), cam.getAttribute('data-cam-by'))
        return
      }

      const story = e.target.closest('[data-open-story]')
      if (story) {
        openRescueStory(story.getAttribute('data-open-story'))
        return
      }

      const like = e.target.closest('[data-like]')
      if (like) {
        const id = like.getAttribute('data-like')
        const i = state.liked.indexOf(id)
        if (i >= 0) state.liked.splice(i, 1)
        else state.liked.push(id)
        save()
        renderToday()
        return
      }

      const feed = e.target.closest('[data-feed]')
      if (feed) {
        openFeedSheet(feed.getAttribute('data-feed'))
        return
      }

      const food = e.target.closest('[data-pick-food]')
      if (food) {
        pickedFoodId = food.getAttribute('data-pick-food')
        openFeedSheet(food.getAttribute('data-pet'))
        return
      }

      const confirm = e.target.closest('[data-confirm-feed]')
      if (confirm) {
        confirmFeed(confirm.getAttribute('data-confirm-feed'))
        return
      }

      const goMine = e.target.closest('[data-go-mine]')
      if (goMine) {
        closeSheet()
        state.tab = 'mine'
        save()
        renderMine()
        syncNav()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })

    // Human joins the animal thread -> BOTH the pet AND a roommate pet can react!
    document.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-chat-form]')
      if (!form) return
      e.preventDefault()
      const petId = form.getAttribute('data-chat-form')
      const input = form.querySelector('input[name="q"]')
      const txt = input ? input.value.trim() : ''
      if (!txt) return
      input.value = ''

      const pet = getPet(petId)
      if (!state.replies[petId]) state.replies[petId] = []
      state.replies[petId].push({ text: txt })
      state.replies[petId].push({
        petId: pet.id,
        text: isFed(petId)
          ? 'Wait—you bought my cans! You’re right, everyone else is wrong.'
          : pet.clapbacks[state.replies[petId].length % pet.clapbacks.length],
      })
      save()
      renderToday()
    })

    window.addEventListener(
      'scroll',
      () => {
        if (state.tab !== 'today') return
        const mid = window.innerHeight * 0.42
        for (const card of document.querySelectorAll('[data-card-pet]')) {
          const r = card.getBoundingClientRect()
          if (r.top <= mid && r.bottom >= mid) {
            const id = card.getAttribute('data-card-pet')
            if (id && id !== state.petId) {
              state.petId = id
              syncNav()
              document.querySelectorAll('.mp-pet-chip').forEach((c) => {
                c.classList.toggle('active', c.getAttribute('data-pick-pet') === id)
              })
            }
            break
          }
        }
      },
      { passive: true }
    )
  }

  renderStories()
  renderToday()
  renderMine()
  syncNav()
  bind()
})()
