/* Mewpono 2.1 — Complete Overseas Instagram Web App with 6-9 Same-Cat Open-Licensed History Photos */
(function () {
  'use strict'

  // ── 1. Verified Partner Shelters (Sample DEMO Profiles) ──
  const SHELTERS = {
    hangzhou: {
      id: 'hangzhou',
      name: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      founded: '2021',
      verifiedId: 'MP-HZ-001 · DEMO',
      vetPartner: 'West Lake Feline Clinic',
      catsCount: 28,
      camsOnline: 3,
      monthlyMeals: 2480,
      bio: 'Sample partner shelter profile showcasing stomatitis rehab, Wet FIP 84-day recovery, and neonatal kitten care.',
    },
    chengdu: {
      id: 'chengdu',
      name: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      founded: '2022',
      verifiedId: 'MP-CD-002 · DEMO',
      vetPartner: 'Jinjiang Cat & Urinary Care',
      catsCount: 19,
      camsOnline: 2,
      monthlyMeals: 1690,
      bio: 'Sample partner shelter profile showcasing urinary (FIC) recovery, winter URI care, and dental rehab.',
    },
  }

  // ── 2. 6 Real Same-Cat Open-Licensed Photo Series (49 Distinct Photos · Wikimedia Commons CC) ──
  const BASE_CATS = [
    {
      id: 'rusty',
      handle: 'rusty.hangzhou',
      name: 'Rusty',
      breed: 'Orange & White Tabby',
      age: '7 mos · Rescued at 8 wks',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Bowl Cam #2',
      live: true,
      isDemo: true,
      licenseCredit: 'Wikimedia Commons · Series "Jule" (CC BY-SA 3.0)',
      avatar: './demo/series/jule-09.jpg',
      beforePhoto: './demo/series/jule-01.jpg',
      altPhoto: './demo/series/jule-08.jpg',
      statusTag: 'Day 140 · Kitten to Boss Arc',
      recoveryDays: 140,
      recoveryStage: 'Thriving Post-Stomatitis & Malnutrition',
      comfortScore: 9.6,
      comfortStart: 3.4,
      mealsToday: 4,
      weightKg: 4.3,
      coparentCount: 28,
      bioLines: [
        'Rescued at 8 weeks old (swipe my grid to see tiny Day 1 me!) 🥣',
        'Now Week 28 & undisputed Bowl Cam #2 Quality Inspector',
        'Spot the white nose blaze to find me live on cam ↓',
      ],
      introScript:
        '"Hi, I\'m Rusty. Scroll my grid back to Week 8 — I was a tiny 1.4-pound orange puff with a sore mouth. Twenty weeks later my coat is gleaming and I sprint whenever a can clicks open. Catch me on Bowl Cam #2!"',
      camCaption: 'Auto-detected at Bowl #2 · Ate 44g wet duck · FGS Comfort 9.6/10',
      agentReplies: [
        'Appreciate the boop! Please wire 2 cans of duck pate directly to Bowl #2.',
        'Tell Bella I was at the bowl first. The live cam timestamps do not lie.',
        'From Week 8 wobbly kitten to Week 28 boss — comfort score 9.6/10!',
      ],
      labs: [
        { code: 'FGS', label: 'Facial Comfort', before: '3.4/10', after: '9.6/10' },
        { code: 'SAA', label: 'Inflammation', before: '82 mg/L', after: '2.1 mg/L' },
        { code: 'WT', label: 'Body Weight', before: '0.65 kg', after: '4.3 kg' },
        { code: 'MEALS', label: 'Daily Meals', before: '1 tiny', after: '4 full' },
      ],
      recoveryCurve: [3.4, 4.5, 5.8, 7.0, 8.1, 8.9, 9.3, 9.6],
      coparentWall: ['Sarah K. · Seattle', 'Marcus T. · Austin', 'Chloe L. · Taipei', 'Hannah R. · London'],
      history: [
        { day: 'Week 28', timeAgo: '14m', kind: 'cam', image: './demo/series/jule-09.jpg', telemetry: '🥣 Bowl Cam #2 · Comfort 9.6/10 · Week 28', caption: 'Golden hour check-in at Week 28! From a tiny 8-week-old intake to 4.3 kg of pure orange confidence. Meal #4 secured before Bella even woke up. 🧡 #BowlCam2 #GlowUp', likes: 1640, isFeaturedFeed: true, hasCompareSlider: true, compareBefore: './demo/series/jule-01.jpg', compareBeforeLabel: 'Week 8 Intake (0.65 kg)', compareAfterLabel: 'Week 28 Now (4.3 kg)', banter: [{ catId: 'bella', text: 'Bro you literally hip-checked me off Bowl #2 twice today 💀' }, { catId: 'rusty', text: '@bella.hangzhou early cat gets the freeze-dried duck, stay mad' }] },
        { day: 'Week 28', timeAgo: '1d', kind: 'intro', image: './demo/series/jule-08.jpg', telemetry: '🎬 AI Voice Intro · 100% Real Rescue Cat', caption: 'My official 18-second Mewpono debut! Tap to hear how I went from shivering intake kitten to Bowl Cam #2 inspector.', likes: 1920, isPinnedIntro: true, introPreviewQuote: '"Week 8 I was a tiny 1.4-lb puff. Now I sprint every time a can clicks open."' },
        { day: 'Week 27', timeAgo: '4d', kind: 'cam', image: './demo/series/jule-07.jpg', telemetry: '🥣 Sunroom Cam · Comfort 9.5/10', caption: 'Afternoon sun patrol on the shelter patio. Zero mouth pain, 100% alert ears.', likes: 1180 },
        { day: 'Week 27', timeAgo: '6d', kind: 'cam', image: './demo/series/jule-06.jpg', telemetry: '🥣 Afternoon Check · 4/4 Meals', caption: 'Volunteers say my amber eyes finally turned full honey gold this week.', likes: 1090 },
        { day: 'Week 21', timeAgo: '3w', kind: 'recovery', image: './demo/series/jule-05.jpg', telemetry: '🩺 Month 5 Vet Check · SAA 2.1 mg/L', caption: 'Month 5 follow-up cleared! Passed dental and bloodwork with flying colors and gained another 600g.', likes: 1340 },
        { day: 'Week 10', timeAgo: '2m', kind: 'recovery', image: './demo/series/jule-04.jpg', telemetry: '🩺 Week 10 · First Full Wet Meal', caption: 'Big milestone at Week 10: finished my entire salmon wet-food dish without wincing once!', likes: 1480 },
        { day: 'Week 9', timeAgo: '2m', kind: 'recovery', image: './demo/series/jule-03.jpg', telemetry: '🩺 Week 9 · Antibiotics Complete', caption: 'One week into shelter care — energy returning and learning how to pounce on plush toys.', likes: 1510 },
        { day: 'Week 8', timeAgo: '3m', kind: 'recovery', image: './demo/series/jule-02.jpg', telemetry: '🩺 Week 8 · Warm Isolation Room', caption: 'Day 3 in the warm nursery room. Still skeptical of the camera, very loyal to the heating pad.', likes: 1620 },
        { day: 'Week 8', timeAgo: '3m', kind: 'recovery', image: './demo/series/jule-01.jpg', telemetry: '🩺 Day 1 Intake · 0.65 kg · FGS 3.4/10', caption: 'Day 1 arrival photo at 8 weeks old. Tiny white socks, spiky fur, and a big road ahead — thank you to every Co-Parent who saw me through! 💛', likes: 2410 },
      ],
    },
    {
      id: 'bella',
      handle: 'bella.hangzhou',
      name: 'Bella',
      breed: 'Fluffy Brown Tabby & White',
      age: '1.5 yrs · Wet FIP Survivor',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Feeder Cam #1',
      live: true,
      isDemo: true,
      licenseCredit: 'Wikimedia Commons · Series "Bella" (CC BY 2.0)',
      avatar: './demo/series/bella-08.jpg',
      beforePhoto: './demo/series/bella-01.jpg',
      altPhoto: './demo/series/bella-07.jpg',
      statusTag: 'Day 84 · Wet FIP Survivor 🎉',
      recoveryDays: 84,
      recoveryStage: 'Graduated 84-Day FIP Protocol',
      comfortScore: 9.8,
      comfortStart: 2.8,
      mealsToday: 5,
      weightKg: 4.6,
      coparentCount: 34,
      bioLines: [
        'Officially graduated 84-day Wet FIP treatment 🎉',
        'Swipe my profile from tiny Day 1 fuzzball to fluffy green-eyed queen',
        'Window-watching champion at Hangzhou Cat Haven',
      ],
      introScript:
        '"Hey, I\'m Bella. Drag my Before/After slider to see Day 1 tiny me with a 0.36 A/G ratio. Eighty-four days later my bloodwork is spotless and my winter fluff is officially ridiculous."',
      camCaption: 'Auto-detected at Feeder #1 · 56g logged · FGS Comfort 9.8/10',
      agentReplies: [
        '84 days of treatment and my fluff tripled in volume. Worth every second!',
        'Thank you for checking on me 💛 My Co-Parents funded my final blood panel!',
        'Watching birds from the Hangzhou window while Rusty argues with his bowl.',
      ],
      labs: [
        { code: 'A/G', label: 'Albumin / Globulin', before: '0.36', after: '0.78' },
        { code: 'SAA', label: 'SAA Inflammation', before: '168 mg/L', after: '2.1 mg/L' },
        { code: 'WT', label: 'Body Weight', before: '0.8 kg', after: '4.6 kg' },
        { code: 'FGS', label: 'Facial Comfort', before: '2.8/10', after: '9.8/10' },
      ],
      recoveryCurve: [2.8, 4.4, 5.9, 7.2, 8.3, 9.0, 9.5, 9.8],
      coparentWall: ['Emily W. · Brooklyn', 'David C. · Toronto', 'Mina P. · San Jose', 'Liam O. · Dublin'],
      history: [
        { day: 'Day 84', timeAgo: '52m', kind: 'recovery', image: './demo/series/bella-08.jpg', telemetry: '🩺 Drag Before/After · Wet FIP Day 84 Graduated', caption: 'Drag the slider to compare Day 1 tiny me vs. Day 84 FIP-free fluff queen! Final labs just landed: A/G jumped 0.36 → 0.78 and SAA dropped 168 → 2.1. 🎉 #FIPSurvivor #Hangzhou', likes: 2890, isFeaturedFeed: true, hasCompareSlider: true, compareBefore: './demo/series/bella-01.jpg', compareBeforeLabel: 'Day 1 Intake (A/G 0.36)', compareAfterLabel: 'Day 84 Graduated (A/G 0.78)', banter: [{ catId: 'ellie', text: 'Obsessed with your glowing green eyes!! So proud of your clean labs 🥹' }, { catId: 'rusty', text: 'Okay fine you can have first dibs on Feeder #1 today ONLY' }] },
        { day: 'Day 78', timeAgo: '4d', kind: 'cam', image: './demo/series/bella-07.jpg', telemetry: '🥣 Feeder Cam #1 · Comfort 9.7/10', caption: 'Post-dinner grooming portrait. The shelter volunteers swear my mane grew overnight.', likes: 1640 },
        { day: 'Day 64', timeAgo: '2w', kind: 'cam', image: './demo/series/bella-06.jpg', telemetry: '🥣 Sunroom Nap · Deep Rest', caption: 'First time sleeping belly-up without guarding my tummy. Real comfort hits different.', likes: 1420 },
        { day: 'Day 48', timeAgo: '1m', kind: 'cam', image: './demo/series/bella-05.jpg', telemetry: '🥣 Window Watch · Comfort 8.9/10', caption: 'Two straight hours of neighborhood pigeon surveillance from the nursery sill.', likes: 1310 },
        { day: 'Day 32', timeAgo: '1m', kind: 'recovery', image: './demo/series/bella-04.jpg', telemetry: '🩺 Day 32 Lab Check · A/G 0.64', caption: 'Halfway milestone! Fever completely gone and appetite officially unstoppable.', likes: 1580 },
        { day: 'Day 18', timeAgo: '2m', kind: 'recovery', image: './demo/series/bella-03.jpg', telemetry: '🩺 Day 18 · First Play Session', caption: 'Caught playing again for the first time since intake — volunteers actually cheered.', likes: 1730 },
        { day: 'Day 7', timeAgo: '2m', kind: 'recovery', image: './demo/series/bella-02.jpg', telemetry: '🩺 Week 1 · Responding to Care', caption: 'Eyes clearing up after week one of supportive fluids and warm recovery diet.', likes: 1850 },
        { day: 'Day 1', timeAgo: '3m', kind: 'recovery', image: './demo/series/bella-01.jpg', telemetry: '🩺 Day 1 Intake · 0.8 kg · A/G 0.36', caption: 'My very first night at the sanctuary — tiny pink nose, giant nervous eyes, and ready to fight.', likes: 2540 },
      ],
    },
    {
      id: 'ellie',
      handle: 'ellie.hangzhou',
      name: 'Ellie',
      breed: 'Tabby & White Shorthair',
      age: '1 yr · FHV-1 Cleared',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Nursery Cam #1',
      live: true,
      isDemo: true,
      licenseCredit: 'Wikimedia Commons · Series "Ellie" (CC BY 2.0)',
      avatar: './demo/series/ellie-07.jpg',
      beforePhoto: './demo/series/ellie-01.jpg',
      altPhoto: './demo/series/ellie-08.jpg',
      statusTag: 'Day 45 · FHV-1 Cleared & Thriving',
      recoveryDays: 45,
      recoveryStage: 'Respiratory Fully Cleared',
      comfortScore: 9.5,
      comfortStart: 4.2,
      mealsToday: 4,
      weightKg: 3.9,
      coparentCount: 21,
      bioLines: [
        'Professional office-chair thief & toy mouse champion 🖱️',
        'Cleared cat flu (FHV-1) with saline nebulizer → zero sneezes!',
        'Swipe my 8-photo timeline from tiny scratching-post kitten to yard explorer',
      ],
      introScript:
        '"Hi, I\'m Ellie. When I first arrived I was barely taller than a plush green mouse and sneezing nonstop. Now? I own the volunteer\'s computer chair and patrol the grass every afternoon."',
      camCaption: 'Auto-detected at Nursery Cam #1 · Clear breathing · Comfort 9.5/10',
      agentReplies: [
        'I did NOT steal the volunteer\'s chair, I was merely warming it for quality control.',
        'Zero sneezes for 30 days straight!! Saline nebulizer really worked wonders.',
        'Check my grid — my kitten mouse photo is still my favorite glow-up proof!',
      ],
      labs: [
        { code: 'FHV-1', label: 'Herpesvirus', before: 'Positive', after: 'Cleared' },
        { code: 'SAA', label: 'Inflammation', before: '46.5 mg/L', after: '2.8 mg/L' },
        { code: 'APP', label: 'Appetite', before: '35%', after: '100%' },
        { code: 'FGS', label: 'Facial Comfort', before: '4.2/10', after: '9.5/10' },
      ],
      recoveryCurve: [4.2, 5.4, 6.5, 7.5, 8.3, 8.9, 9.2, 9.5],
      coparentWall: ['Jessica H. · Chicago', 'Kenji S. · Seattle', 'Olivia B. · Boston'],
      history: [
        { day: 'Day 45', timeAgo: '2h', kind: 'intro', image: './demo/series/ellie-07.jpg', telemetry: '🎬 AI Voice Intro · 100% Real Rescue Cat', caption: 'From tiny sneezing kitten battling a green plush mouse to fearless garden queen. Tap to hear my 18-second AI Voice Intro + unfiltered shelter cam proof! 👀 #AIVoiceIntro', likes: 1895, isFeaturedFeed: true, isPinnedIntro: true, introPreviewQuote: '"When I arrived I couldn\'t stop sneezing. Now I own the volunteer\'s desk chair."', banter: [{ catId: 'rusty', text: 'Can confirm she has not given the office chair back since Tuesday' }] },
        { day: 'Day 42', timeAgo: '3d', kind: 'cam', image: './demo/series/ellie-08.jpg', telemetry: '🥣 Morning Grooming · Comfort 9.5/10', caption: 'Post-breakfast bath caught on Nursery Cam #1. Coat shiny, breathing crystal clear.', likes: 1210 },
        { day: 'Day 35', timeAgo: '1w', kind: 'cam', image: './demo/series/ellie-06.jpg', telemetry: '🥣 Acting Cute · Snack Request', caption: 'Looked directly into the lens for 12 seconds until a freeze-dried salmon cube appeared.', likes: 1380 },
        { day: 'Day 28', timeAgo: '2w', kind: 'cam', image: './demo/series/ellie-05.jpg', telemetry: '🥣 Desk Cam · Chair Occupied', caption: 'Volunteer stood up for 4 seconds to pour tea. The chair is legally mine now.', likes: 1620 },
        { day: 'Day 22', timeAgo: '3w', kind: 'cam', image: './demo/series/ellie-04.jpg', telemetry: '🥣 First Chair Heist', caption: 'Found the warmest ergonomic throne in the Hangzhou shelter office.', likes: 1490 },
        { day: 'Day 14', timeAgo: '1m', kind: 'recovery', image: './demo/series/ellie-03.jpg', telemetry: '🩺 Day 14 · FHV-1 Swab Clear', caption: 'Final nebulizer session finished! Big bright eyes and zero congestion.', likes: 1540 },
        { day: 'Day 10', timeAgo: '1m', kind: 'recovery', image: './demo/series/vet-04.jpg', telemetry: '🩺 Day 10 · Vet Clinic Scale Weigh-In', caption: 'Official vet scale check-in! Gained +420g since rescue intake and the vet tech gave me two Churu tubes. 🩺', likes: 1860 },
        { day: 'Day 6', timeAgo: '1m', kind: 'recovery', image: './demo/series/ellie-02.jpg', telemetry: '🩺 Day 6 · Appetite & Play Back', caption: 'Reunited with my favorite plush mouse once my fever broke!', likes: 1690 },
        { day: 'Day 1', timeAgo: '2m', kind: 'recovery', image: './demo/series/ellie-01.jpg', telemetry: '🩺 Day 1 Intake · Scratching Post Kitten', caption: 'Tiny Day 1 intake photo — barely big enough to reach the hanging mouse toy.', likes: 2180 },
      ],
    },
    {
      id: 'cola',
      handle: 'cola.chengdu',
      name: 'Cola',
      breed: 'Solid Black Shorthair',
      age: '2 yrs · Urinary Recovery',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Feeder Cam #3',
      live: true,
      isDemo: true,
      licenseCredit: 'Wikimedia Commons · Series "Cola" (CC BY-SA 2.0) + Post-Op Cone (CC BY-SA 4.0)',
      avatar: './demo/series/cola-01.jpg',
      beforePhoto: './demo/series/vet-06.jpg',
      altPhoto: './demo/series/cola-02.jpg',
      statusTag: 'Day 30 · Urinary & Agility Rehab',
      recoveryDays: 30,
      recoveryStage: 'Hydration Target Hit 10d Straight',
      comfortScore: 9.4,
      comfortStart: 3.5,
      mealsToday: 4,
      weightKg: 4.4,
      coparentCount: 19,
      bioLines: [
        'Amber-eyed void panther & top-shelf parkour athlete 🐈‍⬛',
        'Survived emergency FIC urinary blockage → now hitting 7 fountain visits/day',
        'Feather wand undefeated record: 42–0',
      ],
      introScript:
        '"Name\'s Cola. Thirty days ago an emergency vet saved me from a urinary blockage. Now I drink from the Chengdu fountain seven times a day and climb to the highest cat-tree tower in the shelter."',
      camCaption: 'Auto-detected at Water Fountain Cam · 7th visit today · Comfort 9.4/10',
      agentReplies: [
        'Amber eyes locked onto the feather wand. Hydration goal already smashed today.',
        'Wet food + warm water broth saved my bladder — tell all cat parents!',
        'Naro thinks he owns the garden wall, wait till he sees my cat-tree jump.',
      ],
      labs: [
        { code: 'USG', label: 'Urine Gravity', before: '1.062', after: '1.032' },
        { code: 'CREA', label: 'Creatinine', before: '248 μmol/L', after: '118 μmol/L' },
        { code: 'WATER', label: 'Fountain Visits', before: '1 / day', after: '7 / day' },
        { code: 'FGS', label: 'Facial Comfort', before: '3.5/10', after: '9.4/10' },
      ],
      recoveryCurve: [3.5, 4.7, 5.9, 7.0, 7.9, 8.6, 9.1, 9.4],
      coparentWall: ['Tyler M. · Portland', 'Nora K. · San Diego', 'Ben H. · Chicago'],
      history: [
        { day: 'Day 30', timeAgo: '3h', kind: 'cam', image: './demo/series/cola-01.jpg', telemetry: '🩺 Drag Cone → Healthy · Day 30 Recovery', caption: 'Drag the slider: Day 2 post-op in the clear cone vs. Day 30 amber-eyed panther hitting 7 fountain visits a day! 🐈‍⬛ #ConeOff #Chengdu', likes: 1870, isFeaturedFeed: true, hasCompareSlider: true, compareBefore: './demo/series/vet-06.jpg', compareBeforeLabel: 'Day 2 · Post-Op Cone', compareAfterLabel: 'Day 30 · Cone Off & Thriving', banter: [{ catId: 'naro', text: 'From lampshade cone to sleek panther in 28 days 🔥' }, { catId: 'fiumi', text: 'Save some energy for the afternoon sunbeam nap!' }] },
        { day: 'Day 28', timeAgo: '2d', kind: 'cam', image: './demo/series/cola-08.jpg', telemetry: '🥣 Cat Tree Tower · Agility 100%', caption: 'Claimed the penthouse level of the Chengdu cat tree right after breakfast.', likes: 1120 },
        { day: 'Day 25', timeAgo: '5d', kind: 'cam', image: './demo/series/cola-07.jpg', telemetry: '🥣 Roommate Bonding · Social Score ↑', caption: 'Rare peaceful truce with my shelter roommate between dinner shifts.', likes: 1290 },
        { day: 'Day 21', timeAgo: '9d', kind: 'cam', image: './demo/series/cola-06.jpg', telemetry: '🥣 High Perch Surveillance', caption: 'Monitoring the treat shelf from 6 feet up. Nothing gets past the void.', likes: 980 },
        { day: 'Day 18', timeAgo: '12d', kind: 'cam', image: './demo/series/cola-02.jpg', telemetry: '🥣 Feather Wand Rehab Session', caption: 'Cardio therapy! Jumping 4 feet in the air for the feather wand — zero discomfort.', likes: 1340 },
        { day: 'Day 14', timeAgo: '16d', kind: 'recovery', image: './demo/series/cola-03.jpg', telemetry: '🩺 Day 14 · Cone Off! Energy Back', caption: 'Vet cleared me to take the Elizabethan collar off after creatinine normalized!', likes: 1190 },
        { day: 'Day 7', timeAgo: '23d', kind: 'recovery', image: './demo/series/cola-05.jpg', telemetry: '🩺 Week 1 · Post-Op Rest', caption: 'Week 1 quiet recovery — drinking warm chicken broth and resting peacefully.', likes: 1260 },
        { day: 'Day 2', timeAgo: '28d', kind: 'recovery', image: './demo/series/vet-06.jpg', telemetry: '🩺 Day 2 · Post-Op Elizabethan Collar', caption: 'Not thrilled about the plastic lampshade cone, but surgery went smoothly and pain meds kicked in.', likes: 2040 },
        { day: 'Day 1', timeAgo: '30d', kind: 'recovery', image: './demo/series/cola-04.jpg', telemetry: '🩺 Day 1 Intake · Emergency FIC Care', caption: 'Intake portrait after emergency stabilization. Forever grateful to the Chengdu vets.', likes: 1710 },
      ],
    },
    {
      id: 'naro',
      handle: 'naro.chengdu',
      name: 'Naro',
      breed: 'Flame-Point Siamese Mix',
      age: '2.5 yrs · Winter URI Rehab',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Courtyard Cam #1',
      live: true,
      isDemo: true,
      licenseCredit: 'Wikimedia Commons · Series "Naro" (CC BY-SA 4.0)',
      avatar: './demo/series/naro-06.jpg',
      beforePhoto: './demo/series/naro-01.jpg',
      altPhoto: './demo/series/naro-08.jpg',
      statusTag: 'Day 24 · URI & Courtyard Recovery',
      recoveryDays: 24,
      recoveryStage: 'Lungs Clear · Full Voice Restored',
      comfortScore: 9.3,
      comfortStart: 4.6,
      mealsToday: 4,
      weightKg: 4.5,
      coparentCount: 17,
      bioLines: [
        'Ice-blue eyes, toasted cream ears & loudest purr in Chengdu 🎙️',
        'Rescued from freezing alley with chest congestion → 100% clear lungs',
        'Loves pink courtyard flowers & dramatic dinner countdowns',
      ],
      introScript:
        '"Hi, I\'m Naro. When Chengdu volunteers found me shivering in a damp courtyard, I had lost my voice completely. Three weeks later my lungs are clear, my coat is toasted cream, and my purr rattles the cam."',
      camCaption: 'Auto-detected at Courtyard Cam #1 · Sunbathing · Comfort 9.3/10',
      agentReplies: [
        'MEOW. (Translated: thank you for the boop, also dinner is 2 minutes late.)',
        'My ice-blue eyes say mysterious poet, my stomach says give me salmon.',
        'Cola can keep the indoor tower — I have the sunlit courtyard flowers!',
      ],
      labs: [
        { code: 'RESP', label: 'Lung Sounds', before: 'Congested', after: 'Clear' },
        { code: 'TEMP', label: 'Body Temp', before: '39.8 °C', after: '38.4 °C' },
        { code: 'WT', label: 'Body Weight', before: '3.6 kg', after: '4.5 kg' },
        { code: 'FGS', label: 'Facial Comfort', before: '4.6/10', after: '9.3/10' },
      ],
      recoveryCurve: [4.6, 5.5, 6.4, 7.3, 8.0, 8.6, 9.0, 9.3],
      coparentWall: ['Daniel F. · New York', 'Sofia G. · Miami', 'Claire N. · Vancouver'],
      history: [
        { day: 'Day 24', timeAgo: '5h', kind: 'intro', image: './demo/series/naro-06.jpg', telemetry: '🎬 AI Voice Intro · 100% Real Rescue Cat', caption: 'Twenty-four days from damp alley congestion to admiring pink blossoms in the Chengdu sanctuary garden. Tap to hear my AI Voice Intro! 🌸 #Siamese #Chengdu', likes: 1780, isFeaturedFeed: true, isPinnedIntro: true, introPreviewQuote: '"Three weeks ago I lost my voice in a freezing alley. Now my purr rattles the cam."', banter: [{ catId: 'cola', text: 'Bro posed next to a pink flower like a cologne commercial' }] },
        { day: 'Day 22', timeAgo: '2d', kind: 'cam', image: './demo/series/naro-07.jpg', telemetry: '🥣 Close-Up Macro · Healthy Pink Nose', caption: 'Zero nasal discharge! Macro check-in confirming my nose and eyes are spotless.', likes: 1320 },
        { day: 'Day 20', timeAgo: '4d', kind: 'cam', image: './demo/series/naro-08.jpg', telemetry: '🥣 Courtyard Cam #1 · Comfort 9.3/10', caption: 'Checking the garden perimeter right after breakfast #2.', likes: 1140 },
        { day: 'Day 16', timeAgo: '8d', kind: 'cam', image: './demo/series/naro-05.jpg', telemetry: '🥣 Afternoon Grooming Routine', caption: 'Keeping the cream flame-point coat immaculate after wet food.', likes: 1050 },
        { day: 'Day 13', timeAgo: '11d', kind: 'cam', image: './demo/series/naro-04.jpg', telemetry: '🥣 Paw Care · Calm Heart Rate', caption: 'Post-lunch paw wash caught automatically by the patio camera.', likes: 990 },
        { day: 'Day 9', timeAgo: '15d', kind: 'recovery', image: './demo/series/naro-03.jpg', telemetry: '🩺 Day 9 · Climbing Strength Returned', caption: 'First time climbing the stone ledge again since starting antibiotics!', likes: 1210 },
        { day: 'Day 4', timeAgo: '20d', kind: 'recovery', image: './demo/series/naro-02.jpg', telemetry: '🩺 Day 4 · Fever Broken (38.4°C)', caption: 'Stepping cautiously into the sunshine as my fever finally came down.', likes: 1360 },
        { day: 'Day 1', timeAgo: '24d', kind: 'recovery', image: './demo/series/naro-01.jpg', telemetry: '🩺 Day 1 Intake · Shy Courtyard Rescue', caption: 'First photo on arrival — turned away from the lens, just trying to stay warm.', likes: 1490 },
      ],
    },
    {
      id: 'fiumi',
      handle: 'fiumi.chengdu',
      name: 'Fiumi',
      breed: 'Golden Ginger Tabby',
      age: '3 yrs · Dental & GI Rehab',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Sunroom Cam #2',
      live: true,
      isDemo: true,
      licenseCredit: 'Wikimedia Commons · Series "Fiumi" (CC BY 2.0)',
      avatar: './demo/series/fiumi-07.jpg',
      beforePhoto: './demo/series/fiumi-01.jpg',
      altPhoto: './demo/series/fiumi-08.jpg',
      statusTag: 'Day 26 · Dental & GI Recovery',
      recoveryDays: 26,
      recoveryStage: 'Healing & Champion Sunbeam Lounger',
      comfortScore: 9.4,
      comfortStart: 4.5,
      mealsToday: 3,
      weightKg: 4.8,
      coparentCount: 16,
      bioLines: [
        'Post-dental & gentle-diet graduate · 15 hrs/day professional napper ☀️',
        'Has an emotional support plush monkey & zero stress',
        'Watch me stretch in the 2 PM sunbeam on Sunroom Cam #2',
      ],
      introScript:
        '"Hey, I\'m Fiumi. After my dental cleanup and gentle wet-food switch last month, my gums stopped hurting and I have dedicated my life to testing every sunbeam cushion in Chengdu."',
      camCaption: 'Auto-detected at Sunroom Cam #2 · Deep sunbeam nap · Comfort 9.4/10',
      agentReplies: [
        'Rotating 15 degrees to stay inside the sunbeam. Dental comfort 9.4/10!',
        'Thanks for the love!! My plush monkey and I appreciate every boop.',
        'Tell Cola to keep the cat-tree parkour noise down during my 2 PM nap.',
      ],
      labs: [
        { code: 'GUM', label: 'Gingivitis Index', before: 'Grade 3', after: 'Grade 0' },
        { code: 'GI', label: 'Stool Score', before: 'Soft (2/5)', after: 'Ideal (5/5)' },
        { code: 'SLEEP', label: 'Deep Rest', before: 'Restless', after: '15 hrs/day' },
        { code: 'FGS', label: 'Facial Comfort', before: '4.5/10', after: '9.4/10' },
      ],
      recoveryCurve: [4.5, 5.4, 6.3, 7.2, 8.0, 8.7, 9.1, 9.4],
      coparentWall: ['Maya L. · Los Angeles', 'Rachel D. · Denver', 'Grace Y. · Taipei'],
      history: [
        { day: 'Day 26', timeAgo: '6h', kind: 'cam', image: './demo/series/fiumi-07.jpg', telemetry: '🥣 Sunroom Cam #2 · Comfort 9.4/10 · Day 26', caption: 'Golden hour portrait after finishing my entire gentle-diet dinner. Zero gum soreness, 100% cozy ginger energy. ☀️ #DentalRecovery #GingerCat', likes: 1530, isFeaturedFeed: true, banter: [{ catId: 'cola', text: 'Literally glowing under that warm lamp ✨' }] },
        { day: 'Day 24', timeAgo: '2d', kind: 'cam', image: './demo/series/fiumi-08.jpg', telemetry: '🥣 Sunbeam Stretch · Deep Rest', caption: 'Full solar-charging mode activated on the afternoon rug.', likes: 1280 },
        { day: 'Day 20', timeAgo: '6d', kind: 'cam', image: './demo/series/fiumi-06.jpg', telemetry: '🥣 Waiting for Treats', caption: 'Staring politely at the cabinet until the salmon tube opens.', likes: 1090 },
        { day: 'Day 17', timeAgo: '9d', kind: 'cam', image: './demo/series/fiumi-05.jpg', telemetry: '🥣 Deep Sleep · 15 hrs/day', caption: 'Unbothered. Moisturized. Thriving in my post-dental nap era.', likes: 1340 },
        { day: 'Day 13', timeAgo: '13d', kind: 'cam', image: './demo/series/fiumi-04.jpg', telemetry: '🥣 Sofa Inspection', caption: 'Testing the new shelter couch cushions for firmness.', likes: 1010 },
        { day: 'Day 9', timeAgo: '17d', kind: 'recovery', image: './demo/series/fiumi-03.jpg', telemetry: '🩺 Day 9 · Gingivitis Down to Grade 1', caption: 'Follow-up gum check looked awesome — switched back to chunky wet pate!', likes: 1180 },
        { day: 'Day 4', timeAgo: '22d', kind: 'recovery', image: './demo/series/fiumi-02.jpg', telemetry: '🩺 Day 4 · Settling Into Warm Sofa', caption: 'Starting to relax and purr whenever volunteers bring warm broth.', likes: 1220 },
        { day: 'Day 1', timeAgo: '26d', kind: 'recovery', image: './demo/series/fiumi-01.jpg', telemetry: '🩺 Day 1 Intake · Plush Monkey Buddy', caption: 'Day 1 after dental cleanup — guarded my plush monkey all afternoon while resting.', likes: 1680 },
      ],
    },
    {
      id: 'mochi',
      handle: 'mochi.hangzhou',
      name: 'Mochi (Tuantuan)',
      breed: 'Silver Shorthair',
      age: '2 yrs · Own Real Cat Archive',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Bowl Cam #2',
      live: true,
      isDemo: true,
      licenseCredit: 'NineLivesCat Own Real Archive (Tuantuan) + CC0 Pet Cone Reference',
      avatar: '../media/cat-tuantuan.jpg',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
      altPhoto: './demo/series/vet-01.jpg',
      statusTag: 'Day 84 · Tiny Kitten → 11 lb Round Boy',
      recoveryDays: 84,
      recoveryStage: 'Graduated Full Recovery & Cone Off 🎉',
      comfortScore: 9.8,
      comfortStart: 3.0,
      mealsToday: 5,
      weightKg: 5.4,
      coparentCount: 33,
      bioLines: [
        'Own NineLivesCat real archive star: 1.2 lb kitten → 11.9 lb round legend 🎉',
        'Survived E-collar cone era & 84-day recovery protocol',
        'Roommate & rival of @rusty.hangzhou at Bowl Cam #2',
      ],
      introScript:
        '"Hey, I\'m Mochi! Drag my Before/After slider to see me as a 1.2-pound fuzzball vs. today\'s 11.9-pound silver bowling ball. Even the plastic recovery cone couldn\'t stop my dinner sprints!"',
      camCaption: 'Auto-detected at Bowl #2 · Freeze-dried duck raid · Comfort 9.8/10',
      agentReplies: [
        'From 1.2 lb soup-mug kitten to 11.9 lb silver boss — worth every wet food can!',
        'The cone phase builds character. Glad that lampshade is retired forever 💛',
        'Tell Rusty I already ate half the bowl while he was posing for his portrait.',
      ],
      labs: [
        { code: 'A/G', label: 'Albumin / Globulin', before: '0.36', after: '0.78' },
        { code: 'SAA', label: 'SAA Inflammation', before: '168 mg/L', after: '2.1 mg/L' },
        { code: 'WT', label: 'Body Weight', before: '0.6 kg', after: '5.4 kg' },
        { code: 'FGS', label: 'Facial Comfort', before: '3.0/10', after: '9.8/10' },
      ],
      recoveryCurve: [3.0, 4.4, 5.8, 7.1, 8.2, 9.0, 9.5, 9.8],
      coparentWall: ['Emily W. · Brooklyn', 'Kenji S. · Seattle', 'Grace Y. · Taipei'],
      history: [
        { day: 'Day 84', timeAgo: '35m', kind: 'recovery', image: '../media/cat-tuantuan.jpg', telemetry: '🩺 Drag Kitten → Adult · Own Real Cat Archive', caption: 'Drag the slider to compare 1.2-lb tiny kitten Tuantuan vs. today\'s 11.9-lb round boy! Cone off, bloodwork spotless, and ready for meal #5. 🎉 #OwnRealCat #GlowUp', likes: 2940, isFeaturedFeed: true, hasCompareSlider: true, compareBefore: '../media/cat-tuantuan-kitten.jpg', compareBeforeLabel: 'Day 1 · 1.2 lb Kitten', compareAfterLabel: 'Day 84 · 11.9 lb Now', banter: [{ catId: 'rusty', text: 'Okay respect, your neck literally vanished in 84 days 😂' }] },
        { day: 'Day 60', timeAgo: '2w', kind: 'cam', image: './demo/real-cat-bsh-1.jpg', telemetry: '🥣 Bowl Nap · Liquid Cat Confirmed', caption: 'Post-cone freedom: curled completely inside the ceramic bowl for a 4-hour nap.', likes: 1620 },
        { day: 'Day 40', timeAgo: '1m', kind: 'cam', image: './demo/real-cat-tabby-1.jpg', telemetry: '🥣 Snack Watch · Comfort 9.1/10', caption: 'Locked onto the treat drawer with maximum amber-eye focus.', likes: 1410 },
        { day: 'Day 21', timeAgo: '2m', kind: 'recovery', image: './demo/series/vet-02.jpg', telemetry: '🩺 Day 21 · Recovery Cone Check-In', caption: 'Watching the photographer through my clear recovery cone — only 3 days left till cone-off!', likes: 1890 },
        { day: 'Day 12', timeAgo: '2m', kind: 'recovery', image: './demo/series/vet-01.jpg', telemetry: '🩺 Day 12 · E-Collar Sunbeam Rest', caption: 'Wearing the Elizabethan collar by the warm window after stitches check. Appetite already roaring back!', likes: 2120 },
        { day: 'Day 1', timeAgo: '3m', kind: 'recovery', image: '../media/cat-tuantuan-kitten.jpg', telemetry: '🩺 Day 1 Intake · 1.2 lb Tiny Kitten', caption: 'Day 1 archive photo: tiny 1.2-pound silver kitten just learning how to eat warm wet food.', likes: 2680 },
      ],
    },
  ]

  // Build full 49-post registry automatically so EVERY grid tile opens a real full IG post!
  function buildBasePosts() {
    const out = []
    BASE_CATS.forEach((cat) => {
      cat.history.forEach((h, i) => {
        const postId = `post_${cat.id}_${String(i + 1).padStart(2, '0')}`
        const comments = (h.banter || []).map((b, bi) => {
          const bCat = BASE_CATS.find((x) => x.id === b.catId)
          return {
            catId: bCat ? bCat.id : null,
            handle: bCat ? bCat.handle : 'shelter.friend',
            text: b.text,
            time: `${(bi + 1) * 6}m`,
          }
        })
        if (!comments.length) {
          const mate = BASE_CATS.find((x) => x.id !== cat.id && x.shelterId === cat.shelterId) || BASE_CATS[0]
          comments.push({
            catId: mate.id,
            handle: mate.handle,
            text: `Looking awesome on ${h.day}, ${cat.name}! See you at dinner cam 🐾`,
            time: '1h',
          })
        }
        out.push({
          id: postId,
          catId: cat.id,
          dayLabel: h.day,
          kind: h.kind,
          isPinnedIntro: !!h.isPinnedIntro,
          isFeaturedFeed: !!h.isFeaturedFeed,
          hasCompareSlider: !!h.hasCompareSlider,
          compareBefore: h.compareBefore || '',
          compareAfter: h.image,
          compareBeforeLabel: h.compareBeforeLabel || '',
          compareAfterLabel: h.compareAfterLabel || '',
          introPreviewQuote: h.introPreviewQuote || '',
          timeAgo: h.timeAgo,
          location: `${cat.shelter} · ${cat.camName}`,
          telemetry: h.telemetry,
          images: h.hasCompareSlider ? [h.image, h.compareBefore] : [h.image],
          caption: h.caption,
          agentNote: `DEMO · Auto-posted by ${cat.name}'s AI Agent (${cat.licenseCredit})`,
          likes: h.likes,
          comments,
        })
      })
    })
    return out
  }

  const BASE_POSTS = buildBasePosts()

  const REAL_CAT_CAMERA_ROLL = [
    { label: 'Rusty Wk28', url: './demo/series/jule-09.jpg' },
    { label: 'Mochi Own', url: '../media/cat-tuantuan.jpg' },
    { label: 'Tiedan Own 1', url: '../media/cat-tiedan-1.jpg' },
    { label: 'Tiedan Own 2', url: '../media/cat-tiedan-2.jpg' },
    { label: 'Bella Day84', url: './demo/series/bella-08.jpg' },
    { label: 'Cola Cone', url: './demo/series/vet-06.jpg' },
    { label: 'Ellie Scale', url: './demo/series/vet-04.jpg' },
    { label: 'Naro Flower', url: './demo/series/naro-06.jpg' },
  ]

  const LIVE_CAMS = [
    {
      id: 'cam_hz_bowl2',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      name: 'Bowl Cam #2 · Main Wet Food Station',
      catIds: ['rusty', 'bella'],
      angles: ['./demo/series/jule-09.jpg', './demo/series/jule-07.jpg', './demo/series/bella-07.jpg'],
      viewers: 48,
      status: 'Rusty detected · 44g wet duck · Comfort 9.6/10',
      mealsToday: 19,
      confidence: '98.4%',
    },
    {
      id: 'cam_hz_feeder1',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      name: 'Feeder Cam #1 · FIP Recovery & Nursery',
      catIds: ['bella', 'ellie'],
      angles: ['./demo/series/bella-08.jpg', './demo/series/ellie-08.jpg', './demo/series/ellie-05.jpg'],
      viewers: 34,
      status: 'Bella logged 56g meal · Comfort 9.8/10',
      mealsToday: 16,
      confidence: '97.8%',
    },
    {
      id: 'cam_cd_feeder3',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      name: 'Feeder Cam #3 · Hydration & Fountain',
      catIds: ['cola', 'naro'],
      angles: ['./demo/series/cola-01.jpg', './demo/series/cola-08.jpg', './demo/series/naro-06.jpg'],
      viewers: 29,
      status: 'Cola hit 7th fountain visit · Comfort 9.4/10',
      mealsToday: 15,
      confidence: '97.2%',
    },
    {
      id: 'cam_cd_sunroom',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      name: 'Sunroom Cam #2 · Dental Rehab Lounge',
      catIds: ['fiumi', 'naro'],
      angles: ['./demo/series/fiumi-07.jpg', './demo/series/fiumi-08.jpg', './demo/series/naro-08.jpg'],
      viewers: 23,
      status: 'Fiumi resting in sunbeam · Comfort 9.4/10',
      mealsToday: 12,
      confidence: '99.0%',
    },
  ]

  // ── 3. Persistent State ──
  const STORE_KEY = 'mewpono_v21_state'

  function defaultState() {
    return {
      theme: 'light',
      userName: 'Alex · Austin',
      userHandle: 'cat.lover.us',
      userEmail: '',
      userBio: 'Cross-border cat lover watching live shelter bowl cams from the US 🇺🇸🐾',
      likedPosts: [],
      savedPosts: ['post_bella_01'],
      followedCats: ['rusty', 'bella', 'ellie'],
      coparentCats: [],
      seenStories: [],
      customComments: {},
      customPosts: [],
      customCats: [],
      camSnaps: [],
      unreadDms: ['rusty', 'bella'],
      notifUnread: true,
      notifications: [
        { id: 'n1', group: 'Today', catId: 'rusty', text: '<strong>rusty.hangzhou</strong> posted his Week 8 → Week 28 Before/After glow-up!', time: '14m' },
        { id: 'n2', group: 'Today', catId: 'bella', text: '<strong>bella.hangzhou</strong> sent you a DM: "Did you see my Day 84 FIP labs?!"', time: '52m', goDm: true },
        { id: 'n3', group: 'Today', catId: 'ellie', text: '<strong>Sarah K. (Seattle)</strong> just co-parented Ellie for $9.9/mo 💛', time: '2h' },
        { id: 'n4', group: 'This Week', catId: 'cola', text: '<strong>cola.chengdu</strong> hit 7 fountain visits 10 days straight!', time: '1d' },
      ],
      dms: {
        rusty: [{ from: 'cat', text: 'Hey! Rusty here (well, my AI Agent translating). Swipe my profile grid — all 9 photos from Week 8 to Week 28 are up! Ask me for a live photo anytime.', time: '14m' }],
        bella: [{ from: 'cat', text: 'YO!! My Day 84 Wet FIP bloodwork came back completely clean 🎉 A/G 0.36 → 0.78! Ask me to send my latest Feeder Cam photo!', time: '52m' }],
        ellie: [{ from: 'cat', text: 'Hi human 👀 Currently defending the volunteer\'s desk chair. Zero sneezes today!', time: '2h' }],
        cola: [{ from: 'cat', text: 'Amber-eyed panther reporting from Chengdu. 7 fountain visits logged today!', time: '3h' }],
        naro: [{ from: 'cat', text: 'MEOW!! Lungs clear, courtyard flowers blooming. Ask me about my recovery!', time: '5h' }],
        fiumi: [{ from: 'cat', text: 'Hey... rotating 15 degrees to stay in the 2 PM sunbeam. Dental comfort 9.4/10.', time: '6h' }],
      },
      camLogs: [
        { time: '16:14:12', cam: 'Bowl Cam #2', msg: 'AI ID: @rusty.hangzhou (98.4%) · Ate 44g wet duck · FGS 9.6/10' },
        { time: '16:02:40', cam: 'Feeder Cam #1', msg: 'AI ID: @bella.hangzhou (97.8%) · Logged 56g meal · FIP Day 84' },
        { time: '15:48:05', cam: 'Feeder Cam #3', msg: 'AI ID: @cola.chengdu (97.2%) · 7th water fountain visit logged' },
        { time: '15:29:22', cam: 'Sunroom Cam #2', msg: 'AI ID: @fiumi.chengdu (99.0%) · Resting in sunbeam · FGS 9.4/10' },
      ],
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY)
      if (raw) return Object.assign(defaultState(), JSON.parse(raw))
    } catch (e) {}
    return defaultState()
  }

  let state = loadState()
  function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)) } catch (e) {} }

  function getAllCats() { return state.customCats.concat(BASE_CATS) }
  function getCatById(id) { return getAllCats().find((c) => c.id === id) || null }
  function getCatByHandle(h) { return getAllCats().find((c) => c.handle === h) || null }
  function getAllPosts() { return state.customPosts.concat(BASE_POSTS) }

  let currentView = 'home'
  let currentFilter = 'all'
  let exploreFilter = 'all'
  let activeProfileCatId = null
  let activeProfileTab = 'posts'
  let activeAccountTab = 'coparents'
  let activeWidgetCatId = 'rusty'
  let activeDmCatId = 'rusty'
  let mobileDmChatOpen = false
  let activeReelIndex = 0
  let reelShowRawCam = false
  let activeCamId = LIVE_CAMS[0].id
  let activeCamAngleIdx = 0
  let openDrawerType = null
  const carouselIndex = {}
  let activeStory = null
  let speechActive = false

  // ── 4. Helpers ──
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function verifiedSvg() {
    return '<span class="mp-verified" title="Verified Real Cat Sample"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 2l2.39 1.97 3.09-.24.75 3.01 2.71 1.5-1.15 2.88L21 14l-2.71 1.5-.75 3.01-3.09-.24L12 20.24l-2.39-1.97-3.09.24-.75-3.01L3 14l1.21-2.88L3.06 8.24l2.71-1.5.75-3.01 3.09.24L12 2zm-1.1 12.6l5-5-1.2-1.2-3.8 3.8-1.7-1.7-1.2 1.2 2.9 2.9z"/></svg></span>'
  }

  function formatNumber(n) { return Number(n || 0).toLocaleString('en-US') }

  function shelterClockNow() {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Shanghai',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date()) + ' CST'
    } catch (e) {
      return new Date().toTimeString().slice(0, 8) + ' CST'
    }
  }

  let toastTimer = null
  function showToast(msg) {
    const el = document.getElementById('mpToast')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600)
  }

  function applyTheme() {
    const dark = state.theme === 'dark'
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    const meta = document.getElementById('metaThemeColor')
    if (meta) meta.setAttribute('content', dark ? '#0b1118' : '#fbf7f0')
    const icon = document.getElementById('themeIcon')
    const lbl = document.getElementById('themeLabel')
    const footBtn = document.getElementById('footerThemeBtn')
    if (icon) icon.textContent = dark ? '☀️' : '🌙'
    if (lbl) lbl.textContent = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
    if (footBtn) footBtn.textContent = dark ? 'Light Mode' : 'Dark Mode'
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark'
    saveState()
    applyTheme()
    showToast(state.theme === 'dark' ? 'Switched to Dark Mode 🌙' : 'Switched to Light Mode ☀️')
  }

  function isLiked(id) { return state.likedPosts.includes(id) }
  function isSaved(id) { return state.savedPosts.includes(id) }
  function isFollowing(id) { return state.followedCats.includes(id) }
  function isCoparent(id) { return state.coparentCats.some((x) => x.catId === id) }
  function getPostComments(post) { return (post.comments || []).concat(state.customComments[post.id] || []) }
  function getCatCoparentCount(cat) { return (cat.coparentCount || 0) + (isCoparent(cat.id) ? 1 : 0) }

  // ── 4B. Fahlo × IG 3D Stone Bracelets, Collectible Cards, Care Drops & 10-Slot Pod Engine ──
  const CARE_ITEMS = [
    {
      id: 'cans6',
      icon: '🥫',
      shortTitle: '6 Wet Pate Cans',
      title: '6 Cans Chicken & Pumpkin Pate',
      retailAnchor: '~$16 US Petco value',
      sub: 'High-meat recovery wet food delivered directly to shelter',
    },
    {
      id: 'kibble',
      icon: '🌾',
      shortTitle: '1.5kg Baked Kibble',
      title: '1.5 kg Baked High-Protein Kibble',
      retailAnchor: '~$18 US retail value',
      sub: 'Feeds your rescue cat & shelter roommates all week',
    },
    {
      id: 'deworm',
      icon: '🛡️',
      shortTitle: 'Dewormer + Duck',
      title: '1 Dewormer Drop + Freeze-Dried Duck',
      retailAnchor: '~$21 US retail value',
      sub: 'Monthly parasite protection + freeze-dried duck treats',
    },
  ]

  const BRACELET_STYLES = [
    {
      id: 'oat',
      name: 'Warm Oat Jasper',
      swatch: 'radial-gradient(circle at 32% 30%, #fffdf9 0%, #efe2d0 42%, #bfa589 100%)',
      spec: '#fffefa',
      mid1: '#efe3d3',
      mid2: '#d5bea3',
      core: '#967d63',
      altMid1: '#e6d5c1',
      altMid2: '#c5ab8e',
    },
    {
      id: 'rose',
      name: 'Blush Rose Quartz',
      swatch: 'radial-gradient(circle at 32% 30%, #fff9f8 0%, #f8d4cd 44%, #c9837a 100%)',
      spec: '#fffafa',
      mid1: '#fadad4',
      mid2: '#e5a39a',
      core: '#a6635b',
      altMid1: '#f3c6be',
      altMid2: '#d68e85',
    },
    {
      id: 'obsidian',
      name: 'Midnight Obsidian',
      swatch: 'radial-gradient(circle at 32% 30%, #8f8783 0%, #3a3432 45%, #12100f 100%)',
      spec: '#b8b0ac',
      mid1: '#49423f',
      mid2: '#25211f',
      core: '#0c0a09',
      altMid1: '#3b3532',
      altMid2: '#1b1817',
    },
    {
      id: 'sage',
      name: 'Healing Sage Jade',
      swatch: 'radial-gradient(circle at 32% 30%, #f5fcf8 0%, #bfe0cd 44%, #6a997f 100%)',
      spec: '#f7fdf9',
      mid1: '#c6e2d2',
      mid2: '#88b59c',
      core: '#4b755e',
      altMid1: '#b5d6c3',
      altMid2: '#75a38a',
    },
  ]

  const BASE_SLOT_MAP = { rusty: 8, bella: 10, ellie: 6, cola: 7, naro: 5, fiumi: 6, mochi: 9 }

  // Sanctuary coordinates for Fahlo-style interactive Map stage (% positions)
  const CAT_MAP_COORDS = {
    rusty: { x: 24, y: 46, tagColor: '#e7665c' },
    bella: { x: 43, y: 34, tagColor: '#2d6a5b' },
    mochi: { x: 60, y: 58, tagColor: '#485d78' },
    cola: { x: 78, y: 40, tagColor: '#2b2523' },
    ellie: { x: 35, y: 68, tagColor: '#9c5c3e' },
    naro: { x: 70, y: 68, tagColor: '#3a6685' },
    fiumi: { x: 86, y: 60, tagColor: '#b56e33' },
  }

  let activeBraceletStyle = 'oat'
  let activeBraceletCatId = 'rusty'
  let activeCareItemId = 'cans6'
  let activeShopMode = 'bracelet'
  let activeHomePodCatId = 'rusty'
  let activeTrackCatId = 'rusty'
  let activeTrackMapMode = 'journey' // 'journey' | 'sanctuaries'
  let activeTrackSheetTab = 'updates' // 'updates' | 'about' | 'cam'
  let activeWaypointIdx = 3 // 0..3 (3 = latest Bowl Cam)
  let uidCounter = 0

  function getCatSlotInfo(cat) {
    const entry = state.coparentCats.find((x) => x.catId === cat.id)
    const isExclusive = !!(entry && entry.mode === 'exclusive')
    const customTitleName = entry && entry.customCatName ? entry.customCatName : ''
    const base = BASE_SLOT_MAP[cat.id] != null ? BASE_SLOT_MAP[cat.id] : 4
    const filled = isExclusive ? 10 : Math.min(10, base + (entry ? 1 : 0))
    const left = Math.max(0, 10 - filled)
    const overflowMate = getAllCats().find((c) => c.id !== cat.id && c.shelterId === cat.shelterId && (BASE_SLOT_MAP[c.id] || 4) < 9) || getAllCats()[2]
    return { filled, max: 10, left, isFull: filled >= 10, isExclusive, customTitleName, overflowMate, entry }
  }

  // Photorealistic 3D Horizontal Perspective Beaded Stone Bracelet (Fahlo App Screen 1 & 4 Style)
  function bracelet3dSvg(styleId, widthPx) {
    const st = BRACELET_STYLES.find((s) => s.id === styleId) || BRACELET_STYLES[0]
    const uid = 'b3d_' + (++uidCounter)
    const w = widthPx || 210
    const h = Math.round(w * 0.42)
    const cx = 120
    const cy = 44
    const rx = 86
    const ry = 20
    const total = 18
    const items = []

    for (let i = 0; i < total; i++) {
      const deg = (i * 360) / total
      // Leave front-bottom center (80..100 deg) open for the sculpted Cat-Ear NFC Charm
      const norm = ((deg % 360) + 360) % 360
      if (norm > 78 && norm < 102) continue
      const rad = (norm * Math.PI) / 180
      const z = Math.sin(rad) // -1 back .. +1 front
      const bx = cx + rx * Math.cos(rad)
      const by = cy + ry * z
      const r = 9.2 + (z + 1) * 1.85 // 9.2 at back -> 12.9 at front (3D foreshortening!)
      const isAlt = i % 2 === 1
      items.push({ bx, by, z, r, isAlt, norm })
    }

    items.sort((a, b) => a.z - b.z)

    const backBeads = items.filter((b) => b.z < 0)
    const frontBeads = items.filter((b) => b.z >= 0)

    function renderBead(b) {
      const gradId = b.isAlt ? `${uid}_b2` : `${uid}_b1`
      const dim = b.z < 0 ? `<circle cx="${b.bx.toFixed(1)}" cy="${b.by.toFixed(1)}" r="${b.r.toFixed(1)}" fill="rgba(12,10,9,${((-b.z) * 0.18).toFixed(2)})"/>` : ''
      return `
        <g>
          <circle cx="${b.bx.toFixed(1)}" cy="${(b.by + 2.2).toFixed(1)}" r="${(b.r * 0.94).toFixed(1)}" fill="rgba(0,0,0,0.22)"/>
          <circle cx="${b.bx.toFixed(1)}" cy="${b.by.toFixed(1)}" r="${b.r.toFixed(1)}" fill="url(#${gradId})"/>
          <ellipse cx="${(b.bx - b.r * 0.32).toFixed(1)}" cy="${(b.by - b.r * 0.34).toFixed(1)}" rx="${(b.r * 0.28).toFixed(1)}" ry="${(b.r * 0.17).toFixed(1)}" transform="rotate(-28 ${(b.bx - b.r * 0.32).toFixed(1)} ${(b.by - b.r * 0.34).toFixed(1)})" fill="rgba(255,255,255,0.62)"/>
          ${dim}
        </g>
      `
    }

    return `
      <svg viewBox="0 0 240 100" width="${w}" height="${h}" fill="none" aria-label="${esc(st.name)} NFC Cat-Ear Bracelet" style="overflow:visible">
        <defs>
          <radialGradient id="${uid}_b1" cx="32%" cy="28%" r="70%">
            <stop offset="0%" stop-color="${st.spec}"/>
            <stop offset="34%" stop-color="${st.mid1}"/>
            <stop offset="74%" stop-color="${st.mid2}"/>
            <stop offset="100%" stop-color="${st.core}"/>
          </radialGradient>
          <radialGradient id="${uid}_b2" cx="30%" cy="26%" r="72%">
            <stop offset="0%" stop-color="${st.spec}"/>
            <stop offset="36%" stop-color="${st.altMid1}"/>
            <stop offset="76%" stop-color="${st.altMid2}"/>
            <stop offset="100%" stop-color="${st.core}"/>
          </radialGradient>
          <linearGradient id="${uid}_gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF2CC"/>
            <stop offset="48%" stop-color="#DFB36B"/>
            <stop offset="100%" stop-color="#9A6E2A"/>
          </linearGradient>
        </defs>

        <!-- Realistic Soft Ground Drop Shadow -->
        <ellipse cx="120" cy="68" rx="94" ry="18" fill="rgba(12, 10, 9, 0.24)"/>
        <ellipse cx="120" cy="66" rx="76" ry="12" fill="rgba(12, 10, 9, 0.14)"/>

        <!-- Back Arc Mineral Stone Beads -->
        ${backBeads.map(renderBead).join('')}

        <!-- Subtle Woven Elastic Cord -->
        <ellipse cx="120" cy="44" rx="86" ry="20" stroke="rgba(180,158,136,0.45)" stroke-width="1.8"/>

        <!-- Front Arc Mineral Stone Beads -->
        ${frontBeads.map(renderBead).join('')}

        <!-- Brushed Champagne Gold Spacer Rondelles Flanking Charm -->
        <ellipse cx="101.5" cy="63.5" rx="3.4" ry="9.6" transform="rotate(-10 101.5 63.5)" fill="url(#${uid}_gold)" stroke="rgba(74,48,12,0.35)" stroke-width="0.6"/>
        <ellipse cx="138.5" cy="63.5" rx="3.4" ry="9.6" transform="rotate(10 138.5 63.5)" fill="url(#${uid}_gold)" stroke="rgba(74,48,12,0.35)" stroke-width="0.6"/>

        <!-- 3D Glossy Cream/Cocoa Epoxy Cat-Ear NFC Charm -->
        <g transform="translate(103, 47)">
          <!-- Extruded 3D Shadow & Bottom Rim -->
          <rect x="0" y="3.5" width="34" height="33" rx="11" fill="rgba(0,0,0,0.34)"/>
          <rect x="0" y="1.8" width="34" height="32.5" rx="10.5" fill="#17110F"/>
          <!-- Main Glossy Cocoa Enamel Body w/ Champagne Bezel -->
          <rect x="0" y="0" width="34" height="32" rx="10.5" fill="#2B211E" stroke="url(#${uid}_gold)" stroke-width="1.8"/>
          <!-- Signature Coral Cat-Ear Ring + Oat Heart Center -->
          <path d="M9.6 12.8L11.3 8.1C11.6 7.3 12.7 7.2 13.2 7.8L15.4 10.7C16 10.6 16.5 10.5 17 10.5C17.5 10.5 18 10.6 18.6 10.7L20.8 7.8C21.3 7.2 22.4 7.3 22.7 8.1L24.4 12.8C25.6 14.2 26.3 16 26.3 18C26.3 22.7 22.1 26.2 17 26.2C11.9 26.2 7.7 22.7 7.7 18C7.7 16 8.4 14.2 9.6 12.8Z" stroke="#FF7A70" stroke-width="3.05" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="17" cy="18.5" r="2.8" fill="#FFF6EF"/>
          <!-- Curved Glass Specular Sheen -->
          <path d="M4.5 7.5C8.5 3.6 16.5 2.8 25 4.2" stroke="rgba(255,255,255,0.34)" stroke-width="1.6" stroke-linecap="round"/>
        </g>
      </svg>
    `
  }

  // Fahlo App Screen 1 Tilted Collectible Animal Card
  function renderCollectibleCardHtml(cat, extraAttr) {
    const sl = getCatSlotInfo(cat)
    const stampMain = sl.isExclusive ? '1-ON-1' : `POD ${sl.filled}/10`
    const stampSub = sl.isExclusive ? 'GUARDIAN' : sl.isFull ? 'FULL POD' : `${sl.left} OPEN`
    return `
      <div class="mp-trading-card" ${extraAttr || `data-simulate-nfc="${esc(cat.id)}"`} title="Tap to reveal ${esc(cat.name)}'s card">
        <div class="mp-trading-card-inner">
          <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
          <div class="mp-trading-card-scrim"></div>
          <div class="mp-trading-corner">
            <img src="./brand/mewpono-icon.svg" alt="Mewpono" />
          </div>
          <div class="mp-trading-stamp">
            <strong>${esc(stampMain)}</strong>
            <span>${esc(stampSub)}</span>
          </div>
        </div>
      </div>
    `
  }

  function renderPodDotsHtml(sl) {
    const dots = []
    for (let i = 0; i < 10; i++) {
      const cls = i < sl.filled ? (sl.isFull ? 'mp-pod-dot full' : 'mp-pod-dot filled') : 'mp-pod-dot'
      dots.push(`<span class="${cls}"></span>`)
    }
    return `<span class="mp-pod-dots" aria-hidden="true">${dots.join('')}</span>`
  }

  function pushNotification(catId, htmlText, opts) {
    state.notifications.unshift({ id: 'n_' + Date.now(), group: 'Today', catId, text: htmlText, time: 'just now', goDm: !!(opts && opts.goDm) })
    state.notifUnread = true
    saveState()
    updateBadges()
  }

  function stopSpeech() {
    speechActive = false
    try { if (window.speechSynthesis) window.speechSynthesis.cancel() } catch (e) {}
  }

  function speakIntro(text, btnId) {
    if (!('speechSynthesis' in window)) {
      showToast('Voice synthesis unavailable here — captions active!')
      return
    }
    try {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text.replace(/^"|"$/g, ''))
      utter.lang = 'en-US'
      utter.rate = 1.03
      utter.pitch = 1.07
      utter.onend = () => {
        speechActive = false
        const btn = document.getElementById(btnId)
        if (btn) btn.textContent = '🔇'
      }
      speechActive = true
      window.speechSynthesis.speak(utter)
      const btn = document.getElementById(btnId)
      if (btn) btn.textContent = '🔊'
    } catch (e) {}
  }

  // ── 5. Badges & Navigation ──
  function updateBadges() {
    const cpCount = state.coparentCats.length
    const dmCount = state.unreadDms.length
    const cpBadge = document.getElementById('sidebarCoparentCount')
    if (cpBadge) { cpBadge.textContent = String(cpCount); cpBadge.classList.toggle('hidden', cpCount === 0) }
    const msgBadge = document.getElementById('sidebarMsgBadge')
    const mobMsg = document.getElementById('mobileMsgBadge')
    if (msgBadge) { msgBadge.textContent = String(dmCount); msgBadge.classList.toggle('hidden', dmCount === 0) }
    if (mobMsg) { mobMsg.textContent = String(dmCount); mobMsg.classList.toggle('hidden', dmCount === 0) }
    const nDot = document.getElementById('sidebarNotifDot')
    const mNDot = document.getElementById('mobileNotifDot')
    if (nDot) nDot.classList.toggle('hidden', !state.notifUnread)
    if (mNDot) mNDot.classList.toggle('hidden', !state.notifUnread)
  }

  function closeDrawer() {
    openDrawerType = null
    document.getElementById('mpDrawer').classList.add('hidden')
    document.getElementById('drawerBackdrop').classList.add('hidden')
    document.querySelectorAll('[data-drawer]').forEach((b) => b.classList.remove('active'))
  }

  function openDrawer(type) {
    if (openDrawerType === type) { closeDrawer(); return }
    openDrawerType = type
    document.getElementById('mpDrawer').classList.remove('hidden')
    document.getElementById('drawerBackdrop').classList.remove('hidden')
    document.querySelectorAll('[data-drawer]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-drawer') === type))
    if (type === 'search') renderSearchDrawer('')
    else if (type === 'notifications') { state.notifUnread = false; saveState(); updateBadges(); renderNotificationsDrawer() }
  }

  function setView(view, opts) {
    closeDrawer()
    stopSpeech()
    currentView = view
    activeProfileCatId = opts && opts.catId ? opts.catId : null

    const sections = {
      home: document.getElementById('viewHome'),
      track: document.getElementById('viewTrack'),
      bracelet: document.getElementById('viewBracelet'),
      explore: document.getElementById('viewExplore'),
      reels: document.getElementById('viewReels'),
      recovery: document.getElementById('viewRecovery'),
      live: document.getElementById('viewLive'),
      messages: document.getElementById('viewMessages'),
      account: document.getElementById('viewAccount'),
      profile: document.getElementById('viewProfile'),
    }
    Object.keys(sections).forEach((k) => { if (sections[k]) sections[k].classList.toggle('hidden', k !== view) })
    document.querySelectorAll('#desktopNav .mp-nav-item[data-view], #mobileNav .mp-tab-btn[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === view)
    })

    if (view === 'home') {
      renderHomeHero()
      renderStories()
      renderFeed()
      renderRightRail()
      if (window.location.hash && window.location.hash !== '#home') history.replaceState(null, '', '#home')
    } else if (view === 'track') {
      if (opts && opts.trackCatId) activeTrackCatId = opts.trackCatId
      if (opts && opts.sheetTab) activeTrackSheetTab = opts.sheetTab
      renderTrackView()
      history.replaceState(null, '', '#track')
    } else if (view === 'bracelet') {
      renderBraceletView()
      history.replaceState(null, '', '#bracelet')
    } else if (view === 'explore') {
      renderExploreView()
      history.replaceState(null, '', '#explore')
    } else if (view === 'reels') {
      renderReelsView()
      history.replaceState(null, '', '#reels')
    } else if (view === 'recovery') {
      renderRecoveryView()
      history.replaceState(null, '', '#recovery')
    } else if (view === 'live') {
      renderLiveCamsView()
      history.replaceState(null, '', '#live')
    } else if (view === 'messages') {
      if (opts && opts.dmCatId) { activeDmCatId = opts.dmCatId; mobileDmChatOpen = true }
      markDmRead(activeDmCatId)
      renderMessagesView()
      history.replaceState(null, '', '#messages')
    } else if (view === 'account') {
      renderAccountView()
      history.replaceState(null, '', '#profile')
    } else if (view === 'profile' && activeProfileCatId) {
      renderProfileView(activeProfileCatId)
      const cat = getCatById(activeProfileCatId)
      if (cat) history.replaceState(null, '', '#cat=' + cat.handle)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function openProfile(catId, tab) { activeProfileTab = tab || 'posts'; setView('profile', { catId }) }
  function openTrackCat(catId, sheetTab) { activeTrackCatId = catId; activeWaypointIdx = 3; setView('track', { trackCatId: catId, sheetTab: sheetTab || 'updates' }) }
  function openDmWithCat(catId) { setView('messages', { dmCatId: catId }) }

  // ── 6. Search & Activity Drawers ──
  function renderSearchDrawer(query) {
    const drawer = document.getElementById('mpDrawer')
    const q = (query || '').trim().toLowerCase()
    const cats = getAllCats()
    const posts = getAllPosts()
    const matchedCats = q ? cats.filter((c) => [c.name, c.handle, c.breed, c.shelter, c.statusTag, (c.bioLines || []).join(' ')].join(' ').toLowerCase().includes(q)) : cats
    const matchedPosts = q ? posts.filter((p) => (p.caption + ' ' + p.location + ' ' + p.telemetry + ' ' + (p.dayLabel || '')).toLowerCase().includes(q)) : []

    drawer.innerHTML = `
      <div class="mp-drawer-head">
        <h2>Find Rescue Cats</h2>
        <button type="button" class="mp-close-btn" id="drawerCloseBtn">×</button>
      </div>
      <div class="mp-drawer-body">
        <div class="mp-search-bar">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7.5"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="search" id="drawerSearchInput" placeholder="Search Rusty, FIP, Hangzhou, Chengdu..." value="${esc(query || '')}" autocomplete="off" />
        </div>
        <div class="mp-quick-chips" style="margin-bottom:14px">
          ${['FIP', 'Week 8', 'Hangzhou', 'Chengdu', 'Urinary', 'Cone Off'].map((tag) => `<button type="button" class="mp-quick-chip" data-search-tag="${tag}">${tag}</button>`).join('')}
        </div>
        <div class="mp-notif-group">${q ? `Matching Cats (${matchedCats.length})` : 'Tracked Sanctuary Cats'}</div>
        ${matchedCats.map((cat) => {
          const sl = getCatSlotInfo(cat)
          return `
            <button type="button" class="mp-notif-item" data-open-track="${cat.id}">
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
              <div class="mp-notif-text">
                <div><strong>${esc(cat.name)}</strong> <span style="color:var(--muted);font-size:12px">@${esc(cat.handle)}</span></div>
                <div style="color:var(--muted);font-size:12px">${esc(cat.statusTag)} · Pod #${sl.filled}/10</div>
              </div>
              <span class="mp-status-online">TRACK →</span>
            </button>
          `
        }).join('')}
        ${matchedPosts.length ? `
          <div class="mp-notif-group">Timeline Milestones (${matchedPosts.length})</div>
          ${matchedPosts.slice(0, 6).map((p) => {
            const c = getCatById(p.catId)
            return `
              <button type="button" class="mp-notif-item" data-open-post="${p.id}">
                <img src="${esc(p.images[0])}" alt="" style="border-radius:10px" />
                <div class="mp-notif-text">
                  <div><strong>${esc(c ? c.name : '')}</strong> <span class="mp-notif-time">${esc(p.dayLabel || p.timeAgo)}</span></div>
                  <div style="color:var(--muted);font-size:12px">${esc(p.caption.slice(0, 64))}…</div>
                </div>
              </button>
            `
          }).join('')}
        ` : ''}
      </div>
    `
    const inp = document.getElementById('drawerSearchInput')
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); inp.oninput = (e) => renderSearchDrawer(e.target.value) }
    document.getElementById('drawerCloseBtn').onclick = closeDrawer
    drawer.querySelectorAll('[data-search-tag]').forEach((b) => { b.onclick = () => renderSearchDrawer(b.getAttribute('data-search-tag')) })
  }

  function renderNotificationsDrawer() {
    const drawer = document.getElementById('mpDrawer')
    const today = state.notifications.filter((n) => n.group === 'Today')
    const earlier = state.notifications.filter((n) => n.group !== 'Today')
    function grp(lbl, items) {
      if (!items.length) return ''
      return `<div class="mp-notif-group">${lbl}</div>` + items.map((n) => {
        const cat = getCatById(n.catId) || getAllCats()[0]
        return `<button type="button" class="mp-notif-item" ${n.goDm ? `data-open-dm="${cat.id}"` : `data-open-profile="${cat.id}"`}><img src="${esc(cat.avatar)}" alt="" /><div class="mp-notif-text">${n.text}<span class="mp-notif-time">${esc(n.time)}</span></div></button>`
      }).join('')
    }
    drawer.innerHTML = `<div class="mp-drawer-head"><h2>Pod Activity</h2><button type="button" class="mp-close-btn" id="drawerCloseBtn">×</button></div><div class="mp-drawer-body">${grp('Today', today)}${grp('This Week', earlier)}</div>`
    document.getElementById('drawerCloseBtn').onclick = closeDrawer
  }

  // ── 7. HOME VIEW: Fahlo Active Pod Map Stage + Clean IG Feed + Collectible Right Rail ──
  function renderHomeHero() {
    const el = document.getElementById('homeMewponoHero')
    if (!el) return
    if (state.coparentCats.length && !getCatById(activeHomePodCatId)) {
      activeHomePodCatId = state.coparentCats[0].catId
    }
    const cats = getAllCats()
    const spotCat = getCatById(activeHomePodCatId) || cats[0]
    const sl = getCatSlotInfo(spotCat)
    const pinCats = cats.slice(0, 5)

    el.innerHTML = `
      <div class="mp-pod-map-canvas">
        <svg class="mp-pod-map-svg" viewBox="0 0 560 184" preserveAspectRatio="none" aria-hidden="true">
          <!-- Subtle Fahlo-style globe graticules & sanctuary terrain contours -->
          <path d="M-20 140 Q 140 78, 300 116 T 580 76" stroke="rgba(255,255,255,0.07)" stroke-width="1.2" fill="none"/>
          <path d="M-10 64 Q 180 18, 350 62 T 570 36" stroke="rgba(255,255,255,0.06)" stroke-width="1" fill="none"/>
          <circle cx="195" cy="95" r="118" stroke="rgba(255,255,255,0.05)" stroke-width="1" fill="none"/>
          <circle cx="405" cy="88" r="96" stroke="rgba(255,255,255,0.05)" stroke-width="1" fill="none"/>
          <!-- Glowing Coral Journey Arc connecting Sanctuary Pods -->
          <path d="M 118 92 C 178 56, 224 122, 312 106 S 406 58, 456 82" stroke="#FF7A70" stroke-width="2.4" stroke-dasharray="5 5" fill="none" opacity="0.72"/>
        </svg>

        <div class="mp-pod-topbar">
          <span class="mp-glass-pill">
            <span class="mp-live-dot"></span>
            <span>2 SANCTUARIES LIVE · 100% REAL CATS</span>
          </span>
          <button type="button" class="mp-glass-pill action" data-simulate-nfc="${esc(spotCat.id)}">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="2"/></svg>
            <span>Tap NFC Wrist</span>
          </button>
        </div>

        ${pinCats.map((c, idx) => {
          const fallbackPos = [
            { x: 18, y: 58 },
            { x: 38, y: 49 },
            { x: 56, y: 64 },
            { x: 72, y: 49 },
            { x: 85, y: 64 },
          ][idx]
          const isAct = c.id === spotCat.id
          return `
            <button type="button" class="mp-map-pin ${isAct ? 'active' : ''}" style="left:${fallbackPos.x}%;top:${fallbackPos.y}%" data-pick-home-cat="${esc(c.id)}" aria-label="Spotlight ${esc(c.name)}">
              <span class="mp-map-pin-ring"><img src="${esc(c.avatar)}" alt="${esc(c.name)}" /></span>
              <span class="mp-map-pin-tag">${esc(c.name.split(' ')[0])}</span>
            </button>
          `
        }).join('')}
      </div>

      <div class="mp-pod-sheet">
        <div class="mp-pod-sheet-row">
          <button type="button" class="mp-pod-cat-id" data-open-track="${esc(spotCat.id)}" style="text-align:left">
            <span class="mp-medallion"><img src="${esc(spotCat.avatar)}" alt="${esc(spotCat.name)}" /></span>
            <span>
              <h2 class="mp-serif-name">${esc(spotCat.name)}</h2>
              <span class="mp-fahloer-line">
                <span>${isCoparent(spotCat.id) ? "You're Co-Parent" : 'Co-Parent Pod'}</span>
                <span class="mp-rank-pill">#${sl.filled} of 10</span>
                <span>· ${esc(spotCat.shelter)}</span>
              </span>
            </span>
          </button>

          <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap">
            <button type="button" class="mp-btn-secondary" style="padding:8px 13px;font-size:12px;background:#fff" data-open-track="${esc(spotCat.id)}">Journey Map →</button>
            <button type="button" class="mp-btn-primary" style="padding:8px 15px;font-size:12px" data-open-coparent="${esc(spotCat.id)}">
              ${isCoparent(spotCat.id) ? '✓ Pod Active' : 'Unlock Bracelet · $24.95'}
            </button>
          </div>
        </div>

        <div class="mp-pod-manifesto">
          <span><strong>On Mewpono, AI works for pets.</strong> AI Intern skipped 17.5h sleep → <strong>${spotCat.mealsToday} meals</strong> &amp; FGS <strong>${spotCat.comfortScore}/10</strong> today.</span>
          <button type="button" class="mp-rail-link" style="white-space:nowrap" data-view="bracelet">4 Stone Colors →</button>
        </div>
      </div>
    `
  }

  function renderStories() {
    const track = document.getElementById('storiesTrack')
    if (!track) return
    track.innerHTML = getAllCats().map((cat) => {
      const seen = state.seenStories.includes(cat.id)
      return `
        <button type="button" class="mp-story-item" data-open-story="${cat.id}" data-story-mode="intro">
          <span class="mp-story-ring ${seen ? 'seen' : ''}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            ${cat.live ? '<span class="mp-story-live-tag">LIVE</span>' : ''}
          </span>
          <span class="mp-story-name">${esc(cat.name.split(' ')[0])}</span>
        </button>
      `
    }).join('')
  }

  function renderFeed() {
    const stream = document.getElementById('feedStream')
    if (!stream) return
    const all = getAllPosts()
    const feedPool = currentFilter === 'all'
      ? state.customPosts.concat(BASE_POSTS.filter((p) => p.isFeaturedFeed || p.isPinnedIntro || p.dayLabel === 'Day 1' || p.dayLabel === 'Week 8').slice(0, 12))
      : all.filter((p) => {
          if (currentFilter === 'following') return isFollowing(p.catId) || isCoparent(p.catId)
          return p.kind === currentFilter
        }).slice(0, 18)

    stream.innerHTML = feedPool.map(renderPostCardHtml).join('')
  }

  function renderPostCardHtml(post) {
    const cat = getCatById(post.catId)
    if (!cat) return ''
    const idx = carouselIndex[post.id] || 0
    const totalImgs = post.images.length
    const curImg = post.images[idx] || post.images[0]
    const liked = isLiked(post.id)
    const saved = isSaved(post.id)
    const joined = isCoparent(cat.id)
    const sl = getCatSlotInfo(cat)
    const likeCount = post.likes + (liked ? 1 : 0)
    const allComments = getPostComments(post)
    const previewComments = allComments.slice(0, 2)
    const pillClass = post.kind === 'intro' ? 'intro' : post.kind === 'recovery' ? 'recovery' : ''

    let mediaInner = ''
    if (post.hasCompareSlider) {
      mediaInner = `
        <div class="mp-compare-wrap" data-compare-wrap="${post.id}">
          <div class="mp-compare-after" style="position:absolute;inset:0"><img src="${esc(post.compareAfter)}" alt="After" /></div>
          <div class="mp-compare-before" id="cmpBefore_${post.id}"><img src="${esc(post.compareBefore)}" alt="Before" /></div>
          <div class="mp-compare-divider" id="cmpLine_${post.id}"><div class="mp-compare-knob">↔</div></div>
          <input type="range" class="mp-compare-range" min="5" max="95" value="50" data-compare-slider="${post.id}" aria-label="Drag to compare before and after" />
          <span class="mp-compare-tag left">${esc(post.compareBeforeLabel)}</span>
          <span class="mp-compare-tag right">${esc(post.compareAfterLabel)}</span>
        </div>
      `
    } else {
      mediaInner = `
        <img class="mp-media-img" src="${esc(curImg)}" alt="${esc(cat.name)} real photo" loading="lazy" />
        ${post.kind !== 'intro' ? `<div class="mp-photo-serif-mark">${esc(cat.name.split(' ')[0])}</div>` : ''}
        ${post.kind === 'intro' ? `
          <div class="mp-intro-play-overlay" data-open-story="${cat.id}" data-story-mode="intro">
            <div class="mp-play-circle"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"/></svg></div>
            <div class="mp-intro-quote">${esc(post.introPreviewQuote || cat.introScript)}</div>
            <div class="mp-intro-sub">Tap to hear 18s AI Voice Intro + Unfiltered Shelter Timeline</div>
          </div>
        ` : ''}
      `
    }

    return `
      <article class="mp-post" data-post-id="${post.id}">
        <div class="mp-post-head">
          <button type="button" class="mp-post-author" data-open-profile="${cat.id}">
            <span class="mp-avatar-sm"><img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" /></span>
            <span class="mp-author-meta">
              <span class="mp-handle-row">
                <span class="mp-handle">${esc(cat.handle)}</span>
                ${verifiedSvg()}
                ${cat.isDemo ? '<span class="mp-demo-chip">DEMO</span>' : ''}
                <span class="mp-time-dot">· ${esc(post.timeAgo)}</span>
              </span>
              <span class="mp-location-line">${esc(post.location)}</span>
            </span>
          </button>
          <div class="mp-post-head-right">
            <button type="button" class="mp-pod-micro-badge" data-open-track="${cat.id}" title="View Journey Map">
              Pod #${sl.filled}/10
            </button>
            <button type="button" class="mp-more-btn" data-open-post="${post.id}" aria-label="Post details">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>
            </button>
          </div>
        </div>

        <div class="mp-media-wrap" data-media-post="${post.id}" data-compare-post="${post.hasCompareSlider ? '1' : ''}">
          ${mediaInner}
          <div class="mp-telemetry-pill ${pillClass}">${esc(post.telemetry)}</div>
          <div class="mp-heart-burst" id="burst_${post.id}" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="84" height="84" fill="#f9374b"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
        </div>

        <!-- Single Refined Fahlo Telemetry & 10-Slot Pod Ribbon -->
        <div class="mp-passport-ribbon">
          <span style="display:inline-flex;align-items:center;gap:7px">
            ${renderPodDotsHtml(sl)}
            <strong>${sl.isExclusive ? '1-on-1 Exclusive' : sl.isFull ? '10/10 Pod Full' : `${sl.left} spot${sl.left > 1 ? 's' : ''} open`}</strong>
          </span>
          <span style="opacity:0.84">AI skipped 17.5h sleep → <strong>6s meal (${cat.mealsToday}x today)</strong></span>
        </div>

        <div class="mp-post-body">
          <div class="mp-actions">
            <div class="mp-actions-left">
              <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-toggle-like="${post.id}" aria-label="Boop"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
              <button type="button" class="mp-act-btn" data-open-post="${post.id}" aria-label="Comments"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></button>
              <button type="button" class="mp-act-btn" data-open-dm="${cat.id}" aria-label="DM Cat"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></button>
              <button type="button" class="mp-act-btn ${saved ? 'saved' : ''}" data-toggle-save="${post.id}" aria-label="Save"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              <button type="button" class="mp-nfc-icon-pill" data-simulate-nfc="${cat.id}" title="Preview NFC Card Reveal">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="2"/></svg>
              </button>
              <button type="button" class="mp-coparent-pill ${joined ? 'joined' : ''}" data-open-coparent="${sl.isFull && !joined ? sl.overflowMate.id : cat.id}">
                ${joined ? '✓ Tracking' : sl.isFull ? `Help @${esc(sl.overflowMate.name.split(' ')[0])} →` : 'Track & Feed · $9.9'}
              </button>
            </div>
          </div>

          <div class="mp-likes-line">
            <span>${formatNumber(likeCount)} boops</span>
            <span class="mp-likes-sub">· ${(cat.history || []).length} timeline photos · Day ${cat.recoveryDays}</span>
          </div>

          <div class="mp-caption">
            <button type="button" class="mp-handle" data-open-profile="${cat.id}">${esc(cat.handle)}</button>
            <span> ${esc(post.caption)}</span>
          </div>

          ${previewComments.length ? `<div class="mp-banter">${previewComments.map(renderCommentRowHtml).join('')}</div>` : ''}

          <button type="button" class="mp-view-comments" data-open-post="${post.id}">View all ${allComments.length} comments · chat with ${esc(cat.name.split(' ')[0])}'s AI Intern</button>

          <form class="mp-inline-comment" data-comment-form="${post.id}">
            <input type="text" name="text" placeholder="Reply to ${esc(cat.name.split(' ')[0])}..." autocomplete="off" />
            <button type="submit">Post</button>
          </form>
        </div>
      </article>
    `
  }

  function renderCommentRowHtml(cm) {
    const cCat = cm.catId ? getCatById(cm.catId) : null
    const badge = cCat ? '<span class="mp-banter-badge">Roommate AI</span>' : cm.isCoparent ? '<span class="mp-banter-badge" style="background:rgba(217,119,6,0.16);color:#b45309">Co-Parent</span>' : ''
    return `
      <div class="mp-banter-row">
        ${cCat ? `<button type="button" data-open-profile="${cCat.id}"><img class="mp-banter-avatar" src="${esc(cCat.avatar)}" alt="${esc(cm.handle)}" /></button>` : `<span class="mp-banter-avatar" style="display:inline-flex;align-items:center;justify-content:center;background:var(--bg-muted);font-size:10px;font-weight:800">YOU</span>`}
        <div>
          ${cCat ? `<button type="button" class="mp-handle" data-open-profile="${cCat.id}">${esc(cm.handle)}</button>` : `<strong class="mp-handle">${esc(cm.handle)}</strong>`}
          ${badge}
          <span> ${esc(cm.text)}</span>
        </div>
      </div>
    `
  }

  // Fahlo App Screen 1 Collectible Card + 3D Horizontal Bracelet Widget in Right Rail
  function renderRightRail() {
    const nfcBox = document.getElementById('railNfcCard')
    const spotCat = getCatById(activeHomePodCatId) || getAllCats()[0]
    const curStyle = BRACELET_STYLES.find((s) => s.id === activeBraceletStyle) || BRACELET_STYLES[0]

    if (nfcBox) {
      nfcBox.innerHTML = `
        <div class="mp-mandala-ring" aria-hidden="true"></div>
        <div style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span style="font-size:10px;font-weight:800;letter-spacing:0.07em;color:var(--coral-deep);text-transform:uppercase">Buy This · Track That</span>
          <span class="mp-rank-pill">$24.95 Kit</span>
        </div>

        ${renderCollectibleCardHtml(spotCat)}

        <div class="mp-bracelet-stage-sm">
          ${bracelet3dSvg(activeBraceletStyle, 198)}
        </div>

        <div class="mp-swatch-row" role="radiogroup" aria-label="Choose natural stone">
          ${BRACELET_STYLES.map((st) => `
            <button type="button" class="mp-stone-swatch ${st.id === activeBraceletStyle ? 'active' : ''}" style="background:${st.swatch}" data-rail-stone="${st.id}" title="${esc(st.name)}" aria-label="${esc(st.name)}"></button>
          `).join('')}
        </div>

        <div style="text-align:center;margin-bottom:11px">
          <div style="font-family:var(--font-serif);font-size:17px;font-weight:700">The Cat-Ear NFC Bracelet</div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:2px">${esc(curStyle.name)} · Paired w/ <strong>${esc(spotCat.name.split(' ')[0])}</strong> + 1st Food Pack</div>
        </div>

        <div style="display:flex;gap:7px">
          <button type="button" class="mp-btn-primary" style="flex:1;justify-content:center;padding:9px 12px;font-size:12.5px" data-view="bracelet">Shop Bracelets</button>
          <button type="button" class="mp-btn-dark" style="padding:9px 13px;font-size:12px" data-simulate-nfc="${esc(spotCat.id)}">Reveal</button>
        </div>
      `
    }

    const list = document.getElementById('railSuggestions')
    if (!list) return
    list.innerHTML = getAllCats().map((cat) => {
      const joined = isCoparent(cat.id)
      const sl = getCatSlotInfo(cat)
      return `
        <div class="mp-rail-row">
          <button type="button" class="mp-rail-cat-btn" data-open-track="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            <span class="mp-rail-cat-meta">
              <span class="mp-rail-cat-handle">${esc(cat.name)} ${verifiedSvg()}</span>
              <span class="mp-rail-cat-sub">${sl.isExclusive ? '1-on-1 Guardian' : `Pod #${sl.filled} of 10 · ${sl.isFull ? 'Full' : `${sl.left} open`}`}</span>
            </span>
          </button>
          <button type="button" class="mp-rail-cta" data-open-coparent="${sl.isFull && !joined ? sl.overflowMate.id : cat.id}">
            ${joined ? 'Active ✓' : sl.isFull ? 'Roommate →' : 'Track'}
          </button>
        </div>
      `
    }).join('')
  }

  // ── 7A. FAHLO INTERACTIVE JOURNEY TRACKER VIEW (Screen 3 & Screen 5 App Fusion!) ──
  function getCatWaypoints(cat) {
    const chrono = (cat.history || []).slice().reverse()
    const p0 = chrono[0] || { day: 'Day 1', image: cat.beforePhoto || cat.avatar, telemetry: 'Day 1 Rescue Intake', caption: 'Arrived at sanctuary.' }
    const p1 = chrono[Math.min(2, chrono.length - 1)] || p0
    const p2 = chrono[Math.min(Math.floor(chrono.length * 0.65), chrono.length - 1)] || p1
    const p3 = chrono[chrono.length - 1] || p2
    return [
      { idx: 0, x: 20, y: 74, label: p0.day + ' · Intake', sub: p0.telemetry, img: p0.image, caption: p0.caption },
      { idx: 1, x: 41, y: 43, label: p1.day + ' · Vet Care', sub: p1.telemetry, img: p1.image, caption: p1.caption },
      { idx: 2, x: 63, y: 60, label: p2.day + ' · Rehab', sub: p2.telemetry, img: p2.image, caption: p2.caption },
      { idx: 3, x: 77, y: 29, label: 'Today · ' + cat.camName, sub: cat.camCaption, img: p3.image, caption: p3.caption },
    ]
  }

  function renderTrackView() {
    const wrap = document.getElementById('viewTrack')
    if (!wrap) return
    const cats = getAllCats()
    const cat = getCatById(activeTrackCatId) || cats[0]
    activeTrackCatId = cat.id
    const sl = getCatSlotInfo(cat)
    const joined = isCoparent(cat.id)
    const catPosts = getAllPosts().filter((p) => p.catId === cat.id)
    const waypoints = getCatWaypoints(cat)
    const wp = waypoints[Math.max(0, Math.min(waypoints.length - 1, activeWaypointIdx))]
    const matchingCam = LIVE_CAMS.find((c) => c.catIds.includes(cat.id)) || LIVE_CAMS[0]
    const camImg = matchingCam.angles[activeCamAngleIdx % matchingCam.angles.length]

    let mapStageHtml = ''
    if (activeTrackMapMode === 'sanctuaries') {
      mapStageHtml = `
        <svg class="mp-pod-map-svg" viewBox="0 0 600 350" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="230" cy="175" r="145" stroke="rgba(255,255,255,0.06)" stroke-width="1" fill="rgba(34,88,118,0.12)"/>
          <circle cx="430" cy="165" r="120" stroke="rgba(255,255,255,0.06)" stroke-width="1" fill="rgba(42,102,94,0.1)"/>
          <path d="M 120 180 C 210 110, 310 230, 480 145" stroke="#FF7A70" stroke-width="2.2" stroke-dasharray="5 5" fill="none" opacity="0.65"/>
          <text x="150" y="38" fill="rgba(253,244,231,0.45)" font-size="11" font-weight="700" letter-spacing="1.5">HANGZHOU CAT HAVEN</text>
          <text x="385" y="38" fill="rgba(253,244,231,0.45)" font-size="11" font-weight="700" letter-spacing="1.5">CHENGDU ALLEY RESCUE</text>
        </svg>
        ${cats.map((c) => {
          const pos = CAT_MAP_COORDS[c.id] || { x: 50, y: 50, tagColor: '#e7665c' }
          const isAct = c.id === cat.id
          return `
            <button type="button" class="mp-map-pin ${isAct ? 'active' : ''}" style="left:${pos.x}%;top:${pos.y}%" data-track-pick-cat="${esc(c.id)}">
              <span class="mp-map-pin-ring"><img src="${esc(c.avatar)}" alt="${esc(c.name)}" /></span>
              <span class="mp-map-pin-tag" style="${!isAct ? `background:${pos.tagColor}` : ''}">${esc(c.name.split(' ')[0])}</span>
            </button>
          `
        }).join('')}
      `
    } else {
      mapStageHtml = `
        <svg class="mp-pod-map-svg" viewBox="0 0 600 340" preserveAspectRatio="none" aria-hidden="true">
          <!-- Sanctuary Zone Contours -->
          <path d="M -20 270 Q 150 190, 310 235 T 620 155" stroke="rgba(255,255,255,0.06)" stroke-width="1.5" fill="none"/>
          <path d="M -10 120 Q 200 60, 390 110 T 620 70" stroke="rgba(255,255,255,0.05)" stroke-width="1" fill="none"/>
          <!-- Exact Fahlo Screen 3 Connected Coral Waypoint Trajectory -->
          <path d="M 120 252 C 172 215, 202 142, 246 146 C 298 150, 332 206, 378 204 C 420 202, 440 120, 462 98" stroke="rgba(255,122,112,0.28)" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M 120 252 C 172 215, 202 142, 246 146 C 298 150, 332 206, 378 204 C 420 202, 440 120, 462 98" stroke="#FF7A70" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        </svg>

        ${waypoints.map((node) => {
          const isCur = node.idx === wp.idx
          return `
            <button type="button" class="mp-waypoint-node ${isCur ? 'active' : ''}" style="left:${node.x}%;top:${node.y}%" data-pick-waypoint="${node.idx}">
              ${isCur ? `<span class="mp-waypoint-avatar"><img src="${esc(node.img)}" alt="${esc(node.label)}" /></span>` : '<span class="mp-waypoint-dot"></span>'}
              <span class="mp-waypoint-date">${esc(node.label)}</span>
            </button>
          `
        }).join('')}
      `
    }

    let sheetBodyHtml = ''
    if (activeTrackSheetTab === 'updates') {
      sheetBodyHtml = catPosts.map((p) => {
        const liked = isLiked(p.id)
        return `
          <article class="mp-update-card">
            <div class="mp-update-media" data-open-post="${p.id}">
              <img src="${esc(p.images[0])}" alt="${esc(cat.name)}" loading="lazy" />
              <div class="mp-telemetry-pill">${esc(p.dayLabel || 'Update')} · ${esc(p.timeAgo)}</div>
              <div class="mp-photo-serif-mark">${esc(cat.name.split(' ')[0])}</div>
            </div>
            <div class="mp-update-stats-strip">
              <div><strong>${cat.mealsToday} meals</strong><span>Logged Today</span></div>
              <div><strong>${cat.weightKg} kg</strong><span>Verified Weight</span></div>
              <div><strong>${cat.comfortScore}/10</strong><span>FGS Comfort</span></div>
            </div>
            <div style="padding:12px 14px">
              <div style="font-size:13px;line-height:1.46;color:var(--ink-2)">${esc(p.caption)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:9px;border-top:1px solid var(--border-soft)">
                <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-toggle-like="${p.id}" style="font-size:12.5px;font-weight:700;gap:5px">
                  <span>${liked ? '❤️' : '🤍'}</span>
                  <span>${formatNumber(p.likes + (liked ? 1 : 0))} boops</span>
                </button>
                <button type="button" class="mp-rail-link" data-open-post="${p.id}">Comments (${getPostComments(p).length}) →</button>
              </div>
            </div>
          </article>
        `
      }).join('')
    } else if (activeTrackSheetTab === 'about') {
      sheetBodyHtml = `
        <div class="mp-update-card" style="padding:15px">
          <div style="font-size:11px;font-weight:800;letter-spacing:0.06em;color:var(--coral-deep);text-transform:uppercase">Sanctuary Biography</div>
          <h3 style="font-family:var(--font-serif);margin:4px 0 8px;font-size:19px">Meet ${esc(cat.name)} · ${esc(cat.breed)}</h3>
          <p style="margin:0 0 10px;font-size:13px;color:var(--ink-2);line-height:1.5">${esc(cat.introScript.replace(/^"|"$/g, ''))}</p>
          <div class="mp-bio-badges">
            <span class="mp-bio-tag green">✓ ${esc(cat.recoveryStage)}</span>
            <span class="mp-bio-tag">${esc(cat.age)}</span>
            <button type="button" class="mp-bio-tag" data-open-shelter="${esc(cat.shelterId)}">${esc(cat.shelter)} ↗</button>
          </div>
        </div>

        <div class="mp-update-card" style="padding:15px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12.5px">
            <strong>FGS Comfort Curve (Day 1 → Day ${cat.recoveryDays})</strong>
            <span style="color:var(--emerald);font-weight:800">${cat.comfortStart} → ${cat.comfortScore}/10</span>
          </div>
          ${buildSparklineSvg(cat.recoveryCurve)}
          <div class="mp-lab-grid" style="margin-top:10px">
            ${cat.labs.map((l) => `
              <div class="mp-lab-box">
                <div class="mp-lab-label">${esc(l.code)} · ${esc(l.label)}</div>
                <div class="mp-lab-vals"><span class="mp-lab-before">${esc(l.before)}</span><span>→</span><span class="mp-lab-after">${esc(l.after)}</span></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="mp-update-card" style="padding:15px">
          <div style="font-size:12px;font-weight:800;margin-bottom:6px">Co-Parent Pod (#${sl.filled} of 10 Filled)</div>
          <div class="mp-wall-chips">${cat.coparentWall.map((w) => `<span class="mp-wall-chip">${esc(w)}</span>`).join('')}</div>
        </div>
      `
    } else {
      sheetBodyHtml = `
        <div class="mp-update-card">
          <div class="mp-cam-stage" id="trackCamStage">
            <img src="${esc(camImg)}" alt="${esc(matchingCam.name)}" />
            <div class="mp-cam-flash" id="camFlash"></div>
            <div class="mp-cam-hud-top">
              <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${matchingCam.viewers} watching</span>
              <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
            </div>
            <div class="mp-cam-ai-box">AI ID: @${esc(cat.handle)} · ${matchingCam.confidence} · FGS ${cat.comfortScore}/10</div>
            <div class="mp-cam-hud-bottom"><span>${esc(matchingCam.status)}</span><strong>${matchingCam.mealsToday} meals</strong></div>
          </div>
          <div style="padding:12px 14px;display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="mp-btn-primary" id="trackDropTreatBtn" style="padding:8px 14px;font-size:12.5px">Drop Freeze-Dried Duck</button>
            <button type="button" class="mp-btn-secondary" id="trackSnapBtn" style="padding:8px 13px;font-size:12px">Snap Photo</button>
            <button type="button" class="mp-btn-secondary" id="trackAngleBtn" style="padding:8px 13px;font-size:12px">Angle ${(activeCamAngleIdx % matchingCam.angles.length) + 1}/${matchingCam.angles.length}</button>
          </div>
        </div>

        <div class="mp-update-card" style="padding:14px">
          <div style="font-size:12px;font-weight:800;margin-bottom:8px">AI Bowl-Cam Telemetry Log</div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${state.camLogs.slice(0, 4).map((l) => `<div class="mp-log-row"><div class="mp-log-time">${esc(l.time)} · ${esc(l.cam)}</div><div>${esc(l.msg)}</div></div>`).join('')}
          </div>
        </div>
      `
    }

    wrap.innerHTML = `
      <div class="mp-track-shell">
        <!-- Left / Top Interactive Twilight Journey Map -->
        <div class="mp-track-map-pane">
          <div class="mp-track-map-header">
            <button type="button" class="mp-glass-pill action" data-simulate-nfc="${esc(cat.id)}">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 8V6a2 2 0 0 1 2-2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M20 16v2a2 2 0 0 1-2 2h-2"/><path d="M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="2"/></svg>
              <span>NFC Card Reveal</span>
            </button>

            <div class="mp-mode-seg">
              <button type="button" class="${activeTrackMapMode === 'journey' ? 'active' : ''}" data-track-mode="journey">${esc(cat.name.split(' ')[0])}'s Path</button>
              <button type="button" class="${activeTrackMapMode === 'sanctuaries' ? 'active' : ''}" data-track-mode="sanctuaries">All Cats (${cats.length})</button>
            </div>
          </div>

          <div class="mp-track-stage-area">
            ${mapStageHtml}
          </div>

          <div>
            ${activeTrackMapMode === 'journey' ? `
              <div class="mp-waypoint-card">
                <img src="${esc(wp.img)}" alt="${esc(wp.label)}" />
                <div style="flex:1;min-width:0">
                  <div style="font-size:11px;font-weight:800;color:#ff9e96">${esc(wp.label)}</div>
                  <div style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(wp.sub)}</div>
                  <div style="font-size:11.5px;opacity:0.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(wp.caption)}</div>
                </div>
              </div>
            ` : ''}

            <!-- Fahlo Screen 5 Bottom Circular Animal Switcher Wheel -->
            <div class="mp-animal-wheel" aria-label="Switch tracked rescue cat">
              ${cats.map((c, i) => `
                <button type="button" class="mp-wheel-item ${c.id === cat.id ? 'active' : ''}" data-track-pick-cat="${esc(c.id)}">
                  <span class="mp-wheel-circle"><img src="${esc(c.avatar)}" alt="${esc(c.name)}" /></span>
                  <span class="mp-wheel-name">${esc(c.name.split(' ')[0])}</span>
                  ${i < 2 ? `<span class="mp-wheel-badge">${i === 0 ? '2' : '1'}</span>` : ''}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Right / Bottom Fahlo Warm-Cream Animal Sheet -->
        <div class="mp-fahlo-sheet">
          <div class="mp-fahlo-sheet-top">
            <div class="mp-sheet-handle" aria-hidden="true"></div>
            <div class="mp-sheet-identity">
              <button type="button" class="mp-medallion-lg" data-open-story="${esc(cat.id)}" data-story-mode="intro" title="Watch 18s AI Voice Intro">
                <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
              </button>
              <div style="flex:1;min-width:0">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <h1 class="mp-sheet-title">${esc(cat.name)}</h1>
                  <button type="button" class="mp-btn-secondary" style="padding:6px 11px;font-size:11.5px;background:rgba(255,255,255,0.65)" data-open-profile="${esc(cat.id)}">IG Grid ↗</button>
                </div>
                <div class="mp-fahloer-line" style="margin-top:4px">
                  <span>${joined ? "You're Co-Parent" : 'Co-Parent Pod'}</span>
                  <span class="mp-rank-pill">#${sl.filled} of 10</span>
                  <span>· ${sl.isFull && !joined ? 'Pod Full' : `${sl.left} open`}</span>
                </div>
                <div style="display:flex;gap:7px;margin-top:9px;flex-wrap:wrap">
                  <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" style="padding:7px 14px;font-size:12px" data-open-coparent="${esc(cat.id)}">
                    ${joined ? '✓ Care Drop Queued' : 'Unlock Bracelet / Feed · $9.9'}
                  </button>
                  <button type="button" class="mp-btn-dark" style="padding:7px 13px;font-size:12px" data-open-dm="${esc(cat.id)}">Message AI</button>
                </div>
              </div>
            </div>

            <div class="mp-sheet-tabs" role="tablist">
              <button type="button" class="mp-sheet-tab ${activeTrackSheetTab === 'updates' ? 'active' : ''}" data-sheet-tab="updates">
                <span>Updates</span>
                <span class="mp-tab-pill-count">${catPosts.length}</span>
              </button>
              <button type="button" class="mp-sheet-tab ${activeTrackSheetTab === 'about' ? 'active' : ''}" data-sheet-tab="about">
                <span>About &amp; Labs</span>
              </button>
              <button type="button" class="mp-sheet-tab ${activeTrackSheetTab === 'cam' ? 'active' : ''}" data-sheet-tab="cam">
                <span>Live Bowl Cam</span>
              </button>
            </div>
          </div>

          <div class="mp-fahlo-sheet-body">
            ${sheetBodyHtml}
          </div>
        </div>
      </div>
    `

    wrap.querySelectorAll('[data-track-mode]').forEach((b) => {
      b.onclick = () => { activeTrackMapMode = b.getAttribute('data-track-mode'); renderTrackView() }
    })
    wrap.querySelectorAll('[data-track-pick-cat]').forEach((b) => {
      b.onclick = () => { activeTrackCatId = b.getAttribute('data-track-pick-cat'); activeWaypointIdx = 3; renderTrackView() }
    })
    wrap.querySelectorAll('[data-pick-waypoint]').forEach((b) => {
      b.onclick = () => { activeWaypointIdx = Number(b.getAttribute('data-pick-waypoint')); renderTrackView() }
    })
    wrap.querySelectorAll('[data-sheet-tab]').forEach((b) => {
      b.onclick = () => { activeTrackSheetTab = b.getAttribute('data-sheet-tab'); renderTrackView() }
    })

    const dropBtn = document.getElementById('trackDropTreatBtn')
    if (dropBtn) {
      dropBtn.onclick = () => {
        matchingCam.mealsToday += 1
        state.camLogs.unshift({ time: shelterClockNow().replace(' CST', ''), cam: matchingCam.name.split(' · ')[0], msg: `Freeze-dried duck dropped by @${state.userHandle}! @${cat.handle} sprinted to the bowl.` })
        pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> devoured the freeze-dried duck you dropped!`)
        saveState(); renderTrackView(); showToast(`Dropped freeze-dried duck for ${cat.name}!`)
      }
    }
    const snapBtn = document.getElementById('trackSnapBtn')
    if (snapBtn) {
      snapBtn.onclick = () => {
        const f = document.getElementById('camFlash'); if (f) { f.classList.remove('go'); void f.offsetWidth; f.classList.add('go') }
        state.camSnaps.unshift({ id: 'snap_' + Date.now(), catId: cat.id, image: camImg, cam: matchingCam.name, time: shelterClockNow() })
        saveState(); showToast(`Saved live snap of ${cat.name} to My Pod!`)
      }
    }
    const angBtn = document.getElementById('trackAngleBtn')
    if (angBtn) {
      angBtn.onclick = () => { activeCamAngleIdx = (activeCamAngleIdx + 1) % matchingCam.angles.length; renderTrackView() }
    }
  }

  // ── 7B. FAHLO IN-APP SHOP VIEW ("Collect & Feed" — Screen 4 Horizontal 3D Bracelet Banner Cards!) ──
  function renderBraceletView() {
    const wrap = document.getElementById('viewBracelet')
    if (!wrap) return
    const cats = getAllCats()
    const selCat = getCatById(activeBraceletCatId) || cats[0]
    const selSlot = getCatSlotInfo(selCat)
    const selItem = CARE_ITEMS.find((x) => x.id === activeCareItemId) || CARE_ITEMS[0]
    const selStone = BRACELET_STYLES.find((s) => s.id === activeBraceletStyle) || BRACELET_STYLES[0]
    const tagUrl = `${window.location.origin}${window.location.pathname}?nfc=1&cat=${selCat.id}`
    const stoneRotation = ['oat', 'rose', 'obsidian', 'sage']

    const priceLabel = activeShopMode === 'slot' ? '$9.90/mo' : activeShopMode === 'gift' ? '$39' : '$24.95'
    const modeHeadline = activeShopMode === 'slot'
      ? `Monthly Care Slot (#${selSlot.filled} of 10)`
      : activeShopMode === 'gift'
        ? '3-Month Gift Box + Polaroid Card'
        : 'The Cat-Ear NFC Bracelet Kit'

    wrap.innerHTML = `
      <div class="mp-shop-header">
        <div>
          <div style="font-size:11px;font-weight:800;letter-spacing:0.08em;color:#ff9e96;text-transform:uppercase;margin-bottom:4px">Collect &amp; Feed · Free US Shipping on 2+ Kits</div>
          <h1>Every Bracelet Unlocks a Real Rescue Cat</h1>
          <p>Tap your iPhone against the sculpted Cat-Ear NFC charm — no QR code, no app download — to reveal your cat's daily 6s meal highlight and send tangible food cans straight to their sanctuary bowl.</p>
        </div>
        <div class="mp-shop-seg" role="tablist">
          <button type="button" class="${activeShopMode === 'bracelet' ? 'active' : ''}" data-shop-mode="bracelet">NFC Bracelets · $24.95</button>
          <button type="button" class="${activeShopMode === 'slot' ? 'active' : ''}" data-shop-mode="slot">Care Slots · $9.90</button>
          <button type="button" class="${activeShopMode === 'gift' ? 'active' : ''}" data-shop-mode="gift">Gift &amp; 1-on-1</button>
        </div>
      </div>

      <div class="mp-shop-grid">
        <!-- Left Column: Fahlo App Screen 4 Wide Photographic Cat + 3D Bracelet Banner Cards -->
        <div class="mp-collection-stack">
          ${cats.map((c, idx) => {
            const sl = getCatSlotInfo(c)
            const cardStone = c.id === selCat.id ? activeBraceletStyle : stoneRotation[idx % stoneRotation.length]
            const pillTxt = idx === 0 ? 'BESTSELLER' : sl.isFull ? '10/10 FULL' : sl.left === 1 ? 'ONLY 1 LEFT' : `${sl.left} SPOTS OPEN`
            return `
              <button type="button" class="mp-fahlo-banner ${c.id === selCat.id ? 'active' : ''}" data-pick-bcat="${esc(c.id)}">
                <img class="mp-fahlo-banner-photo" src="${esc(c.avatar)}" alt="${esc(c.name)}" loading="lazy" />
                <div class="mp-fahlo-banner-scrim"></div>
                <div class="mp-fahlo-banner-content">
                  <div>
                    <h2 class="mp-fahlo-banner-title">${esc(c.name)}</h2>
                    <div class="mp-fahlo-banner-sub">4 Stone Colors · ${esc(c.statusTag)}</div>
                  </div>
                  <div class="mp-fahlo-banner-bracelet">
                    ${bracelet3dSvg(cardStone, 152)}
                    <span class="mp-banner-pill ${sl.isFull ? 'full' : ''}">${esc(pillTxt)}</span>
                  </div>
                </div>
              </button>
            `
          }).join('')}
        </div>

        <!-- Right Sticky Studio: Live Collectible Card + 3D Bracelet + Stone Swatches + Physical Care Picker -->
        <aside class="mp-shop-studio">
          <div class="mp-studio-stage">
            ${renderCollectibleCardHtml(selCat)}
            <div style="margin-top:-12px;display:flex;justify-content:center">
              ${bracelet3dSvg(activeBraceletStyle, 224)}
            </div>
            <div style="font-family:var(--font-serif);font-size:20px;font-weight:700;margin-top:4px">${esc(modeHeadline)}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:2px">
              Paired with <strong>${esc(selCat.name)}</strong> (${esc(selCat.shelter)}) · <strong>${esc(priceLabel)}</strong>
            </div>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800">
              <span>1. Natural Mineral Stone</span>
              <span style="color:var(--muted);font-weight:600">${esc(selStone.name)}</span>
            </div>
            <div class="mp-swatch-row" style="justify-content:flex-start;margin:8px 0 2px">
              ${BRACELET_STYLES.map((st) => `
                <button type="button" class="mp-stone-swatch ${st.id === activeBraceletStyle ? 'active' : ''}" style="width:30px;height:30px;background:${st.swatch}" data-pick-stone="${st.id}" title="${esc(st.name)}" aria-label="${esc(st.name)}"></button>
              `).join('')}
            </div>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;margin-bottom:7px">
              <span>2. Included Physical Shelter Drop</span>
              <span style="color:var(--emerald);font-size:11px">0% Cash · 100% Items</span>
            </div>
            <div class="mp-care-items">
              ${CARE_ITEMS.map((it) => `
                <button type="button" class="mp-care-card ${it.id === selItem.id ? 'active' : ''}" data-pick-bitem="${it.id}">
                  <div style="font-size:17px">${it.icon}</div>
                  <div style="font-size:11.5px;font-weight:800;margin-top:3px;line-height:1.25">${esc(it.shortTitle)}</div>
                  <span class="mp-care-retail">${esc(it.retailAnchor)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="mp-btn-primary" style="flex:1;justify-content:center;padding:12px 16px" data-open-coparent="${esc(selCat.id)}">
              Unlock ${esc(selCat.name.split(' ')[0])}'s Kit + ${esc(selItem.shortTitle)} · ${esc(priceLabel)}
            </button>
            <button type="button" class="mp-btn-dark" data-simulate-nfc="${esc(selCat.id)}">Tap Demo</button>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--muted)">
            <span>AirTag-style re-bindable anytime</span>
            <button type="button" class="mp-rail-link" data-open-shelter="${esc(selCat.shelterId)}">See Shelter Unboxing →</button>
          </div>

          <details class="mp-hw-details">
            <summary>NTAG213 Physical Chip Test URL (${esc(selCat.name.split(' ')[0])})</summary>
            <div style="display:flex;gap:6px;margin-top:7px">
              <input class="mp-input" id="nfcUrlReadonly" value="${esc(tagUrl)}" readonly style="font-size:11px;padding:6px 9px" />
              <button type="button" class="mp-btn-secondary" id="copyNfcUrlBtn" style="padding:6px 11px;font-size:11px;white-space:nowrap">Copy URL</button>
            </div>
          </details>
        </aside>
      </div>

      <!-- Fahlo-Style 3-Step Story & Shelter Impact Strip -->
      <div class="mp-how-strip">
        <div class="mp-how-card">
          <span class="mp-how-step">Step 01 · Tap Wrist</span>
          <h3>Instant iPhone NFC Reveal</h3>
          <p>Non-metal epoxy Cat-Ear charm reads instantly on iPhone &amp; Android with zero app install. Unlocks your collectible cat credential card and live sanctuary path.</p>
        </div>
        <div class="mp-how-card">
          <span class="mp-how-step">Step 02 · Max 10 Co-Parents</span>
          <h3>Small Pods, Not 40,000 Strangers</h3>
          <p>Legacy bracelets put thousands on one delayed GPS dot. Mewpono caps each rescue cat at 10 monthly slots ($9.9/mo) — or 1-on-1 Exclusive Guardian ($99/mo + Naming Right).</p>
        </div>
        <div class="mp-how-card">
          <span class="mp-how-step">Step 03 · Tangible Food Drops</span>
          <h3>Boxes Unboxed on Camera</h3>
          <p>You choose wet pate cans, baked kibble, or dewormer every month. Shipped straight from brand warehouses with monthly handwritten-date unboxing photos.</p>
        </div>
      </div>
    `

    wrap.querySelectorAll('[data-shop-mode]').forEach((b) => {
      b.onclick = () => { activeShopMode = b.getAttribute('data-shop-mode'); renderBraceletView() }
    })
    wrap.querySelectorAll('[data-pick-stone]').forEach((b) => {
      b.onclick = () => { activeBraceletStyle = b.getAttribute('data-pick-stone'); renderBraceletView() }
    })
    wrap.querySelectorAll('[data-pick-bcat]').forEach((b) => {
      b.onclick = () => { activeBraceletCatId = b.getAttribute('data-pick-bcat'); renderBraceletView() }
    })
    wrap.querySelectorAll('[data-pick-bitem]').forEach((b) => {
      b.onclick = () => { activeCareItemId = b.getAttribute('data-pick-bitem'); renderBraceletView() }
    })
    const copyBtn = document.getElementById('copyNfcUrlBtn')
    if (copyBtn) {
      copyBtn.onclick = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(tagUrl).then(() => showToast('Copied NTAG213 URL — write via NFC Tools!'))
        } else {
          showToast(tagUrl)
        }
      }
    }
  }

  // ── 7C. Fahlo App Screen 1 "Exciting Reveals" Collectible Card Unlock Ceremony (NFC Tap) ──
  function simulateIphoneNfcTap(catId) {
    const cat = getCatById(catId) || getAllCats()[0]
    const sl = getCatSlotInfo(cat)
    const banner = document.getElementById('nfcIosBanner')
    if (banner) {
      banner.classList.remove('hidden')
      banner.innerHTML = `
        <img src="./brand/mewpono-icon.svg" alt="" style="width:36px;height:36px;border-radius:9px;flex-shrink:0" />
        <div style="flex:1;min-width:0">
          <div style="font-size:10.5px;opacity:0.72;font-weight:700;letter-spacing:0.04em">WEBSITE NFC TAG · MEWPONO</div>
          <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Cat-Ear Charm #MP-8F3K → @${esc(cat.handle)}</div>
        </div>
        <span style="font-size:10.5px;color:#ff9e96;font-weight:800">TAP ✓</span>
      `
      setTimeout(() => banner.classList.add('hidden'), 3400)
    }

    const modal = document.getElementById('nfcTapModal')
    if (!modal) return
    const existing = state.coparentCats.find((x) => x.catId === cat.id)
    const chosenItem = CARE_ITEMS.find((i) => i.id === (existing && existing.careItemId ? existing.careItemId : activeCareItemId)) || CARE_ITEMS[0]

    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-reveal-dialog">
        <button type="button" class="mp-close-btn" data-close-modal="nfcTapModal" style="position:absolute;top:14px;right:14px">×</button>
        <div style="font-size:10.5px;font-weight:800;letter-spacing:0.08em;color:var(--coral-deep);text-transform:uppercase">iPhone NFC Wrist Tap · Zero App Needed</div>

        <div class="mp-reveal-mandala">
          ${renderCollectibleCardHtml(cat, '')}
        </div>

        <div style="margin-top:-20px;position:relative;z-index:3;display:flex;justify-content:center">
          ${bracelet3dSvg(activeBraceletStyle, 206)}
        </div>

        <div style="font-size:12.5px;color:#6e635c;font-weight:600;margin-top:2px">You're now tracking</div>
        <h2 style="font-family:var(--font-serif);font-size:30px;margin:2px 0 4px">${esc(cat.name)}</h2>
        <div style="font-size:12px;color:#6e635c;margin-bottom:12px">
          Co-Parent Pod <strong>#${sl.filled} of 10</strong> · ${esc(cat.shelter)} · ${esc(cat.camName)}
        </div>

        <div style="text-align:left;padding:11px 13px;border-radius:14px;background:rgba(255,255,255,0.75);border:1px solid #e5d2b7;font-size:12.5px;line-height:1.45;margin-bottom:10px">
          <div style="font-weight:800;color:#177d58;margin-bottom:3px">AI Intern 6s Meal Digest · Comfort ${cat.comfortScore}/10</div>
          <div>"Hey ${esc(state.userName || 'Friend')}! I slept 17.5h today, woke up to clean ${esc(cat.camName)} (${cat.mealsToday} meals logged), and my ${esc(chosenItem.shortTitle)} is queued for our monthly shelter drop!"</div>
        </div>

        <div style="margin-bottom:13px">
          <div style="font-size:11px;font-weight:700;color:#6e635c;margin-bottom:6px">Re-pair Bracelet to Any Sanctuary Cat:</div>
          <div style="display:flex;gap:5px;justify-content:center;flex-wrap:wrap">
            ${getAllCats().map((c) => `
              <button type="button" class="mp-quick-chip" data-nfc-switch="${esc(c.id)}" style="${c.id === cat.id ? 'background:#2b211e;color:#fdf4e7;border-color:#2b211e' : 'background:#fff;color:#231b17;border-color:#e5d2b7'}">${esc(c.name.split(' ')[0])}</button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;gap:8px">
          <button type="button" class="mp-btn-primary" style="flex:1;justify-content:center" id="nfcModalTrackBtn">Open Journey Map</button>
          <button type="button" class="mp-btn-dark" id="nfcModalOrderBtn" style="background:#2b211e;color:#fdf4e7">Pick Care Pack</button>
        </div>
      </div>
    `

    modal.querySelectorAll('[data-nfc-switch]').forEach((b) => {
      b.onclick = () => simulateIphoneNfcTap(b.getAttribute('data-nfc-switch'))
    })
    document.getElementById('nfcModalTrackBtn').onclick = () => { closeModal('nfcTapModal'); openTrackCat(cat.id, 'updates') }
    document.getElementById('nfcModalOrderBtn').onclick = () => { closeModal('nfcTapModal'); openCoparentModal(cat.id) }
  }

  // ── 8. Explore Mosaic View (All Open-Licensed & Own Real Cat Photos) ──
  function renderExploreView() {
    const wrap = document.getElementById('viewExplore')
    if (!wrap) return
    const posts = getAllPosts().filter((p) => {
      const cat = getCatById(p.catId)
      if (!cat) return false
      if (exploreFilter === 'all') return true
      if (exploreFilter === 'hangzhou') return cat.shelterId === 'hangzhou'
      if (exploreFilter === 'chengdu') return cat.shelterId === 'chengdu'
      if (exploreFilter === 'recovery') return p.kind === 'recovery'
      return true
    })

    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Explore Sanctuary Photo Archives</h1>
          <p>Continuous real camera timelines across 7 rescue cats — tap any photo for full story &amp; AI Intern comments.</p>
        </div>
        <button type="button" class="mp-btn-secondary" id="exploreCreditsBtn">Open-License Credits</button>
      </div>

      <div class="mp-feed-filters" style="margin-bottom:14px">
        ${[
          ['all', 'All Photos'],
          ['hangzhou', 'Hangzhou Cat Haven'],
          ['chengdu', 'Chengdu Alley Rescue'],
          ['recovery', 'Recovery Milestones'],
        ].map(([id, label]) => `<button type="button" class="mp-chip ${exploreFilter === id ? 'active' : ''}" data-explore-filter="${id}">${label}</button>`).join('')}
      </div>

      <div class="mp-grid-3">
        ${posts.map((p) => {
          const c = getCatById(p.catId)
          return `
            <div class="mp-grid-tile" data-open-post="${p.id}">
              <img src="${esc(p.images[0])}" alt="${esc(c ? c.name : '')}" loading="lazy" />
              <span class="mp-tile-badge ${p.isPinnedIntro ? 'pinned' : ''}">${esc(c ? c.name.split(' ')[0] : '')} · ${esc(p.dayLabel || 'Live')}</span>
              <div class="mp-tile-hover"><span>♥ ${formatNumber(p.likes + (isLiked(p.id) ? 1 : 0))}</span><span>💬 ${getPostComments(p).length}</span></div>
            </div>
          `
        }).join('')}
      </div>
    `

    const cBtn = document.getElementById('exploreCreditsBtn')
    if (cBtn) cBtn.onclick = openCreditsModal
    wrap.querySelectorAll('[data-explore-filter]').forEach((b) => { b.onclick = () => { exploreFilter = b.getAttribute('data-explore-filter'); renderExploreView() } })
  }

  // ── 9. Dedicated Recovery Arcs View ──
  function renderRecoveryView() {
    const wrap = document.getElementById('viewRecovery')
    if (!wrap) return
    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Recovery Journeys · Intake to Thriving</h1>
          <p>Continuous real photos of each rescue cat from Day 1 intake to full health, paired with FGS comfort curves &amp; clinical labs.</p>
        </div>
        <button type="button" class="mp-btn-secondary" data-view="track">Open Interactive Map →</button>
      </div>
      <div class="mp-recovery-list">
        ${getAllCats().map((cat) => renderRecoveryCardHtml(cat, false)).join('')}
      </div>
    `
  }

  // ── 10. Full Vertical Reels Player ──
  function renderReelsView() {
    const wrap = document.getElementById('viewReels')
    if (!wrap) return
    const cats = getAllCats()
    const idx = ((activeReelIndex % cats.length) + cats.length) % cats.length
    const cat = cats[idx]
    const post = getAllPosts().find((p) => p.catId === cat.id) || BASE_POSTS[0]
    const liked = isLiked(post.id)
    const joined = isCoparent(cat.id)
    const bgImg = reelShowRawCam ? (cat.altPhoto || cat.avatar) : cat.avatar

    wrap.innerHTML = `
      <div class="mp-reel-stage">
        <img class="mp-reel-bg" src="${esc(bgImg)}" alt="${esc(cat.name)}" />
        <div class="mp-reel-scrim"></div>
        <div class="mp-reel-top">
          <span class="mp-story-badge ${reelShowRawCam ? 'cam' : ''}">
            ${reelShowRawCam ? `● RAW SHELTER CAM · ${esc(cat.camName)}` : '18s AI Voice Intro · 100% Real Cat'}
          </span>
          <button type="button" class="mp-story-icon-btn" id="reelSoundBtn" title="Toggle English AI Voice preview">${speechActive ? '🔊' : '🔇'}</button>
        </div>

        <div class="mp-reel-right-actions">
          <button type="button" class="mp-reel-act" data-reel-like="${post.id}"><span class="mp-reel-act-circle">${liked ? '❤️' : '🤍'}</span><span>${formatNumber(post.likes + (liked ? 1 : 0))}</span></button>
          <button type="button" class="mp-reel-act" data-open-post="${post.id}"><span class="mp-reel-act-circle">💬</span><span>${getPostComments(post).length}</span></button>
          <button type="button" class="mp-reel-act" data-open-track="${cat.id}"><span class="mp-reel-act-circle">📍</span><span>Map</span></button>
          <button type="button" class="mp-reel-act" id="reelToggleCamBtn"><span class="mp-reel-act-circle">${reelShowRawCam ? '🎬' : '📹'}</span><span>${reelShowRawCam ? 'Intro' : 'Raw Cam'}</span></button>
        </div>

        <div class="mp-reel-bottom">
          <button type="button" class="mp-story-user" data-open-profile="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
            <div style="text-align:left">
              <div style="font-size:14px;font-weight:800">@${esc(cat.handle)}</div>
              <div style="font-size:11.5px;opacity:0.86">${esc(cat.shelter)} · Pod #${getCatSlotInfo(cat).filled} of 10</div>
            </div>
          </button>
          <div class="mp-story-script" style="font-size:14.5px">${esc(reelShowRawCam ? cat.camCaption : cat.introScript)}</div>
          <div style="display:flex;gap:8px;margin-top:4px">
            <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" data-open-coparent="${cat.id}">${joined ? '✓ Tracking' : `Track ${esc(cat.name.split(' ')[0])} · $9.9/mo`}</button>
            <button type="button" class="mp-story-ghost" data-simulate-nfc="${cat.id}">NFC Card</button>
          </div>
        </div>
      </div>

      <div class="mp-reel-nav-row">
        <button type="button" class="mp-btn-secondary" id="reelPrevBtn">↑ Previous</button>
        <span style="font-size:12.5px;color:var(--muted);font-weight:700">${idx + 1} / ${cats.length} · ${esc(cat.name)}</span>
        <button type="button" class="mp-btn-secondary" id="reelNextBtn">Next ↓</button>
      </div>
    `
    document.getElementById('reelPrevBtn').onclick = () => { stopSpeech(); reelShowRawCam = false; activeReelIndex = (idx - 1 + cats.length) % cats.length; renderReelsView() }
    document.getElementById('reelNextBtn').onclick = () => { stopSpeech(); reelShowRawCam = false; activeReelIndex = (idx + 1) % cats.length; renderReelsView() }
    document.getElementById('reelToggleCamBtn').onclick = () => { stopSpeech(); reelShowRawCam = !reelShowRawCam; renderReelsView() }
    document.getElementById('reelSoundBtn').onclick = () => { if (speechActive) { stopSpeech(); renderReelsView() } else speakIntro(cat.introScript, 'reelSoundBtn') }
    wrap.querySelector('[data-reel-like]').onclick = () => { toggleLike(post.id, false); renderReelsView() }
  }

  // ── 11. Interactive Live Cams Control Room ──
  function renderLiveCamsView() {
    const wrap = document.getElementById('viewLive')
    if (!wrap) return
    const cam = LIVE_CAMS.find((c) => c.id === activeCamId) || LIVE_CAMS[0]
    const primaryCat = getCatById(cam.catIds[0]) || getAllCats()[0]
    const curAngle = cam.angles[activeCamAngleIdx % cam.angles.length]

    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Sanctuary Bowl Cams</h1>
          <p>Free 3-second raw verification streams — your cat's AI Intern condenses 18h of empty bowls into daily 6s highlights.</p>
        </div>
        <button type="button" class="mp-btn-secondary" data-view="track">Back to Journey Map →</button>
      </div>

      <div class="mp-cam-hero">
        <div class="mp-cam-main-box">
          <div class="mp-cam-stage">
            <img src="${esc(curAngle)}" alt="${esc(cam.name)}" />
            <div class="mp-cam-flash" id="camFlash"></div>
            <div class="mp-cam-hud-top">
              <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${cam.viewers} watching</span>
              <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
            </div>
            <div class="mp-cam-ai-box">AI ID: @${esc(primaryCat.handle)} · ${cam.confidence} · FGS ${primaryCat.comfortScore}/10</div>
            <div class="mp-cam-hud-bottom"><span>${esc(cam.status)}</span><strong>${cam.mealsToday} meals today</strong></div>
          </div>
          <div class="mp-cam-controls">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="mp-btn-primary" id="dropTreatBtn">Drop Freeze-Dried Duck</button>
              <button type="button" class="mp-btn-secondary" id="snapCamBtn">Snap Live Photo</button>
              <button type="button" class="mp-btn-secondary" id="switchAngleBtn">Angle ${(activeCamAngleIdx % cam.angles.length) + 1}/${cam.angles.length}</button>
            </div>
            <button type="button" class="mp-rail-cta" data-open-track="${primaryCat.id}">Track @${esc(primaryCat.handle)} →</button>
          </div>
        </div>

        <div class="mp-cam-log-box">
          <div class="mp-dialog-head" style="position:static"><h2 style="font-size:15px">AI Telemetry Stream</h2><span class="mp-status-online">6s DIGEST</span></div>
          <div class="mp-cam-log-list">
            ${state.camLogs.map((l) => `<div class="mp-log-row"><div class="mp-log-time">${esc(l.time)} · ${esc(l.cam)}</div><div style="margin-top:2px">${esc(l.msg)}</div></div>`).join('')}
          </div>
        </div>
      </div>

      <div class="mp-cam-grid">
        ${LIVE_CAMS.map((c) => `
          <div class="mp-cam-card" style="${c.id === cam.id ? 'border-color:var(--coral-deep)' : ''}">
            <div class="mp-cam-stage" data-select-cam="${c.id}">
              <img src="${esc(c.angles[0])}" alt="${esc(c.name)}" loading="lazy" />
              <div class="mp-cam-hud-top"><span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${c.viewers}</span><span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span></div>
              <div class="mp-cam-hud-bottom"><span>${esc(c.status)}</span></div>
            </div>
            <div class="mp-cam-body">
              <div><strong>${esc(c.name)}</strong><div style="font-size:12px;color:var(--muted)">${esc(c.shelter)}</div></div>
              <button type="button" class="mp-btn-secondary" data-select-cam="${c.id}">${c.id === cam.id ? 'Active' : 'Watch'}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `
    document.getElementById('switchAngleBtn').onclick = () => { activeCamAngleIdx = (activeCamAngleIdx + 1) % cam.angles.length; renderLiveCamsView() }
    document.getElementById('dropTreatBtn').onclick = () => {
      cam.mealsToday += 1
      state.camLogs.unshift({ time: shelterClockNow().replace(' CST', ''), cam: cam.name.split(' · ')[0], msg: `Freeze-dried duck dropped by @${state.userHandle}! @${primaryCat.handle} sprinted to the bowl.` })
      pushNotification(primaryCat.id, `<strong>${esc(primaryCat.handle)}</strong> devoured the freeze-dried duck you dropped!`)
      saveState(); renderLiveCamsView(); showToast(`Dropped freeze-dried duck for ${primaryCat.name}!`)
    }
    document.getElementById('snapCamBtn').onclick = () => {
      const f = document.getElementById('camFlash'); if (f) { f.classList.remove('go'); void f.offsetWidth; f.classList.add('go') }
      state.camSnaps.unshift({ id: 'snap_' + Date.now(), catId: primaryCat.id, image: curAngle, cam: cam.name, time: shelterClockNow() })
      saveState(); showToast(`Saved live snap of ${primaryCat.name} to My Pod!`)
    }
    wrap.querySelectorAll('[data-select-cam]').forEach((el) => { el.onclick = () => { activeCamId = el.getAttribute('data-select-cam'); activeCamAngleIdx = 0; renderLiveCamsView() } })
  }

  // ── 12. 2-Pane Instagram Direct Messages ──
  function markDmRead(catId) {
    const idx = state.unreadDms.indexOf(catId)
    if (idx >= 0) { state.unreadDms.splice(idx, 1); saveState(); updateBadges() }
  }

  function generateContextualCatReply(cat, userText) {
    const t = (userText || '').toLowerCase()
    if (/photo|pic|cam|look|show|selfie|see/.test(t)) {
      const pool = (cat.history || []).map((h) => h.image)
      const pick = pool[Math.floor(Math.random() * Math.min(4, pool.length))] || cat.avatar
      return { text: `Snapped this from ${cat.camName} just for you! Comfort score is ${cat.comfortScore}/10 right now.`, photo: pick }
    }
    if (/duck|treat|food|snack|eat|hungry|meal|kibble|can/.test(t)) return { text: `YES PLEASE! Already at ${cat.mealsToday} meals today and guarding ${cat.camName}.` }
    if (/sick|lab|vet|pain|health|recover|fip|teeth|water|urine/.test(t)) {
      const l = cat.labs[0]
      return { text: `Feeling awesome on Day ${cat.recoveryDays} (${cat.recoveryStage})! My ${l.label} went from ${l.before} → ${l.after}.` }
    }
    if (/bracelet|nfc|adopt|coparent|co-parent|sponsor|slot|pack/.test(t)) {
      const sl = getCatSlotInfo(cat)
      return { text: `My Co-Parent Pod is at #${sl.filled} of 10! You can pair an NFC Cat-Ear Bracelet ($24.95) or pick monthly wet cans ($9.9/mo) delivered straight to ${cat.shelter}.` }
    }
    const replies = cat.agentReplies || [`Meow! Catch me live on ${cat.camName}!`]
    return { text: replies[Math.floor(Math.random() * replies.length)] }
  }

  function renderMessagesView() {
    const wrap = document.getElementById('viewMessages')
    if (!wrap) return
    const cats = getAllCats()
    const activeCat = getCatById(activeDmCatId) || cats[0]
    activeDmCatId = activeCat.id
    const thread = state.dms[activeCat.id] || [{ from: 'cat', text: `Hi! I'm ${activeCat.name}'s AI Intern. Ask for a live Bowl Cam photo or check my recovery labs!`, time: 'now' }]

    wrap.className = 'mp-dm-view' + (mobileDmChatOpen ? ' chat-open' : '')
    wrap.innerHTML = `
      <div class="mp-dm-list-pane">
        <div class="mp-dm-list-head"><h2>Cat AI Interns</h2><span style="font-size:11.5px;color:var(--muted);font-weight:700">24/7 Active</span></div>
        <div class="mp-dm-threads">
          ${cats.map((c) => {
            const msgs = state.dms[c.id] || []
            const last = msgs[msgs.length - 1]
            const unread = state.unreadDms.includes(c.id)
            return `
              <button type="button" class="mp-dm-thread-btn ${c.id === activeCat.id ? 'active' : ''}" data-pick-dm="${c.id}">
                <span class="mp-dm-avatar-wrap"><img src="${esc(c.avatar)}" alt="${esc(c.name)}" />${c.live ? '<span class="mp-online-green"></span>' : ''}</span>
                <span class="mp-dm-thread-meta">
                  <span class="mp-dm-thread-name">${esc(c.name)} <span style="font-weight:400;color:var(--muted);font-size:11.5px">#${getCatSlotInfo(c).filled}/10</span></span>
                  <span class="mp-dm-thread-prev">${esc(last ? last.text : c.statusTag)}</span>
                </span>
                ${unread ? '<span class="mp-unread-blue"></span>' : ''}
              </button>
            `
          }).join('')}
        </div>
      </div>

      <div class="mp-dm-chat-pane">
        <div class="mp-dm-chat-head">
          <div style="display:flex;align-items:center;gap:10px">
            <button type="button" class="mp-btn-secondary" id="dmBackMobile" style="padding:5px 10px;font-size:12px">←</button>
            <button type="button" class="mp-post-author" data-open-track="${activeCat.id}">
              <span class="mp-avatar-sm"><img src="${esc(activeCat.avatar)}" alt="${esc(activeCat.name)}" /></span>
              <span class="mp-author-meta"><span class="mp-handle-row"><span class="mp-handle">${esc(activeCat.name)}</span> ${verifiedSvg()}</span><span class="mp-location-line">AI Intern · ${esc(activeCat.camName)}</span></span>
            </button>
          </div>
          <div style="display:flex;gap:7px">
            <button type="button" class="mp-btn-secondary" data-open-track="${activeCat.id}" style="padding:6px 12px;font-size:12px">Journey Map</button>
            <button type="button" class="mp-btn-primary ${isCoparent(activeCat.id) ? 'joined' : ''}" data-open-coparent="${activeCat.id}" style="padding:6px 12px;font-size:12px">${isCoparent(activeCat.id) ? '✓ Pod Active' : 'Feed · $9.9'}</button>
          </div>
        </div>
        <div class="mp-dm-messages" id="dmMessagesBox">
          ${thread.map((m) => `<div class="mp-bubble-row ${m.from === 'me' ? 'me' : ''}">${m.from !== 'me' ? `<img class="mp-bubble-avatar" src="${esc(activeCat.avatar)}" alt="" />` : ''}<div class="mp-bubble"><div>${esc(m.text)}</div>${m.photo ? `<div class="mp-bubble-photo"><img src="${esc(m.photo)}" alt="Cam photo" /></div>` : ''}</div></div>`).join('')}
        </div>
        <div class="mp-dm-composer">
          <div class="mp-quick-chips">
            <button type="button" class="mp-quick-chip" data-dm-quick="Send me a live Bowl Cam photo">Bowl Cam photo</button>
            <button type="button" class="mp-quick-chip" data-dm-quick="How are your recovery labs looking?">Recovery labs</button>
            <button type="button" class="mp-quick-chip" data-dm-quick="Sending freeze-dried duck treats!">Send duck</button>
            <button type="button" class="mp-quick-chip" data-dm-quick="Tell me about your NFC bracelet & Care Pod">NFC Bracelet info</button>
          </div>
          <form class="mp-dm-input-pill" id="dmForm">
            <input type="text" name="msg" placeholder="Message ${esc(activeCat.name)}'s AI Intern..." autocomplete="off" />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    `
    const box = document.getElementById('dmMessagesBox'); if (box) box.scrollTop = box.scrollHeight
    const back = document.getElementById('dmBackMobile'); if (back) { back.style.display = window.innerWidth <= 767 ? 'inline-flex' : 'none'; back.onclick = () => { mobileDmChatOpen = false; renderMessagesView() } }
    wrap.querySelectorAll('[data-pick-dm]').forEach((b) => { b.onclick = () => { activeDmCatId = b.getAttribute('data-pick-dm'); mobileDmChatOpen = true; markDmRead(activeDmCatId); renderMessagesView() } })
    function sendDm(text) {
      if (!state.dms[activeCat.id]) state.dms[activeCat.id] = []
      state.dms[activeCat.id].push({ from: 'me', text, time: 'just now' })
      saveState(); renderMessagesView()
      setTimeout(() => {
        const rep = generateContextualCatReply(activeCat, text)
        state.dms[activeCat.id].push({ from: 'cat', text: rep.text, photo: rep.photo, time: 'just now' })
        saveState()
        if (currentView === 'messages' && activeDmCatId === activeCat.id) renderMessagesView()
      }, 600)
    }
    wrap.querySelectorAll('[data-dm-quick]').forEach((b) => { b.onclick = () => sendDm(b.getAttribute('data-dm-quick')) })
    document.getElementById('dmForm').onsubmit = (e) => { e.preventDefault(); const i = e.target.querySelector('input'); const v = (i.value || '').trim(); if (!v) return; i.value = ''; sendDm(v) }
  }

  // ── 13. My Pod / Collectible Card Vault / iPhone Widget View ──
  function renderAccountView() {
    const wrap = document.getElementById('viewAccount')
    if (!wrap) return
    const cats = getAllCats()
    const widgetCat = getCatById(activeWidgetCatId) || cats[0]
    const savedPosts = getAllPosts().filter((p) => isSaved(p.id))

    let tabHtml = ''
    if (activeAccountTab === 'coparents') {
      tabHtml = state.coparentCats.length ? `<div class="mp-recovery-list">${state.coparentCats.map((entry) => {
        const cat = getCatById(entry.catId); if (!cat) return ''
        const cItem = CARE_ITEMS.find((i) => i.id === entry.careItemId) || CARE_ITEMS[0]
        const sh = SHELTERS[entry.shelterId] || SHELTERS[cat.shelterId] || SHELTERS.hangzhou
        return `
          <div class="mp-rec-card" style="background:var(--cream);border-color:var(--cream-border)">
            <div class="mp-rec-head" style="border-color:var(--cream-border)">
              <button type="button" class="mp-post-author" data-open-track="${cat.id}">
                <span class="mp-medallion" style="width:44px;height:44px"><img src="${esc(cat.avatar)}" alt="" /></span>
                <span class="mp-author-meta">
                  <span class="mp-handle-row"><strong style="font-family:var(--font-serif);font-size:18px">${esc(cat.name)}${entry.customCatName ? ` ("${esc(entry.customCatName)}")` : ''}</strong></span>
                  <span class="mp-location-line">${esc(entry.tierLabel || 'Monthly Care Pack')}</span>
                </span>
              </button>
              <span class="mp-status-online">POD #${getCatSlotInfo(cat).filled}/10</span>
            </div>
            <div class="mp-rec-body">
              <div class="mp-lab-box" style="background:var(--bg-elev)">
                <div style="font-size:11px;font-weight:800;color:var(--emerald);text-transform:uppercase">Queued Monthly Shelter Drop</div>
                <div style="margin-top:3px;font-size:13px;font-weight:800">${cItem.icon} ${esc(cItem.title)} → ${esc(sh.name)}</div>
                <div style="font-size:11.5px;color:var(--muted);margin-top:2px">Consolidated brand warehouse shipment · Monthly handwritten-date unboxing photo</div>
              </div>
              <div style="display:flex;gap:7px;flex-wrap:wrap">
                <button type="button" class="mp-btn-dark" data-simulate-nfc="${cat.id}">Reveal NFC Card</button>
                <button type="button" class="mp-btn-primary" data-open-track="${cat.id}">Journey Map</button>
                <button type="button" class="mp-btn-secondary" data-open-dm="${cat.id}">Chat AI</button>
                <button type="button" class="mp-btn-secondary" data-open-coparent="${cat.id}">Change Item</button>
              </div>
            </div>
          </div>
        `
      }).join('')}</div>` : `
        <div style="border:1px solid var(--cream-border);border-radius:24px;padding:30px 20px;text-align:center;background:var(--cream);color:var(--cream-ink)">
          <div style="display:flex;justify-content:center;margin-bottom:6px">${bracelet3dSvg(activeBraceletStyle, 185)}</div>
          <h3 style="font-family:var(--font-serif);font-size:22px;margin:0 0 6px">Start Your Rescue Cat Collection</h3>
          <p style="margin:0 auto 16px;max-width:440px;color:var(--muted);font-size:13.5px">Pair an NFC Cat-Ear Bracelet ($24.95) or claim a 1/10 Monthly Care Slot ($9.90/mo) to unlock your cat's collectible card and send real food cans to their shelter.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            <button type="button" class="mp-btn-primary" data-view="bracelet">Explore Bracelets &amp; Cats →</button>
            <button type="button" class="mp-btn-dark" data-simulate-nfc="rusty">Preview NFC Reveal</button>
          </div>
        </div>
      `
    } else if (activeAccountTab === 'saved') {
      tabHtml = savedPosts.length ? `<div class="mp-grid-3">${savedPosts.map((p) => `<div class="mp-grid-tile" data-open-post="${p.id}"><img src="${esc(p.images[0])}" alt="" /><span class="mp-tile-badge">Saved</span></div>`).join('')}</div>` : '<div style="text-align:center;padding:30px;color:var(--muted)">Bookmark posts in the feed to save them here.</div>'
    } else {
      tabHtml = state.camSnaps.length ? `<div class="mp-grid-3">${state.camSnaps.map((s) => `<div class="mp-grid-tile" data-open-track="${s.catId}"><img src="${esc(s.image)}" alt="" /><span class="mp-tile-badge">${esc(s.time)}</span></div>`).join('')}</div>` : '<div style="text-align:center;padding:30px;color:var(--muted)">Open <strong>Track Cats → Live Bowl Cam</strong> and tap <strong>Snap Photo</strong>!</div>'
    }

    wrap.innerHTML = `
      <header class="mp-profile-header">
        <div class="mp-profile-avatar-wrap">
          <div class="mp-profile-ring" style="cursor:default">
            <img src="${esc(widgetCat.avatar)}" alt="${esc(state.userHandle)}" />
          </div>
        </div>
        <div>
          <div class="mp-profile-top-row">
            <h1 class="mp-profile-handle">${esc(state.userHandle)}</h1>
            <button type="button" class="mp-btn-secondary" id="editAccountBtn">Edit Profile</button>
            <button type="button" class="mp-btn-secondary" id="accountThemeBtn">${state.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</button>
          </div>
          <div class="mp-profile-stats">
            <span><strong>${state.coparentCats.length}</strong> tracked pods</span>
            <span><strong>${state.followedCats.length}</strong> following</span>
            <span><strong>${savedPosts.length}</strong> saved</span>
            <span><strong>${state.camSnaps.length}</strong> cam snaps</span>
          </div>
          <div class="mp-profile-bio"><div class="mp-bio-name">${esc(state.userName)}</div><div>${esc(state.userBio)}</div></div>
        </div>
      </header>

      <div class="mp-widget-showcase">
        <div class="mp-iphone-mock">
          <div class="mp-iphone-notch"></div>
          <div class="mp-widget-card" data-open-track="${widgetCat.id}" style="cursor:pointer">
            <img src="${esc(widgetCat.avatar)}" alt="${esc(widgetCat.name)}" />
            <div class="mp-widget-overlay">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:9.5px;font-weight:800"><span style="background:rgba(235,92,82,0.92);padding:2px 7px;border-radius:999px">● BOWL CAM</span><img src="./brand/mewpono-icon.svg" alt="Mewpono" style="width:20px;height:20px;border-radius:5px" /></div>
              <div><div style="font-family:var(--font-serif);font-size:15px;font-weight:700">${esc(widgetCat.name)} · ${widgetCat.comfortScore}/10</div><div style="font-size:10.5px;opacity:0.9">${widgetCat.mealsToday} meals · Pod #${getCatSlotInfo(widgetCat).filled}/10</div></div>
            </div>
          </div>
          <div class="mp-iphone-apps"><div class="mp-iphone-app-dot">📍</div><div class="mp-iphone-app-dot">📿</div><div class="mp-iphone-app-dot">💬</div><div class="mp-iphone-app-dot">🐾</div></div>
        </div>
        <div>
          <span class="mp-status-online" style="font-size:10.5px;padding:4px 9px">CO-PARENT PERK</span>
          <h2 style="font-family:var(--font-serif);margin:8px 0 6px;font-size:22px">iPhone Home Screen Live Bowl Widget</h2>
          <p style="margin:0 0 12px;color:var(--muted);font-size:13.5px">Whenever your tracked rescue cat visits the sanctuary bowl cam, their newest real frame and FGS comfort score refresh right on your iPhone Lock &amp; Home Screen.</p>
          <div class="mp-quick-chips">${cats.map((c) => `<button type="button" class="mp-chip ${c.id === widgetCat.id ? 'active' : ''}" data-pin-widget="${c.id}">${esc(c.name.split(' ')[0])}</button>`).join('')}</div>
        </div>
      </div>

      <div class="mp-profile-tabs" style="border-top:1px solid var(--border)">
        <button type="button" class="mp-profile-tab ${activeAccountTab === 'coparents' ? 'active' : ''}" data-acct-tab="coparents">My Collected Pods (${state.coparentCats.length})</button>
        <button type="button" class="mp-profile-tab ${activeAccountTab === 'saved' ? 'active' : ''}" data-acct-tab="saved">Saved Posts (${savedPosts.length})</button>
        <button type="button" class="mp-profile-tab ${activeAccountTab === 'snaps' ? 'active' : ''}" data-acct-tab="snaps">Bowl Cam Snaps (${state.camSnaps.length})</button>
      </div>
      ${tabHtml}
    `
    document.getElementById('editAccountBtn').onclick = openAuthModal
    document.getElementById('accountThemeBtn').onclick = () => { toggleTheme(); renderAccountView() }
    wrap.querySelectorAll('[data-pin-widget]').forEach((b) => { b.onclick = () => { activeWidgetCatId = b.getAttribute('data-pin-widget'); renderAccountView(); showToast('Updated iPhone Widget preview') } })
    wrap.querySelectorAll('[data-acct-tab]').forEach((b) => { b.onclick = () => { activeAccountTab = b.getAttribute('data-acct-tab'); renderAccountView() } })
  }

  // ── 14. Single Cat Fahlo × IG Profile View ──
  function buildSparklineSvg(values) {
    const w = 260, h = 64
    const pts = values.map((v, i) => `${Math.round((i / (values.length - 1)) * (w - 16) + 8)},${Math.round(h - 10 - (v / 10) * (h - 20))}`)
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="64" style="display:block;background:var(--bg-soft);border-radius:10px;border:1px solid var(--border-soft)"><polygon points="8,${h - 8} ${pts.join(' ')} ${w - 8},${h - 8}" fill="rgba(23,125,88,0.14)" /><polyline points="${pts.join(' ')}" fill="none" stroke="#177d58" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />${pts.map((p) => { const [x, y] = p.split(','); return `<circle cx="${x}" cy="${y}" r="3" fill="#177d58" />` }).join('')}</svg>`
  }

  function renderRecoveryCardHtml(cat, expanded) {
    const joined = isCoparent(cat.id)
    const catPosts = getAllPosts().filter((p) => p.catId === cat.id)
    const chrono = catPosts.slice().reverse()
    const strip = chrono.length >= 4
      ? [chrono[0], chrono[Math.floor(chrono.length / 3)], chrono[Math.floor((chrono.length * 2) / 3)], chrono[chrono.length - 1]]
      : chrono

    return `
      <div class="mp-rec-card" style="${expanded ? 'max-width:720px;margin:0 auto' : ''}">
        <div class="mp-rec-head">
          <button type="button" class="mp-post-author" data-open-track="${cat.id}">
            <span class="mp-avatar-sm"><img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" /></span>
            <span class="mp-author-meta">
              <span class="mp-handle-row"><span class="mp-handle">${esc(cat.name)}</span> ${verifiedSvg()} ${cat.isDemo ? '<span class="mp-demo-chip">DEMO</span>' : ''}</span>
              <span class="mp-location-line">${esc(cat.statusTag)} · ${esc(cat.shelter)}</span>
            </span>
          </button>
          <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" style="padding:6px 12px;font-size:12px" data-open-coparent="${cat.id}">${joined ? '✓ Active' : 'Track · $9.9'}</button>
        </div>
        <div class="mp-rec-body">
          <div class="mp-timeline-strip">
            ${strip.map((p) => `
              <button type="button" class="mp-timeline-thumb" data-open-post="${p.id}">
                <img src="${esc(p.images[0])}" alt="${esc(p.dayLabel || '')}" loading="lazy" />
                <span>${esc(p.dayLabel || 'Now')}</span>
              </button>
            `).join('')}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px">
            <strong>FGS Comfort Curve (Intake → Day ${cat.recoveryDays})</strong>
            <span style="color:var(--emerald);font-weight:800">${cat.comfortStart} → ${cat.comfortScore}/10</span>
          </div>
          ${buildSparklineSvg(cat.recoveryCurve)}
          <div class="mp-lab-grid">
            ${cat.labs.map((l) => `<div class="mp-lab-box"><div class="mp-lab-label">${esc(l.code)} · ${esc(l.label)}</div><div class="mp-lab-vals"><span class="mp-lab-before">${esc(l.before)}</span><span>→</span><span class="mp-lab-after">${esc(l.after)}</span></div></div>`).join('')}
          </div>
        </div>
      </div>
    `
  }

  function renderProfileView(catId) {
    const wrap = document.getElementById('viewProfile')
    const cat = getCatById(catId)
    if (!wrap || !cat) return
    const catPosts = getAllPosts().filter((p) => p.catId === cat.id)
    const joined = isCoparent(cat.id)
    const following = isFollowing(cat.id)
    const sl = getCatSlotInfo(cat)

    let tabBody = ''
    if (activeProfileTab === 'posts') {
      tabBody = `
        <div class="mp-grid-3">
          ${catPosts.map((p, idx) => `
            <div class="mp-grid-tile" data-open-post="${p.id}">
              <img src="${esc(p.images[0])}" alt="${esc(cat.name)} ${esc(p.dayLabel || '')}" loading="lazy" />
              <span class="mp-tile-badge ${idx === 0 || p.isPinnedIntro ? 'pinned' : ''}">
                ${idx === 0 ? esc(p.dayLabel || 'Latest') : p.isPinnedIntro ? '18s Intro' : esc(p.dayLabel || 'Cam')}
              </span>
              <div class="mp-tile-hover"><span>♥ ${formatNumber(p.likes + (isLiked(p.id) ? 1 : 0))}</span><span>💬 ${getPostComments(p).length}</span></div>
            </div>
          `).join('')}
        </div>
      `
    } else if (activeProfileTab === 'reels') {
      tabBody = `
        <div class="mp-cam-grid">
          <div class="mp-cam-card">
            <div class="mp-cam-stage" data-open-story="${cat.id}" data-story-mode="intro">
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
              <div class="mp-cam-hud-top"><span class="mp-cam-live-pill">18s AI VOICE INTRO</span></div>
              <div class="mp-cam-hud-bottom"><span>${esc(cat.introScript.slice(0, 78))}…</span><strong>Play ▶</strong></div>
            </div>
          </div>
          <div class="mp-cam-card">
            <div class="mp-cam-stage" data-open-story="${cat.id}" data-story-mode="cam">
              <img src="${esc(cat.altPhoto || cat.avatar)}" alt="${esc(cat.name)}" />
              <div class="mp-cam-hud-top"><span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${esc(cat.camName)}</span><span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span></div>
              <div class="mp-cam-hud-bottom"><span>${esc(cat.camCaption)}</span></div>
            </div>
          </div>
        </div>
      `
    } else {
      tabBody = renderRecoveryCardHtml(cat, true)
    }

    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
        <div style="display:flex;gap:8px">
          <button type="button" class="mp-profile-back" data-jump="home">← Feed</button>
          <button type="button" class="mp-profile-back" data-open-track="${cat.id}">📍 Open Journey Map</button>
        </div>
        ${cat.isDemo ? `<span class="mp-demo-tag">DEMO · ${esc(cat.licenseCredit)}</span>` : ''}
      </div>

      <header class="mp-profile-header">
        <div class="mp-profile-avatar-wrap">
          <div class="mp-profile-ring" data-open-story="${cat.id}" data-story-mode="intro">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
            ${cat.live ? '<span class="mp-story-live-tag">LIVE</span>' : ''}
          </div>
        </div>
        <div>
          <div class="mp-profile-top-row">
            <h1 class="mp-profile-handle">${esc(cat.name)} ${verifiedSvg()}</h1>
            <span class="mp-rank-pill">Pod #${sl.filled} of 10</span>
            <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" data-open-coparent="${cat.id}">${joined ? '✓ Pod Active' : 'Unlock Bracelet / Feed · $9.9'}</button>
            <button type="button" class="mp-btn-dark" data-simulate-nfc="${cat.id}">NFC Card</button>
            <button type="button" class="mp-btn-secondary" data-open-dm="${cat.id}">Message</button>
            <button type="button" class="mp-btn-secondary" data-toggle-follow="${cat.id}">${following ? 'Following' : 'Follow'}</button>
          </div>
          <div class="mp-profile-stats">
            <span><strong>@${esc(cat.handle)}</strong></span>
            <span><strong>${catPosts.length}</strong> timeline photos</span>
            <span><strong>Day ${cat.recoveryDays}</strong> recovery</span>
          </div>
          <div class="mp-profile-bio">
            <div class="mp-bio-name">${esc(cat.breed)} · ${esc(cat.age)}</div>
            ${cat.bioLines.map((l) => `<div>${esc(l)}</div>`).join('')}
            <div class="mp-bio-badges">
              <span class="mp-bio-tag green">✓ Comfort ${cat.comfortScore}/10</span>
              <span class="mp-bio-tag">${cat.mealsToday} meals today</span>
              <button type="button" class="mp-bio-tag" data-open-shelter="${cat.shelterId || 'hangzhou'}">${esc(cat.shelter)} ↗</button>
            </div>
          </div>
        </div>
      </header>

      <div class="mp-highlights">
        <button type="button" class="mp-highlight-btn" data-open-track="${cat.id}"><span class="mp-highlight-circle">📍</span><span>Journey Map</span></button>
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-mode="intro"><span class="mp-highlight-circle">🎬</span><span>18s Intro</span></button>
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-mode="recovery"><span class="mp-highlight-circle">🩺</span><span>Lab Arc</span></button>
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-mode="cam"><span class="mp-highlight-circle">🥣</span><span>Bowl Cam</span></button>
        <button type="button" class="mp-highlight-btn" data-simulate-nfc="${cat.id}"><span class="mp-highlight-circle">📿</span><span>NFC Card</span></button>
      </div>

      <div class="mp-profile-tabs">
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'posts' ? 'active' : ''}" data-profile-tab="posts">Timeline Grid (${catPosts.length})</button>
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'reels' ? 'active' : ''}" data-profile-tab="reels">Intro &amp; Live Cam</button>
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'recovery' ? 'active' : ''}" data-profile-tab="recovery">Clinical Labs</button>
      </div>
      ${tabBody}
    `
  }

  // ── 15. Multi-Mode Full-Screen 9:16 IG Story Viewer ──
  function openStory(catId, mode, startSlide) {
    const cat = getCatById(catId)
    if (!cat) return
    if (!state.seenStories.includes(cat.id)) {
      state.seenStories.push(cat.id)
      saveState()
      renderStories()
    }
    activeStory = { catId: cat.id, mode: mode || 'intro', slide: Number(startSlide || 0) }
    renderStoryModal()
  }

  function closeStory() {
    stopSpeech()
    activeStory = null
    const m = document.getElementById('storyModal')
    if (m) { m.classList.add('hidden'); m.innerHTML = '' }
  }

  function renderStoryModal() {
    const modal = document.getElementById('storyModal')
    if (!modal || !activeStory) return
    const cat = getCatById(activeStory.catId)
    if (!cat) return
    stopSpeech()

    const chrono = (cat.history || []).slice().reverse()
    let slides = []

    if (activeStory.mode === 'recovery' && chrono.length >= 4) {
      const picks = [chrono[0], chrono[Math.floor(chrono.length / 3)], chrono[Math.floor((chrono.length * 2) / 3)], chrono[chrono.length - 1]]
      slides = picks.map((h, i) => ({
        badge: `Recovery Milestone ${i + 1}/4 · ${h.day}`,
        badgeClass: 'cam',
        bg: h.image,
        title: `${h.day}: ${h.caption.slice(0, 125)}`,
        sub: `${cat.labs[i % cat.labs.length].label}: ${cat.labs[i % cat.labs.length].before} → ${cat.labs[i % cat.labs.length].after} · Comfort ${cat.comfortStart} → ${cat.comfortScore}/10`,
        showSound: false,
      }))
    } else if (activeStory.mode === 'cam') {
      const camShots = (cat.history || []).slice(0, 3)
      slides = camShots.map((h, i) => ({
        badge: `● LIVE ${cat.camName} · ${shelterClockNow()}`,
        badgeClass: 'cam',
        bg: h.image,
        title: i === 0 ? cat.camCaption : `${h.day} · ${h.telemetry}`,
        sub: `${cat.shelter} · ${cat.mealsToday} meals auto-logged today · Comfort ${cat.comfortScore}/10`,
        showSound: false,
      }))
    } else {
      slides = [
        { badge: '18s AI Voice Intro · 100% Real Cat', badgeClass: '', bg: cat.avatar, title: cat.introScript, sub: `${cat.shelter} · Tap speaker icon for English voiceover`, showSound: true },
        { badge: `● LIVE · ${cat.camName} · ${shelterClockNow()}`, badgeClass: 'cam', bg: cat.altPhoto || cat.avatar, title: cat.camCaption, sub: `Open-licensed real cat series · ${cat.mealsToday} meals today`, showSound: false },
        { badge: `Recovery Journey · Day 1 → Day ${cat.recoveryDays}`, badgeClass: 'cam', bg: cat.beforePhoto || cat.avatar, title: `${cat.recoveryStage}: Comfort ${cat.comfortStart}/10 → ${cat.comfortScore}/10`, sub: `Open ${cat.name}'s Journey Map for interactive waypoints.`, showSound: false },
      ]
    }

    const idx = Math.max(0, Math.min(slides.length - 1, activeStory.slide))
    const cur = slides[idx]
    const joined = isCoparent(cat.id)

    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-story-phone">
        <img class="mp-story-bg" src="${esc(cur.bg)}" alt="${esc(cat.name)}" />
        <div class="mp-story-scrim"></div>
        <div class="mp-story-tap-zones">
          <button type="button" id="storyPrevZone" aria-label="Previous"></button>
          <button type="button" id="storyNextZone" aria-label="Next"></button>
        </div>
        <div class="mp-story-chrome">
          <div>
            <div class="mp-story-bars">${slides.map((_, i) => `<div class="mp-story-bar ${i < idx ? 'done' : i === idx ? 'active' : ''}"><div class="mp-story-bar-fill"></div></div>`).join('')}</div>
            <div class="mp-story-top">
              <button type="button" class="mp-story-user" id="storyGoProfile">
                <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
                <div style="text-align:left"><div style="font-size:13.5px;font-weight:700">${esc(cat.handle)}</div><div style="font-size:11px;opacity:0.85">${esc(cat.shelter)}</div></div>
              </button>
              <div class="mp-story-controls">
                ${cur.showSound ? '<button type="button" class="mp-story-icon-btn" id="storySoundBtn">🔇</button>' : ''}
                <button type="button" class="mp-story-icon-btn" id="storyCloseBtn">×</button>
              </div>
            </div>
          </div>
          <div class="mp-story-bottom">
            <span class="mp-story-badge ${cur.badgeClass}">${esc(cur.badge)}</span>
            <div class="mp-story-script">${esc(cur.title)}</div>
            <div class="mp-story-subtext">${esc(cur.sub)}</div>
            <div class="mp-story-cta-row">
              <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" id="storyCoparentBtn">${joined ? '✓ Pod Active' : `Track & Feed ${esc(cat.name.split(' ')[0])} · $9.9`}</button>
              <button type="button" class="mp-story-ghost" id="storyProfileBtn">Map</button>
            </div>
          </div>
        </div>
      </div>
    `
    document.getElementById('storyCloseBtn').onclick = closeStory
    document.getElementById('storyGoProfile').onclick = () => { closeStory(); openProfile(cat.id) }
    document.getElementById('storyProfileBtn').onclick = () => { closeStory(); openTrackCat(cat.id, 'updates') }
    document.getElementById('storyCoparentBtn').onclick = () => { closeStory(); openCoparentModal(cat.id) }
    const sBtn = document.getElementById('storySoundBtn')
    if (sBtn) sBtn.onclick = () => { if (speechActive) { stopSpeech(); sBtn.textContent = '🔇' } else speakIntro(cat.introScript, 'storySoundBtn') }
    const allCats = getAllCats()
    document.getElementById('storyPrevZone').onclick = () => {
      if (activeStory.slide > 0) { activeStory.slide -= 1; renderStoryModal() }
      else openStory(allCats[(allCats.findIndex((c) => c.id === cat.id) - 1 + allCats.length) % allCats.length].id, activeStory.mode, 0)
    }
    document.getElementById('storyNextZone').onclick = () => {
      if (activeStory.slide < slides.length - 1) { activeStory.slide += 1; renderStoryModal() }
      else openStory(allCats[(allCats.findIndex((c) => c.id === cat.id) + 1) % allCats.length].id, activeStory.mode, 0)
    }
  }

  // ── 16. Post Detail, Create Studio, Bracelet/Care Drop Checkout, Credits & Shelter Modals ──
  function openPostModal(postId) {
    const post = getAllPosts().find((p) => p.id === postId)
    if (!post) return
    const cat = getCatById(post.catId)
    const modal = document.getElementById('postModal')
    if (!modal || !cat) return
    const comments = getPostComments(post)
    const joined = isCoparent(cat.id)
    const liked = isLiked(post.id)

    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog wide">
        <div class="mp-post-modal-media">
          <img src="${esc(post.images[carouselIndex[post.id] || 0])}" alt="${esc(cat.name)}" />
          <div class="mp-telemetry-pill">${esc(post.telemetry)}</div>
        </div>
        <div class="mp-post-modal-side">
          <div class="mp-dialog-head">
            <button type="button" class="mp-post-author" data-modal-profile="${cat.id}">
              <span class="mp-avatar-sm"><img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" /></span>
              <span class="mp-author-meta"><span class="mp-handle-row"><span class="mp-handle">${esc(cat.handle)}</span> ${verifiedSvg()} <span class="mp-demo-chip">DEMO</span></span><span class="mp-location-line">${esc(post.location)}</span></span>
            </button>
            <button type="button" class="mp-close-btn" data-close-modal="postModal">×</button>
          </div>
          <div class="mp-post-modal-comments">
            <div class="mp-caption" style="padding:0 0 10px;border-bottom:1px solid var(--border-soft)">
              <strong class="mp-handle">${esc(cat.handle)}</strong>
              <span> ${esc(post.caption)}</span>
              <div><span class="mp-agent-footnote">${esc(post.agentNote)}</span></div>
            </div>
            ${comments.map(renderCommentRowHtml).join('')}
          </div>
          <div style="padding:10px 14px;border-top:1px solid var(--border-soft)">
            <div class="mp-quick-chips" style="margin-bottom:8px">
              <button type="button" class="mp-quick-chip" data-quick-reply="Amazing recovery glow-up!">Glow-up!</button>
              <button type="button" class="mp-quick-chip" data-quick-reply="Show me your latest Bowl Cam update!">Bowl Cam?</button>
              <button type="button" class="mp-quick-chip" data-quick-reply="Sending freeze-dried duck treats!">Send duck</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-modal-like="${post.id}">♥ <span style="margin-left:5px;font-weight:700;font-size:13px">${formatNumber(post.likes + (liked ? 1 : 0))} boops</span></button>
              <button type="button" class="mp-coparent-pill ${joined ? 'joined' : ''}" data-modal-coparent="${cat.id}">${joined ? '✓ Pod Active' : 'Track & Feed · $9.9'}</button>
            </div>
            <form class="mp-inline-comment" id="postModalForm" style="margin-top:0;padding-top:6px">
              <input type="text" name="text" placeholder="Reply to ${esc(cat.name)}'s AI Intern..." autocomplete="off" />
              <button type="submit">Post</button>
            </form>
          </div>
        </div>
      </div>
    `
    modal.querySelector('[data-modal-profile]').onclick = () => { closeModal('postModal'); openProfile(cat.id) }
    modal.querySelector('[data-modal-coparent]').onclick = () => { closeModal('postModal'); openCoparentModal(cat.id) }
    modal.querySelector('[data-modal-like]').onclick = () => { toggleLike(post.id, false); openPostModal(post.id) }
    modal.querySelectorAll('[data-quick-reply]').forEach((b) => { b.onclick = () => submitComment(post.id, b.getAttribute('data-quick-reply'), true) })
    document.getElementById('postModalForm').onsubmit = (e) => { e.preventDefault(); const i = e.target.querySelector('input'); const v = (i.value || '').trim(); if (!v) return; i.value = ''; submitComment(post.id, v, true) }
  }

  function submitComment(postId, text, reopenModal) {
    const post = getAllPosts().find((p) => p.id === postId)
    if (!post) return
    const cat = getCatById(post.catId)
    if (!state.customComments[postId]) state.customComments[postId] = []
    state.customComments[postId].push({ catId: null, handle: state.userHandle || 'cat.lover.us', isCoparent: isCoparent(cat.id), text, time: 'just now' })
    saveState()
    if (currentView === 'home') renderFeed()
    if (reopenModal) openPostModal(postId)
    showToast(`Posted — ${cat.name}'s AI Intern is replying...`)
    setTimeout(() => {
      const rep = generateContextualCatReply(cat, text)
      state.customComments[postId].push({ catId: cat.id, handle: cat.handle, text: rep.text, time: 'just now' })
      pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> replied: "${esc(rep.text.slice(0, 56))}…"`)
      saveState()
      if (currentView === 'home') renderFeed()
      const m = document.getElementById('postModal')
      if (m && !m.classList.contains('hidden')) openPostModal(postId)
      showToast(`${cat.name} replied!`)
    }, 650)
  }

  function openCreateModal() {
    const modal = document.getElementById('createModal')
    if (!modal) return
    let tab = 'post'
    let uploadedImgUrl = REAL_CAT_CAMERA_ROLL[0].url
    let draftedCaption = ''

    function draw() {
      const cats = getAllCats()
      modal.classList.remove('hidden')
      modal.innerHTML = `
        <div class="mp-dialog cream">
          <div class="mp-dialog-head"><h2>Sanctuary &amp; AI Intern Studio</h2><button type="button" class="mp-close-btn" data-close-modal="createModal">×</button></div>
          <div class="mp-dialog-body">
            <div style="display:flex;gap:8px;margin-bottom:14px">
              <button type="button" class="mp-chip ${tab === 'post' ? 'active' : ''}" id="crTabPost">Post via Cat AI Intern</button>
              <button type="button" class="mp-chip ${tab === 'cat' ? 'active' : ''}" id="crTabCat">Onboard Rescue Cat</button>
            </div>
            ${tab === 'post' ? `
              <form id="createPostForm" style="display:flex;flex-direction:column;gap:11px">
                <div><label style="font-size:12px;font-weight:700;color:var(--muted)">1. Select Sanctuary Cat</label><select class="mp-select" id="crCatSelect" style="margin-top:4px">${cats.map((c) => `<option value="${c.id}">${esc(c.name)} (@${esc(c.handle)})</option>`).join('')}</select></div>
                <div>
                  <label style="font-size:12px;font-weight:700;color:var(--muted)">2. Real Camera Photo (100% Real Photography Only)</label>
                  <div style="display:flex;gap:10px;align-items:center;margin-top:6px">
                    <img src="${esc(uploadedImgUrl)}" alt="Preview" style="width:74px;height:74px;border-radius:12px;object-fit:cover;border:1px solid var(--border)" />
                    <div style="flex:1;display:flex;flex-direction:column;gap:6px">
                      <input type="file" id="crFileInput" accept="image/*" style="font-size:12px" />
                      <div style="display:flex;gap:5px;overflow-x:auto">${REAL_CAT_CAMERA_ROLL.map((r) => `<button type="button" data-pick-roll="${esc(r.url)}" style="width:34px;height:34px;border-radius:7px;overflow:hidden;border:2px solid ${uploadedImgUrl === r.url ? 'var(--coral-deep)' : 'transparent'};flex-shrink:0"><img src="${esc(r.url)}" alt="${esc(r.label)}" style="width:100%;height:100%;object-fit:cover" /></button>`).join('')}</div>
                    </div>
                  </div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                  <div><label style="font-size:12px;font-weight:700;color:var(--muted)">Milestone Type</label><select class="mp-select" id="crKindSelect" style="margin-top:4px"><option value="cam">Bowl Cam 6s Highlight</option><option value="recovery">Clinical Lab Check-In</option><option value="intro">18s AI Voice Intro</option></select></div>
                  <div><label style="font-size:12px;font-weight:700;color:var(--muted)">Caretaker Note</label><input class="mp-input" id="crNoteInput" placeholder="e.g. finished whole duck can" style="margin-top:4px" /></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><label style="font-size:12px;font-weight:700;color:var(--muted)">3. Cat AI Intern English Update</label><button type="button" class="mp-rail-link" id="crAiDraftBtn">Auto-Draft in Cat's Voice</button></div>
                  <textarea class="mp-textarea" id="crCaptionInput" rows="3" placeholder="Click 'Auto-Draft in Cat's Voice'...">${esc(draftedCaption)}</textarea>
                </div>
                <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:12px">Publish to Feed &amp; Journey Map</button>
              </form>
            ` : `
              <form id="createCatForm" style="display:flex;flex-direction:column;gap:10px">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><input class="mp-input" name="name" placeholder="Cat name (e.g. Wonton)" required /><input class="mp-input" name="breed" placeholder="Breed (e.g. Calico)" required /></div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><select class="mp-select" name="shelterId"><option value="hangzhou">Hangzhou Cat Haven</option><option value="chengdu">Chengdu Alley Rescue</option></select><input class="mp-input" name="statusTag" placeholder="e.g. Day 5 · Dental Rehab" required /></div>
                <div style="display:flex;gap:10px;align-items:center"><img src="${esc(uploadedImgUrl)}" alt="Preview" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--border)" /><input type="file" id="crCatFile" accept="image/*" style="font-size:12px" /></div>
                <input class="mp-input" name="bio" placeholder="One funny personality quirk for AI Intern persona" required />
                <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:12px">Create Verified Sanctuary Cat + Pod</button>
              </form>
            `}
          </div>
        </div>
      `
      document.getElementById('crTabPost').onclick = () => { tab = 'post'; draw() }
      document.getElementById('crTabCat').onclick = () => { tab = 'cat'; draw() }
      if (tab === 'post') {
        document.getElementById('crFileInput').onchange = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { uploadedImgUrl = r.result; draw() }; r.readAsDataURL(f) }
        modal.querySelectorAll('[data-pick-roll]').forEach((b) => { b.onclick = () => { uploadedImgUrl = b.getAttribute('data-pick-roll'); draw() } })
        document.getElementById('crAiDraftBtn').onclick = () => {
          const cat = getCatById(document.getElementById('crCatSelect').value) || cats[0]
          const kind = document.getElementById('crKindSelect').value
          const note = (document.getElementById('crNoteInput').value || 'demolished dinner at the bowl cam').trim()
          draftedCaption = kind === 'recovery' ? `Vet lab update from ${cat.shelter}: "${note}". Day ${cat.recoveryDays} and FGS comfort is ${cat.comfortScore}/10!` : `Caretaker noted "${note}" — live bowl cam confirms zero crumbs left behind! Comfort ${cat.comfortScore}/10.`
          document.getElementById('crCaptionInput').value = draftedCaption
          showToast(`Drafted in ${cat.name}'s voice!`)
        }
        document.getElementById('createPostForm').onsubmit = (e) => {
          e.preventDefault()
          const cat = getCatById(document.getElementById('crCatSelect').value) || cats[0]
          const kind = document.getElementById('crKindSelect').value
          const cap = (document.getElementById('crCaptionInput').value || '').trim() || `Live check-in from ${cat.camName}! Comfort ${cat.comfortScore}/10.`
          const newPost = { id: 'post_user_' + Date.now(), catId: cat.id, dayLabel: 'Just Now', kind, isFeaturedFeed: true, timeAgo: 'just now', location: `${cat.shelter} · ${cat.camName}`, telemetry: kind === 'recovery' ? `Lab Check · Day ${cat.recoveryDays}` : `Bowl Cam · Comfort ${cat.comfortScore}/10`, images: [uploadedImgUrl], caption: cap, agentNote: `Published via ${cat.name}'s AI Intern Studio`, likes: 1, comments: [] }
          state.customPosts.unshift(newPost)
          pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> published a new update!`)
          saveState(); closeModal('createModal'); currentFilter = 'all'; setView('home'); showToast(`Published live as @${cat.handle}!`)
          setTimeout(() => {
            const mate = getAllCats().find((c) => c.id !== cat.id && c.shelterId === cat.shelterId) || getAllCats()[0]
            if (!state.customComments[newPost.id]) state.customComments[newPost.id] = []
            state.customComments[newPost.id].push({ catId: mate.id, handle: mate.handle, text: `Saw you hogging ${cat.camName} again! Save me a treat.`, time: 'just now' })
            saveState(); if (currentView === 'home') renderFeed()
          }, 1000)
        }
      } else {
        document.getElementById('crCatFile').onchange = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { uploadedImgUrl = r.result; draw() }; r.readAsDataURL(f) }
        document.getElementById('createCatForm').onsubmit = (e) => {
          e.preventDefault()
          const fd = new FormData(e.target)
          const name = String(fd.get('name') || 'Mimi').trim()
          const shelterId = String(fd.get('shelterId') || 'hangzhou')
          const sh = SHELTERS[shelterId] || SHELTERS.hangzhou
          const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'cat'
          const id = 'cat_' + slug + '_' + Date.now().toString().slice(-4)
          const newCat = { id, handle: `${slug}.${shelterId}`, name, breed: String(fd.get('breed') || 'Rescue Cat'), age: '1 yr · Rescue', shelterId, shelter: sh.name, city: sh.city, camName: 'Bowl Cam #1', live: true, isDemo: false, licenseCredit: 'Uploaded by shelter user', avatar: uploadedImgUrl, beforePhoto: uploadedImgUrl, altPhoto: uploadedImgUrl, statusTag: String(fd.get('statusTag') || 'Day 1 · Intake'), recoveryDays: 1, recoveryStage: 'Newly Onboarded', comfortScore: 8.6, comfortStart: 5.5, mealsToday: 2, weightKg: 3.6, coparentCount: 1, bioLines: [String(fd.get('bio') || 'Verified rescue cat!'), `Hosted at ${sh.name}`], introScript: `"Hi, I'm ${name}! Just joined Mewpono from ${sh.name}."`, camCaption: `Auto-detected at Bowl #1 · Comfort 8.6/10`, agentReplies: [`Hi! This is ${name}'s brand-new AI Intern!`], labs: [{ code: 'FGS', label: 'Comfort', before: '5.5/10', after: '8.6/10' }], recoveryCurve: [5.5, 6.4, 7.2, 8.0, 8.6], coparentWall: ['Welcome Team · Mewpono'], history: [{ day: 'Day 1', timeAgo: 'just now', kind: 'recovery', image: uploadedImgUrl, telemetry: 'Day 1 Intake', caption: String(fd.get('bio') || 'Just arrived!'), likes: 1 }] }
          state.customCats.unshift(newCat)
          state.customPosts.unshift({ id: 'post_' + id + '_1', catId: id, dayLabel: 'Day 1', kind: 'recovery', isFeaturedFeed: true, timeAgo: 'just now', location: `${sh.name} · Bowl Cam #1`, telemetry: 'Day 1 Intake', images: [uploadedImgUrl], caption: newCat.introScript, agentNote: `Auto-posted by ${name}'s AI Intern`, likes: 1, comments: [] })
          state.followedCats.push(id)
          saveState(); closeModal('createModal'); openTrackCat(id, 'updates'); showToast(`Welcome @${newCat.handle} to Mewpono!`)
        }
      }
    }
    draw()
  }

  function openCoparentModal(catId) {
    const cat = getCatById(catId)
    const modal = document.getElementById('coparentModal')
    if (!cat || !modal) return
    const existing = state.coparentCats.find((x) => x.catId === cat.id)
    let selectedMode = existing ? (existing.mode || 'bracelet') : 'bracelet'
    let selectedItem = existing ? (existing.careItemId || activeCareItemId || 'cans6') : (activeCareItemId || 'cans6')
    let selectedShelter = existing ? (existing.shelterId || cat.shelterId || 'hangzhou') : (cat.shelterId || 'hangzhou')
    let giftRecipient = ''
    let customCatName = existing && existing.customCatName ? existing.customCatName : ''

    function draw() {
      const sl = getCatSlotInfo(cat)
      const itemObj = CARE_ITEMS.find((i) => i.id === selectedItem) || CARE_ITEMS[0]
      const shObj = SHELTERS[selectedShelter] || SHELTERS.hangzhou
      const wall = cat.coparentWall.concat(existing ? [`${existing.name || state.userName} (${existing.itemShort || 'Care Pack'})`] : [])

      modal.classList.remove('hidden')
      modal.innerHTML = `
        <div class="mp-dialog cream">
          <div class="mp-dialog-head" style="border-color:var(--cream-border)">
            <h2>Track &amp; Feed ${esc(cat.name)}</h2>
            <button type="button" class="mp-close-btn" data-close-modal="coparentModal">×</button>
          </div>
          <div class="mp-dialog-body">
            <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px">
              <span class="mp-medallion"><img src="${esc(cat.avatar)}" alt="" /></span>
              <div style="flex:1">
                <div style="font-family:var(--font-serif);font-weight:700;font-size:19px">${esc(cat.name)} <span style="font-family:var(--font-sans);color:var(--muted);font-weight:500;font-size:12.5px">@${esc(cat.handle)}</span></div>
                <div style="font-size:12px;color:var(--muted)">${esc(cat.shelter)} · Max 10 Co-Parents per cat</div>
              </div>
              <div style="flex-shrink:0">${bracelet3dSvg(activeBraceletStyle, 96)}</div>
            </div>

            <div class="mp-slot-box" style="margin:0 0 14px">
              <div class="mp-slot-top">
                <span>${sl.isExclusive ? 'Exclusively Sponsored 1-on-1' : `Co-Parent Pod #${sl.filled} of 10 Filled`}</span>
                <span style="color:var(--coral-deep)">${sl.isFull ? '10/10 Full' : `${sl.left} spot${sl.left > 1 ? 's' : ''} open`}</span>
              </div>
              <div class="mp-slot-track"><div class="mp-slot-fill ${sl.isFull ? 'full' : ''}" style="width:${sl.filled * 10}%"></div></div>
              ${sl.isFull && !existing ? `<div style="margin-top:6px;font-size:12px">Pod is full! Send an extra food drop or <button type="button" class="mp-rail-link" id="jumpOverflowCat">help roommate @${esc(sl.overflowMate.handle)} →</button></div>` : ''}
            </div>

            <div style="font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:0.05em">1. Choose Bracelet or Care Membership</div>
            <div class="mp-tier-grid">
              <button type="button" class="mp-tier-card ${selectedMode === 'bracelet' ? 'active' : ''}" data-pick-mode="bracelet">
                <div style="font-size:10px;font-weight:800;color:var(--coral-deep)">BESTSELLER KIT</div>
                <div class="mp-tier-price">$24.95</div>
                <div style="font-size:11px;color:var(--muted);margin-top:2px">NFC Cat-Ear Bracelet + Collectible Card + 1st Food Pack</div>
              </button>
              <button type="button" class="mp-tier-card ${selectedMode === 'slot' ? 'active' : ''}" data-pick-mode="slot">
                <div style="font-size:10px;font-weight:800;color:var(--muted)">MONTHLY POD (1/10)</div>
                <div class="mp-tier-price">$9.90<span style="font-size:11px;font-family:var(--font-sans);font-weight:600">/mo</span></div>
                <div style="font-size:11px;color:var(--muted);margin-top:2px">Monthly physical food drop + AI Intern DMs</div>
              </button>
              <button type="button" class="mp-tier-card ${selectedMode === 'exclusive' ? 'active' : ''}" data-pick-mode="exclusive">
                <div style="font-size:10px;font-weight:800;color:#b45309">1-ON-1 GUARDIAN</div>
                <div class="mp-tier-price">$99<span style="font-size:11px;font-family:var(--font-sans);font-weight:600">/mo</span></div>
                <div style="font-size:11px;color:var(--muted);margin-top:2px">All 10 slots + English Naming Right + solo sign photo</div>
              </button>
              <button type="button" class="mp-tier-card ${selectedMode === 'gift' ? 'active' : ''}" data-pick-mode="gift">
                <div style="font-size:10px;font-weight:800;color:var(--emerald)">3-MO GIFT BOX</div>
                <div class="mp-tier-price">$39</div>
                <div style="font-size:11px;color:var(--muted);margin-top:2px">NFC Bracelet + 3-mo Food Drops + Polaroid Certificate</div>
              </button>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span style="font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:0.05em">2. Pick Tangible Item &amp; Sanctuary</span>
              <select class="mp-select" id="cpShelterSelect" style="width:auto;padding:4px 9px;font-size:12px">
                ${Object.values(SHELTERS).map((s) => `<option value="${s.id}" ${s.id === selectedShelter ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <div class="mp-care-items" style="margin-bottom:14px">
              ${CARE_ITEMS.map((it) => `
                <button type="button" class="mp-care-card ${selectedItem === it.id ? 'active' : ''}" data-pick-citem="${it.id}">
                  <div style="font-size:17px">${it.icon}</div>
                  <div style="font-size:11.5px;font-weight:800;margin-top:2px">${esc(it.shortTitle)}</div>
                  <span class="mp-care-retail">${esc(it.retailAnchor)}</span>
                </button>
              `).join('')}
            </div>

            <form id="coparentForm" style="display:flex;flex-direction:column;gap:9px">
              ${selectedMode === 'exclusive' ? `
                <input class="mp-input" type="text" name="customCatName" placeholder="Optional: Grant official English nickname (e.g. Sir Barnaby)" value="${esc(customCatName)}" />
              ` : ''}
              ${selectedMode === 'gift' ? `
                <input class="mp-input" type="text" name="giftTo" placeholder="Recipient's Name (e.g. For Emma · Happy Birthday!)" value="${esc(giftRecipient)}" required />
              ` : ''}
              <input class="mp-input" type="text" name="name" placeholder="Your name & city (e.g. Alex · Austin)" value="${esc(state.userName || '')}" required />
              <input class="mp-input" type="email" name="email" placeholder="Email for unboxing proof & NFC link" value="${esc(state.userEmail || '')}" required />
              <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:12px">
                Queue ${esc(itemObj.shortTitle)} for ${esc(shObj.name)} →
              </button>
            </form>

            ${selectedMode === 'gift' ? `
              <div class="mp-polaroid">
                <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
                <div style="font-size:10px;font-weight:800;color:var(--coral-deep);letter-spacing:0.06em">MEWPONO GIFT CERTIFICATE</div>
                <div style="font-family:var(--font-serif);font-size:16px;font-weight:700;margin:3px 0">${esc(cat.name)} · 3-Month Pod &amp; NFC Bracelet</div>
                <div style="font-size:11.5px;color:#665e5b">Includes ${esc(itemObj.title)} delivered to ${esc(shObj.name)}</div>
              </div>
            ` : ''}

            <div style="margin-top:9px;font-size:11px;color:var(--muted);text-align:center">
              Monthly consolidated unboxing photo w/ handwritten date sign · DEMO Preview (no card charged).
            </div>

            <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--cream-border)">
              <div style="font-size:11.5px;font-weight:700;color:var(--muted)">Active Pod Members (#${sl.filled}/10)</div>
              <div class="mp-wall-chips">${wall.map((w) => `<span class="mp-wall-chip">${esc(w)}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      `

      const jumpOver = document.getElementById('jumpOverflowCat')
      if (jumpOver) jumpOver.onclick = () => openCoparentModal(sl.overflowMate.id)
      document.getElementById('cpShelterSelect').onchange = (e) => { selectedShelter = e.target.value; draw() }
      modal.querySelectorAll('[data-pick-mode]').forEach((b) => { b.onclick = () => { selectedMode = b.getAttribute('data-pick-mode'); draw() } })
      modal.querySelectorAll('[data-pick-citem]').forEach((b) => { b.onclick = () => { selectedItem = b.getAttribute('data-pick-citem'); draw() } })

      document.getElementById('coparentForm').onsubmit = (e) => {
        e.preventDefault()
        const name = (e.target.name.value || '').trim()
        const email = (e.target.email.value || '').trim()
        const cName = e.target.customCatName ? (e.target.customCatName.value || '').trim() : ''
        const gTo = e.target.giftTo ? (e.target.giftTo.value || '').trim() : ''
        state.userName = name; state.userEmail = email
        const modeLabels = {
          bracelet: 'NFC Bracelet Kit ($24.95)',
          slot: 'Monthly Care Pod ($9.90/mo)',
          exclusive: '1-on-1 Exclusive Guardian ($99/mo)',
          gift: `3-Mo Gift for ${gTo || 'Friend'} ($39)`,
        }
        const record = {
          catId: cat.id,
          name,
          email,
          mode: selectedMode,
          careItemId: selectedItem,
          itemShort: itemObj.shortTitle,
          shelterId: selectedShelter,
          customCatName: cName,
          tierLabel: `${modeLabels[selectedMode]} · ${itemObj.shortTitle}`,
        }
        const idx = state.coparentCats.findIndex((x) => x.catId === cat.id)
        if (idx >= 0) state.coparentCats[idx] = record
        else state.coparentCats.push(record)
        activeWidgetCatId = cat.id
        activeHomePodCatId = cat.id
        if (!state.dms[cat.id]) state.dms[cat.id] = []
        state.dms[cat.id].push({
          from: 'cat',
          text: `THANK YOU ${name}! Your "${itemObj.title}" is queued for ${shObj.name}'s monthly unboxing drop! Tap your NFC Bracelet anytime to check my bowl cam.`,
          photo: cat.avatar,
          time: 'just now',
        })
        if (!state.unreadDms.includes(cat.id)) state.unreadDms.push(cat.id)
        pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> queued your ${esc(itemObj.shortTitle)} for ${esc(shObj.name)}!`, { goDm: true })
        saveState(); updateBadges(); closeModal('coparentModal')
        showToast(`Unlocked ${cat.name}'s Pod + queued ${itemObj.shortTitle}!`)
        if (currentView === 'home') { renderHomeHero(); renderFeed(); renderRightRail() }
        else if (currentView === 'track') renderTrackView()
        else if (currentView === 'profile') renderProfileView(cat.id)
        else if (currentView === 'account') renderAccountView()
        else if (currentView === 'recovery') renderRecoveryView()
        else if (currentView === 'bracelet') renderBraceletView()
      }
    }
    draw()
  }

  function openCreditsModal() {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog cream">
        <div class="mp-dialog-head"><h2>Open-Licensed &amp; Own Real Cat Credits</h2><button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button></div>
        <div class="mp-dialog-body" style="display:flex;flex-direction:column;gap:10px;font-size:13px">
          <p style="margin:0;color:var(--muted)"><strong>DEMO PREVIEW · Open-Licensed Sample Profiles</strong> — 100% real camera cat photography with zero AI-generated pets and zero unauthorized social scraping. Combines Wikimedia Commons CC same-cat series with NineLivesCat's own real cat archives (Tuantuan &amp; Tiedan):</p>
          ${BASE_CATS.map((c) => `<div class="mp-lab-box" style="background:var(--bg-elev)"><strong>${esc(c.name)} (@${esc(c.handle)})</strong> · ${(c.history || []).length} distinct real photos<div style="color:var(--muted);font-size:12px;margin-top:2px">${esc(c.licenseCredit)}</div></div>`).join('')}
        </div>
      </div>
    `
  }

  function openShelterModal(shelterId) {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    const drops = [
      { id: 'hangzhou', batch: 'Batch #HZ-2026-12', items: '264 Chicken Wet Cans · 22 Baked Kibble Bags (1.5kg) · 18 Dewormers', img: './demo/series/jule-09.jpg', sign: 'Handwritten Sign: "Mewpono · Dec 2026 Hangzhou Drop"' },
      { id: 'chengdu', batch: 'Batch #CD-2026-12', items: '186 Chicken Wet Cans · 16 Baked Kibble Bags (1.5kg) · 14 Dewormers', img: './demo/series/cola-07.jpg', sign: 'Handwritten Sign: "Mewpono · Dec 2026 Chengdu Drop"' },
    ]
    modal.innerHTML = `
      <div class="mp-dialog cream">
        <div class="mp-dialog-head"><h2>Sanctuary Physical Drops &amp; Unboxing Proofs</h2><button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button></div>
        <div class="mp-dialog-body" style="display:flex;flex-direction:column;gap:14px">
          <div style="font-size:13px;color:var(--muted)">
            <strong>100% Tangible Food Boxes Land in Bowls:</strong> Every month Co-Parents pick exact physical items (6 Wet Cans, 1.5kg Kibble, or Dewormer) and target sanctuary. Shipped directly from brand warehouses — <strong>0% personal cash transfers</strong> — verified with handwritten-date unboxing photos.
          </div>
          ${Object.values(SHELTERS).map((s) => {
            const d = drops.find((x) => x.id === s.id) || drops[0]
            return `
              <div class="mp-lab-box" style="padding:14px;background:var(--bg-elev);${s.id === shelterId ? 'border-color:var(--coral-deep)' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-family:var(--font-serif);font-size:17px">${esc(s.name)} ${verifiedSvg()}</strong>
                  <span class="mp-status-online">${esc(d.batch)}</span>
                </div>
                <div style="font-size:12px;color:var(--muted);margin-top:2px">${esc(s.city)} · Vet Partner: ${esc(s.vetPartner)}</div>
                <div style="display:grid;grid-template-columns:82px 1fr;gap:11px;align-items:center;margin-top:10px">
                  <img src="${esc(d.img)}" alt="" style="width:82px;height:82px;border-radius:11px;object-fit:cover" />
                  <div style="font-size:12.5px">
                    <div style="font-weight:700">${esc(d.items)}</div>
                    <div style="color:var(--emerald);font-size:11.5px;font-weight:700;margin-top:3px">✓ ${esc(d.sign)}</div>
                  </div>
                </div>
              </div>
            `
          }).join('')}
        </div>
      </div>
    `
  }

  function openInfoModal() {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog cream">
        <div class="mp-dialog-head"><h2>How Mewpono Works · Fahlo × IG for Real Cats</h2><button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button></div>
        <div class="mp-dialog-body" style="display:flex;flex-direction:column;gap:11px;font-size:13.5px">
          <p style="margin:0"><strong>Traditionally, AI works for humans. On Mewpono, AI works for pets.</strong> Every profile belongs to a <strong>100% real rescue cat</strong>.</p>
          <div class="mp-lab-box" style="background:var(--bg-elev)"><strong>1. Physical NFC Cat-Ear Bracelet ($24.95)</strong><div style="color:var(--muted);margin-top:2px">Tap your iPhone against the sculpted Cat-Ear NFC charm on your wrist — no QR scan, no app download — to reveal your collectible cat credential card, interactive journey map, and daily 6s meal highlight.</div></div>
          <div class="mp-lab-box" style="background:var(--bg-elev)"><strong>2. Max 10 Co-Parents &amp; Monthly Food Picker ($9.90/mo)</strong><div style="color:var(--muted);margin-top:2px">Choose which sanctuary and which tangible item (6 Wet Cans, 1.5kg Baked Kibble, or Dewormer) lands on your cat each month — or claim 1-on-1 Exclusive Guardian ($99/mo + English Naming Right).</div></div>
          <div class="mp-lab-box" style="background:var(--bg-elev)"><strong>3. AI Intern Social Feed &amp; DMs</strong><div style="color:var(--muted);margin-top:2px">Raw 24h bowl streams are free 3s proof; each cat's AI Intern skips 18h of sleeping to post daily highlights, banter with roommate cats, and chat with you in DMs.</div></div>
        </div>
      </div>
    `
  }

  function openAuthModal() {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog cream">
        <div class="mp-dialog-head"><h2>Edit Your Pod Profile</h2><button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button></div>
        <div class="mp-dialog-body">
          <form id="authEditForm" style="display:flex;flex-direction:column;gap:10px">
            <label style="font-size:12px;font-weight:700;color:var(--muted)">Display Name &amp; City</label><input class="mp-input" name="userName" value="${esc(state.userName)}" required />
            <label style="font-size:12px;font-weight:700;color:var(--muted)">Handle</label><input class="mp-input" name="userHandle" value="${esc(state.userHandle)}" required />
            <label style="font-size:12px;font-weight:700;color:var(--muted)">Bio</label><input class="mp-input" name="userBio" value="${esc(state.userBio)}" />
            <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:11px;margin-top:4px">Save Profile</button>
          </form>
        </div>
      </div>
    `
    document.getElementById('authEditForm').onsubmit = (e) => {
      e.preventDefault()
      state.userName = e.target.userName.value.trim() || 'Alex · Austin'
      state.userHandle = e.target.userHandle.value.trim().replace(/^@/, '') || 'cat.lover.us'
      state.userBio = e.target.userBio.value.trim()
      saveState(); updateBadges(); closeModal('infoModal')
      if (currentView === 'account') renderAccountView()
      showToast(`Saved profile @${state.userHandle}!`)
    }
  }

  function closeModal(id) { const el = document.getElementById(id); if (el) { el.classList.add('hidden'); el.innerHTML = '' } }

  // ── 17. Interactions & Global Event Delegation ──
  function toggleLike(postId, forceLike) {
    const idx = state.likedPosts.indexOf(postId)
    let nowLiked = false
    if (forceLike) { if (idx === -1) state.likedPosts.push(postId); nowLiked = true }
    else if (idx >= 0) { state.likedPosts.splice(idx, 1); nowLiked = false }
    else { state.likedPosts.push(postId); nowLiked = true }
    saveState()
    if (currentView === 'home') renderFeed()
    else if (currentView === 'track') renderTrackView()
    return nowLiked
  }

  function triggerHeartBurst(postId) {
    const b = document.getElementById('burst_' + postId)
    if (!b) return
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop')
  }

  function toggleFollow(catId) {
    const idx = state.followedCats.indexOf(catId)
    const cat = getCatById(catId)
    if (idx >= 0) { state.followedCats.splice(idx, 1); showToast(`Unfollowed @${cat.handle}`) }
    else { state.followedCats.push(catId); showToast(`Following @${cat.handle}`) }
    saveState()
    if (currentView === 'home') renderFeed()
    if (currentView === 'profile' && activeProfileCatId === catId) renderProfileView(catId)
  }

  function toggleSave(postId) {
    const idx = state.savedPosts.indexOf(postId)
    if (idx >= 0) { state.savedPosts.splice(idx, 1); showToast('Removed from saved') }
    else { state.savedPosts.push(postId); showToast('Saved to My Pod bookmarks') }
    saveState()
    if (currentView === 'home') renderFeed()
  }

  document.addEventListener('input', (e) => {
    const slider = e.target.closest('[data-compare-slider]')
    if (!slider) return
    const pid = slider.getAttribute('data-compare-slider')
    const val = Number(slider.value)
    const before = document.getElementById('cmpBefore_' + pid)
    const line = document.getElementById('cmpLine_' + pid)
    if (before) before.style.clipPath = `inset(0 ${100 - val}% 0 0)`
    if (line) line.style.left = val + '%'
  })

  let lastTapTime = 0
  let lastTapPost = ''

  document.addEventListener('click', (e) => {
    const t = e.target
    const pop = document.getElementById('morePopover')
    if (pop && !pop.classList.contains('hidden') && !t.closest('.mp-more-wrap')) pop.classList.add('hidden')

    const closeBtn = t.closest('[data-close-modal]')
    if (closeBtn) { closeModal(closeBtn.getAttribute('data-close-modal')); return }
    if (t.classList.contains('mp-modal')) { closeModal(t.id); return }
    if (t.id === 'storyModal') { closeStory(); return }
    if (t.id === 'drawerBackdrop') { closeDrawer(); return }

    const homePin = t.closest('[data-pick-home-cat]')
    if (homePin) {
      activeHomePodCatId = homePin.getAttribute('data-pick-home-cat')
      activeBraceletCatId = activeHomePodCatId
      renderHomeHero()
      renderRightRail()
      return
    }

    const railStone = t.closest('[data-rail-stone]')
    if (railStone) {
      activeBraceletStyle = railStone.getAttribute('data-rail-stone')
      renderRightRail()
      return
    }

    const trackBtn = t.closest('[data-open-track]')
    if (trackBtn) { openTrackCat(trackBtn.getAttribute('data-open-track'), 'updates'); return }

    const drawerBtn = t.closest('[data-drawer]')
    if (drawerBtn) { openDrawer(drawerBtn.getAttribute('data-drawer')); return }

    const navBtn = t.closest('[data-view]')
    if (navBtn) { setView(navBtn.getAttribute('data-view')); return }

    const jumpBtn = t.closest('[data-jump]')
    if (jumpBtn) { setView(jumpBtn.getAttribute('data-jump')); return }

    const filterChip = t.closest('#feedFilters [data-filter]')
    if (filterChip) {
      currentFilter = filterChip.getAttribute('data-filter')
      document.querySelectorAll('#feedFilters .mp-chip').forEach((c) => c.classList.toggle('active', c === filterChip))
      renderFeed()
      return
    }

    const profTab = t.closest('[data-profile-tab]')
    if (profTab && activeProfileCatId) { activeProfileTab = profTab.getAttribute('data-profile-tab'); renderProfileView(activeProfileCatId); return }

    const storyBtn = t.closest('[data-open-story]')
    if (storyBtn) { openStory(storyBtn.getAttribute('data-open-story'), storyBtn.getAttribute('data-story-mode') || 'intro', storyBtn.getAttribute('data-story-slide') || 0); return }

    const profBtn = t.closest('[data-open-profile]')
    if (profBtn) { openProfile(profBtn.getAttribute('data-open-profile')); return }

    const dmBtn = t.closest('[data-open-dm]')
    if (dmBtn) { openDmWithCat(dmBtn.getAttribute('data-open-dm')); return }

    const cpBtn = t.closest('[data-open-coparent]')
    if (cpBtn) { openCoparentModal(cpBtn.getAttribute('data-open-coparent')); return }

    const shBtn = t.closest('[data-open-shelter]')
    if (shBtn) { openShelterModal(shBtn.getAttribute('data-open-shelter')); return }

    const nfcSimBtn = t.closest('[data-simulate-nfc]')
    if (nfcSimBtn) { simulateIphoneNfcTap(nfcSimBtn.getAttribute('data-simulate-nfc')); return }

    const postBtn = t.closest('[data-open-post]')
    if (postBtn) { openPostModal(postBtn.getAttribute('data-open-post')); return }

    const likeBtn = t.closest('[data-toggle-like]')
    if (likeBtn) { const liked = toggleLike(likeBtn.getAttribute('data-toggle-like'), false); if (liked) showToast('Booped!'); return }

    const followBtn = t.closest('[data-toggle-follow]')
    if (followBtn) { toggleFollow(followBtn.getAttribute('data-toggle-follow')); return }

    const saveBtn = t.closest('[data-toggle-save]')
    if (saveBtn) { toggleSave(saveBtn.getAttribute('data-toggle-save')); return }

    const mediaWrap = t.closest('[data-media-post]')
    if (mediaWrap && !mediaWrap.getAttribute('data-compare-post') && !t.closest('[data-open-story]')) {
      const pid = mediaWrap.getAttribute('data-media-post')
      const now = Date.now()
      if (lastTapPost === pid && now - lastTapTime < 340) {
        toggleLike(pid, true)
        triggerHeartBurst(pid)
        showToast('Double-tap Boop! ❤️')
        lastTapTime = 0
        lastTapPost = ''
      } else {
        lastTapTime = now
        lastTapPost = pid
      }
    }
  })

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-comment-form]')
    if (!form) return
    e.preventDefault()
    const pid = form.getAttribute('data-comment-form')
    const inp = form.querySelector('input')
    const val = (inp.value || '').trim()
    if (!val) return
    inp.value = ''
    submitComment(pid, val, false)
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer(); closeStory()
      ;['postModal', 'recoveryModal', 'coparentModal', 'createModal', 'infoModal', 'nfcTapModal'].forEach(closeModal)
    } else if (currentView === 'reels' && !openDrawerType) {
      if (e.key === 'ArrowDown') { activeReelIndex += 1; reelShowRawCam = false; renderReelsView() }
      else if (e.key === 'ArrowUp') { activeReelIndex -= 1; reelShowRawCam = false; renderReelsView() }
    }
  })

  // Safe static element wiring
  function bindClick(id, fn) {
    const el = document.getElementById(id)
    if (el) el.onclick = fn
  }

  bindClick('sidebarBrand', (e) => { e.preventDefault(); setView('home') })
  bindClick('mobileBrand', (e) => { e.preventDefault(); setView('home') })
  bindClick('sidebarCreateBtn', openCreateModal)
  bindClick('mobileCreateBtn', openCreateModal)
  bindClick('moreMenuBtn', () => document.getElementById('morePopover').classList.toggle('hidden'))
  bindClick('toggleThemeBtn', () => { toggleTheme(); document.getElementById('morePopover').classList.add('hidden') })
  bindClick('openSheltersBtn', () => { openShelterModal('hangzhou'); document.getElementById('morePopover').classList.add('hidden') })
  bindClick('openHowItWorksBtn', () => { openInfoModal(); document.getElementById('morePopover').classList.add('hidden') })
  bindClick('openAuthModalBtn', () => { openAuthModal(); document.getElementById('morePopover').classList.add('hidden') })
  bindClick('demoCreditsBtn', () => { openCreditsModal(); document.getElementById('morePopover').classList.add('hidden') })
  bindClick('railCreditsBtn', openCreditsModal)
  bindClick('railSwitchBtn', openAuthModal)
  bindClick('railTransparencyBtn', () => openShelterModal('hangzhou'))
  bindClick('footerAboutBtn', openInfoModal)
  bindClick('footerSheltersBtn', () => openShelterModal('hangzhou'))
  bindClick('footerThemeBtn', toggleTheme)
  bindClick('resetProtoBtn', () => {
    localStorage.removeItem(STORE_KEY)
    state = defaultState()
    applyTheme(); updateBadges()
    document.getElementById('morePopover').classList.add('hidden')
    setView('home')
    showToast('Reset Mewpono demo state')
  })

  function tickClocks() {
    const nowStr = shelterClockNow()
    const railClock = document.getElementById('railClock')
    if (railClock) railClock.textContent = nowStr
    document.querySelectorAll('.js-live-clock').forEach((el) => { el.textContent = nowStr })
  }
  setInterval(tickClocks, 1000)

  function bootFromHash() {
    const hash = window.location.hash || ''
    if (hash.startsWith('#cat=')) {
      const h = decodeURIComponent(hash.slice(5))
      const cat = getCatByHandle(h) || getCatById(h)
      if (cat) { openProfile(cat.id); return }
    } else if (hash === '#track') { setView('track'); return }
    else if (hash === '#bracelet' || hash === '#nfc' || hash === '#shop') { setView('bracelet'); return }
    else if (hash === '#explore') { setView('explore'); return }
    else if (hash === '#reels') { setView('reels'); return }
    else if (hash === '#recovery') { setView('recovery'); return }
    else if (hash === '#live') { setView('live'); return }
    else if (hash === '#messages') { setView('messages'); return }
    else if (hash === '#profile') { setView('account'); return }
    setView('home')
  }

  window.addEventListener('hashchange', bootFromHash)

  applyTheme()
  updateBadges()
  bootFromHash()
  tickClocks()

  // Auto-trigger Fahlo-style NFC Collectible Reveal when scanned from a real NTAG213 bracelet (?nfc=1&cat=rusty)
  try {
    const qs = new URLSearchParams(window.location.search)
    if (qs.get('nfc') === '1') {
      const nfcCat = getCatById(qs.get('cat') || '') || getCatByHandle(qs.get('cat') || '') || getAllCats()[0]
      setTimeout(() => simulateIphoneNfcTap(nfcCat.id), 350)
    }
  } catch (e) {}
})()
