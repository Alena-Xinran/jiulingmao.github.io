/* Mewpono v31 — Where AI Works for Pets
   1. Zero robotic browser TTS: 100% real recorded cat vocalizations (meows & purrs) + live AI waveform translation
   2. Every single cat's @account is visible & has a full chronological photo profile (#cat=handle)
   3. $9.90/mo = 24/7 Live Cam + Physical Shelter Food Drop + Exclusive Pod Group Chat
   4. Bidirectional Pod Agent:
      (A) Parent input -> Agent Care Action Ticket -> Real shelter care / cat behavior change
      (B) Cat's real daily habits -> Agent proactive emotional comfort + real purr audio for parents */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v31_state'

  const FOODS = [
    { id: 'pate', emoji: '🥫', title: '6 Duck Cans', note: 'Hangzhou / Chengdu drop' },
    { id: 'kibble', emoji: '🥣', title: '1.5 kg Kibble', note: 'High-protein salmon' },
    { id: 'shield', emoji: '🛡️', title: 'Dewormer + Treats', note: 'Monthly spot-on shield' },
  ]

  // 8 Full Rescue Cat Accounts (6–9 real chronological photos each) + 1 Courtyard Golden Retriever Guest (@biscuit.yard)
  const PETS = [
    {
      id: 'rusty',
      handle: 'rusty.haven',
      name: 'Rusty',
      isGuestDog: false,
      shelter: 'Hangzhou Cat Haven',
      camName: 'Bowl Cam #2',
      caretaker: 'Caretaker Lin',
      timeAgo: '14m',
      spotsFilled: 8,
      photo: './demo/series/jule-09.jpg',
      camAngles: ['./demo/series/jule-09.jpg', './demo/series/jule-07.jpg', './demo/series/jule-06.jpg'],
      camProof: './demo/series/jule-07.jpg',
      camStamp: 'BOWL CAM #2 · 17:42:08',
      beforePhoto: './demo/series/jule-01.jpg',
      beforeTag: 'Day 1 · 0.65 kg',
      afterTag: 'Now · 4.30 kg',
      audioUrl: '../web/audio/meow/can_food.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: 'Real Begging Meow · 2.6s',
      headline: 'Haven’t been fed in three days.',
      voiceLine: 'Technically Bowl Two didn’t have Bella’s name on it.',
      bio: '0.65 kg alley kitten → 4.3 kg orange boss of Bowl #2. Zero table manners, maximum purr volume.',
      habits: [
        'Rests his chin on Bowl #2’s ceramic rim for 3 quiet minutes after every duck meal',
        'Sprints from the window sofa within 4 seconds of hearing any can click open',
        'Gives Cam #2 two slow blinks right before his 10 PM sleep shift',
      ],
      liveHabitNow: 'Resting chin on Bowl #2 rim after dinner · Purring 42Hz',
      defaultCareRules: [
        'Ceramic ridge slow-feeder bowl (stops gulping)',
        '+15ml warm water mixed into evening pate',
      ],
      likes: 1642,
      vetSummary: 'Hangzhou Feline Clinic #HZ-014 → Rescued at 0.65 kg with sore gums; now 4.30 kg healthy boy.',
      license: 'Wikimedia Commons · Series "Jule" (CC BY-SA 3.0)',
      gallery: [
        { day: 'Now', img: './demo/series/jule-09.jpg', note: '4.30 kg winter coat boss at Bowl #2' },
        { day: 'Day 44', img: './demo/series/jule-08.jpg', note: 'Afternoon window patrol after lunch' },
        { day: 'Day 38', img: './demo/series/jule-07.jpg', note: 'Caught raiding Bowl #2 duck pate' },
        { day: 'Day 31', img: './demo/series/jule-06.jpg', note: 'Inspecting monthly food drop boxes' },
        { day: 'Day 24', img: './demo/series/jule-05.jpg', note: 'First week hitting 3.2 kg target' },
        { day: 'Day 18', img: './demo/series/jule-04.jpg', note: 'Post-lunch belly-up sunbeam nap' },
        { day: 'Day 11', img: './demo/series/jule-03.jpg', note: 'Gums healed — switched to chunky pate' },
        { day: 'Day 5', img: './demo/series/jule-02.jpg', note: 'Learning the fleece blanket is safe' },
        { day: 'Day 1', img: './demo/series/jule-01.jpg', note: '0.65 kg intake day · shy tiny kitten' },
      ],
      thread: [
        { petId: 'bella', text: 'You stole my duck bowl 14m ago.', proof: './demo/series/jule-07.jpg', stamp: 'BOWL CAM #2 · 17:42' },
        { petId: 'mochi', text: 'We all heard you burp on the rug.' },
        { petId: 'biscuit', text: 'Wait there was duck today??' },
      ],
      clapbacks: [
        'Wide-angle camera lens. Doesn’t count.',
        '44 grams is legally a sample, not a meal.',
      ],
      podSeed: [
        {
          kind: 'parent',
          sender: 'Sarah · Seattle (Co-Parent #3)',
          text: 'Watched Live Cam #2 — Rusty inhaled his duck pate in 35 seconds 😅 Can we switch him to a slow-feeder bowl so he stops hiccuping?',
        },
        {
          kind: 'action',
          code: 'CARE ACTION #HZ-204 · SYNCED TO CARETAKER LIN',
          text: 'Switched Bowl #2 to a ceramic ridge slow-feeder at dinner. Camera tracked Rusty’s meal pace slowing from 35s → 3m 10s, zero hiccups for 3 straight days!',
          photo: './demo/series/jule-07.jpg',
        },
        {
          kind: 'emotion',
          title: 'FROM RUSTY’S 10 PM CHIN-REST HABIT',
          text: 'Rusty just did his favorite nightly habit again: licked Bowl #2 spotless, rested his chin on the warm ceramic rim for 3 quiet minutes, and slow-blinked twice at the lens. Whatever drained you today—your little orange guy is safe, full, and already purring enough for both of you tonight.',
          audioUrl: '../web/audio/meow/sleep_purr.wav',
          audioTag: 'Play Rusty’s 3.6s Real Purr',
        },
      ],
    },
    {
      id: 'mochi',
      handle: 'mochi.haven',
      name: 'Mochi',
      isGuestDog: false,
      shelter: 'Hangzhou Cat Haven',
      camName: 'Feeder Cam #1',
      caretaker: 'Caretaker Lin',
      timeAgo: '32m',
      spotsFilled: 9,
      photo: '../media/cat-tuantuan.jpg',
      camAngles: ['../media/cat-tuantuan.jpg', './demo/real-cat-bsh-1.jpg', './demo/real-cat-tabby-1.jpg'],
      camProof: './demo/real-cat-bsh-1.jpg',
      camStamp: 'FEEDER CAM #1 · 17:19:44',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
      beforeTag: 'Day 1 · 1.2 lb',
      afterTag: 'Now · 11.9 lb',
      audioUrl: '../web/audio/meow/sleep_purr.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: 'Real Cozy Purr · 3.6s',
      headline: 'Camera lens adds four pounds.',
      voiceLine: 'Check my Day One mug photo. Being round is a triumph.',
      bio: '1.2-lb palm kitten & cone survivor → 11.9-lb silver bowling ball. Professional ceramic-dish sleeper.',
      habits: [
        'Curls completely inside his round ceramic dish whenever it rains in Hangzhou',
        'Tucks both front paws under his chest like a silver loaf for 4-hour afternoon naps',
        'Chirps once politely before tapping the treat drawer with his left paw',
      ],
      liveHabitNow: 'Curled inside round dish · Deep loaf nap',
      defaultCareRules: [
        '5-min feather wand chase before dinner (gentle cardio)',
        'Elevated ceramic bowl for neck comfort',
      ],
      likes: 2190,
      vetSummary: 'NineLives Archive (Tuantuan) → Grew from 1.2-lb kitten & E-collar recovery into an 11.9-lb healthy boss.',
      license: 'NineLivesCat Own Real Archive (Tuantuan) + CC0 Cone Archive',
      gallery: [
        { day: 'Now', img: '../media/cat-tuantuan.jpg', note: '11.9 lb round silver boss · spotless labs' },
        { day: 'Day 60', img: './demo/real-cat-bsh-1.jpg', note: 'Signature habit: sleeping inside the ceramic dish' },
        { day: 'Day 40', img: './demo/real-cat-tabby-1.jpg', note: 'Locked onto the freeze-dried duck jar' },
        { day: 'Day 21', img: './demo/series/vet-02.jpg', note: '3 days before recovery cone graduation' },
        { day: 'Day 12', img: './demo/series/vet-01.jpg', note: 'Sunbeam nap in E-collar after vet check' },
        { day: 'Day 1', img: '../media/cat-tuantuan-kitten.jpg', note: '1.2-lb tiny kitten learning to eat mousse' },
      ],
      thread: [
        { petId: 'rusty', text: 'Bro you fell asleep inside the dish.', proof: './demo/real-cat-bsh-1.jpg', stamp: 'FEEDER #1 · 17:19' },
        { petId: 'tiedan', text: 'Save three kibbles for night shift.' },
        { petId: 'biscuit', text: 'Round means more to hug honestly.' },
      ],
      clapbacks: [
        'Pure winter fluff. Zero evidence.',
        'The ceramic dish simply fits my chin.',
      ],
      podSeed: [
        {
          kind: 'parent',
          sender: 'Kenji · Seattle (Co-Parent #2)',
          text: 'Mochi is getting delightfully round 😂 Can Caretaker Lin do 5 minutes of feather-wand play before dinner so his joints stay happy?',
        },
        {
          kind: 'action',
          code: 'CARE ACTION #HZ-198 · SYNCED TO CARETAKER LIN',
          text: 'Added 5-min pre-dinner feather-wand session! Mochi did 6 bunny-kicks and 3 short sprints before eating his salmon kibble.',
          photo: '../media/cat-tuantuan.jpg',
        },
        {
          kind: 'emotion',
          title: 'FROM MOCHI’S RAINY-DAY LOAF HABIT',
          text: 'It rained in Hangzhou this afternoon, so Mochi did his clockwork habit: tucked nose-to-paws inside his round ceramic dish and purred nonstop for two hours without a single worry. Listen to his real purr below—he already handled the resting for both of you today.',
          audioUrl: '../web/audio/meow/calm.wav',
          audioTag: 'Play Mochi’s 3.6s Deep Purr',
        },
      ],
    },
    {
      id: 'bella',
      handle: 'bella.haven',
      name: 'Bella',
      isGuestDog: false,
      shelter: 'Hangzhou Cat Haven',
      camName: 'Pantry Cam #1',
      caretaker: 'Caretaker Lin',
      timeAgo: '51m',
      spotsFilled: 8,
      photo: './demo/series/bella-08.jpg',
      camAngles: ['./demo/series/bella-08.jpg', './demo/series/bella-07.jpg', './demo/series/bella-05.jpg'],
      camProof: './demo/series/bella-07.jpg',
      camStamp: 'PANTRY CAM · 17:04:19',
      beforePhoto: './demo/series/bella-01.jpg',
      beforeTag: 'Day 1 · A/G 0.36',
      afterTag: 'Day 84 · FIP Free',
      audioUrl: '../web/audio/meow/love_you.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: 'Real Sweet Meow · 0.9s',
      headline: 'Let Rusty eat first. Staying classy.',
      voiceLine: 'Eighty-four days of recovery earned me this winter mane.',
      bio: '84-day Wet FIP survivor (A/G 0.36 → 0.78). Fluffy green-eyed queen who grooms for 12 minutes every morning.',
      habits: [
        'Sits upright in the 9 AM window sunbeam grooming her chest ruff for 12 straight minutes',
        'Politely taps the pantry door twice instead of yelling when she wants mousse',
        'Sleeps stretched out on the highest warm fleece shelf overlooking the room',
      ],
      liveHabitNow: 'Grooming winter chest ruff by sunny window',
      defaultCareRules: [
        'Daily 2-min gentle chest-ruff brushing',
        'Warm chicken mousse served on flat whisker-friendly plate',
      ],
      likes: 2480,
      vetSummary: '84-Day FIP Graduation #HZ-009 → A/G ratio climbed 0.36 → 0.78; officially observation-clear!',
      license: 'Wikimedia Commons · Series "Bella" (CC BY 2.0)',
      gallery: [
        { day: 'Day 84', img: './demo/series/bella-08.jpg', note: 'FIP-free graduation portrait · full winter mane' },
        { day: 'Day 72', img: './demo/series/bella-07.jpg', note: 'Guarding the pantry door at 5 PM' },
        { day: 'Day 60', img: './demo/series/bella-06.jpg', note: 'Bright green eyes & healthy appetite' },
        { day: 'Day 45', img: './demo/series/bella-05.jpg', note: 'Mid-treatment sunbeam lounge' },
        { day: 'Day 30', img: './demo/series/bella-04.jpg', note: 'Coat fluffing back up after fever cleared' },
        { day: 'Day 18', img: './demo/series/bella-03.jpg', note: 'First week jumping onto the sofa again' },
        { day: 'Day 7', img: './demo/series/bella-02.jpg', note: 'Resting quietly during early protocol' },
        { day: 'Day 1', img: './demo/series/bella-01.jpg', note: 'Day 1 intake · tiny fragile fluffball' },
      ],
      thread: [
        { petId: 'ellie', text: 'You hissed at the pantry door twice.', proof: './demo/series/bella-07.jpg', stamp: 'PANTRY CAM · 17:04' },
        { petId: 'rusty', text: 'Fine, Bowl #1 is yours tomorrow.' },
      ],
      clapbacks: [
        'A queen never wrestles over crumbs.',
        'Chicken mousse was worth the wait.',
      ],
      podSeed: [
        {
          kind: 'parent',
          sender: 'Chloe · Boston (Co-Parent #1)',
          text: 'Bella’s whiskers are so long now! Can we serve her mousse on a flat saucer so she doesn’t get whisker fatigue?',
        },
        {
          kind: 'action',
          code: 'CARE ACTION #HZ-211 · SYNCED TO CARETAKER LIN',
          text: 'Switched Bella to a wide flat porcelain saucer! She licked every drop cleanly without backing away once.',
          photo: './demo/series/bella-08.jpg',
        },
        {
          kind: 'emotion',
          title: 'FROM BELLA’S 12-MIN MORNING GROOM HABIT',
          text: 'Bella spent 12 calm minutes in the morning sunbeam grooming her chest ruff like nothing bad ever happened to her. Eighty-four days ago she barely lifted her head—watching her take such proud care of herself is a quiet reminder that tough seasons really do pass.',
          audioUrl: '../web/audio/meow/love_you.wav',
          audioTag: 'Play Bella’s Real Sweet Chirp',
        },
      ],
    },
    {
      id: 'cola',
      handle: 'cola.alley',
      name: 'Cola',
      isGuestDog: false,
      shelter: 'Chengdu Alley Rescue',
      camName: 'Fountain Cam #3',
      caretaker: 'Caretaker Mei',
      timeAgo: '1h',
      spotsFilled: 6,
      photo: './demo/series/cola-01.jpg',
      camAngles: ['./demo/series/cola-01.jpg', './demo/series/cola-05.jpg', './demo/series/cola-07.jpg'],
      camProof: './demo/series/vet-06.jpg',
      camStamp: 'CLINIC ARCHIVE · DAY 2 CONE',
      beforePhoto: './demo/series/vet-06.jpg',
      beforeTag: 'Day 2 · Post-Op Cone',
      afterTag: 'Day 30 · Cone Off',
      audioUrl: '../web/audio/meow/door.wav',
      purrUrl: '../web/audio/meow/drink.wav',
      audioLabel: 'Real Curious Meow · 1.3s',
      headline: 'Never wore a cone. Fake news.',
      voiceLine: 'That plastic cone ruined my aerodynamics for two weeks.',
      bio: 'Post-urinary surgery black panther. Cone retired forever; visits the running water fountain 7× a day.',
      habits: [
        'Visits the ceramic running fountain 7 times a day and stares at the bubbles for 30s first',
        'Perches on the highest cat-tree tower like a tiny amber-eyed gargoyle',
        'Bats wand feathers out of mid-air with double front-paw catches',
      ],
      liveHabitNow: 'Hydration visit #6 at Fountain Cam #3',
      defaultCareRules: [
        'Running ceramic fountain refreshed twice daily',
        'Extra urinary-support moisture broth at 8 PM',
      ],
      likes: 1875,
      vetSummary: 'Chengdu Feline Urinary #CD-021 → 30 days post-op, cone off, hitting 7 fountain hydration visits/day.',
      license: 'Wikimedia Commons · Series "Cola" (CC BY-SA 2.0) + Cone (CC BY-SA 4.0)',
      gallery: [
        { day: 'Day 30', img: './demo/series/cola-01.jpg', note: 'Cone-free sleek black panther on top shelf' },
        { day: 'Day 26', img: './demo/series/cola-08.jpg', note: 'Amber-eye focus right before dinner' },
        { day: 'Day 22', img: './demo/series/cola-07.jpg', note: 'Inspecting Chengdu monthly wet-can boxes' },
        { day: 'Day 18', img: './demo/series/cola-06.jpg', note: 'Afternoon stretch after fountain visit #5' },
        { day: 'Day 14', img: './demo/series/cola-05.jpg', note: 'Feather-wand rehab leap!' },
        { day: 'Day 10', img: './demo/series/cola-04.jpg', note: 'Coat regaining glossy shine' },
        { day: 'Day 6', img: './demo/series/cola-03.jpg', note: 'Resting on warm blanket post-checkup' },
        { day: 'Day 2', img: './demo/series/vet-06.jpg', note: 'Post-op clear recovery cone era' },
      ],
      thread: [
        { petId: 'naro', text: 'Explain this lampshade photo then.', proof: './demo/series/vet-06.jpg', stamp: 'CLINIC CAM · DAY 2' },
        { petId: 'biscuit', text: 'How did you get on the fridge??' },
        { petId: 'cola', text: 'None of your business, dog.' },
      ],
      clapbacks: [
        'Delete that cone photo or the mug drops.',
        'Top shelf belongs to the void now.',
      ],
      podSeed: [
        {
          kind: 'parent',
          sender: 'Liam · Chicago (Co-Parent #4)',
          text: 'Since urinary cats need tons of hydration, can Caretaker Mei add a splash of warm duck broth to Cola’s evening water bowl?',
        },
        {
          kind: 'action',
          code: 'CARE ACTION #CD-108 · SYNCED TO CARETAKER MEI',
          text: 'Added 25ml unsalted duck broth at 8 PM! Fountain sensor logged Cola drinking for 52 straight seconds tonight.',
          photo: './demo/series/cola-07.jpg',
        },
        {
          kind: 'emotion',
          title: 'FROM COLA’S FOUNTAIN-GAZING HABIT',
          text: 'Cola just finished fountain visit #6—watched the water bubbles for half a minute, shook one wet paw, and hopped up to his favorite high perch. Go grab a sip of water for yourself right now too; Cola insists on hydrated teammates.',
          audioUrl: '../web/audio/meow/door.wav',
          audioTag: 'Play Cola’s Real Chirp',
        },
      ],
    },
    {
      id: 'fiumi',
      handle: 'fiumi.alley',
      name: 'Fiumi',
      isGuestDog: false,
      shelter: 'Chengdu Alley Rescue',
      camName: 'Sunroom Cam #2',
      caretaker: 'Caretaker Mei',
      timeAgo: '1h',
      spotsFilled: 7,
      photo: './demo/series/fiumi-07.jpg',
      camAngles: ['./demo/series/fiumi-07.jpg', './demo/series/fiumi-08.jpg', './demo/series/fiumi-05.jpg'],
      camProof: './demo/series/fiumi-05.jpg',
      camStamp: 'SUNROOM CAM #2 · 15:12:30',
      beforePhoto: './demo/series/fiumi-01.jpg',
      beforeTag: 'Day 1 · Post-Dental',
      afterTag: 'Day 26 · Pain Free',
      audioUrl: '../web/audio/meow/calm.wav',
      purrUrl: '../web/audio/meow/sleep_purr.wav',
      audioLabel: 'Real Sunbeam Purr · 3.6s',
      headline: 'Booked solid with naps till Friday.',
      voiceLine: 'Zero toothaches left. Just rotating with the afternoon sunbeam.',
      bio: 'Dental-surgery graduate who hugs a plush monkey and rotates 15° every hour to stay inside the sunbeam.',
      habits: [
        'Rotates 15 degrees across the rug every hour from 1 PM to 4 PM to track the sunbeam',
        'Keeps one ginger paw resting on his plush monkey buddy during deep naps',
        'Stretches all four legs out straight like a baguette before dinner',
      ],
      liveHabitNow: 'Solar-charging on Sunroom rug · 15h sleep streak',
      defaultCareRules: [
        'Room-temp soft pate (gentle on healed gums)',
        'Plush monkey buddy washed & placed on sun rug',
      ],
      likes: 1530,
      vetSummary: 'Chengdu Dental Rehab #CD-015 → Gingivitis dropped Grade 3 → Grade 0; eating pain-free!',
      license: 'Wikimedia Commons · Series "Fiumi" (CC BY 2.0)',
      gallery: [
        { day: 'Day 26', img: './demo/series/fiumi-07.jpg', note: 'Golden-hour portrait · zero gum soreness' },
        { day: 'Day 24', img: './demo/series/fiumi-08.jpg', note: 'Full baguette stretch in 2 PM sunbeam' },
        { day: 'Day 20', img: './demo/series/fiumi-06.jpg', note: 'Polite stare waiting for salmon pate' },
        { day: 'Day 17', img: './demo/series/fiumi-05.jpg', note: 'Unbothered 15-hour deep sleep champion' },
        { day: 'Day 13', img: './demo/series/fiumi-04.jpg', note: 'Testing sofa cushion firmness' },
        { day: 'Day 9', img: './demo/series/fiumi-03.jpg', note: 'Follow-up gum check cleared!' },
        { day: 'Day 4', img: './demo/series/fiumi-02.jpg', note: 'Starting to relax on warm couch' },
        { day: 'Day 1', img: './demo/series/fiumi-01.jpg', note: 'Day 1 post-dental · hugging plush monkey' },
      ],
      thread: [
        { petId: 'cola', text: 'You moved four inches since noon.', proof: './demo/series/fiumi-05.jpg', stamp: 'SUNROOM #2 · 15:12' },
        { petId: 'naro', text: 'Living the dream honestly.' },
      ],
      clapbacks: [
        'Solar charging requires strict stillness.',
        'Healthy gums, zero meetings.',
      ],
      podSeed: [
        {
          kind: 'emotion',
          title: 'FROM FIUMI’S SUNBEAM-TRACKING HABIT',
          text: 'Fiumi rotated three times across the sunroom rug today just to stay inside the warm light, one paw tucked over his plush monkey. He takes rest seriously—permission granted for you to slow down tonight too.',
          audioUrl: '../web/audio/meow/sleep_purr.wav',
          audioTag: 'Play Fiumi’s 3.6s Sunbeam Purr',
        },
      ],
    },
    {
      id: 'ellie',
      handle: 'ellie.haven',
      name: 'Ellie',
      isGuestDog: false,
      shelter: 'Hangzhou Cat Haven',
      camName: 'Office Desk Cam',
      caretaker: 'Caretaker Lin',
      timeAgo: '2h',
      spotsFilled: 7,
      photo: './demo/series/ellie-07.jpg',
      camAngles: ['./demo/series/ellie-07.jpg', './demo/series/ellie-05.jpg', './demo/series/ellie-08.jpg'],
      camProof: './demo/series/ellie-05.jpg',
      camStamp: 'OFFICE CAM · 15:49:12',
      beforePhoto: './demo/series/vet-04.jpg',
      beforeTag: 'Day 10 · Clinic Scale',
      afterTag: 'Day 45 · Chair Boss',
      audioUrl: '../web/audio/meow/stay_good.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: 'Real Polite Chirp · 1.4s',
      headline: 'Volunteer stood up. Chair is mine.',
      voiceLine: 'Four-second rule. I run administration now.',
      bio: 'Cat-flu graduate (+420g on vet scale) who claims any warm office chair within 4 seconds of a human standing up.',
      habits: [
        'Steals Caretaker Lin’s warm rolling chair within 4 seconds whenever he stands up',
        'Carries her green toy mouse to the food mat every morning before breakfast',
        'Supervises volunteer laptop typing by sitting inches from the spacebar',
      ],
      liveHabitNow: 'Occupying warm office chair · Purring on cushion',
      defaultCareRules: [
        'Warm fleece pad kept on spare desk chair',
        'Morning green-mouse fetch session (5 throws)',
      ],
      likes: 1730,
      vetSummary: 'Nebulizer & Scale Log #HZ-018 → Cleared FHV-1 cat flu; gained +420g steady muscle & fur.',
      license: 'Wikimedia Commons · Series "Ellie" (CC BY 2.0) + Scale (CC BY-SA 4.0)',
      gallery: [
        { day: 'Day 45', img: './demo/series/ellie-07.jpg', note: 'Executive chair boss of Hangzhou Haven' },
        { day: 'Day 39', img: './demo/series/ellie-08.jpg', note: 'Afternoon garden window watch' },
        { day: 'Day 32', img: './demo/series/ellie-05.jpg', note: 'Caught claiming the office chair in 4s' },
        { day: 'Day 26', img: './demo/series/ellie-06.jpg', note: 'Bright eyes & zero nasal congestion' },
        { day: 'Day 19', img: './demo/series/ellie-04.jpg', note: 'Sunlit floor stretch after breakfast' },
        { day: 'Day 14', img: './demo/series/ellie-03.jpg', note: 'Energy roaring back post-nebulizer' },
        { day: 'Day 10', img: './demo/series/vet-04.jpg', note: 'Clinic scale weigh-in checkup' },
        { day: 'Day 1', img: './demo/series/ellie-01.jpg', note: 'Tiny tabby kitten with green mouse toy' },
      ],
      thread: [
        { petId: 'rusty', text: 'Human is typing on a plastic stool.', proof: './demo/series/ellie-05.jpg', stamp: 'OFFICE CAM · 15:49' },
        { petId: 'bella', text: 'Never surrender lumbar support.' },
      ],
      clapbacks: [
        'Pay rent in salmon cubes for chair access.',
        'Zero sneezes, 100% executive authority.',
      ],
      podSeed: [
        {
          kind: 'emotion',
          title: 'FROM ELLIE’S CHAIR-WARMING HABIT',
          text: 'Ellie carried her little green toy mouse over to the desk chair today and curled up right on the warm cushion while Caretaker Lin worked. If you’re still stuck at a desk right now, consider Ellie your tiny co-worker keeping you company.',
          audioUrl: '../web/audio/meow/stay_good.wav',
          audioTag: 'Play Ellie’s Real Co-Worker Chirp',
        },
      ],
    },
    {
      id: 'naro',
      handle: 'naro.alley',
      name: 'Naro',
      isGuestDog: false,
      shelter: 'Chengdu Alley Rescue',
      camName: 'Courtyard Cam #1',
      caretaker: 'Caretaker Mei',
      timeAgo: '3h',
      spotsFilled: 5,
      photo: './demo/series/naro-06.jpg',
      camAngles: ['./demo/series/naro-06.jpg', './demo/series/naro-08.jpg', './demo/series/naro-07.jpg'],
      camProof: './demo/series/naro-08.jpg',
      camStamp: 'COURTYARD CAM · 16:58:00',
      beforePhoto: './demo/series/naro-01.jpg',
      beforeTag: 'Day 1 · 39.8°C Fever',
      afterTag: 'Day 24 · Full Opera',
      audioUrl: '../web/audio/meow/food_wet.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: 'Real Dinner Opera Meow · 2.6s',
      headline: 'Quietly enjoying flowers. Not yelling.',
      voiceLine: 'Supper was two minutes late. Someone had to speak up.',
      bio: 'Found voiceless in a damp alley with a 39.8°C fever → ice-blue-eyed flame-point tenor who sings at 4:58 PM sharp.',
      habits: [
        'Starts singing his dramatic dinner aria at 4:58 PM sharp—two minutes before feeding time',
        'Sniffs the pink courtyard blossoms every morning after breakfast #1',
        'Washes both toasted-cream front paws meticulously for 5 minutes post-meal',
      ],
      liveHabitNow: 'Sniffing pink courtyard blossoms · Lungs 100% clear',
      defaultCareRules: [
        'Dinner served promptly at 5:00 PM warmed to 38°C',
        'Daily damp-cloth eye & pink-nose wipe',
      ],
      likes: 1590,
      vetSummary: 'Chengdu URI Recovery #CD-025 → Fever 39.8°C → 38.4°C; lungs clear & full voice restored!',
      license: 'Wikimedia Commons · Series "Naro" (CC BY-SA 4.0)',
      gallery: [
        { day: 'Day 24', img: './demo/series/naro-06.jpg', note: 'Admiring pink courtyard blossoms · voice restored' },
        { day: 'Day 22', img: './demo/series/naro-07.jpg', note: 'Macro check: clear blue eyes & spotless pink nose' },
        { day: 'Day 20', img: './demo/series/naro-08.jpg', note: '4:58 PM courtyard dinner countdown patrol' },
        { day: 'Day 16', img: './demo/series/naro-05.jpg', note: 'Grooming toasted-cream flame-point coat' },
        { day: 'Day 13', img: './demo/series/naro-04.jpg', note: 'Post-lunch paw wash caught on patio cam' },
        { day: 'Day 9', img: './demo/series/naro-03.jpg', note: 'Climbing strength returned on garden stone' },
        { day: 'Day 4', img: './demo/series/naro-02.jpg', note: 'First cautious step into sunlight after fever broke' },
        { day: 'Day 1', img: './demo/series/naro-01.jpg', note: 'Day 1 intake · voiceless & shivering in alley' },
      ],
      thread: [
        { petId: 'cola', text: 'You screamed at 4:58 PM on the dot.', proof: './demo/series/naro-08.jpg', stamp: 'PATIO MIC · 16:58' },
        { petId: 'mochi', text: 'Bro thinks he’s in a cologne ad.' },
      ],
      clapbacks: [
        'Two minutes late is practically famine.',
        'My lungs work now and everyone will hear me.',
      ],
      podSeed: [
        {
          kind: 'emotion',
          title: 'FROM NARO’S FLOWER-SNIFFING HABIT',
          text: 'Three weeks ago Naro couldn’t even make a sound; today he sang his 4:58 PM dinner aria right on cue, ate every bite, and went outside to sniff the pink courtyard flowers. Remember to step away and take one deep breath today too.',
          audioUrl: '../web/audio/meow/food_wet.wav',
          audioTag: 'Play Naro’s Real Dinner Meow',
        },
      ],
    },
    {
      id: 'tiedan',
      handle: 'tiedan.haven',
      name: 'Tiedan',
      isGuestDog: false,
      shelter: 'Hangzhou Cat Haven',
      camName: 'Pantry Cam #2',
      caretaker: 'Caretaker Lin',
      timeAgo: '4h',
      spotsFilled: 7,
      photo: '../media/cat-tiedan-1.jpg',
      camAngles: ['../media/cat-tiedan-1.jpg', '../media/cat-tiedan-2.jpg', './demo/real-cat-tabby-1.jpg'],
      camProof: '../media/cat-tiedan-2.jpg',
      camStamp: 'PANTRY CAM #2 · 13:05:27',
      beforePhoto: '../media/cat-tiedan-2.jpg',
      beforeTag: 'Archive · Stare Mode',
      afterTag: 'Today · 4.9 kg Boss',
      audioUrl: '../web/audio/meow/greeting.wav',
      purrUrl: '../web/audio/meow/calm.wav',
      audioLabel: 'Real Greeting Meow · 0.9s',
      headline: 'Just checking the cabinet latch.',
      voiceLine: 'Eleven minutes of eye contact opens any treat jar.',
      bio: '4.9 kg Zen master of Hangzhou Haven. Never meows frantically—just stares quietly until humans open the snack cabinet.',
      habits: [
        'Sits motionless facing the snack cabinet for 11 straight minutes until volunteers cave',
        'Head-boops newly rescued kittens gently on their first week out of quarantine',
        'Sleeps with one paw hooked over his favorite scratching post',
      ],
      liveHabitNow: '11-minute Zen stare at snack cabinet',
      defaultCareRules: [
        '2 freeze-dried chicken cubes tucked into puzzle mat at 2 PM',
        'Sisal scratching post anchored beside pantry',
      ],
      likes: 1680,
      vetSummary: 'NineLives Real Archive (Tiedan) → 4.90 kg prime health, undefeated Zen staring champion.',
      license: 'NineLivesCat Own Real Archive (Tiedan)',
      gallery: [
        { day: 'Now', img: '../media/cat-tiedan-1.jpg', note: '4.9 kg Zen boss · undefeated cabinet stare' },
        { day: 'Day 30', img: '../media/cat-tiedan-2.jpg', note: 'Caught 11 minutes into silent treat negotiation' },
        { day: 'Day 18', img: './demo/real-cat-tabby-1.jpg', note: 'Amber-eye focus during afternoon puzzle snack' },
        { day: 'Day 12', img: './demo/real-cat-home-1.jpg', note: 'Post-snack sunbeam lounge' },
        { day: 'Day 6', img: './demo/real-cat-home-2.jpg', note: 'Checking on roommates after lunch' },
        { day: 'Day 1', img: './demo/real-cat-home-4.jpg', note: 'First week settling into Hangzhou Haven' },
      ],
      thread: [
        { petId: 'mochi', text: 'Stared 11 mins till volunteer caved.', proof: '../media/cat-tiedan-2.jpg', stamp: 'PANTRY CAM · 13:05' },
        { petId: 'biscuit', text: 'Teach me that stare please.' },
      ],
      clapbacks: [
        'Patience beats barking, Biscuit.',
        'Latch passed inspection. Chicken was great.',
      ],
      podSeed: [
        {
          kind: 'emotion',
          title: 'FROM TIEDAN’S ZEN PATIENCE HABIT',
          text: 'Tiedan sat calmly in front of the pantry for 11 quiet minutes today—zero panic, zero rushing—and sure enough got his two freeze-dried chicken cubes. Quiet persistence works; don’t rush yourself so hard today.',
          audioUrl: '../web/audio/meow/greeting.wav',
          audioTag: 'Play Tiedan’s Real Greeting Chirp',
        },
      ],
    },
    {
      id: 'biscuit',
      handle: 'biscuit.yard',
      name: 'Biscuit',
      isGuestDog: true,
      shelter: 'Hangzhou Courtyard Neighbor',
      camName: 'Patio Gate Cam',
      caretaker: 'Caretaker Lin',
      timeAgo: '2h',
      spotsFilled: 7,
      photo: './demo/real-dog-golden-1.jpg',
      camAngles: ['./demo/real-dog-golden-1.jpg', './demo/real-dog-golden-2.jpg'],
      camProof: './demo/real-dog-golden-2.jpg',
      camStamp: 'PATIO CAM · 16:20:11',
      beforePhoto: './demo/real-dog-golden-2.jpg',
      beforeTag: 'Day 1 · Muddy Stray',
      afterTag: 'Now · Patio Buddy',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Happy Tail Thump · Patio Mic',
      headline: 'Guarding the cats’ snacks for safety.',
      voiceLine: 'Everyone here hisses at me, yet I still love them all.',
      bio: 'Courtyard golden retriever neighbor who presses his nose against the sunroom glass hoping Cola becomes his friend.',
      habits: [
        'Wags his tail against the patio glass every morning when Rusty eats breakfast',
        'Nudges stray kibble bags closer to the cat sunroom door',
      ],
      liveHabitNow: 'Wagging tail outside sunroom glass · Patio Peacekeeper',
      defaultCareRules: [
        'Afternoon courtyard fetch & brush session',
      ],
      likes: 2310,
      vetSummary: 'Courtyard Rescue Golden #HZ-D01 → 28 kg gentle giant who watches over the cat sunroom patio.',
      license: 'Open-License Real Camera Golden Retriever Archive',
      gallery: [
        { day: 'Now', img: './demo/real-dog-golden-1.jpg', note: 'Patio peacekeeper smiling outside cat sunroom' },
        { day: 'Day 14', img: './demo/real-dog-golden-2.jpg', note: 'Caught drooling near the salmon kibble delivery' },
      ],
      thread: [
        { petId: 'cola', text: 'Drool on the floor says otherwise.', proof: './demo/real-dog-golden-2.jpg', stamp: 'PATIO CAM · 16:20' },
        { petId: 'mochi', text: 'Stay on your side of the glass, big guy.' },
        { petId: 'rusty', text: 'He’s alright. He pushes cans closer.' },
      ],
      clapbacks: [
        'Tail wagging intensifies!! Best friends now?!',
        'Only sniffed the salmon bag for safety!',
      ],
      podSeed: [],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          tab: ['today', 'cats', 'pod', 'profile'].includes(s.tab) ? s.tab : 'today',
          petId: s.petId || 'rusty',
          liked: Array.isArray(s.liked) ? s.liked : [],
          fed: Array.isArray(s.fed) ? s.fed : [],
          replies: s.replies && typeof s.replies === 'object' ? s.replies : {},
          podMsgs: s.podMsgs && typeof s.podMsgs === 'object' ? s.podMsgs : {},
          careRules: s.careRules && typeof s.careRules === 'object' ? s.careRules : {},
        }
      }
    } catch (_) {}
    return { tab: 'today', petId: 'rusty', liked: [], fed: [], replies: {}, podMsgs: {}, careRules: {} }
  }

  let state = loadState()
  let activeAudio = null
  let playingKey = null
  let voTimer = null
  let pickedFoodId = 'pate'
  let camAngleIndex = 0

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

  function getPet(idOrHandle) {
    const clean = String(idOrHandle || '').replace(/^@/, '').toLowerCase()
    return (
      PETS.find((p) => p.id === clean || p.handle.toLowerCase() === clean) ||
      PETS[0]
    )
  }

  function getCatAccounts() {
    return PETS.filter((p) => !p.isGuestDog)
  }

  function isFed(id) {
    return state.fed.find((f) => f.petId === id) || null
  }

  function getPetCareRules(pet) {
    const custom = state.careRules[pet.id] || []
    return custom.concat(pet.defaultCareRules || [])
  }

  function getPodMessages(pet) {
    const seed = pet.podSeed || []
    const custom = state.podMsgs[pet.id] || []
    return seed.concat(custom)
  }

  function sanctuaryTimeNow() {
    try {
      return new Date().toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Shanghai',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }) + ' CST'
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
    toast._t = setTimeout(() => el.classList.add('hidden'), 2400)
  }

  // ── 1. 100% REAL CAT AUDIO ENGINE (Zero Robotic window.speechSynthesis!) ──
  function playGentleTailChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      ;[180, 220].forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.14)
        gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + idx * 0.14 + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.14 + 0.13)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(ctx.currentTime + idx * 0.14)
        osc.stop(ctx.currentTime + idx * 0.14 + 0.14)
      })
    } catch (_) {}
  }

  function stopVoice() {
    clearTimeout(voTimer)
    if (activeAudio) {
      try {
        activeAudio.pause()
        activeAudio.currentTime = 0
      } catch (_) {}
      activeAudio = null
    }
    document.querySelectorAll('.mp-sound-dot.playing, .mp-audio-pill.playing').forEach((el) => {
      el.classList.remove('playing')
    })
    document.querySelectorAll('.mp-vo-toast.show').forEach((el) => {
      el.classList.remove('show')
    })
    playingKey = null
  }

  function playRealPetAudio(petId, opts) {
    const options = opts || {}
    const key = options.key || `card_${petId}`
    if (playingKey === key) {
      stopVoice()
      return
    }
    stopVoice()

    const pet = getPet(petId)
    const src = options.audioUrl !== undefined ? options.audioUrl : pet.audioUrl
    const line = options.line || pet.voiceLine
    playingKey = key

    const btn = options.btnEl || document.querySelector(`[data-vo="${pet.id}"]`)
    const sub = document.getElementById(`vo_${pet.id}`)
    if (btn) btn.classList.add('playing')
    if (sub && !options.noOverlay) {
      sub.innerHTML = `<span><em class="mp-vo-tag">🐾 Real Mic → AI:</em>“${esc(line)}”</span>`
      sub.classList.add('show')
    }

    if (src) {
      try {
        const audio = new Audio(src)
        audio.volume = 0.88
        activeAudio = audio
        audio.onended = () => {
          if (playingKey === key) voTimer = setTimeout(stopVoice, 1100)
        }
        audio.play().catch(() => {
          toast('Tap again to enable real cat audio')
        })
      } catch (_) {}
    } else {
      playGentleTailChime()
    }

    voTimer = setTimeout(stopVoice, 4600)
  }

  // ── 2. NAVIGATION & URL HASH (#cat=rusty.haven, #cats, #pod, #today) ──
  function setView(tab, petId, skipScroll) {
    stopVoice()
    if (petId) state.petId = getPet(petId).id
    state.tab = tab
    save()

    const isToday = tab === 'today'
    const isCats = tab === 'cats'
    const isProfile = tab === 'profile'
    const isPod = tab === 'pod'

    document.getElementById('tabBtnToday').classList.toggle('active', isToday)
    document.getElementById('tabBtnCats').classList.toggle('active', isCats || isProfile)
    document.getElementById('tabBtnPod').classList.toggle('active', isPod)

    document.getElementById('viewToday').classList.toggle('hidden', !isToday)
    document.getElementById('viewCats').classList.toggle('hidden', !isCats)
    document.getElementById('viewProfile').classList.toggle('hidden', !isProfile)
    document.getElementById('viewPod').classList.toggle('hidden', !isPod)

    if (isToday) {
      renderStories()
      renderToday()
      history.replaceState(null, '', '#today')
    } else if (isCats) {
      renderCatsDirectory()
      history.replaceState(null, '', '#cats')
    } else if (isProfile) {
      const pet = getPet(state.petId)
      renderProfileView(pet)
      history.replaceState(null, '', `#cat=${pet.handle}`)
    } else if (isPod) {
      renderPodView()
      history.replaceState(null, '', '#pod')
    }

    syncBottomPill()
    if (!skipScroll) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function syncBottomPill() {
    const dock = document.getElementById('floatDock')
    if (!dock) return
    // Hide floating dock inside Pod Chat so the chat input bar is unobstructed
    if (state.tab === 'pod') {
      dock.classList.add('hidden')
      return
    }
    dock.classList.remove('hidden')

    const rawPet = getPet(state.petId)
    const pet = rawPet.isGuestDog ? PETS[0] : rawPet
    const rec = isFed(pet.id)
    const lbl = document.getElementById('stickyFeedLabel')
    const sub = document.getElementById('stickyFeedSub')
    if (rec) {
      lbl.textContent = `💬 Open @${pet.id} Pod Chat`
      sub.textContent = `Live + ${rec.foodTitle} Active`
    } else {
      lbl.textContent = `Join @${pet.id} Pod · $9.90/mo`
      sub.textContent = 'Live + Food + Chat'
    }
  }

  // ── 3. TODAY STREAM (Clean v30 Aesthetic + Visible Clickable @Cat Accounts) ──
  function renderStories() {
    const el = document.getElementById('petStoriesTrack')
    if (!el) return
    el.innerHTML = PETS.map((p) => `
      <button type="button" class="mp-pet-chip ${p.id === state.petId ? 'active' : ''}" data-open-account="${esc(p.id)}" title="Open @${esc(p.handle)}">
        <span class="mp-pet-ring">
          <img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" />
          <span class="mp-live-pip" aria-hidden="true"></span>
        </span>
        <span class="mp-pet-label">@${esc(p.id)}</span>
      </button>
    `).join('')
  }

  function renderPostCard(pet, eager) {
    const liked = state.liked.includes(pet.id)
    const count = pet.likes + (liked ? 1 : 0)
    const userReplies = state.replies[pet.id] || []
    const rec = isFed(pet.id)

    return `
      <article class="mp-post" data-card-pet="${esc(pet.id)}">
        <!-- Visible Single-Cat @Account Header -->
        <div class="mp-post-top">
          <button type="button" class="mp-acct-trigger" data-open-account="${esc(pet.id)}">
            <img class="mp-acct-avatar" src="${esc(pet.photo)}" alt="${esc(pet.name)}" loading="lazy" />
            <span class="mp-acct-meta">
              <span class="mp-acct-name-row">
                <h2 class="mp-post-name">${esc(pet.name)}</h2>
                <span class="mp-acct-handle">@${esc(pet.handle)}</span>
              </span>
              <span class="mp-acct-sub">
                <i class="mp-live-dot-sm"></i>
                <span>${esc(pet.camName)} · ${esc(pet.timeAgo)}</span>
              </span>
            </span>
          </button>
          <button type="button" class="mp-acct-pill" data-open-account="${esc(pet.id)}">
            ${rec ? '✓ My Pod' : `Profile · ${(pet.gallery || []).length}`} →
          </button>
        </div>

        <!-- 100% Clean Unobstructed Real Photo + Real Cat Mic Button -->
        <div class="mp-photo-box" data-dbl="${esc(pet.id)}">
          <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" loading="${eager ? 'eager' : 'lazy'}" />
          <div class="mp-vo-toast" id="vo_${esc(pet.id)}"></div>
          <button type="button" class="mp-sound-dot" data-vo="${esc(pet.id)}" aria-label="Hear ${esc(pet.name)} real meow">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>${pet.isGuestDog ? 'Mic' : 'Meow'}</span>
            <span class="mp-wave-bars" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>

        <!-- Crisp 4-6 Word Title -->
        <h3 class="mp-headline">${esc(pet.headline)}</h3>

        <!-- Animal-to-Animal Chat Thread (Every Commenter's @Account Clickable + [CAM] Receipt) -->
        <div class="mp-thread">
          ${pet.thread.map((m) => {
            const mate = getPet(m.petId)
            return `
              <div class="mp-msg">
                <div class="mp-msg-left">
                  <button type="button" data-open-account="${esc(mate.id)}" title="Open @${esc(mate.handle)}">
                    <img class="mp-msg-avatar" src="${esc(mate.photo)}" alt="${esc(mate.name)}" loading="lazy" />
                  </button>
                  <div class="mp-msg-line">
                    <button type="button" data-open-account="${esc(mate.id)}"><strong>@${esc(mate.id)}</strong></button>
                    <span>${esc(m.text)}</span>
                  </div>
                </div>
                ${m.proof ? `
                  <button type="button" class="mp-cam-thumb" data-open-cam="${esc(pet.id)}" data-cam-by="${esc(mate.name)}" title="Tap to view feeder cam receipt">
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
                    <button type="button" data-open-account="${esc(p.id)}"><img class="mp-msg-avatar" src="${esc(p.photo)}" alt="${esc(p.name)}" /></button>
                    <div class="mp-msg-line"><button type="button" data-open-account="${esc(p.id)}"><strong>@${esc(p.id)}</strong></button><span>${esc(r.text)}</span></div>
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
            <button type="button" class="mp-story-link" data-open-live="${esc(pet.id)}">● Live Cam</button>
            ${!pet.isGuestDog ? `<button type="button" class="mp-story-link" data-go-pod="${esc(pet.id)}">Pod Chat</button>` : ''}
          </div>

          <form class="mp-quick-input" data-chat-form="${esc(pet.id)}">
            <input type="text" name="q" placeholder="Tease @${esc(pet.id)}..." autocomplete="off" />
          </form>
        </div>
      </article>
    `
  }

  function renderToday() {
    const stage = document.getElementById('todayStage')
    if (!stage) return
    stage.innerHTML = PETS.map((p, idx) => renderPostCard(p, idx < 2)).join('')
  }

  // ── 4. CATS DIRECTORY & SINGLE-CAT @ACCOUNT PAGE ──
  function renderCatsDirectory() {
    const stage = document.getElementById('catsStage')
    if (!stage) return
    const cats = getCatAccounts()

    stage.innerHTML = `
      <div class="mp-dir-intro">
        <h2>Sanctuary Cat Accounts</h2>
        <p>Every rescue cat runs its own verified account. Tap any cat to inspect their timeline, habits, Live Cam &amp; $9.90/mo Pod.</p>
      </div>
      ${cats.map((c) => {
        const rec = isFed(c.id)
        const seatCount = Math.min(10, c.spotsFilled + (rec ? 1 : 0))
        const thumbs = (c.gallery || []).slice(0, 3)
        return `
          <div class="mp-dir-card">
            <div class="mp-dir-head">
              <button type="button" class="mp-acct-trigger" data-open-account="${esc(c.id)}">
                <img class="mp-acct-avatar" src="${esc(c.photo)}" alt="${esc(c.name)}" style="width:46px;height:46px" />
                <span class="mp-acct-meta">
                  <span class="mp-acct-name-row">
                    <strong class="mp-post-name" style="font-size:18px">${esc(c.name)}</strong>
                    <span class="mp-acct-handle" style="color:var(--coral-deep)">@${esc(c.handle)}</span>
                  </span>
                  <span class="mp-acct-sub"><i class="mp-live-dot-sm"></i> ${esc(c.shelter)} · Pod ${seatCount}/10</span>
                </span>
              </button>
              <button type="button" class="mp-acct-pill" data-open-account="${esc(c.id)}">
                ${rec ? '✓ Joined' : 'Open Account →'}
              </button>
            </div>
            <div style="font-size:12.5px;color:var(--ink-2);line-height:1.42">
              <strong>Habit:</strong> ${esc((c.habits && c.habits[0]) || c.bio)}
            </div>
            <button type="button" class="mp-dir-thumbs" data-open-account="${esc(c.id)}">
              ${thumbs.map((t) => `<img src="${esc(t.img)}" alt="${esc(t.note)}" loading="lazy" />`).join('')}
            </button>
          </div>
        `
      }).join('')}
    `
  }

  function renderProfileView(pet) {
    const stage = document.getElementById('profileStage')
    if (!stage) return
    const rec = isFed(pet.id)
    const seatCount = Math.min(10, pet.spotsFilled + (rec ? 1 : 0))
    const gal = pet.gallery || []

    stage.innerHTML = `
      <div class="mp-back-row">
        <button type="button" class="mp-back-btn" data-back-today="1">← Today Feed</button>
        <button type="button" class="mp-acct-pill" data-open-cats="1">All Cat Accounts (${getCatAccounts().length})</button>
      </div>

      <div class="mp-prof-card">
        <div class="mp-prof-top">
          <button type="button" class="mp-prof-avatar-btn" data-open-live="${esc(pet.id)}" title="Watch Live Cam">
            <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" />
            <span class="mp-prof-live-tag">● LIVE</span>
          </button>
          <div>
            <h1 class="mp-prof-title">${esc(pet.name)}</h1>
            <div class="mp-prof-handle">@${esc(pet.handle)} · ${esc(pet.shelter)}</div>
            <div class="mp-prof-stats">
              <span><strong>${gal.length}</strong> photos</span>
              <span><strong>${seatCount}/10</strong> pod parents</span>
              <span><strong>${esc(pet.camName)}</strong></span>
            </div>
          </div>
        </div>

        <p class="mp-prof-bio">${esc(pet.bio)}</p>

        <!-- Real Cat Vocalization + AI Translation Pill (Zero Robotic TTS) -->
        <div style="margin-bottom:12px">
          <button type="button" class="mp-audio-pill" data-prof-vo="${esc(pet.id)}">
            <span>🔊 ${esc(pet.audioLabel)}</span>
            <span style="color:var(--ink-3);font-weight:500">· “${esc(pet.voiceLine)}”</span>
          </button>
        </div>

        <!-- Cat's Observed Daily Habits (Used by Agent to Support Parents) -->
        <div class="mp-habit-box">
          <div class="mp-habit-title">🐾 Observed Daily Habits (${esc(pet.caretaker)} &amp; Cam AI)</div>
          ${(pet.habits || []).map((h) => `<div>• ${esc(h)}</div>`).join('')}
        </div>

        <div class="mp-prof-actions">
          ${!pet.isGuestDog ? (
            rec
              ? `<button type="button" class="mp-btn-coral" data-go-pod="${esc(pet.id)}">💬 Enter @${esc(pet.id)} Pod Group Chat</button>`
              : `<button type="button" class="mp-btn-coral" data-feed="${esc(pet.id)}">Join $9.90/mo Pod (Live + Food + Chat)</button>`
          ) : ''}
          <button type="button" class="mp-btn-outline" data-open-live="${esc(pet.id)}">📹 Live Cam</button>
          <button type="button" class="mp-btn-outline" data-open-story="${esc(pet.id)}">🩺 Day 1 → Now</button>
        </div>
      </div>

      <div class="mp-grid-title">@${esc(pet.handle)} · Chronological Real Photos (${gal.length})</div>
      <div class="mp-photo-grid">
        ${gal.map((g, idx) => `
          <button type="button" class="mp-grid-cell" data-open-gallery="${esc(pet.id)}" data-gal-idx="${idx}">
            <img src="${esc(g.img)}" alt="${esc(g.note)}" loading="lazy" />
            <span class="mp-grid-day">${esc(g.day)}</span>
          </button>
        `).join('')}
      </div>
    `
  }

  // ── 5. $9.90/MO POD GROUP CHAT: Live Cam + Shelter Food + Bidirectional Agent ──
  function renderPodView() {
    const stage = document.getElementById('podStage')
    if (!stage) return
    const cats = getCatAccounts()
    let activeCat = getPet(state.petId)
    if (activeCat.isGuestDog) activeCat = cats[0]
    state.petId = activeCat.id

    const rec = isFed(activeCat.id)
    const rules = getPetCareRules(activeCat)
    const msgs = getPodMessages(activeCat)
    const angles = activeCat.camAngles || [activeCat.photo]
    const curCamImg = angles[camAngleIndex % angles.length]
    const seatCount = Math.min(10, activeCat.spotsFilled + (rec ? 1 : 0))

    stage.innerHTML = `
      <!-- Switch Between Rescue Cat Pods -->
      <div class="mp-pod-switcher" role="tablist" aria-label="Switch Cat Pod">
        ${cats.map((c) => {
          const joined = isFed(c.id)
          return `
            <button type="button" class="mp-pod-tab ${c.id === activeCat.id ? 'active' : ''}" data-switch-pod="${esc(c.id)}">
              <img src="${esc(c.photo)}" alt="${esc(c.name)}" />
              <span>@${esc(c.id)}${joined ? ' ✓' : ''}</span>
            </button>
          `
        }).join('')}
      </div>

      <!-- 1. Included Live Sanctuary Cam Stream -->
      <div class="mp-live-card">
        <img src="${esc(curCamImg)}" alt="${esc(activeCat.name)} live sanctuary cam" />
        <div class="mp-live-top">
          <span class="mp-live-badge">
            <i class="mp-live-pulse"></i>
            <span>${esc(activeCat.camName.toUpperCase())} · <span class="js-sanctuary-clock">${esc(sanctuaryTimeNow())}</span></span>
          </span>
          <button type="button" class="mp-live-angle-btn" data-cycle-cam="1">Switch Angle ↻</button>
        </div>
        <div class="mp-live-bottom">
          <span class="mp-live-habit-pill">🐾 Habit now: ${esc(activeCat.liveHabitNow)}</span>
          <button type="button" class="mp-live-angle-btn" data-pod-purr="${esc(activeCat.id)}">🔊 Purr Mic</button>
        </div>
      </div>

      <!-- 2 & 3. Shelter Food Drop + Bidirectional Exclusive Pod Group Chat -->
      <div class="mp-chat-shell">
        <div class="mp-chat-head">
          <div>
            <h2 class="mp-chat-title">@${esc(activeCat.handle)} · Pod Group Chat</h2>
            <div class="mp-chat-sub">${esc(activeCat.name)}’s Habit Agent · ${esc(activeCat.caretaker)} · ${seatCount}/10 Co-Parents</div>
          </div>
          <button type="button" class="mp-food-badge" data-feed="${esc(activeCat.id)}">
            ${rec ? `🥫 ${esc(rec.foodTitle)} ✓` : '🔓 Join $9.90/mo'}
          </button>
        </div>

        <!-- Direction 1 Proof: Active Parent-Shaped Care Habits synced to Shelter -->
        <div class="mp-rules-box">
          <div class="mp-rules-label">📋 Parent-Shaped Care Rules Active at ${esc(activeCat.shelter)}</div>
          <div class="mp-rules-list">
            ${rules.map((r) => `<span class="mp-rule-pill">✓ ${esc(r)}</span>`).join('')}
          </div>
        </div>

        <!-- Group Chat Stream -->
        <div class="mp-chat-list" id="podChatList">
          ${msgs.map((m, idx) => renderPodMessageHtml(activeCat, m, idx)).join('')}
        </div>

        <!-- One-Tap Prompts to Experience Both Agent Directions -->
        <div class="mp-prompt-row">
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Add 2 spoons of warm water to dinner so ${esc(activeCat.name)} drinks more">💧 +Warm water at dinner</button>
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Play 5 mins of feather wand after nap so ${esc(activeCat.name)} exercises">🪶 +5m feather-wand play</button>
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Move ${esc(activeCat.name)}'s fleece bed closer to the sunny window">☀️ Move bed to sunbeam</button>
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Long exhausting day at work today, how is ${esc(activeCat.name)} doing?">😮‍💨 Exhausted today — comfort me</button>
        </div>

        <form class="mp-pod-form" id="podChatForm" data-pod-pet="${esc(activeCat.id)}">
          <input type="text" name="msg" placeholder="Suggest a care habit change, or share your mood (EN / 中文)..." autocomplete="off" />
          <button type="submit" class="mp-pod-send">Send</button>
        </form>
      </div>
    `

    const listEl = document.getElementById('podChatList')
    if (listEl) listEl.scrollTop = listEl.scrollHeight
  }

  function renderPodMessageHtml(pet, m, idx) {
    if (m.kind === 'me') {
      return `
        <div class="mp-cmsg me">
          <span class="mp-cmsg-av-badge">YOU</span>
          <div class="mp-cmsg-bubble">${esc(m.text)}</div>
        </div>
      `
    }
    if (m.kind === 'parent') {
      return `
        <div class="mp-cmsg">
          <span class="mp-cmsg-av-badge">POD</span>
          <div class="mp-cmsg-bubble">
            <div class="mp-cmsg-sender">${esc(m.sender)}</div>
            <div>${esc(m.text)}</div>
          </div>
        </div>
      `
    }
    if (m.kind === 'action') {
      return `
        <div class="mp-cmsg">
          <img class="mp-cmsg-av" src="${esc(pet.photo)}" alt="${esc(pet.name)}" />
          <div class="mp-cmsg-bubble action-card">
            <div class="mp-card-kicker">📋 ${esc(m.code)}</div>
            <div>${esc(m.text)}</div>
            ${m.photo ? `<img class="mp-chat-photo" src="${esc(m.photo)}" alt="Shelter care proof" />` : ''}
          </div>
        </div>
      `
    }
    // Direction 2: Habit -> Emotional Value Card
    const audioKey = `pod_vo_${pet.id}_${idx}`
    return `
      <div class="mp-cmsg">
        <img class="mp-cmsg-av" src="${esc(pet.photo)}" alt="${esc(pet.name)}" />
        <div class="mp-cmsg-bubble emotion-card">
          <div class="mp-card-kicker" style="color:var(--coral-deep)">💛 ${esc(m.title || `FROM ${pet.name.toUpperCase()}’S DAILY HABIT`)}</div>
          <div>${esc(m.text)}</div>
          ${m.photo ? `<img class="mp-chat-photo" src="${esc(m.photo)}" alt="${esc(pet.name)}" />` : ''}
          ${m.audioUrl ? `
            <button type="button" class="mp-audio-pill" data-chat-audio="${esc(m.audioUrl)}" data-chat-key="${esc(audioKey)}">
              <span>🔊 ${esc(m.audioTag || 'Play Real Cat Purr')}</span>
            </button>
          ` : ''}
        </div>
      </div>
    `
  }

  // Bidirectional Agent Brain (Supports both English & Chinese parent messages!)
  function handlePodUserMessage(petId, text) {
    const pet = getPet(petId)
    if (!state.podMsgs[pet.id]) state.podMsgs[pet.id] = []
    state.podMsgs[pet.id].push({ kind: 'me', text })
    save()
    renderPodView()

    const lower = text.toLowerCase()
    const isCareDirective =
      /water|drink|hydration|slow|bowl|dish|play|wand|toy|exercise|run|diet|weight|sun|window|bed|blanket|warm|brush|groom|snack|treat|pate|can|food|水|喝|慢食|碗|玩|逗猫|运动|减肥|晒|太阳|窗|窝|毯|梳毛|冻干|罐头|加餐|换|挪/.test(lower)

    setTimeout(() => {
      if (isCareDirective) {
        // Direction 1: Parent input -> Agent translates into Shelter Care Action & updates cat's real routine!
        let shortRule = 'Custom parent care adjustment'
        let outcome = ''
        if (/water|drink|hydration|水|喝/.test(lower)) {
          shortRule = '+20ml warm water mixed into dinner'
          outcome = `Agent synced your hydration request to ${pet.caretaker} → Added 2 spoons of 38°C warm water into ${pet.name}’s evening pate. ${pet.name} lapped up all the broth first before eating the meat—extra 25ml hydration logged!`
        } else if (/play|wand|toy|exercise|run|玩|逗猫|运动|减肥/.test(lower)) {
          shortRule = '5-min feather-wand play after afternoon nap'
          outcome = `Agent scheduled a 5-min feather-wand session with ${pet.caretaker} → ${pet.name} did 7 energetic pounces after waking up, then trotted straight to ${pet.camName} looking super proud.`
        } else if (/sun|window|bed|blanket|warm|晒|太阳|窗|窝|毯|挪/.test(lower)) {
          shortRule = 'Fleece bed moved into afternoon sunbeam spot'
          outcome = `Agent notified ${pet.caretaker} → Moved ${pet.name}’s fleece pad right under the warm sunny window. Within 3 minutes ${pet.name} kneaded the blanket twice and curled into a warm loaf!`
        } else if (/slow|bowl|dish|慢食|碗/.test(lower)) {
          shortRule = 'Ceramic slow-feeder bowl pacing'
          outcome = `Agent updated feeding station for ${pet.caretaker} → Switched ${pet.name} to a shallow ceramic ridge dish. Eating pace slowed gently with zero gulping!`
        } else if (/brush|groom|梳毛/.test(lower)) {
          shortRule = 'Extra 3-min soft bristle brushing'
          outcome = `Agent queued a gentle 3-min brushing with ${pet.caretaker} → ${pet.name} leaned both cheeks into the brush and purred at 42Hz the whole time.`
        } else {
          shortRule = text.length > 34 ? text.slice(0, 32) + '…' : text
          outcome = `Agent translated your note into Care Ticket for ${pet.caretaker} at ${pet.shelter} → Applied to ${pet.name}’s daily routine today and monitoring response on ${pet.camName}!`
        }

        if (!state.careRules[pet.id]) state.careRules[pet.id] = []
        if (!state.careRules[pet.id].includes(shortRule)) {
          state.careRules[pet.id].unshift(shortRule)
        }

        const ticketNo = Math.floor(215 + Math.random() * 70)
        state.podMsgs[pet.id].push({
          kind: 'action',
          code: `CARE ACTION #${ticketNo} · SYNCED TO ${pet.caretaker.toUpperCase()}`,
          text: outcome,
          photo: pet.camProof || pet.photo,
        })
        save()
        if (state.tab === 'pod') renderPodView()
        toast(`Care rule synced to ${pet.caretaker} ✓`)
      } else {
        // Direction 2: Cat's real observed habit -> Agent proactive emotional comfort + real purr audio!
        const habit = (pet.habits && pet.habits[0]) || pet.liveHabitNow
        const comfortText = `Hearing you—long days take a lot out of you. Right before you messaged, ${pet.name} actually did his favorite sanctuary habit again: "${habit.toLowerCase()}." Zero rush, zero anxiety, completely safe in a warm room you helped build. Tap below to hear ${pet.name}’s real purr recording—let him carry half the stress tonight 💛`

        state.podMsgs[pet.id].push({
          kind: 'emotion',
          title: `FROM ${pet.name.toUpperCase()}’S REAL DAILY HABIT → FOR YOU`,
          text: comfortText,
          photo: pet.photo,
          audioUrl: pet.purrUrl || '../web/audio/meow/sleep_purr.wav',
          audioTag: `Play ${pet.name}’s Real Comfort Purr (3.6s)`,
        })
        save()
        if (state.tab === 'pod') renderPodView()
        playRealPetAudio(pet.id, {
          key: 'auto_purr_' + Date.now(),
          audioUrl: pet.purrUrl || '../web/audio/meow/sleep_purr.wav',
          noOverlay: true,
        })
      }
    }, 520)
  }

  // ── 6. BOTTOM SHEETS (Live Cam / Rescue Arc / Gallery / $9.90 3-in-1 Pod Unlock / Food Proofs) ──
  function openSheet(html) {
    document.getElementById('sheetContent').innerHTML = html
    document.getElementById('sheetBackdrop').classList.remove('hidden')
    document.getElementById('bottomSheet').classList.remove('hidden')
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').classList.add('hidden')
    document.getElementById('bottomSheet').classList.add('hidden')
  }

  function openLiveCamSheet(petId) {
    const pet = getPet(petId)
    const angles = pet.camAngles || [pet.photo]
    const img = angles[camAngleIndex % angles.length]
    const rec = isFed(pet.id)
    openSheet(`
      <h3 class="mp-sheet-h">@${esc(pet.handle)} · ${esc(pet.camName)}</h3>
      <p class="mp-sheet-p">Live from ${esc(pet.shelter)} · <span class="js-sanctuary-clock">${esc(sanctuaryTimeNow())}</span></p>
      <div class="mp-live-card" style="margin-bottom:12px">
        <img src="${esc(img)}" alt="${esc(pet.name)} live cam" id="sheetLiveImg" />
        <div class="mp-live-top">
          <span class="mp-live-badge"><i class="mp-live-pulse"></i> LIVE SANCTUARY STREAM</span>
          <button type="button" class="mp-live-angle-btn" data-sheet-angle="${esc(pet.id)}">Angle ↻</button>
        </div>
        <div class="mp-live-bottom">
          <span class="mp-live-habit-pill">🐾 ${esc(pet.liveHabitNow)}</span>
        </div>
      </div>
      ${!pet.isGuestDog ? (
        rec
          ? `<button type="button" class="mp-cta-btn" data-go-pod="${esc(pet.id)}">💬 Discuss in @${esc(pet.id)} Pod Group Chat →</button>`
          : `<button type="button" class="mp-cta-btn" data-feed="${esc(pet.id)}">Unlock Full Live + Food + Pod Chat · $9.90/mo</button>`
      ) : `<button type="button" class="mp-cta-btn" data-open-account="${esc(pet.id)}">View @${esc(pet.handle)} Profile</button>`}
    `)
  }

  function openCamReceipt(petId, byName) {
    const pet = getPet(petId)
    openSheet(`
      <h3 class="mp-sheet-h">Receipt dropped by ${esc(byName)}</h3>
      <p class="mp-sheet-p">Unfiltered feeder camera snapshot · ${esc(pet.camStamp)}</p>
      <div style="border-radius:18px;overflow:hidden;aspect-ratio:4/3.2;margin-bottom:13px">
        <img src="${esc(pet.camProof)}" alt="Raw cam proof" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <div style="display:flex;gap:8px">
        <button type="button" class="mp-btn-outline" style="flex:1" data-open-account="${esc(pet.id)}">View @${esc(pet.handle)}</button>
        <button type="button" class="mp-btn-coral" style="flex:1.4" data-feed="${esc(pet.isGuestDog ? 'rusty' : pet.id)}">Join $9.90/mo Pod</button>
      </div>
    `)
  }

  function openGalleryPhoto(petId, idx) {
    const pet = getPet(petId)
    const item = (pet.gallery || [])[Number(idx)] || (pet.gallery || [])[0]
    if (!item) return
    openSheet(`
      <h3 class="mp-sheet-h">@${esc(pet.handle)} · ${esc(item.day)}</h3>
      <p class="mp-sheet-p">${esc(item.note)}</p>
      <div style="border-radius:18px;overflow:hidden;aspect-ratio:1/1;max-height:360px;margin-bottom:13px">
        <img src="${esc(item.img)}" alt="${esc(item.note)}" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <button type="button" class="mp-cta-btn" data-feed="${esc(pet.isGuestDog ? 'rusty' : pet.id)}">Join @${esc(pet.isGuestDog ? 'rusty' : pet.id)} Pod · $9.90/mo</button>
    `)
  }

  function openRescueStory(petId) {
    const pet = getPet(petId)
    openSheet(`
      <h3 class="mp-sheet-h">@${esc(pet.handle)} · Day 1 → Now</h3>
      <p class="mp-sheet-p">Drag white bar to compare rescue intake vs. today</p>
      <div class="mp-ba-wrap">
        <img src="${esc(pet.photo)}" alt="Today" />
        <div class="mp-ba-before" id="baBefore"><img src="${esc(pet.beforePhoto)}" alt="Day 1" /></div>
        <div class="mp-ba-line" id="baLine"></div>
        <input type="range" class="mp-ba-range" min="6" max="94" value="50" id="baSlider" />
        <span class="mp-ba-tag" style="left:10px">${esc(pet.beforeTag)}</span>
        <span class="mp-ba-tag" style="right:10px">${esc(pet.afterTag)}</span>
      </div>
      <p style="font-size:12.5px;line-height:1.48;color:var(--ink-2);background:var(--surface);padding:10px 12px;border-radius:14px;border:1px solid var(--line);margin:0 0 13px">
        ${esc(pet.vetSummary)}
      </p>
      <button type="button" class="mp-cta-btn" data-feed="${esc(pet.isGuestDog ? 'rusty' : pet.id)}">Join $9.90/mo Pod (Live + Food + Chat)</button>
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
    let pet = getPet(petId)
    if (pet.isGuestDog) pet = PETS[0]
    state.petId = pet.id
    save()
    syncBottomPill()

    const rec = isFed(pet.id)
    const seat = Math.min(10, pet.spotsFilled + (rec ? 0 : 1))
    const chosen = FOODS.find((f) => f.id === pickedFoodId) || FOODS[0]

    openSheet(`
      <h3 class="mp-sheet-h">Join @${esc(pet.handle)}’s Pod · $9.90/mo</h3>
      <p class="mp-sheet-p">Co-Parent Seat #${seat} of 10 at ${esc(pet.shelter)} · Cancel anytime (DEMO)</p>

      <!-- The 3 Pillars of $9.90/mo -->
      <div class="mp-perks-strip">
        <div class="mp-perk-pill"><span>📹</span>24/7 Live Cam</div>
        <div class="mp-perk-pill"><span>🥫</span>Shelter Food</div>
        <div class="mp-perk-pill"><span>💬</span>Pod Group Chat</div>
      </div>

      <div style="font-size:11.5px;font-weight:800;color:var(--ink-2);margin-bottom:7px">
        Pick what physical food your $9.90 sends to ${esc(pet.shelter)} this month:
      </div>
      <div class="mp-food-row">
        ${FOODS.map((f) => `
          <button type="button" class="mp-food-card ${f.id === chosen.id ? 'sel' : ''}" data-pick-food="${esc(f.id)}" data-pet="${esc(pet.id)}">
            <div style="font-size:23px;margin-bottom:3px">${f.emoji}</div>
            <div style="font-size:12px;font-weight:800">${esc(f.title)}</div>
            <div style="font-size:10.5px;color:var(--ink-3);margin-top:2px">${esc(f.note)}</div>
          </button>
        `).join('')}
      </div>

      <button type="button" class="mp-cta-btn" data-confirm-feed="${esc(pet.id)}">
        Send ${esc(chosen.title)} &amp; Enter Group Chat · $9.90/mo
      </button>
    `)
  }

  function confirmFeed(petId) {
    const pet = getPet(petId)
    const chosen = FOODS.find((f) => f.id === pickedFoodId) || FOODS[0]
    const existing = isFed(pet.id)
    if (existing) {
      existing.foodTitle = chosen.title
    } else {
      state.fed.unshift({ petId: pet.id, foodTitle: chosen.title })
    }

    if (!state.podMsgs[pet.id]) state.podMsgs[pet.id] = []
    state.podMsgs[pet.id].push({
      kind: 'emotion',
      title: `WELCOME TO @${pet.handle.toUpperCase()}’S POD!`,
      text: `Your ${chosen.title} is queued for ${pet.shelter}’s monthly food drop! Tell me anytime if you want ${pet.caretaker} to tweak ${pet.name}’s bowl, water, or playtime—and I’ll keep sending you ${pet.name}’s real daily habits & purrs.`,
      audioUrl: pet.audioUrl || '../web/audio/meow/can_food.wav',
      audioTag: `Play ${pet.name}’s Real Welcome Meow`,
    })

    save()
    closeSheet()
    setView('pod', pet.id)
    playRealPetAudio(pet.id, {
      key: 'welcome_' + Date.now(),
      audioUrl: pet.audioUrl || '../web/audio/meow/can_food.wav',
      noOverlay: true,
    })
    toast(`Joined @${pet.handle} Pod! Live + ${chosen.title} + Group Chat active`)
  }

  function openDropProofSheet() {
    openSheet(`
      <h3 class="mp-sheet-h">Monthly Shelter Food Unboxing</h3>
      <p class="mp-sheet-p">100% physical cans &amp; kibble shipped straight to sanctuaries · 0% personal cash</p>
      <div style="position:relative;border-radius:18px;overflow:hidden;aspect-ratio:16/10;margin-bottom:11px">
        <img src="./demo/series/jule-06.jpg" style="width:100%;height:100%;object-fit:cover;display:block" alt="Unboxed food batch" />
        <div class="mp-hand-placard">Hangzhou Haven · Dec 2026 ✓</div>
      </div>
      <p style="font-size:12.5px;color:var(--ink-2);line-height:1.45;margin:0">
        264 duck wet cans, 22 salmon kibble bags &amp; 18 dewormers unboxed with handwritten date placards on camera.
      </p>
    `)
  }

  // ── 7. EVENT BINDINGS ──
  function bind() {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => setView(b.getAttribute('data-tab'))
    })

    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      setView('today')
    }

    document.getElementById('stickyFeedBtn').onclick = () => {
      const pet = getPet(state.petId)
      const target = pet.isGuestDog ? PETS[0] : pet
      if (isFed(target.id)) {
        setView('pod', target.id)
      } else {
        openFeedSheet(target.id)
      }
    }

    document.getElementById('sheetBackdrop').onclick = closeSheet
    document.getElementById('sheetCloseBtn').onclick = closeSheet
    document.getElementById('openDropProofBtn').onclick = openDropProofSheet

    document.getElementById('openCreditsBtn').onclick = () => {
      openSheet(`
        <h3 class="mp-sheet-h">100% Real Photos &amp; Real Cat Audio</h3>
        <p class="mp-sheet-p">Zero AI pet images, zero robotic browser TTS. Open-licensed &amp; own archives:</p>
        <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--ink-2);margin-bottom:10px">
          ${PETS.map((p) => `<div><strong>@${esc(p.handle)}</strong> — ${esc(p.license)}</div>`).join('')}
          <div><strong>Cat Vocalizations</strong> — Real Mixkit Free-License Cat Meow &amp; Purr Recordings</div>
        </div>
      `)
    }

    document.getElementById('resetStateBtn').onclick = () => {
      localStorage.removeItem(STORAGE_KEY)
      state = loadState()
      setView('today')
      toast('Demo state reset')
    }

    document.addEventListener('click', (e) => {
      const acct = e.target.closest('[data-open-account]')
      if (acct) {
        closeSheet()
        setView('profile', acct.getAttribute('data-open-account'))
        return
      }

      const backToday = e.target.closest('[data-back-today]')
      if (backToday) {
        setView('today')
        return
      }

      const openCats = e.target.closest('[data-open-cats]')
      if (openCats) {
        setView('cats')
        return
      }

      const goPod = e.target.closest('[data-go-pod]')
      if (goPod) {
        closeSheet()
        setView('pod', goPod.getAttribute('data-go-pod'))
        return
      }

      const switchPod = e.target.closest('[data-switch-pod]')
      if (switchPod) {
        camAngleIndex = 0
        setView('pod', switchPod.getAttribute('data-switch-pod'), true)
        return
      }

      const cycleCam = e.target.closest('[data-cycle-cam]')
      if (cycleCam) {
        camAngleIndex += 1
        renderPodView()
        return
      }

      const sheetAngle = e.target.closest('[data-sheet-angle]')
      if (sheetAngle) {
        camAngleIndex += 1
        openLiveCamSheet(sheetAngle.getAttribute('data-sheet-angle'))
        return
      }

      const openLive = e.target.closest('[data-open-live]')
      if (openLive) {
        openLiveCamSheet(openLive.getAttribute('data-open-live'))
        return
      }

      const vo = e.target.closest('[data-vo]')
      if (vo) {
        playRealPetAudio(vo.getAttribute('data-vo'), { btnEl: vo })
        return
      }

      const profVo = e.target.closest('[data-prof-vo]')
      if (profVo) {
        const id = profVo.getAttribute('data-prof-vo')
        playRealPetAudio(id, { key: 'prof_' + id, btnEl: profVo, noOverlay: true })
        return
      }

      const podPurr = e.target.closest('[data-pod-purr]')
      if (podPurr) {
        const pet = getPet(podPurr.getAttribute('data-pod-purr'))
        playRealPetAudio(pet.id, {
          key: 'live_purr_' + pet.id,
          audioUrl: pet.purrUrl || pet.audioUrl,
          btnEl: podPurr,
          noOverlay: true,
        })
        toast(`Playing ${pet.name}’s real sanctuary mic`)
        return
      }

      const chatAudio = e.target.closest('[data-chat-audio]')
      if (chatAudio) {
        playRealPetAudio(state.petId, {
          key: chatAudio.getAttribute('data-chat-key'),
          audioUrl: chatAudio.getAttribute('data-chat-audio'),
          btnEl: chatAudio,
          noOverlay: true,
        })
        return
      }

      const podPrompt = e.target.closest('[data-pod-prompt]')
      if (podPrompt) {
        handlePodUserMessage(state.petId, podPrompt.getAttribute('data-pod-prompt'))
        return
      }

      const cam = e.target.closest('[data-open-cam]')
      if (cam) {
        openCamReceipt(cam.getAttribute('data-open-cam'), cam.getAttribute('data-cam-by'))
        return
      }

      const gal = e.target.closest('[data-open-gallery]')
      if (gal) {
        openGalleryPhoto(gal.getAttribute('data-open-gallery'), gal.getAttribute('data-gal-idx'))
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
      }
    })

    document.addEventListener('submit', (e) => {
      const podForm = e.target.closest('#podChatForm')
      if (podForm) {
        e.preventDefault()
        const inp = podForm.querySelector('input[name="msg"]')
        const txt = inp ? inp.value.trim() : ''
        if (!txt) return
        inp.value = ''
        handlePodUserMessage(podForm.getAttribute('data-pod-pet') || state.petId, txt)
        return
      }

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
          ? 'Wait—you’re in my Pod! Everyone else be quiet, my co-parent is always right.'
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
              syncBottomPill()
              document.querySelectorAll('.mp-pet-chip').forEach((c) => {
                c.classList.toggle('active', c.getAttribute('data-open-account') === id)
              })
            }
            break
          }
        }
      },
      { passive: true }
    )

    setInterval(() => {
      document.querySelectorAll('.js-sanctuary-clock').forEach((el) => {
        el.textContent = sanctuaryTimeNow()
      })
    }, 1000)
  }

  function bootFromHash() {
    const h = (window.location.hash || '').trim()
    if (h.startsWith('#cat=') || h.startsWith('#pet=')) {
      const target = decodeURIComponent(h.split('=')[1] || '')
      const pet = getPet(target)
      setView('profile', pet.id, true)
      return
    }
    if (h === '#cats') {
      setView('cats', null, true)
      return
    }
    if (h === '#pod') {
      setView('pod', null, true)
      return
    }
    setView(state.tab || 'today', state.petId, true)
  }

  window.addEventListener('hashchange', bootFromHash)
  bind()
  bootFromHash()
})()
