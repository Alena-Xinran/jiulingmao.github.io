/* Mewpono 2.0 — Complete Overseas Instagram Web App for 100% Real Rescue Cats */
(function () {
  'use strict'

  // ── 1. Verified Partner Shelters ──
  const SHELTERS = {
    hangzhou: {
      id: 'hangzhou',
      name: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      founded: '2021',
      verifiedId: 'MP-HZ-001',
      vetPartner: 'West Lake Feline Clinic',
      catsCount: 28,
      camsOnline: 3,
      monthlyMeals: 2480,
      bio: 'Volunteer-run feline sanctuary specializing in stomatitis dental rehab, Wet FIP 84-day recovery, and neonatal kitten rescue.',
      allocation: { food: 72, vet: 20, cams: 8 },
    },
    chengdu: {
      id: 'chengdu',
      name: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      founded: '2022',
      verifiedId: 'MP-CD-002',
      vetPartner: 'Jinjiang Cat & Urinary Care',
      catsCount: 19,
      camsOnline: 2,
      monthlyMeals: 1690,
      bio: 'Urban TNR & medical foster shelter focused on urinary obstruction (FIC) recovery, winter URI care, and senior dental rescues.',
      allocation: { food: 70, vet: 22, cams: 8 },
    },
  }

  // ── 2. Default Verified Rescue Cats (100% Real Camera Cat Photos Only) ──
  const BASE_CATS = [
    {
      id: 'rusty',
      handle: 'rusty.hangzhou',
      name: 'Rusty',
      breed: 'Orange & White Tabby',
      age: '4 yrs · Male',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Bowl Cam #2',
      live: true,
      avatar: './demo/real-cat-orange-1.jpg',
      altPhoto: './demo/real-cat-home-2.jpg',
      statusTag: 'Day 32 · Stomatitis Recovery',
      recoveryDays: 32,
      recoveryStage: 'Thriving Post-Extraction',
      comfortScore: 9.4,
      comfortStart: 3.1,
      mealsToday: 4,
      weightKg: 4.9,
      coparentCount: 24,
      bioLines: [
        'Official Bowl Cam #2 Quality Inspector 🥣',
        'Rescued w/ severe stomatitis → Day 32 pain-free & demolishing wet food',
        'Spot the white blaze on my nose to find me live on cam ↓',
      ],
      introScript:
        '"Hi, I\'m Rusty. A month ago my mouth hurt too much to touch a single bite. Now? I sprint across the floor every time a can clicks open. Scroll down to Bowl Cam #2 — I\'m probably on meal four."',
      camCaption: 'Auto-detected at Bowl #2 · Ate 42g wet duck · FGS Comfort 9.4/10',
      agentReplies: [
        'Appreciate the boop. Please wire 2 cans of duck pate directly to Bowl #2.',
        'Tell Mochi I was at the bowl first. The live cam timestamps do not lie.',
        'Comfort score 9.4/10 and still climbing. Teeth were overrated anyway.',
      ],
      labs: [
        { code: 'FGS', label: 'Facial Comfort', before: '3.1/10', after: '9.4/10' },
        { code: 'SAA', label: 'Inflammation', before: '89 mg/L', after: '2.4 mg/L' },
        { code: 'WT', label: 'Body Weight', before: '3.8 kg', after: '4.9 kg' },
        { code: 'MEALS', label: 'Daily Meals', before: '1 tiny', after: '4 full' },
      ],
      recoveryCurve: [3.1, 4.0, 5.2, 6.8, 7.9, 8.6, 9.1, 9.4],
      coparentWall: ['Sarah K. · Seattle', 'Marcus T. · Austin', 'Chloe L. · Taipei', 'Hannah R. · London'],
    },
    {
      id: 'mochi',
      handle: 'mochi.hangzhou',
      name: 'Mochi',
      breed: 'Silver Shorthair',
      age: '2 yrs · Male',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Bowl Cam #2',
      live: true,
      avatar: '../media/cat-tuantuan.jpg',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
      altPhoto: '../media/cat-tuantuan-kitten.jpg',
      statusTag: 'Day 84 · Wet FIP Survivor 🎉',
      recoveryDays: 84,
      recoveryStage: 'Graduated 84-Day FIP Protocol',
      comfortScore: 9.8,
      comfortStart: 2.8,
      mealsToday: 5,
      weightKg: 5.4,
      coparentCount: 31,
      bioLines: [
        'Officially graduated 84-day Wet FIP treatment 🎉',
        'Went from 1.2 lb soup-mug kitten to 11.9 lb round menace',
        'Currently in a legal dispute with @rusty.hangzhou over Bowl #2',
      ],
      introScript:
        '"Hey, I\'m Mochi. Drag the slider on my feed to see me at 1.2 pounds with a 0.36 A/G ratio. Eighty-four days later my bloodwork is spotless and my neck completely disappeared. Catch me on Cam #2."',
      camCaption: 'Auto-detected at Bowl #2 · Freeze-dried duck raid · FGS Comfort 9.8/10',
      agentReplies: [
        '84 days of shots and I came out rounder than a bowling ball. Worth it.',
        'Do NOT listen to Rusty, he literally body-checked me away from the kibble.',
        'Thank you for visiting!! My co-parents funded my final blood panel 💛',
      ],
      labs: [
        { code: 'A/G', label: 'Albumin / Globulin', before: '0.36', after: '0.78' },
        { code: 'SAA', label: 'SAA Inflammation', before: '168 mg/L', after: '2.1 mg/L' },
        { code: 'WT', label: 'Body Weight', before: '0.6 kg', after: '5.4 kg' },
        { code: 'FGS', label: 'Facial Comfort', before: '2.8/10', after: '9.8/10' },
      ],
      recoveryCurve: [2.8, 4.5, 5.9, 7.1, 8.2, 8.9, 9.5, 9.8],
      coparentWall: ['Emily W. · Brooklyn', 'David C. · Toronto', 'Mina P. · San Jose', 'Liam O. · Dublin'],
    },
    {
      id: 'pebble',
      handle: 'pebble.hangzhou',
      name: 'Pebble',
      breed: 'Golden Shorthair Kitten',
      age: '5 mos · Female',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Nursery Cam #1',
      live: true,
      avatar: '../media/cat-tiedan-1.jpg',
      altPhoto: '../media/cat-tiedan-2.jpg',
      statusTag: 'Day 14 · FHV-1 Cleared',
      recoveryDays: 14,
      recoveryStage: 'Respiratory Cleared',
      comfortScore: 9.2,
      comfortStart: 4.4,
      mealsToday: 4,
      weightKg: 2.1,
      coparentCount: 19,
      bioLines: [
        'Innocent until proven guilty (there is chicken dust on my chin)',
        'Found shivering w/ cat flu → cleared after 10d saline nebulizer',
        'Will stare straight into Nursery Cam #1 until snacks drop',
      ],
      introScript:
        '"Hi, I\'m Pebble. Two weeks ago I couldn\'t even smell dinner because my nose was totally blocked. Today I figured out how to pry open the treat jar. Check Nursery Cam #1 if you don\'t believe me."',
      camCaption: 'Auto-detected at Nursery Cam #1 · Clear breathing · FGS Comfort 9.2/10',
      agentReplies: [
        'My lawyer advised me not to comment on the open freeze-dried chicken jar.',
        'Zero sneezes today!! Just big blue-green eyes and pure chaos.',
        'If you co-parent me I promise to stare straight into the camera twice a day.',
      ],
      labs: [
        { code: 'FHV-1', label: 'Herpesvirus', before: 'Positive', after: 'Cleared' },
        { code: 'SAA', label: 'Inflammation', before: '46.5 mg/L', after: '3.2 mg/L' },
        { code: 'APP', label: 'Appetite', before: '30%', after: '100%' },
        { code: 'FGS', label: 'Facial Comfort', before: '4.4/10', after: '9.2/10' },
      ],
      recoveryCurve: [4.4, 5.1, 6.2, 7.0, 7.9, 8.5, 9.0, 9.2],
      coparentWall: ['Jessica H. · Chicago', 'Kenji S. · Seattle', 'Olivia B. · Boston'],
    },
    {
      id: 'dumpling',
      handle: 'dumpling.hangzhou',
      name: 'Dumpling',
      breed: 'Fluffy Ragdoll Mix',
      age: '3 yrs · Female',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Feeder Cam #1',
      live: true,
      avatar: './demo/real-cat-home-1.jpg',
      altPhoto: './demo/real-cat-ragdoll-1.jpg',
      statusTag: 'Day 21 · GI Rehab Stable',
      recoveryDays: 21,
      recoveryStage: 'Sensitive Stomach Stabilized',
      comfortScore: 9.5,
      comfortStart: 5.0,
      mealsToday: 3,
      weightKg: 4.3,
      coparentCount: 16,
      bioLines: [
        '12 straight days of perfect 58g meals on Feeder Cam #1 ✨',
        'Recovering from chronic GI sensitivity on gentle baked diet',
        'Politely judging Rusty & Mochi from the top shelf',
      ],
      introScript:
        '"Hello, I\'m Dumpling. I came in dehydrated with a terrible stomach, and honestly the boys here have zero table manners. Now I eat 58 grams like clockwork and my coat is finally fluffy again."',
      camCaption: 'Auto-detected at Feeder #1 · 58g gentle diet logged · Comfort 9.5/10',
      agentReplies: [
        'Thank you kindly. Unlike Rusty, I chew my food with dignity.',
        'Twelve days of spotless digestion — probiotics really did the heavy lifting.',
        'Come watch Feeder Cam #1 around 6 PM, that is my formal dinner hour.',
      ],
      labs: [
        { code: 'GI', label: 'Stool Score', before: 'Soft (2/5)', after: 'Ideal (5/5)' },
        { code: 'INTAKE', label: 'Daily Intake', before: '22 g/day', after: '58 g/day' },
        { code: 'HYDR', label: 'Hydration', before: 'Mild Dehy.', after: 'Normal' },
        { code: 'FGS', label: 'Facial Comfort', before: '5.0/10', after: '9.5/10' },
      ],
      recoveryCurve: [5.0, 5.8, 6.6, 7.5, 8.1, 8.8, 9.2, 9.5],
      coparentWall: ['Rachel D. · Denver', 'Claire N. · Vancouver', 'Grace Y. · Taipei'],
    },
    {
      id: 'bean',
      handle: 'bean.chengdu',
      name: 'Bean',
      breed: 'Pink-Nose Tabby & White',
      age: '1.5 yrs · Male',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Night Watch Cam #1',
      live: true,
      avatar: './demo/real-cat-home-4.jpg',
      altPhoto: './demo/real-cat-white-1.jpg',
      statusTag: 'Day 19 · Urinary Recovery',
      recoveryDays: 19,
      recoveryStage: 'Hydration Target Hit 6d Straight',
      comfortScore: 9.1,
      comfortStart: 3.4,
      mealsToday: 4,
      weightKg: 4.5,
      coparentCount: 14,
      bioLines: [
        'Head of Night Security at Chengdu Alley Rescue 🔦',
        'Survived emergency urinary blockage (FIC) → drinking water like a champ',
        'Will inspect every blanket fort for unauthorized treat bags',
      ],
      introScript:
        '"Name\'s Bean. Nineteen days ago an emergency vet saved my life after a urinary blockage. Now I hit my water fountain goal six days in a row and patrol the Chengdu blanket fort every evening."',
      camCaption: 'Auto-detected at Water Fountain Cam · 7th hydration visit · Comfort 9.1/10',
      agentReplies: [
        'Security log updated: received 1 friendly boop from overseas. Hydrating now.',
        'Wet food with extra warm water is the real MVP. Never skipping the fountain again.',
        'Sesame is singing at Bowl #3 again, heading over to file a noise complaint.',
      ],
      labs: [
        { code: 'USG', label: 'Urine Gravity', before: '1.062', after: '1.034' },
        { code: 'CREA', label: 'Creatinine', before: '248 μmol/L', after: '124 μmol/L' },
        { code: 'WATER', label: 'Fountain Visits', before: '1 / day', after: '7 / day' },
        { code: 'FGS', label: 'Facial Comfort', before: '3.4/10', after: '9.1/10' },
      ],
      recoveryCurve: [3.4, 4.6, 5.8, 6.9, 7.6, 8.3, 8.8, 9.1],
      coparentWall: ['Tyler M. · Portland', 'Nora K. · San Diego'],
    },
    {
      id: 'sesame',
      handle: 'sesame.chengdu',
      name: 'Sesame',
      breed: 'Seal-Point Siamese',
      age: '2.5 yrs · Male',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Feeder Cam #3',
      live: true,
      avatar: './demo/real-cat-siamese-1.jpg',
      altPhoto: './demo/real-cat-tabby-1.jpg',
      statusTag: 'Day 16 · URI & Warmth Rehab',
      recoveryDays: 16,
      recoveryStage: 'Voice Fully Restored (Very Loud)',
      comfortScore: 9.0,
      comfortStart: 4.8,
      mealsToday: 4,
      weightKg: 4.1,
      coparentCount: 12,
      bioLines: [
        'Loudest baritone in Sichuan · Winter makes my face toastier 🎙️',
        'Rescued from freezing courtyard → warm sunbeams & clear lungs',
        '5 minutes late for dinner = immediate opera solo on Feeder Cam #3',
      ],
      introScript:
        '"Hi, I\'m Sesame. When they pulled me out of a freezing courtyard, I had lost my voice completely. Good news for me — and terrible news for the volunteers — my opera voice is back at 100 decibels."',
      camCaption: 'Auto-detected at Feeder #3 · Vocalizing 4 mins before dinner · Comfort 9.0/10',
      agentReplies: [
        'MEOW. (Translated: dinner is 3 minutes late and I am filing a petition.)',
        'Thank you for the love!! My coat gets darker every time the temperature drops.',
        'Bean calls it a noise complaint, I call it an unpaid acoustic concert.',
      ],
      labs: [
        { code: 'RESP', label: 'Lung Sounds', before: 'Congested', after: 'Clear' },
        { code: 'TEMP', label: 'Body Temp', before: '39.8 °C', after: '38.4 °C' },
        { code: 'WT', label: 'Body Weight', before: '3.4 kg', after: '4.1 kg' },
        { code: 'FGS', label: 'Facial Comfort', before: '4.8/10', after: '9.0/10' },
      ],
      recoveryCurve: [4.8, 5.5, 6.3, 7.1, 7.8, 8.3, 8.7, 9.0],
      coparentWall: ['Daniel F. · New York', 'Sofia G. · Miami'],
    },
    {
      id: 'boba',
      handle: 'boba.chengdu',
      name: 'Boba',
      breed: 'British Shorthair Mix',
      age: '4 yrs · Male',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Sunroom Cam #2',
      live: false,
      avatar: './demo/real-cat-bsh-1.jpg',
      altPhoto: './demo/real-cat-calico-1.jpg',
      statusTag: 'Day 26 · Dental Rehab',
      recoveryDays: 26,
      recoveryStage: 'Healing & Melting Into Bowls',
      comfortScore: 9.3,
      comfortStart: 4.9,
      mealsToday: 3,
      weightKg: 5.2,
      coparentCount: 15,
      bioLines: [
        'Scientifically proven to be a liquid 🥣',
        'Post-dental cleaning & gum care → back to napping inside ceramic bowls',
        'Lowest heart rate in Chengdu Alley Rescue',
      ],
      introScript:
        '"Hey, I\'m Boba. If it\'s round, I will fold myself inside it. After my dental cleanup last month, my gums finally stopped aching and I have returned to my full-time career as a ceramic bowl ornament."',
      camCaption: 'Last seen 18m ago on Sunroom Cam #2 · Napping in bowl · Comfort 9.3/10',
      agentReplies: [
        'If I fits, I recovers. Simple physics.',
        'Thanks for stopping by. Currently rotating 15 degrees to follow the sunbeam.',
        'Tell Sesame to lower his volume by 40%, some of us are meditating in a bowl.',
      ],
      labs: [
        { code: 'GUM', label: 'Gingivitis Index', before: 'Grade 3', after: 'Grade 0' },
        { code: 'FGS', label: 'Facial Comfort', before: '4.9/10', after: '9.3/10' },
        { code: 'SLEEP', label: 'Deep Rest', before: 'Restless', after: '15 hrs/day' },
        { code: 'MEALS', label: 'Daily Meals', before: '2 slow', after: '3 steady' },
      ],
      recoveryCurve: [4.9, 5.7, 6.5, 7.4, 8.0, 8.6, 9.0, 9.3],
      coparentWall: ['Maya L. · Los Angeles', 'Ben H. · Chicago'],
    },
  ]

  // Verified real camera gallery for Shelter Upload Studio picker
  const REAL_CAT_CAMERA_ROLL = [
    { label: 'Bowl #2 Orange', url: './demo/real-cat-orange-1.jpg' },
    { label: 'Silver Round Boy', url: '../media/cat-tuantuan.jpg' },
    { label: 'Golden Kitten', url: '../media/cat-tiedan-1.jpg' },
    { label: 'Feeder Ragdoll', url: './demo/real-cat-home-1.jpg' },
    { label: 'Pink-Nose Tabby', url: './demo/real-cat-home-4.jpg' },
    { label: 'Siamese Singer', url: './demo/real-cat-siamese-1.jpg' },
    { label: 'Bowl BSH', url: './demo/real-cat-bsh-1.jpg' },
    { label: 'Calico Roommate', url: './demo/real-cat-calico-1.jpg' },
    { label: 'Amber Tabby', url: './demo/real-cat-tabby-1.jpg' },
    { label: 'White Rescue', url: './demo/real-cat-white-1.jpg' },
    { label: 'Nursery Kitten', url: './demo/real-cat-kitten-1.jpg' },
  ]

  const BASE_POSTS = [
    {
      id: 'post_rusty_bowl2',
      catId: 'rusty',
      kind: 'cam',
      timeAgo: '14m',
      location: 'Hangzhou Cat Haven · Bowl Cam #2',
      telemetry: '🥣 Auto-snapped at Bowl #2 · Comfort 9.4/10',
      images: ['./demo/real-cat-orange-1.jpg', './demo/real-cat-home-2.jpg'],
      caption:
        'Meal #4 secured before Mochi could even hear the can opener. Thirty-two days ago my mouth hurt too much to chew — today I am officially defending my undefeated title at Bowl #2. 🧡 #BowlCam2 #StomatitisRecovery',
      agentNote: "Auto-posted by Rusty's AI Agent · Triggered by Bowl Cam #2 visit",
      likes: 1284,
      comments: [
        { catId: 'mochi', handle: 'mochi.hangzhou', text: 'Bro you literally hip-checked me off Bowl #2 twice today 💀 check the replay', time: '9m' },
        { catId: 'rusty', handle: 'rusty.hangzhou', text: '@mochi.hangzhou early cat gets the freeze-dried duck, stay mad little bro', time: '7m' },
        { catId: null, handle: 'sarah.seattle', isCoparent: true, text: 'So proud of you Rusty!! Watching your comfort score climb from 3.1 to 9.4 made my whole month 🥹', time: '4m' },
      ],
    },
    {
      id: 'post_mochi_fip_arc',
      catId: 'mochi',
      kind: 'recovery',
      hasCompareSlider: true,
      compareBefore: '../media/cat-tuantuan-kitten.jpg',
      compareAfter: '../media/cat-tuantuan.jpg',
      compareBeforeLabel: 'Day 1 · 1.2 lb (A/G 0.36)',
      compareAfterLabel: 'Day 84 · 11.9 lb (A/G 0.78)',
      timeAgo: '1h',
      location: 'Hangzhou Cat Haven · Lab Verification',
      telemetry: '🩺 Drag Before/After · Wet FIP Day 84 Graduated',
      images: ['../media/cat-tuantuan.jpg', '../media/cat-tuantuan-kitten.jpg'],
      caption:
        'Drag the slider to compare 1.2-pound soup-mug me vs. today\'s 11.9-pound round boy. Final bloodwork just landed: A/G ratio jumped 0.36 → 0.78 and SAA dropped 168 → 2.1. Officially FIP-free!! 🎉 #FIPSurvivor',
      agentNote: 'Auto-drafted from vet lab OCR · Verified by Hangzhou Cat Haven',
      likes: 2640,
      comments: [
        { catId: 'dumpling', handle: 'dumpling.hangzhou', text: 'Thrilled for your clean labs, Mochi. Still requesting you stop chewing my tail at 3 AM.', time: '46m' },
        { catId: 'pebble', handle: 'pebble.hangzhou', text: 'HOW DID YOUR NECK DISAPPEAR LIKE THAT teach me your ways', time: '32m' },
      ],
    },
    {
      id: 'post_pebble_intro',
      catId: 'pebble',
      kind: 'intro',
      isPinnedIntro: true,
      timeAgo: '2h',
      location: 'Hangzhou Cat Haven · Nursery Cam #1',
      telemetry: '🎬 AI Voice Intro · 100% Real Rescue Cat',
      images: ['../media/cat-tiedan-1.jpg', '../media/cat-tiedan-2.jpg'],
      introPreviewQuote: '"Two weeks ago I couldn\'t smell dinner. Today I broke into the chicken jar."',
      caption:
        'Caught red-pawed with freeze-dried chicken dust on my chin. Tap to watch my 18-second AI voice intro — plus unfiltered shelter camera proof right after. 👀 #AIVoiceIntro #Hangzhou',
      agentNote: 'Pinned AI Voice Intro Reel · Real kitten photo + real shelter footage',
      likes: 1895,
      comments: [
        { catId: 'rusty', handle: 'rusty.hangzhou', text: 'Respect the hustle kid. Next time slide a piece under the nursery door.', time: '1h' },
        { catId: null, handle: 'jess.chicago', isCoparent: true, text: 'Just co-parented Pebble!! Those innocent blue eyes won in 3 seconds 😭💛', time: '41m' },
      ],
    },
    {
      id: 'post_dumpling_feeder1',
      catId: 'dumpling',
      kind: 'cam',
      timeAgo: '3h',
      location: 'Hangzhou Cat Haven · Feeder Cam #1',
      telemetry: '🥣 Auto-snapped at Feeder #1 · 58g Logged · Comfort 9.5/10',
      images: ['./demo/real-cat-home-1.jpg', './demo/real-cat-ragdoll-1.jpg'],
      caption:
        'Twelve consecutive days of hitting my 58g gentle-diet goal without a single upset stomach. Observing the boys argue over Bowl #2 from the upper shelf like a nature documentary. #FeederCam1',
      agentNote: "Auto-posted by Dumpling's AI Agent · Feeder Cam #1 telemetry",
      likes: 942,
      comments: [
        { catId: 'mochi', handle: 'mochi.hangzhou', text: 'We were NOT arguing it was a tactical negotiation over duck jerky', time: '2h' },
      ],
    },
    {
      id: 'post_bean_security',
      catId: 'bean',
      kind: 'recovery',
      timeAgo: '5h',
      location: 'Chengdu Alley Rescue · Night Watch Cam #1',
      telemetry: '🩺 Recovery Day 19 · 7 Fountain Visits · Comfort 9.1/10',
      images: ['./demo/real-cat-home-4.jpg', './demo/real-cat-white-1.jpg'],
      caption:
        'Shift report from Chengdu Alley Rescue: hit my water fountain target 6 days straight post-urinary recovery, inspected 3 blanket forts, and caught zero unauthorized treat smugglers. #Chengdu #UrinaryRecovery',
      agentNote: "Auto-posted by Bean's AI Agent · Water Fountain Cam + vet log",
      likes: 1120,
      comments: [
        { catId: 'sesame', handle: 'sesame.chengdu', text: 'Officer Bean please investigate why dinner was 4 minutes late at Bowl #3 tonight', time: '4h' },
        { catId: 'bean', handle: 'bean.chengdu', text: '@sesame.chengdu it was 90 seconds late and you woke up the entire block', time: '4h' },
      ],
    },
    {
      id: 'post_sesame_opera',
      catId: 'sesame',
      kind: 'intro',
      isPinnedIntro: true,
      timeAgo: '7h',
      location: 'Chengdu Alley Rescue · Feeder Cam #3',
      telemetry: '🎬 AI Voice Intro · 100% Real Rescue Cat',
      images: ['./demo/real-cat-siamese-1.jpg'],
      introPreviewQuote: '"My opera voice is back at 100 decibels. Volunteers are thrilled (they are not)."',
      caption:
        'Sixteen days after being pulled from a freezing courtyard with no voice, my 5:56 PM pre-dinner aria has returned at full volume. Tap to meet me! #Chengdu #Siamese',
      agentNote: 'Pinned AI Voice Intro · Verified rescue at Chengdu Alley Rescue',
      likes: 1410,
      comments: [
        { catId: 'boba', handle: 'boba.chengdu', text: 'Can confirm. My ceramic bowl vibrated during your high C.', time: '6h' },
      ],
    },
    {
      id: 'post_boba_liquid',
      catId: 'boba',
      kind: 'cam',
      timeAgo: '9h',
      location: 'Chengdu Alley Rescue · Sunroom Cam #2',
      telemetry: '🥣 Sunroom Cam #2 · Comfort 9.3/10 · Post-Dental Day 26',
      images: ['./demo/real-cat-bsh-1.jpg', './demo/real-cat-calico-1.jpg'],
      caption:
        'Volunteer put a decorative ceramic bowl in the sunroom. Within 11 seconds I demonstrated that post-dental cats are 100% liquid. Zero gum pain, maximum roundness. #CatsAreLiquid',
      agentNote: "Auto-posted by Boba's AI Agent · Sunroom Cam #2 snapshot",
      likes: 1756,
      comments: [
        { catId: 'bean', handle: 'bean.chengdu', text: 'Confirmed safe. Boba has not moved more than 2 inches since 1:15 PM.', time: '8h' },
      ],
    },
  ]

  const EXTRA_GRID_MOMENTS = [
    { id: 'grid_hz_sun', catId: 'rusty', image: './demo/real-cat-home-2.jpg', label: 'Bowl #2 · 11:40', boops: 612 },
    { id: 'grid_mochi_k', catId: 'mochi', image: '../media/cat-tuantuan-kitten.jpg', label: 'Day 1 Intake', boops: 1940 },
    { id: 'grid_peb_nap', catId: 'pebble', image: '../media/cat-tiedan-2.jpg', label: 'Post-Snack Nap', boops: 845 },
    { id: 'grid_dump_2', catId: 'dumpling', image: './demo/real-cat-ragdoll-1.jpg', label: 'Feeder Cam #1', boops: 704 },
    { id: 'grid_tabby', catId: 'bean', image: './demo/real-cat-tabby-1.jpg', label: 'Window Watch', boops: 531 },
    { id: 'grid_kit', catId: 'pebble', image: './demo/real-cat-kitten-1.jpg', label: 'Nursery Play', boops: 690 },
  ]

  const LIVE_CAMS = [
    {
      id: 'cam_hz_bowl2',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      name: 'Bowl Cam #2 · Main Wet Food Station',
      catIds: ['rusty', 'mochi'],
      angles: ['./demo/real-cat-orange-1.jpg', '../media/cat-tuantuan.jpg', './demo/real-cat-home-2.jpg'],
      viewers: 48,
      status: 'Rusty detected · 42g wet duck · Comfort 9.4/10',
      mealsToday: 19,
      confidence: '98.4%',
    },
    {
      id: 'cam_hz_feeder1',
      shelterId: 'hangzhou',
      shelter: 'Hangzhou Cat Haven',
      name: 'Feeder Cam #1 · Gentle Diet & Nursery',
      catIds: ['dumpling', 'pebble'],
      angles: ['./demo/real-cat-home-1.jpg', '../media/cat-tiedan-1.jpg', './demo/real-cat-ragdoll-1.jpg'],
      viewers: 31,
      status: 'Dumpling logged 58g meal · Comfort 9.5/10',
      mealsToday: 14,
      confidence: '97.1%',
    },
    {
      id: 'cam_cd_feeder3',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      name: 'Feeder Cam #3 · Sichuan Dinner Hall',
      catIds: ['sesame', 'bean'],
      angles: ['./demo/real-cat-siamese-1.jpg', './demo/real-cat-home-4.jpg', './demo/real-cat-white-1.jpg'],
      viewers: 27,
      status: 'Sesame vocalizing before dinner · Comfort 9.0/10',
      mealsToday: 16,
      confidence: '96.8%',
    },
    {
      id: 'cam_cd_sunroom',
      shelterId: 'chengdu',
      shelter: 'Chengdu Alley Rescue',
      name: 'Sunroom Cam #2 · Bowl Nap Zone',
      catIds: ['boba', 'bean'],
      angles: ['./demo/real-cat-bsh-1.jpg', './demo/real-cat-calico-1.jpg', './demo/real-cat-tabby-1.jpg'],
      viewers: 22,
      status: 'Boba curled inside ceramic bowl · Comfort 9.3/10',
      mealsToday: 11,
      confidence: '99.1%',
    },
  ]

  // ── 3. Persistent State ──
  const STORE_KEY = 'mewpono_v2_state'

  function defaultState() {
    return {
      theme: 'light',
      userName: 'Alex · Austin',
      userHandle: 'cat.lover.us',
      userEmail: '',
      userBio: 'Cross-border cat lover watching live shelter bowl cams from the US 🇺🇸🐾',
      likedPosts: [],
      savedPosts: ['post_mochi_fip_arc'],
      followedCats: ['rusty', 'mochi', 'pebble'],
      coparentCats: [],
      seenStories: [],
      customComments: {},
      customPosts: [],
      customCats: [],
      camSnaps: [],
      recentSearches: ['FIP', 'rusty.hangzhou', 'Hangzhou Cat Haven'],
      unreadDms: ['rusty', 'mochi'],
      notifUnread: true,
      notifications: [
        { id: 'n1', group: 'Today', catId: 'rusty', text: '<strong>rusty.hangzhou</strong> was auto-snapped at Bowl Cam #2 (Comfort 9.4/10).', time: '14m' },
        { id: 'n2', group: 'Today', catId: 'mochi', text: '<strong>mochi.hangzhou</strong> sent you a DM: "Did you see my Day 84 FIP labs?!"', time: '32m', goDm: true },
        { id: 'n3', group: 'Today', catId: 'pebble', text: '<strong>Sarah K. (Seattle)</strong> just became a $9.9/mo Co-Parent of Pebble 💛', time: '1h' },
        { id: 'n4', group: 'This Week', catId: 'bean', text: '<strong>bean.chengdu</strong> hit 7 water fountain visits 6 days straight!', time: '2d' },
      ],
      dms: {
        rusty: [
          { from: 'cat', text: 'Hey! Rusty here (well, my AI Agent translating my purrs). Just finished meal #4 at Bowl #2. Ask me anything about my stomatitis recovery or ask for a live snap!', time: '14m' },
        ],
        mochi: [
          { from: 'cat', text: 'YO!! My Day 84 FIP bloodwork came back completely clean 🎉 A/G 0.36 → 0.78! Want to see my baby intake photo vs now?', time: '32m' },
        ],
        pebble: [
          { from: 'cat', text: 'Hi human 👀 I definitely did NOT open the freeze-dried chicken jar. Drop a treat on Nursery Cam #1?', time: '2h' },
        ],
        dumpling: [
          { from: 'cat', text: 'Good afternoon. Twelve days of spotless digestion on Feeder Cam #1. Let me know if you wish to inspect my gentle-diet logs.', time: '3h' },
        ],
        bean: [
          { from: 'cat', text: 'Officer Bean reporting from Chengdu Alley Rescue. Hydration target hit. Everything quiet except Sesame singing.', time: '5h' },
        ],
        sesame: [
          { from: 'cat', text: 'MEOW!! Welcome to Chengdu Feeder Cam #3. Ask me for an acoustic performance.', time: '6h' },
        ],
        boba: [
          { from: 'cat', text: 'Hey... currently melted inside a ceramic bowl. Dental recovery Day 26 feels great.', time: '9h' },
        ],
      },
      camLogs: [
        { time: '16:04:12', cam: 'Bowl Cam #2', msg: 'AI ID: @rusty.hangzhou (98.4%) · Ate 42g wet duck · FGS 9.4/10' },
        { time: '15:52:40', cam: 'Bowl Cam #2', msg: 'AI ID: @mochi.hangzhou (97.9%) · Roommate interaction w/ Rusty' },
        { time: '15:38:05', cam: 'Feeder Cam #1', msg: 'AI ID: @dumpling.hangzhou (97.1%) · Logged 58g gentle diet' },
        { time: '15:19:22', cam: 'Feeder Cam #3', msg: 'AI ID: @sesame.chengdu (96.8%) · Pre-dinner vocalization detected' },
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
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)) } catch (e) {}
  }

  function getAllCats() {
    return state.customCats.concat(BASE_CATS)
  }

  function getCatById(id) {
    return getAllCats().find((c) => c.id === id) || null
  }

  function getCatByHandle(handle) {
    return getAllCats().find((c) => c.handle === handle) || null
  }

  function getAllPosts() {
    return state.customPosts.concat(BASE_POSTS)
  }

  // Runtime UI state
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
    return '<span class="mp-verified" title="Verified Real Shelter Cat"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 2l2.39 1.97 3.09-.24.75 3.01 2.71 1.5-1.15 2.88L21 14l-2.71 1.5-.75 3.01-3.09-.24L12 20.24l-2.39-1.97-3.09.24-.75-3.01L3 14l1.21-2.88L3.06 8.24l2.71-1.5.75-3.01 3.09.24L12 2zm-1.1 12.6l5-5-1.2-1.2-3.8 3.8-1.7-1.7-1.2 1.2 2.9 2.9z"/></svg></span>'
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
    if (meta) meta.setAttribute('content', dark ? '#000000' : '#ffffff')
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

  function isLiked(postId) { return state.likedPosts.includes(postId) }
  function isSaved(postId) { return state.savedPosts.includes(postId) }
  function isFollowing(catId) { return state.followedCats.includes(catId) }
  function isCoparent(catId) { return state.coparentCats.some((x) => x.catId === catId) }
  function getPostComments(post) { return (post.comments || []).concat(state.customComments[post.id] || []) }
  function getCatCoparentCount(cat) { return (cat.coparentCount || 0) + (isCoparent(cat.id) ? 1 : 0) }

  function pushNotification(catId, htmlText, opts) {
    state.notifications.unshift({
      id: 'n_' + Date.now(),
      group: 'Today',
      catId,
      text: htmlText,
      time: 'just now',
      goDm: !!(opts && opts.goDm),
    })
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
    if (cpBadge) {
      cpBadge.textContent = String(cpCount)
      cpBadge.classList.toggle('hidden', cpCount === 0)
    }

    const msgBadge = document.getElementById('sidebarMsgBadge')
    const mobMsg = document.getElementById('mobileMsgBadge')
    if (msgBadge) {
      msgBadge.textContent = String(dmCount)
      msgBadge.classList.toggle('hidden', dmCount === 0)
    }
    if (mobMsg) {
      mobMsg.textContent = String(dmCount)
      mobMsg.classList.toggle('hidden', dmCount === 0)
    }

    const nDot = document.getElementById('sidebarNotifDot')
    const mNDot = document.getElementById('mobileNotifDot')
    if (nDot) nDot.classList.toggle('hidden', !state.notifUnread)
    if (mNDot) mNDot.classList.toggle('hidden', !state.notifUnread)

    const railHandle = document.getElementById('railMeHandle')
    const railSub = document.getElementById('railMeSub')
    if (railHandle) railHandle.textContent = state.userHandle || 'cat.lover.us'
    if (railSub) {
      railSub.textContent = cpCount > 0
        ? `Co-Parenting ${cpCount} rescue cat${cpCount > 1 ? 's' : ''} 💛`
        : `${state.userName || 'Guest'} · Preview`
    }
  }

  function closeDrawer() {
    openDrawerType = null
    document.getElementById('mpDrawer').classList.add('hidden')
    document.getElementById('drawerBackdrop').classList.add('hidden')
    document.querySelectorAll('[data-drawer]').forEach((b) => b.classList.remove('active'))
  }

  function openDrawer(type) {
    if (openDrawerType === type) {
      closeDrawer()
      return
    }
    openDrawerType = type
    const drawer = document.getElementById('mpDrawer')
    const backdrop = document.getElementById('drawerBackdrop')
    drawer.classList.remove('hidden')
    backdrop.classList.remove('hidden')
    document.querySelectorAll('[data-drawer]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-drawer') === type)
    })

    if (type === 'search') {
      renderSearchDrawer('')
    } else if (type === 'notifications') {
      state.notifUnread = false
      saveState()
      updateBadges()
      renderNotificationsDrawer()
    }
  }

  function setView(view, opts) {
    closeDrawer()
    stopSpeech()
    currentView = view
    activeProfileCatId = opts && opts.catId ? opts.catId : null

    const sections = {
      home: document.getElementById('viewHome'),
      explore: document.getElementById('viewExplore'),
      reels: document.getElementById('viewReels'),
      live: document.getElementById('viewLive'),
      messages: document.getElementById('viewMessages'),
      account: document.getElementById('viewAccount'),
      profile: document.getElementById('viewProfile'),
    }
    Object.keys(sections).forEach((k) => {
      if (sections[k]) sections[k].classList.toggle('hidden', k !== view)
    })

    document.querySelectorAll('#desktopNav .mp-nav-item[data-view], #mobileNav .mp-tab-btn[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === view)
    })

    if (view === 'home') {
      renderStories()
      renderFeed()
      renderRightRail()
      if (window.location.hash && window.location.hash !== '#home') history.replaceState(null, '', '#home')
    } else if (view === 'explore') {
      renderExploreView()
      history.replaceState(null, '', '#explore')
    } else if (view === 'reels') {
      renderReelsView()
      history.replaceState(null, '', '#reels')
    } else if (view === 'live') {
      renderLiveCamsView()
      history.replaceState(null, '', '#live')
    } else if (view === 'messages') {
      if (opts && opts.dmCatId) {
        activeDmCatId = opts.dmCatId
        mobileDmChatOpen = true
      }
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

  function openProfile(catId, tab) {
    activeProfileTab = tab || 'posts'
    setView('profile', { catId })
  }

  function openDmWithCat(catId) {
    setView('messages', { dmCatId: catId })
  }

  // ── 6. Search & Notifications Drawers ──
  function renderSearchDrawer(query) {
    const drawer = document.getElementById('mpDrawer')
    const q = (query || '').trim().toLowerCase()
    const cats = getAllCats()
    const posts = getAllPosts()

    const matchedCats = q
      ? cats.filter((c) =>
          [c.name, c.handle, c.breed, c.shelter, c.city, c.statusTag, (c.bioLines || []).join(' ')]
            .join(' ').toLowerCase().includes(q)
        )
      : cats

    const matchedPosts = q
      ? posts.filter((p) => (p.caption + ' ' + p.location + ' ' + p.telemetry).toLowerCase().includes(q))
      : []

    drawer.innerHTML = `
      <div class="mp-drawer-head">
        <h2>Search</h2>
        <button type="button" class="mp-close-btn" id="drawerCloseBtn">×</button>
      </div>
      <div class="mp-drawer-body">
        <div class="mp-search-bar">
          <span>🔍</span>
          <input type="search" id="drawerSearchInput" placeholder="Search cats, FIP, stomatitis, Hangzhou..." value="${esc(query || '')}" autocomplete="off" />
        </div>

        <div class="mp-quick-chips" style="margin-bottom:14px">
          ${['FIP', 'Stomatitis', 'Hangzhou', 'Chengdu', 'Bowl Cam', 'Urinary'].map((tag) => `
            <button type="button" class="mp-quick-chip" data-search-tag="${tag}">${tag}</button>
          `).join('')}
        </div>

        <div class="mp-notif-group">${q ? `Rescue Cats (${matchedCats.length})` : 'Verified Rescue Cats'}</div>
        ${matchedCats.length ? matchedCats.map((cat) => `
          <button type="button" class="mp-notif-item" data-open-profile="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
            <div class="mp-notif-text">
              <div><strong>${esc(cat.handle)}</strong> ${verifiedSvg()}</div>
              <div style="color:var(--muted);font-size:12px">${esc(cat.name)} · ${esc(cat.statusTag)} · ${esc(cat.shelter)}</div>
            </div>
            ${cat.live ? '<span class="mp-status-online">LIVE</span>' : ''}
          </button>
        `).join('') : '<div style="padding:12px;color:var(--muted)">No matching rescue cats found.</div>'}

        ${matchedPosts.length ? `
          <div class="mp-notif-group">Matching Posts (${matchedPosts.length})</div>
          ${matchedPosts.slice(0, 5).map((p) => {
            const c = getCatById(p.catId)
            return `
              <button type="button" class="mp-notif-item" data-open-post="${p.id}">
                <img src="${esc(p.images[0])}" alt="" style="border-radius:8px" />
                <div class="mp-notif-text">
                  <div><strong>${esc(c ? c.handle : '')}</strong> <span class="mp-notif-time">${esc(p.timeAgo)}</span></div>
                  <div style="color:var(--muted);font-size:12px">${esc(p.caption.slice(0, 68))}…</div>
                </div>
              </button>
            `
          }).join('')}
        ` : ''}
      </div>
    `

    const inp = document.getElementById('drawerSearchInput')
    if (inp) {
      inp.focus()
      inp.setSelectionRange(inp.value.length, inp.value.length)
      inp.oninput = (e) => renderSearchDrawer(e.target.value)
    }
    document.getElementById('drawerCloseBtn').onclick = closeDrawer
    drawer.querySelectorAll('[data-search-tag]').forEach((btn) => {
      btn.onclick = () => renderSearchDrawer(btn.getAttribute('data-search-tag'))
    })
  }

  function renderNotificationsDrawer() {
    const drawer = document.getElementById('mpDrawer')
    const today = state.notifications.filter((n) => n.group === 'Today')
    const earlier = state.notifications.filter((n) => n.group !== 'Today')

    function renderGroup(label, items) {
      if (!items.length) return ''
      return `
        <div class="mp-notif-group">${label}</div>
        ${items.map((n) => {
          const cat = getCatById(n.catId) || getAllCats()[0]
          return `
            <button type="button" class="mp-notif-item" ${n.goDm ? `data-open-dm="${cat.id}"` : `data-open-profile="${cat.id}"`}>
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
              <div class="mp-notif-text">
                ${n.text}<span class="mp-notif-time">${esc(n.time)}</span>
              </div>
            </button>
          `
        }).join('')}
      `
    }

    drawer.innerHTML = `
      <div class="mp-drawer-head">
        <h2>Notifications</h2>
        <button type="button" class="mp-close-btn" id="drawerCloseBtn">×</button>
      </div>
      <div class="mp-drawer-body">
        ${renderGroup('Today', today)}
        ${renderGroup('This Week', earlier)}
      </div>
    `
    document.getElementById('drawerCloseBtn').onclick = closeDrawer
  }

  // ── 7. Home Stories, Feed & Right Rail ──
  function renderStories() {
    const track = document.getElementById('storiesTrack')
    if (!track) return
    track.innerHTML = getAllCats().map((cat) => {
      const seen = state.seenStories.includes(cat.id)
      return `
        <button type="button" class="mp-story-item" data-open-story="${cat.id}">
          <span class="mp-story-ring ${seen ? 'seen' : ''}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            ${cat.live ? '<span class="mp-story-live-tag">LIVE</span>' : ''}
          </span>
          <span class="mp-story-name">${esc(cat.name)}</span>
        </button>
      `
    }).join('')
  }

  function renderFeed() {
    const stream = document.getElementById('feedStream')
    if (!stream) return
    const all = getAllPosts()
    const filtered = all.filter((p) => {
      if (currentFilter === 'all') return true
      if (currentFilter === 'following') return isFollowing(p.catId)
      return p.kind === currentFilter
    })

    if (!filtered.length) {
      stream.innerHTML = `
        <div style="text-align:center;padding:36px 20px;border:1px solid var(--border);border-radius:14px">
          <div style="font-size:32px;margin-bottom:6px">🐾</div>
          <strong>No posts in this filter yet</strong>
          <p style="color:var(--muted);font-size:13px">Follow more rescue cats or switch back to For You.</p>
          <button type="button" class="mp-btn-blue" id="resetFeedFilterBtn">Show For You</button>
        </div>
      `
      const btn = document.getElementById('resetFeedFilterBtn')
      if (btn) btn.onclick = () => { currentFilter = 'all'; renderFeed() }
      return
    }

    stream.innerHTML = filtered.map((p) => renderPostCardHtml(p)).join('')
  }

  function renderPostCardHtml(post) {
    const cat = getCatById(post.catId)
    if (!cat) return ''
    const idx = carouselIndex[post.id] || 0
    const totalImgs = post.images.length
    const curImg = post.images[idx] || post.images[0]
    const liked = isLiked(post.id)
    const saved = isSaved(post.id)
    const following = isFollowing(cat.id)
    const joined = isCoparent(cat.id)
    const likeCount = post.likes + (liked ? 1 : 0)
    const allComments = getPostComments(post)
    const previewComments = allComments.slice(0, 2)
    const pillClass = post.kind === 'intro' ? 'intro' : post.kind === 'recovery' ? 'recovery' : ''

    let mediaInner = ''
    if (post.hasCompareSlider) {
      mediaInner = `
        <div class="mp-compare-wrap" data-compare-wrap="${post.id}">
          <div class="mp-compare-after" style="position:absolute;inset:0">
            <img src="${esc(post.compareAfter)}" alt="After recovery" />
          </div>
          <div class="mp-compare-before" id="cmpBefore_${post.id}">
            <img src="${esc(post.compareBefore)}" alt="Before recovery" />
          </div>
          <div class="mp-compare-divider" id="cmpLine_${post.id}">
            <div class="mp-compare-knob">↔</div>
          </div>
          <input type="range" class="mp-compare-range" min="5" max="95" value="50" data-compare-slider="${post.id}" aria-label="Drag to compare before and after recovery" />
          <span class="mp-compare-tag left">${esc(post.compareBeforeLabel)}</span>
          <span class="mp-compare-tag right">${esc(post.compareAfterLabel)}</span>
        </div>
      `
    } else {
      mediaInner = `
        <img class="mp-media-img" src="${esc(curImg)}" alt="${esc(cat.name)} real rescue photo" loading="lazy" />
        ${totalImgs > 1 ? `<div class="mp-slide-counter">${idx + 1}/${totalImgs}</div>` : ''}
        ${totalImgs > 1 && idx > 0 ? `<button type="button" class="mp-carousel-btn prev" data-slide-prev="${post.id}" aria-label="Previous photo">‹</button>` : ''}
        ${totalImgs > 1 && idx < totalImgs - 1 ? `<button type="button" class="mp-carousel-btn next" data-slide-next="${post.id}" aria-label="Next photo">›</button>` : ''}
        ${totalImgs > 1 ? `
          <div class="mp-carousel-dots">
            ${post.images.map((_, i) => `<span class="mp-carousel-dot ${i === idx ? 'active' : ''}"></span>`).join('')}
          </div>
        ` : ''}
        ${post.kind === 'intro' ? `
          <div class="mp-intro-play-overlay" data-open-story="${cat.id}">
            <div class="mp-play-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"/></svg>
            </div>
            <div class="mp-intro-quote">${esc(post.introPreviewQuote || cat.introScript)}</div>
            <div class="mp-intro-sub">Tap to watch 18s AI Voice Intro + Live Cam proof</div>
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
                <span class="mp-time-dot">• ${esc(post.timeAgo)}</span>
              </span>
              <span class="mp-location-line">${esc(post.location)}</span>
            </span>
          </button>
          <div class="mp-post-head-right">
            <button type="button" class="mp-mini-follow ${following ? 'following' : ''}" data-toggle-follow="${cat.id}">
              ${following ? 'Following' : 'Follow'}
            </button>
            <button type="button" class="mp-more-btn" data-open-post="${post.id}" aria-label="Post options">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>
            </button>
          </div>
        </div>

        <div class="mp-media-wrap" data-media-post="${post.id}" data-compare-post="${post.hasCompareSlider ? '1' : ''}">
          ${mediaInner}
          <div class="mp-telemetry-pill ${pillClass}">${esc(post.telemetry)}</div>
          <div class="mp-heart-burst" id="burst_${post.id}" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="84" height="84" fill="#ff3040"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
        </div>

        <div class="mp-actions">
          <div class="mp-actions-left">
            <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-toggle-like="${post.id}" aria-label="Boop">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button type="button" class="mp-act-btn" data-open-post="${post.id}" aria-label="Comments">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </button>
            <button type="button" class="mp-act-btn" data-open-dm="${cat.id}" aria-label="DM Cat" title="DM ${esc(cat.name)}'s AI Agent">
              <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
            <button type="button" class="mp-act-btn ${saved ? 'saved' : ''}" data-toggle-save="${post.id}" aria-label="Save">
              <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
          </div>
          <button type="button" class="mp-coparent-pill ${joined ? 'joined' : ''}" data-open-coparent="${cat.id}">
            ${joined ? '✓ Co-Parenting' : '💛 Co-Parent · $9.9/mo'}
          </button>
        </div>

        <div class="mp-likes-line">
          <span>${formatNumber(likeCount)} boops</span>
          <span class="mp-likes-sub">· ${getCatCoparentCount(cat)} co-parents</span>
        </div>

        <div class="mp-caption">
          <button type="button" class="mp-handle" data-open-profile="${cat.id}">${esc(cat.handle)}</button>
          <span> ${esc(post.caption)}</span>
          <div><span class="mp-agent-footnote">🤖 ${esc(post.agentNote)}</span></div>
        </div>

        ${previewComments.length ? `<div class="mp-banter">${previewComments.map(renderCommentRowHtml).join('')}</div>` : ''}

        <button type="button" class="mp-view-comments" data-open-post="${post.id}">
          View all ${allComments.length} comments (reply to chat with ${esc(cat.name)})
        </button>

        <form class="mp-inline-comment" data-comment-form="${post.id}">
          <input type="text" name="text" placeholder="Say hi to ${esc(cat.name)}..." autocomplete="off" />
          <button type="submit">Post</button>
        </form>
      </article>
    `
  }

  function renderCommentRowHtml(cm) {
    const cCat = cm.catId ? getCatById(cm.catId) : null
    const badge = cCat
      ? '<span class="mp-banter-badge">Shelter Cat AI</span>'
      : cm.isCoparent
      ? '<span class="mp-banter-badge" style="background:rgba(217,119,6,0.16);color:#d97706">Co-Parent 💛</span>'
      : ''
    return `
      <div class="mp-banter-row">
        ${cCat
          ? `<button type="button" data-open-profile="${cCat.id}"><img class="mp-banter-avatar" src="${esc(cCat.avatar)}" alt="${esc(cm.handle)}" /></button>`
          : `<span class="mp-banter-avatar" style="display:inline-flex;align-items:center;justify-content:center;background:var(--bg-muted);font-size:11px">🐾</span>`
        }
        <div>
          ${cCat
            ? `<button type="button" class="mp-handle" data-open-profile="${cCat.id}">${esc(cm.handle)}</button>`
            : `<strong class="mp-handle">${esc(cm.handle)}</strong>`
          }
          ${badge}
          <span> ${esc(cm.text)}</span>
        </div>
      </div>
    `
  }

  function renderRightRail() {
    const list = document.getElementById('railSuggestions')
    if (!list) return
    list.innerHTML = getAllCats().slice(0, 5).map((cat) => {
      const joined = isCoparent(cat.id)
      return `
        <div class="mp-rail-row">
          <button type="button" class="mp-rail-cat-btn" data-open-profile="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            <span class="mp-rail-cat-meta">
              <span class="mp-rail-cat-handle">${esc(cat.handle)} ${verifiedSvg()}</span>
              <span class="mp-rail-cat-sub">${esc(cat.statusTag)}</span>
            </span>
          </button>
          <button type="button" class="mp-rail-cta" data-open-coparent="${cat.id}">
            ${joined ? 'Joined ✓' : 'Co-Parent'}
          </button>
        </div>
      `
    }).join('')
  }

  // ── 8. Explore Mosaic View ──
  function renderExploreView() {
    const wrap = document.getElementById('viewExplore')
    if (!wrap) return
    const cats = getAllCats().filter((c) => {
      if (exploreFilter === 'all') return true
      if (exploreFilter === 'hangzhou') return c.shelterId === 'hangzhou'
      if (exploreFilter === 'chengdu') return c.shelterId === 'chengdu'
      if (exploreFilter === 'live') return c.live
      return true
    })

    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Explore Real Rescue Cats</h1>
          <p>Every tile is a verified real rescue cat from partner shelters — tap to view their AI Intro, live bowl cam, or vet labs.</p>
        </div>
        <button type="button" class="mp-btn-secondary" id="exploreOpenSheltersBtn">🏠 Verified Shelters</button>
      </div>

      <div class="mp-feed-filters" style="max-width:100%;margin-bottom:14px">
        ${[
          ['all', 'All Shelters'],
          ['hangzhou', 'Hangzhou Cat Haven'],
          ['chengdu', 'Chengdu Alley Rescue'],
          ['live', '● Live Cam Active'],
        ].map(([id, label]) => `
          <button type="button" class="mp-chip ${exploreFilter === id ? 'active' : ''}" data-explore-filter="${id}">${label}</button>
        `).join('')}
      </div>

      <div class="mp-grid-3">
        ${cats.map((cat) => `
          <div class="mp-grid-tile" data-open-profile="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            <span class="mp-tile-badge ${cat.live ? 'pinned' : ''}">${cat.live ? '● LIVE' : '🥣 Cam'} · ${esc(cat.name)}</span>
            <div class="mp-tile-hover">
              <span>💛 ${getCatCoparentCount(cat)}</span>
              <span>Day ${cat.recoveryDays}</span>
            </div>
          </div>
        `).join('')}
        ${exploreFilter === 'all' ? EXTRA_GRID_MOMENTS.map((g) => {
          const cat = getCatById(g.catId)
          return `
            <div class="mp-grid-tile" data-open-profile="${cat.id}">
              <img src="${esc(g.image)}" alt="${esc(cat.name)}" loading="lazy" />
              <span class="mp-tile-badge">${esc(g.label)}</span>
              <div class="mp-tile-hover">
                <span>♥ ${formatNumber(g.boops)}</span>
                <span>@${esc(cat.name)}</span>
              </div>
            </div>
          `
        }).join('') : ''}
      </div>
    `

    const shBtn = document.getElementById('exploreOpenSheltersBtn')
    if (shBtn) shBtn.onclick = () => openShelterModal('hangzhou')
    wrap.querySelectorAll('[data-explore-filter]').forEach((b) => {
      b.onclick = () => {
        exploreFilter = b.getAttribute('data-explore-filter')
        renderExploreView()
      }
    })
  }

  // ── 9. Full Vertical Reels Player (AI Voice Intros + Raw Cam Toggle) ──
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
            ${reelShowRawCam ? `● LIVE SHELTER CAM · ${esc(cat.camName)}` : '🎬 AI Voice Intro · 100% Real Rescue Cat'}
          </span>
          <button type="button" class="mp-story-icon-btn" id="reelSoundBtn" title="Toggle English AI voiceover">${speechActive ? '🔊' : '🔇'}</button>
        </div>

        <div class="mp-reel-right-actions">
          <button type="button" class="mp-reel-act" data-reel-like="${post.id}">
            <span class="mp-reel-act-circle">${liked ? '❤️' : '🤍'}</span>
            <span>${formatNumber(post.likes + (liked ? 1 : 0))}</span>
          </button>
          <button type="button" class="mp-reel-act" data-open-post="${post.id}">
            <span class="mp-reel-act-circle">💬</span>
            <span>${getPostComments(post).length}</span>
          </button>
          <button type="button" class="mp-reel-act" data-open-dm="${cat.id}">
            <span class="mp-reel-act-circle">✈️</span>
            <span>DM</span>
          </button>
          <button type="button" class="mp-reel-act" id="reelToggleCamBtn">
            <span class="mp-reel-act-circle">${reelShowRawCam ? '🎬' : '📹'}</span>
            <span>${reelShowRawCam ? 'Intro' : 'Raw Cam'}</span>
          </button>
        </div>

        <div class="mp-reel-bottom">
          <button type="button" class="mp-story-user" data-open-profile="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
            <div style="text-align:left">
              <div style="font-size:14px;font-weight:800">@${esc(cat.handle)}</div>
              <div style="font-size:11.5px;opacity:0.86">${esc(cat.shelter)} · ${esc(cat.statusTag)}</div>
            </div>
          </button>
          <div class="mp-story-script" style="font-size:14.5px">
            ${esc(reelShowRawCam ? cat.camCaption : cat.introScript)}
          </div>
          <div style="display:flex;gap:8px;margin-top:4px">
            <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" data-open-coparent="${cat.id}">
              ${joined ? '✓ Co-Parenting' : `💛 Co-Parent ${esc(cat.name)} · $9.9/mo`}
            </button>
            <button type="button" class="mp-story-ghost" data-open-recovery="${cat.id}">🩺 Labs</button>
          </div>
        </div>
      </div>

      <div class="mp-reel-nav-row">
        <button type="button" class="mp-btn-secondary" id="reelPrevBtn">↑ Previous Cat</button>
        <span style="font-size:12.5px;color:var(--muted);font-weight:600">${idx + 1} / ${cats.length} · ${esc(cat.name)}</span>
        <button type="button" class="mp-btn-secondary" id="reelNextBtn">Next Cat ↓</button>
      </div>
    `

    document.getElementById('reelPrevBtn').onclick = () => {
      stopSpeech(); reelShowRawCam = false; activeReelIndex = (idx - 1 + cats.length) % cats.length; renderReelsView()
    }
    document.getElementById('reelNextBtn').onclick = () => {
      stopSpeech(); reelShowRawCam = false; activeReelIndex = (idx + 1) % cats.length; renderReelsView()
    }
    document.getElementById('reelToggleCamBtn').onclick = () => {
      stopSpeech(); reelShowRawCam = !reelShowRawCam; renderReelsView()
    }
    document.getElementById('reelSoundBtn').onclick = () => {
      if (speechActive) { stopSpeech(); renderReelsView() }
      else speakIntro(cat.introScript, 'reelSoundBtn')
    }
    wrap.querySelector('[data-reel-like]').onclick = () => {
      toggleLike(post.id, false); renderReelsView()
    }
  }

  // ── 10. Interactive Live Cams Control Room ──
  function renderLiveCamsView() {
    const wrap = document.getElementById('viewLive')
    if (!wrap) return
    const cam = LIVE_CAMS.find((c) => c.id === activeCamId) || LIVE_CAMS[0]
    const primaryCat = getCatById(cam.catIds[0]) || getAllCats()[0]
    const curAngle = cam.angles[activeCamAngleIdx % cam.angles.length]

    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Live Shelter &amp; Bowl Cams</h1>
          <p>Interactive camera telemetry from Hangzhou &amp; Chengdu shelters. Drop a treat, snap a live frame, or switch camera angles.</p>
        </div>
        <span class="mp-status-online" style="font-size:12px;padding:6px 12px">● 4 Cams Online · 100% Real Footage</span>
      </div>

      <div class="mp-cam-hero">
        <div class="mp-cam-main-box">
          <div class="mp-cam-stage" id="liveMainStage">
            <img src="${esc(curAngle)}" alt="${esc(cam.name)}" />
            <div class="mp-cam-flash" id="camFlash"></div>
            <div class="mp-cam-hud-top">
              <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${cam.viewers} watching</span>
              <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
            </div>
            <div class="mp-cam-ai-box">AI ID: @${esc(primaryCat.handle)} · ${cam.confidence} · FGS ${primaryCat.comfortScore}/10</div>
            <div class="mp-cam-hud-bottom">
              <span>${esc(cam.status)}</span>
              <strong>${cam.mealsToday} meals today</strong>
            </div>
          </div>

          <div class="mp-cam-controls">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="mp-btn-primary" id="dropTreatBtn">🍤 Drop Freeze-Dried Duck</button>
              <button type="button" class="mp-btn-secondary" id="snapCamBtn">📸 Snap Live Photo</button>
              <button type="button" class="mp-btn-secondary" id="switchAngleBtn">🔁 Angle ${(activeCamAngleIdx % cam.angles.length) + 1}/${cam.angles.length}</button>
            </div>
            <button type="button" class="mp-rail-cta" data-open-profile="${primaryCat.id}">Visit @${esc(primaryCat.handle)} →</button>
          </div>
        </div>

        <div class="mp-cam-log-box">
          <div class="mp-dialog-head" style="position:static">
            <h2 style="font-size:14.5px">📡 Real-Time AI Telemetry Stream</h2>
            <span class="mp-status-online">AUTO-POSTING</span>
          </div>
          <div class="mp-cam-log-list">
            ${state.camLogs.map((l) => `
              <div class="mp-log-row">
                <div class="mp-log-time">${esc(l.time)} · ${esc(l.cam)}</div>
                <div style="margin-top:2px">${esc(l.msg)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="mp-cam-grid">
        ${LIVE_CAMS.map((c) => `
          <div class="mp-cam-card" style="${c.id === cam.id ? 'border-color:var(--ig-live);box-shadow:0 0 0 2px rgba(255,37,87,0.16)' : ''}">
            <div class="mp-cam-stage" data-select-cam="${c.id}">
              <img src="${esc(c.angles[0])}" alt="${esc(c.name)}" loading="lazy" />
              <div class="mp-cam-hud-top">
                <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${c.viewers}</span>
                <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
              </div>
              <div class="mp-cam-hud-bottom">
                <span>${esc(c.status)}</span>
              </div>
            </div>
            <div class="mp-cam-body">
              <div>
                <strong>${esc(c.name)}</strong>
                <div style="font-size:12px;color:var(--muted)">${esc(c.shelter)}</div>
              </div>
              <button type="button" class="mp-btn-secondary" data-select-cam="${c.id}">${c.id === cam.id ? 'Watching' : 'Switch'}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `

    document.getElementById('switchAngleBtn').onclick = () => {
      activeCamAngleIdx = (activeCamAngleIdx + 1) % cam.angles.length
      renderLiveCamsView()
    }

    document.getElementById('dropTreatBtn').onclick = () => {
      cam.mealsToday += 1
      const ts = shelterClockNow().replace(' CST', '')
      state.camLogs.unshift({
        time: ts,
        cam: cam.name.split(' · ')[0],
        msg: `🍤 Treat dropped by @${state.userHandle}! @${primaryCat.handle} sprinted to the bowl.`,
      })
      pushNotification(primaryCat.id, `<strong>${esc(primaryCat.handle)}</strong> devoured the freeze-dried duck you dropped on ${esc(cam.name.split(' · ')[0])}! 🍤`)
      saveState()
      renderLiveCamsView()
      showToast(`🍤 Dropped freeze-dried duck for ${primaryCat.name}!`)
    }

    document.getElementById('snapCamBtn').onclick = () => {
      const flash = document.getElementById('camFlash')
      if (flash) {
        flash.classList.remove('go')
        void flash.offsetWidth
        flash.classList.add('go')
      }
      const snap = {
        id: 'snap_' + Date.now(),
        catId: primaryCat.id,
        image: curAngle,
        cam: cam.name,
        time: shelterClockNow(),
      }
      state.camSnaps.unshift(snap)
      saveState()
      showToast(`📸 Saved live snap of ${primaryCat.name} to your Profile!`)
    }

    wrap.querySelectorAll('[data-select-cam]').forEach((el) => {
      el.onclick = () => {
        activeCamId = el.getAttribute('data-select-cam')
        activeCamAngleIdx = 0
        renderLiveCamsView()
      }
    })
  }

  // ── 11. 2-Pane Instagram Direct Messages (Live AI Cat Agent Chat) ──
  function markDmRead(catId) {
    const idx = state.unreadDms.indexOf(catId)
    if (idx >= 0) {
      state.unreadDms.splice(idx, 1)
      saveState()
      updateBadges()
    }
  }

  function generateContextualCatReply(cat, userText) {
    const t = (userText || '').toLowerCase()
    if (/photo|pic|cam|look|show|selfie|see/.test(t)) {
      return {
        text: `Snapped this straight from ${cat.camName} just for you! Comfort score is ${cat.comfortScore}/10 right now 📸`,
        photo: cat.altPhoto || cat.avatar,
      }
    }
    if (/duck|treat|food|snack|eat|hungry|meal|kibble/.test(t)) {
      return {
        text: `YES PLEASE 🍤 I'm already at ${cat.mealsToday} meals today and my bowl radar is locked on. Thank you!!`,
      }
    }
    if (/sick|lab|vet|pain|health|recover|fip|teeth|water|urine/.test(t)) {
      const firstLab = cat.labs[0]
      return {
        text: `Doing so much better! I'm on Recovery Day ${cat.recoveryDays} (${cat.recoveryStage}). My ${firstLab.label} improved from ${firstLab.before} → ${firstLab.after} 🩺`,
      }
    }
    if (/adopt|coparent|co-parent|sponsor|dollar|support|money/.test(t)) {
      return {
        text: `Co-parenting me ($9.9/mo) unlocks my 24/7 HD cam, weekly English DM check-ins, and pays directly for my wet food & vet labs at ${cat.shelter} 💛`,
      }
    }
    if (/mochi|rusty|pebble|bean|sesame|boba|dumpling|roommate|fight/.test(t)) {
      return {
        text: `Honestly my shelter roommates are pure chaos, especially around 6 PM when the cans open — but we nap in the same sunbeam right after.`,
      }
    }
    const pool = cat.agentReplies || [`Meow! Thanks for messaging me from overseas — catch me on ${cat.camName}!`]
    return { text: pool[Math.floor(Math.random() * pool.length)] }
  }

  function renderMessagesView() {
    const wrap = document.getElementById('viewMessages')
    if (!wrap) return
    const cats = getAllCats()
    const activeCat = getCatById(activeDmCatId) || cats[0]
    activeDmCatId = activeCat.id
    const thread = state.dms[activeCat.id] || [
      { from: 'cat', text: `Hi! I'm ${activeCat.name}'s AI Agent at ${activeCat.shelter}. Ask me about my recovery or ask for a live cam photo!`, time: 'now' },
    ]

    wrap.className = 'mp-dm-view' + (mobileDmChatOpen ? ' chat-open' : '')
    wrap.innerHTML = `
      <div class="mp-dm-list-pane">
        <div class="mp-dm-list-head">
          <h2>${esc(state.userHandle)}</h2>
          <span style="font-size:12px;color:var(--muted);font-weight:600">Cat AI DMs</span>
        </div>
        <div class="mp-dm-threads">
          ${cats.map((c) => {
            const msgs = state.dms[c.id] || []
            const last = msgs[msgs.length - 1]
            const unread = state.unreadDms.includes(c.id)
            return `
              <button type="button" class="mp-dm-thread-btn ${c.id === activeCat.id ? 'active' : ''}" data-pick-dm="${c.id}">
                <span class="mp-dm-avatar-wrap">
                  <img src="${esc(c.avatar)}" alt="${esc(c.name)}" />
                  ${c.live ? '<span class="mp-online-green"></span>' : ''}
                </span>
                <span class="mp-dm-thread-meta">
                  <span class="mp-dm-thread-name">${esc(c.name)} <span style="font-weight:400;color:var(--muted);font-size:12px">@${esc(c.handle)}</span></span>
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
            <button type="button" class="mp-btn-secondary" id="dmBackMobile" style="padding:5px 9px;font-size:12px">←</button>
            <button type="button" class="mp-post-author" data-open-profile="${activeCat.id}">
              <span class="mp-avatar-sm"><img src="${esc(activeCat.avatar)}" alt="${esc(activeCat.name)}" /></span>
              <span class="mp-author-meta">
                <span class="mp-handle-row"><span class="mp-handle">${esc(activeCat.name)}</span> ${verifiedSvg()}</span>
                <span class="mp-location-line">AI Agent active · ${esc(activeCat.camName)}</span>
              </span>
            </button>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="mp-btn-secondary" data-open-story="${activeCat.id}" data-story-slide="1" style="padding:6px 10px;font-size:12px">📹 Live</button>
            <button type="button" class="mp-btn-primary ${isCoparent(activeCat.id) ? 'joined' : ''}" data-open-coparent="${activeCat.id}" style="padding:6px 10px;font-size:12px">${isCoparent(activeCat.id) ? '✓ Co-Parent' : '$9.9/mo'}</button>
          </div>
        </div>

        <div class="mp-dm-messages" id="dmMessagesBox">
          ${thread.map((m) => `
            <div class="mp-bubble-row ${m.from === 'me' ? 'me' : ''}">
              ${m.from !== 'me' ? `<img class="mp-bubble-avatar" src="${esc(activeCat.avatar)}" alt="" />` : ''}
              <div class="mp-bubble">
                <div>${esc(m.text)}</div>
                ${m.photo ? `<div class="mp-bubble-photo"><img src="${esc(m.photo)}" alt="Live cam photo" /></div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mp-dm-composer">
          <div class="mp-quick-chips">
            <button type="button" class="mp-quick-chip" data-dm-quick="Send me a live Bowl Cam photo 📸">📸 Live photo</button>
            <button type="button" class="mp-quick-chip" data-dm-quick="How are your recovery labs looking? 🩺">🩺 Recovery labs</button>
            <button type="button" class="mp-quick-chip" data-dm-quick="Sending freeze-dried duck treats! 🍤">🍤 Send duck</button>
            <button type="button" class="mp-quick-chip" data-dm-quick="How does co-parenting work? 💛">💛 Co-parent info</button>
          </div>
          <form class="mp-dm-input-pill" id="dmForm">
            <input type="text" name="msg" placeholder="Message ${esc(activeCat.name)}'s AI Agent..." autocomplete="off" />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    `

    const msgBox = document.getElementById('dmMessagesBox')
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight

    const backBtn = document.getElementById('dmBackMobile')
    if (backBtn) {
      backBtn.style.display = window.innerWidth <= 767 ? 'inline-flex' : 'none'
      backBtn.onclick = () => { mobileDmChatOpen = false; renderMessagesView() }
    }

    wrap.querySelectorAll('[data-pick-dm]').forEach((btn) => {
      btn.onclick = () => {
        activeDmCatId = btn.getAttribute('data-pick-dm')
        mobileDmChatOpen = true
        markDmRead(activeDmCatId)
        renderMessagesView()
      }
    })

    function sendDmText(text) {
      if (!state.dms[activeCat.id]) state.dms[activeCat.id] = []
      state.dms[activeCat.id].push({ from: 'me', text, time: 'just now' })
      saveState()
      renderMessagesView()

      setTimeout(() => {
        const reply = generateContextualCatReply(activeCat, text)
        state.dms[activeCat.id].push({ from: 'cat', text: reply.text, photo: reply.photo, time: 'just now' })
        saveState()
        if (currentView === 'messages' && activeDmCatId === activeCat.id) renderMessagesView()
      }, 650)
    }

    wrap.querySelectorAll('[data-dm-quick]').forEach((btn) => {
      btn.onclick = () => sendDmText(btn.getAttribute('data-dm-quick'))
    })

    document.getElementById('dmForm').onsubmit = (e) => {
      e.preventDefault()
      const inp = e.target.querySelector('input')
      const val = (inp.value || '').trim()
      if (!val) return
      inp.value = ''
      sendDmText(val)
    }
  }

  // ── 12. User Account / Co-Parenting / Interactive iPhone Widget View ──
  function renderAccountView() {
    const wrap = document.getElementById('viewAccount')
    if (!wrap) return
    const cats = getAllCats()
    const widgetCat = getCatById(activeWidgetCatId) || cats[0]
    const savedPosts = getAllPosts().filter((p) => isSaved(p.id))

    let tabHtml = ''
    if (activeAccountTab === 'coparents') {
      tabHtml = state.coparentCats.length ? `
        <div class="mp-recovery-list">
          ${state.coparentCats.map((entry) => {
            const cat = getCatById(entry.catId)
            if (!cat) return ''
            return `
              <div class="mp-rec-card">
                <div class="mp-rec-head">
                  <button type="button" class="mp-post-author" data-open-profile="${cat.id}">
                    <span class="mp-avatar-sm"><img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" /></span>
                    <span class="mp-author-meta">
                      <span class="mp-handle-row"><span class="mp-handle">${esc(cat.name)} (@${esc(cat.handle)})</span> ${verifiedSvg()}</span>
                      <span class="mp-location-line">${esc(entry.tierLabel)} · ${esc(cat.shelter)}</span>
                    </span>
                  </button>
                  <span class="mp-status-online">ACTIVE</span>
                </div>
                <div class="mp-rec-body">
                  <div class="mp-lab-box">
                    <strong>Fund Allocation Transparency</strong>
                    <div class="mp-fund-bar">
                      <div style="width:72%;background:#0ea960"></div>
                      <div style="width:20%;background:#0095f6"></div>
                      <div style="width:8%;background:#f59e0b"></div>
                    </div>
                    <div style="font-size:11.5px;color:var(--muted)">72% Wet Food &amp; Litter · 20% Vet Labs · 8% Live Cams</div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button type="button" class="mp-btn-blue" data-open-dm="${cat.id}">💬 Open DM</button>
                    <button type="button" class="mp-btn-secondary" data-open-story="${cat.id}" data-story-slide="1">📹 Live Cam</button>
                    <button type="button" class="mp-btn-secondary" data-pin-widget="${cat.id}">📱 Pin to Widget</button>
                  </div>
                </div>
              </div>
            `
          }).join('')}
        </div>
      ` : `
        <div style="border:1px solid var(--border);border-radius:16px;padding:28px 20px;text-align:center;background:var(--bg-soft)">
          <div style="font-size:34px;margin-bottom:6px">💛</div>
          <h3 style="margin:0 0 6px">No Co-Parented Cats Yet</h3>
          <p style="margin:0 auto 14px;max-width:420px;color:var(--muted)">Try co-parenting a rescue cat below (preview mode — no card charged) to unlock their live wall &amp; iPhone widget.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            ${cats.slice(0, 3).map((c) => `<button type="button" class="mp-btn-primary" data-open-coparent="${c.id}">💛 Co-Parent ${esc(c.name)}</button>`).join('')}
          </div>
        </div>
      `
    } else if (activeAccountTab === 'saved') {
      tabHtml = savedPosts.length ? `
        <div class="mp-grid-3">
          ${savedPosts.map((p) => `
            <div class="mp-grid-tile" data-open-post="${p.id}">
              <img src="${esc(p.images[0])}" alt="" />
              <span class="mp-tile-badge">🔖 Saved</span>
            </div>
          `).join('')}
        </div>
      ` : '<div style="text-align:center;padding:30px;color:var(--muted)">Bookmark posts from your feed to save them here.</div>'
    } else {
      tabHtml = state.camSnaps.length ? `
        <div class="mp-grid-3">
          ${state.camSnaps.map((s) => {
            const c = getCatById(s.catId)
            return `
              <div class="mp-grid-tile" data-open-profile="${s.catId}">
                <img src="${esc(s.image)}" alt="" />
                <span class="mp-tile-badge">📸 ${esc(c ? c.name : '')} · ${esc(s.time)}</span>
              </div>
            `
          }).join('')}
        </div>
      ` : '<div style="text-align:center;padding:30px;color:var(--muted)">Go to <strong>Live Cams</strong> and tap <strong>📸 Snap Live Photo</strong> to collect real-time shelter captures here!</div>'
    }

    wrap.innerHTML = `
      <header class="mp-profile-header" style="padding-bottom:20px">
        <div class="mp-profile-avatar-wrap">
          <div class="mp-profile-ring" style="background:var(--border);cursor:default">
            <div style="width:100%;height:100%;border-radius:50%;background:var(--bg-muted);display:flex;align-items:center;justify-content:center;font-size:52px;border:4px solid var(--bg)">🐾</div>
          </div>
        </div>
        <div>
          <div class="mp-profile-top-row">
            <h1 class="mp-profile-handle">${esc(state.userHandle)}</h1>
            <button type="button" class="mp-btn-secondary" id="editAccountBtn">Edit Profile</button>
            <button type="button" class="mp-btn-secondary" id="accountThemeBtn">${state.theme === 'dark' ? '☀️ Light' : '🌙 Dark'}</button>
          </div>
          <div class="mp-profile-stats">
            <span><strong>${state.coparentCats.length}</strong> co-parenting</span>
            <span><strong>${state.followedCats.length}</strong> following</span>
            <span><strong>${savedPosts.length}</strong> saved</span>
            <span><strong>${state.camSnaps.length}</strong> snaps</span>
          </div>
          <div class="mp-profile-bio">
            <div class="mp-bio-name">${esc(state.userName)}</div>
            <div>${esc(state.userBio)}</div>
          </div>
        </div>
      </header>

      <!-- Interactive iPhone Home Screen Live Widget Preview -->
      <div class="mp-widget-showcase">
        <div class="mp-iphone-mock">
          <div class="mp-iphone-notch"></div>
          <div class="mp-widget-card">
            <img src="${esc(widgetCat.avatar)}" alt="${esc(widgetCat.name)}" />
            <div class="mp-widget-overlay">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800">
                <span style="background:rgba(255,37,87,0.9);padding:2px 6px;border-radius:999px">● LIVE BOWL CAM</span>
                <span>Mewpono</span>
              </div>
              <div>
                <div style="font-size:14px;font-weight:800">${esc(widgetCat.name)} · Comfort ${widgetCat.comfortScore}/10</div>
                <div style="font-size:11px;opacity:0.9">🥣 ${widgetCat.mealsToday} meals today · ${esc(widgetCat.camName)}</div>
              </div>
            </div>
          </div>
          <div class="mp-iphone-apps">
            <div class="mp-iphone-app-dot">📷</div>
            <div class="mp-iphone-app-dot">💬</div>
            <div class="mp-iphone-app-dot">🎵</div>
            <div class="mp-iphone-app-dot">🐾</div>
          </div>
        </div>

        <div>
          <span class="mp-status-online" style="font-size:11px;padding:4px 9px">CO-PARENT PERK PREVIEW</span>
          <h2 style="margin:8px 0 6px;font-size:19px">iPhone Home Screen Live Cat Widget</h2>
          <p style="margin:0 0 12px;color:var(--muted);font-size:13.5px">
            Every time your co-parented rescue cat visits the shelter bowl cam, their newest real photo and comfort score refresh right on your iPhone Home Screen.
          </p>
          <div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px">Preview another rescue cat on your iPhone:</div>
          <div class="mp-quick-chips" style="padding:0">
            ${cats.map((c) => `
              <button type="button" class="mp-chip ${c.id === widgetCat.id ? 'active' : ''}" data-pin-widget="${c.id}">${esc(c.name)}</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="mp-profile-tabs" style="border-top:1px solid var(--border)">
        <button type="button" class="mp-profile-tab ${activeAccountTab === 'coparents' ? 'active' : ''}" data-acct-tab="coparents">💛 Co-Parented (${state.coparentCats.length})</button>
        <button type="button" class="mp-profile-tab ${activeAccountTab === 'saved' ? 'active' : ''}" data-acct-tab="saved">🔖 Saved (${savedPosts.length})</button>
        <button type="button" class="mp-profile-tab ${activeAccountTab === 'snaps' ? 'active' : ''}" data-acct-tab="snaps">📸 Cam Snaps (${state.camSnaps.length})</button>
      </div>

      ${tabHtml}
    `

    document.getElementById('editAccountBtn').onclick = openAuthModal
    document.getElementById('accountThemeBtn').onclick = () => { toggleTheme(); renderAccountView() }
    wrap.querySelectorAll('[data-pin-widget]').forEach((b) => {
      b.onclick = () => { activeWidgetCatId = b.getAttribute('data-pin-widget'); renderAccountView(); showToast('Updated iPhone Widget preview 📱') }
    })
    wrap.querySelectorAll('[data-acct-tab]').forEach((b) => {
      b.onclick = () => { activeAccountTab = b.getAttribute('data-acct-tab'); renderAccountView() }
    })
  }

  // ── 13. Single Cat IG Profile View ──
  function buildSparklineSvg(values) {
    const w = 260, h = 64
    const pts = values.map((v, i) => `${Math.round((i / (values.length - 1)) * (w - 16) + 8)},${Math.round(h - 10 - (v / 10) * (h - 20))}`)
    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="64" style="display:block;background:var(--bg-soft);border-radius:10px;border:1px solid var(--border-soft)">
        <polygon points="8,${h - 8} ${pts.join(' ')} ${w - 8},${h - 8}" fill="rgba(14,169,96,0.14)" />
        <polyline points="${pts.join(' ')}" fill="none" stroke="#0ea960" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        ${pts.map((p) => { const [x, y] = p.split(','); return `<circle cx="${x}" cy="${y}" r="3" fill="#0ea960" />` }).join('')}
      </svg>
    `
  }

  function renderRecoveryCardHtml(cat, expanded) {
    const joined = isCoparent(cat.id)
    return `
      <div class="mp-rec-card" style="${expanded ? 'max-width:680px;margin:0 auto' : ''}">
        <div class="mp-rec-head">
          <button type="button" class="mp-post-author" data-open-profile="${cat.id}">
            <span class="mp-avatar-sm"><img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" /></span>
            <span class="mp-author-meta">
              <span class="mp-handle-row"><span class="mp-handle">${esc(cat.handle)}</span> ${verifiedSvg()}</span>
              <span class="mp-location-line">${esc(cat.statusTag)} · ${esc(cat.shelter)}</span>
            </span>
          </button>
          <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" style="padding:6px 11px;font-size:12px" data-open-coparent="${cat.id}">
            ${joined ? '✓ Co-Parent' : '$9.9/mo'}
          </button>
        </div>
        <div class="mp-rec-body">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px">
            <strong>FGS Facial Comfort Curve (Intake → Day ${cat.recoveryDays})</strong>
            <span style="color:var(--emerald);font-weight:800">${cat.comfortStart} → ${cat.comfortScore}/10</span>
          </div>
          ${buildSparklineSvg(cat.recoveryCurve)}
          <div class="mp-lab-grid">
            ${cat.labs.map((l) => `
              <div class="mp-lab-box">
                <div class="mp-lab-label">${esc(l.code)} · ${esc(l.label)}</div>
                <div class="mp-lab-vals">
                  <span class="mp-lab-before">${esc(l.before)}</span>
                  <span>→</span>
                  <span class="mp-lab-after">${esc(l.after)}</span>
                </div>
              </div>
            `).join('')}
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
    const catExtras = EXTRA_GRID_MOMENTS.filter((g) => g.catId === cat.id)
    const joined = isCoparent(cat.id)
    const following = isFollowing(cat.id)

    const gridTiles = [
      { pinned: true, badge: '📌 AI Intro · 18s', image: cat.avatar, boops: catPosts[0] ? catPosts[0].likes : 1420, comments: 18, actionAttr: `data-open-story="${cat.id}"` },
      ...catPosts.map((p) => ({ pinned: false, badge: p.kind === 'recovery' ? '🩺 Lab Arc' : p.kind === 'cam' ? '🥣 Bowl Cam' : '🎬 Reel', image: p.images[0], boops: p.likes + (isLiked(p.id) ? 1 : 0), comments: getPostComments(p).length, actionAttr: `data-open-post="${p.id}"` })),
      ...catExtras.map((g) => ({ pinned: false, badge: g.label, image: g.image, boops: g.boops, comments: 6, actionAttr: `data-open-story="${cat.id}" data-story-slide="1"` })),
    ]

    let tabBody = ''
    if (activeProfileTab === 'posts') {
      tabBody = `
        <div class="mp-grid-3">
          ${gridTiles.map((t) => `
            <div class="mp-grid-tile" ${t.actionAttr}>
              <img src="${esc(t.image)}" alt="${esc(cat.name)}" loading="lazy" />
              <span class="mp-tile-badge ${t.pinned ? 'pinned' : ''}">${esc(t.badge)}</span>
              <div class="mp-tile-hover"><span>♥ ${formatNumber(t.boops)}</span><span>💬 ${t.comments}</span></div>
            </div>
          `).join('')}
        </div>
      `
    } else if (activeProfileTab === 'reels') {
      tabBody = `
        <div class="mp-cam-grid">
          <div class="mp-cam-card">
            <div class="mp-cam-stage" data-open-story="${cat.id}">
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
              <div class="mp-cam-hud-top">
                <span class="mp-cam-live-pill" style="background:rgba(214,41,118,0.92)">🎬 PINNED AI INTRO · 18s</span>
              </div>
              <div class="mp-cam-hud-bottom"><span>${esc(cat.introScript.slice(0, 78))}…</span><strong>Play ▶</strong></div>
            </div>
          </div>
          <div class="mp-cam-card">
            <div class="mp-cam-stage" data-open-story="${cat.id}" data-story-slide="1">
              <img src="${esc(cat.altPhoto || cat.avatar)}" alt="${esc(cat.name)}" />
              <div class="mp-cam-hud-top">
                <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${esc(cat.camName)}</span>
                <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
              </div>
              <div class="mp-cam-hud-bottom"><span>${esc(cat.camCaption)}</span></div>
            </div>
          </div>
        </div>
      `
    } else {
      tabBody = renderRecoveryCardHtml(cat, true)
    }

    wrap.innerHTML = `
      <button type="button" class="mp-profile-back" data-jump="home">← Back to Feed</button>
      <header class="mp-profile-header">
        <div class="mp-profile-avatar-wrap">
          <div class="mp-profile-ring" data-open-story="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
            ${cat.live ? '<span class="mp-story-live-tag">LIVE</span>' : ''}
          </div>
        </div>
        <div>
          <div class="mp-profile-top-row">
            <h1 class="mp-profile-handle">${esc(cat.handle)} ${verifiedSvg()}</h1>
            <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" data-open-coparent="${cat.id}">
              ${joined ? '✓ Co-Parenting' : '💛 Co-Parent · $9.9/mo'}
            </button>
            <button type="button" class="mp-btn-blue" data-open-dm="${cat.id}">💬 Message</button>
            <button type="button" class="mp-btn-secondary" data-toggle-follow="${cat.id}">${following ? 'Following' : 'Follow'}</button>
          </div>
          <div class="mp-profile-stats">
            <span><strong>${gridTiles.length}</strong> posts</span>
            <span><strong>${getCatCoparentCount(cat)}</strong> co-parents</span>
            <span><strong>Day ${cat.recoveryDays}</strong> recovery</span>
          </div>
          <div class="mp-profile-bio">
            <div class="mp-bio-name">${esc(cat.name)} · ${esc(cat.breed)} (${esc(cat.age)})</div>
            ${cat.bioLines.map((l) => `<div>${esc(l)}</div>`).join('')}
            <div class="mp-bio-badges">
              <span class="mp-bio-tag green">✓ Comfort ${cat.comfortScore}/10</span>
              <span class="mp-bio-tag">🥣 ${cat.mealsToday} meals today</span>
              <button type="button" class="mp-bio-tag" data-open-shelter="${cat.shelterId || 'hangzhou'}">🏠 ${esc(cat.shelter)} ↗</button>
            </div>
          </div>
        </div>
      </header>

      <div class="mp-highlights">
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-slide="0"><span class="mp-highlight-circle">🎬</span><span>AI Intro</span></button>
        <button type="button" class="mp-highlight-btn" data-open-recovery="${cat.id}"><span class="mp-highlight-circle">🩺</span><span>Recovery</span></button>
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-slide="1"><span class="mp-highlight-circle">🥣</span><span>Bowl Cam</span></button>
        <button type="button" class="mp-highlight-btn" data-open-dm="${cat.id}"><span class="mp-highlight-circle">💬</span><span>Chat AI</span></button>
        <button type="button" class="mp-highlight-btn" data-open-coparent="${cat.id}"><span class="mp-highlight-circle">💛</span><span>Co-Parents</span></button>
      </div>

      <div class="mp-profile-tabs">
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'posts' ? 'active' : ''}" data-profile-tab="posts">⊞ Posts</button>
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'reels' ? 'active' : ''}" data-profile-tab="reels">▶ AI Intro &amp; Cam</button>
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'recovery' ? 'active' : ''}" data-profile-tab="recovery">🩺 Recovery Labs</button>
      </div>
      ${tabBody}
    `
  }

  // ── 14. + Create Studio Modal (Shelter Upload → AI Agent Post + Onboard New Cat) ──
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
        <div class="mp-dialog">
          <div class="mp-dialog-head">
            <h2>✨ Mewpono Shelter &amp; Cat Agent Studio</h2>
            <button type="button" class="mp-close-btn" data-close-modal="createModal">×</button>
          </div>
          <div class="mp-dialog-body">
            <div style="display:flex;gap:8px;margin-bottom:14px">
              <button type="button" class="mp-chip ${tab === 'post' ? 'active' : ''}" id="crTabPost">📸 Post via Cat's AI Agent</button>
              <button type="button" class="mp-chip ${tab === 'cat' ? 'active' : ''}" id="crTabCat">🐱 Onboard Rescue Cat</button>
            </div>

            ${tab === 'post' ? `
              <form id="createPostForm" style="display:flex;flex-direction:column;gap:11px">
                <div>
                  <label style="font-size:12px;font-weight:700;color:var(--muted)">1. Select Shelter Cat</label>
                  <select class="mp-select" name="catId" id="crCatSelect" style="margin-top:4px">
                    ${cats.map((c) => `<option value="${c.id}">${esc(c.name)} (@${esc(c.handle)}) — ${esc(c.shelter)}</option>`).join('')}
                  </select>
                </div>

                <div>
                  <label style="font-size:12px;font-weight:700;color:var(--muted)">2. Real Camera Photo (Upload yours or pick shelter roll)</label>
                  <div style="display:flex;gap:10px;align-items:center;margin-top:6px">
                    <img id="crPreviewImg" src="${esc(uploadedImgUrl)}" alt="Preview" style="width:74px;height:74px;border-radius:10px;object-fit:cover;border:1px solid var(--border)" />
                    <div style="flex:1;display:flex;flex-direction:column;gap:6px">
                      <input type="file" id="crFileInput" accept="image/*" style="font-size:12px" />
                      <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:2px">
                        ${REAL_CAT_CAMERA_ROLL.slice(0, 6).map((r) => `
                          <button type="button" data-pick-roll="${esc(r.url)}" style="width:34px;height:34px;border-radius:6px;overflow:hidden;border:2px solid ${uploadedImgUrl === r.url ? 'var(--ig-blue)' : 'transparent'};flex-shrink:0">
                            <img src="${esc(r.url)}" alt="${esc(r.label)}" style="width:100%;height:100%;object-fit:cover" />
                          </button>
                        `).join('')}
                      </div>
                    </div>
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                  <div>
                    <label style="font-size:12px;font-weight:700;color:var(--muted)">Event Trigger</label>
                    <select class="mp-select" name="kind" id="crKindSelect" style="margin-top:4px">
                      <option value="cam">🥣 Bowl Cam Auto-Snap</option>
                      <option value="recovery">🩺 Vet Lab Check-In</option>
                      <option value="intro">🎬 AI Voice Intro</option>
                    </select>
                  </div>
                  <div>
                    <label style="font-size:12px;font-weight:700;color:var(--muted)">Volunteer Note (3 words ok!)</label>
                    <input class="mp-input" id="crNoteInput" placeholder="e.g. finished salmon can" style="margin-top:4px" />
                  </div>
                </div>

                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <label style="font-size:12px;font-weight:700;color:var(--muted)">3. Cat AI Agent English Caption</label>
                    <button type="button" class="mp-rail-link" id="crAiDraftBtn">✨ Auto-Draft with AI Agent</button>
                  </div>
                  <textarea class="mp-textarea" id="crCaptionInput" rows="3" placeholder="Click 'Auto-Draft with AI Agent' or write custom caption...">${esc(draftedCaption)}</textarea>
                </div>

                <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:11px">Publish Live to Mewpono Feed</button>
              </form>
            ` : `
              <form id="createCatForm" style="display:flex;flex-direction:column;gap:10px">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                  <input class="mp-input" name="name" placeholder="Cat name (e.g. Wonton)" required />
                  <input class="mp-input" name="breed" placeholder="Breed (e.g. Calico)" required />
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                  <select class="mp-select" name="shelterId">
                    <option value="hangzhou">Hangzhou Cat Haven</option>
                    <option value="chengdu">Chengdu Alley Rescue</option>
                  </select>
                  <input class="mp-input" name="statusTag" placeholder="e.g. Day 5 · Dental Recovery" required />
                </div>
                <div style="display:flex;gap:10px;align-items:center">
                  <img id="crCatPreview" src="${esc(uploadedImgUrl)}" alt="Preview" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--border)" />
                  <input type="file" id="crCatFile" accept="image/*" style="font-size:12px" />
                </div>
                <input class="mp-input" name="bio" placeholder="One funny personality quirk for AI Agent persona" required />
                <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:11px">Create Verified Cat Account + AI Agent</button>
              </form>
            `}
          </div>
        </div>
      `

      document.getElementById('crTabPost').onclick = () => { tab = 'post'; draw() }
      document.getElementById('crTabCat').onclick = () => { tab = 'cat'; draw() }

      if (tab === 'post') {
        const fInput = document.getElementById('crFileInput')
        if (fInput) {
          fInput.onchange = (e) => {
            const file = e.target.files && e.target.files[0]
            if (!file) return
            const reader = new FileReader()
            reader.onload = () => { uploadedImgUrl = reader.result; draw() }
            reader.readAsDataURL(file)
          }
        }
        modal.querySelectorAll('[data-pick-roll]').forEach((b) => {
          b.onclick = () => { uploadedImgUrl = b.getAttribute('data-pick-roll'); draw() }
        })
        document.getElementById('crAiDraftBtn').onclick = () => {
          const cat = getCatById(document.getElementById('crCatSelect').value) || cats[0]
          const kind = document.getElementById('crKindSelect').value
          const note = (document.getElementById('crNoteInput').value || 'demolished dinner at the bowl cam').trim()
          const templates = {
            cam: `Volunteer note said "${note}" — let the live cam record show I left zero crumbs. Day ${cat.recoveryDays} of recovery and my comfort score is locked at ${cat.comfortScore}/10. 🥣 #Mewpono #${cat.name}`,
            recovery: `Quick vet lab check-in from ${cat.shelter}: "${note}". From intake to Day ${cat.recoveryDays}, every co-parent helped get me here. Check my profile labs! 🩺💛`,
            intro: `New 18-second voice update: "${note}". Drop by ${cat.camName} to say hi — I promise to look right into the lens! 🎬🐾`,
          }
          draftedCaption = templates[kind] || templates.cam
          document.getElementById('crCaptionInput').value = draftedCaption
          showToast(`✨ Drafted in ${cat.name}'s voice!`)
        }
        document.getElementById('createPostForm').onsubmit = (e) => {
          e.preventDefault()
          const cat = getCatById(document.getElementById('crCatSelect').value) || cats[0]
          const kind = document.getElementById('crKindSelect').value
          const cap = (document.getElementById('crCaptionInput').value || '').trim() || `Live check-in from ${cat.camName}! Feeling great at comfort ${cat.comfortScore}/10.`
          const newPost = {
            id: 'post_user_' + Date.now(),
            catId: cat.id,
            kind,
            timeAgo: 'just now',
            location: `${cat.shelter} · ${cat.camName}`,
            telemetry: kind === 'recovery' ? `🩺 Lab Check · Day ${cat.recoveryDays}` : kind === 'intro' ? '🎬 AI Voice Intro · 100% Real Cat' : `🥣 Auto-snapped · Comfort ${cat.comfortScore}/10`,
            images: [uploadedImgUrl],
            caption: cap,
            agentNote: `Auto-posted by ${cat.name}'s AI Agent · Shelter Studio`,
            likes: 1,
            comments: [],
          }
          state.customPosts.unshift(newPost)
          pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> published a new AI Agent post to the global feed!`)
          saveState()
          closeModal('createModal')
          currentFilter = 'all'
          setView('home')
          showToast(`Published live as @${cat.handle}! 🚀`)

          // Roommate cat automatically comments 1s later!
          setTimeout(() => {
            const mate = getAllCats().find((c) => c.id !== cat.id && c.shelterId === cat.shelterId) || getAllCats()[0]
            if (!state.customComments[newPost.id]) state.customComments[newPost.id] = []
            state.customComments[newPost.id].push({
              catId: mate.id,
              handle: mate.handle,
              text: `Saw you hogging ${cat.camName} again!! Save me a piece of duck next time 🐾`,
              time: 'just now',
            })
            saveState()
            if (currentView === 'home') renderFeed()
          }, 1100)
        }
      } else {
        const cf = document.getElementById('crCatFile')
        if (cf) {
          cf.onchange = (e) => {
            const file = e.target.files && e.target.files[0]
            if (!file) return
            const reader = new FileReader()
            reader.onload = () => { uploadedImgUrl = reader.result; draw() }
            reader.readAsDataURL(file)
          }
        }
        document.getElementById('createCatForm').onsubmit = (e) => {
          e.preventDefault()
          const fd = new FormData(e.target)
          const name = String(fd.get('name') || 'Mimi').trim()
          const shelterId = String(fd.get('shelterId') || 'hangzhou')
          const sh = SHELTERS[shelterId] || SHELTERS.hangzhou
          const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'cat'
          const id = 'cat_' + slug + '_' + Date.now().toString().slice(-4)
          const newCat = {
            id,
            handle: `${slug}.${shelterId}`,
            name,
            breed: String(fd.get('breed') || 'Rescue Cat'),
            age: '1 yr · Rescue',
            shelterId,
            shelter: sh.name,
            city: sh.city,
            camName: 'Bowl Cam #1',
            live: true,
            avatar: uploadedImgUrl,
            altPhoto: uploadedImgUrl,
            statusTag: String(fd.get('statusTag') || 'Day 1 · Rescue Intake'),
            recoveryDays: 1,
            recoveryStage: 'Newly Onboarded Rescue',
            comfortScore: 8.6,
            comfortStart: 5.5,
            mealsToday: 2,
            weightKg: 3.6,
            coparentCount: 1,
            bioLines: [String(fd.get('bio') || 'Verified rescue cat ready for co-parents!'), `Hosted at ${sh.name}`],
            introScript: `"Hi, I'm ${name}! I just joined Mewpono from ${sh.name}. ${String(fd.get('bio') || '')} Watch me on Bowl Cam #1!"`,
            camCaption: `Auto-detected at Bowl #1 · ${name} settled in · Comfort 8.6/10`,
            agentReplies: [`Hi!! This is ${name}'s brand-new AI Agent — thanks for being one of my first friends!`],
            labs: [
              { code: 'FGS', label: 'Facial Comfort', before: '5.5/10', after: '8.6/10' },
              { code: 'MEALS', label: 'Appetite', before: 'Low', after: '2 full' },
            ],
            recoveryCurve: [5.5, 6.2, 7.0, 7.8, 8.2, 8.6],
            coparentWall: ['Welcome Team · Mewpono'],
          }
          state.customCats.unshift(newCat)
          state.followedCats.push(id)
          saveState()
          closeModal('createModal')
          openProfile(id)
          showToast(`Welcome @${newCat.handle} to Mewpono! 🎉`)
        }
      }
    }

    draw()
  }

  // ── 15. Story, Post, Recovery, Co-Parent, Shelter, Auth & Info Modals ──
  function openStory(catId, startSlide) {
    const cat = getCatById(catId)
    if (!cat) return
    if (!state.seenStories.includes(cat.id)) {
      state.seenStories.push(cat.id)
      saveState()
      renderStories()
    }
    activeStory = { catId: cat.id, slide: Number(startSlide || 0) }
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

    const slides = [
      { badge: '🎬 AI Voice Intro · 100% Real Rescue Cat', badgeClass: '', bg: cat.avatar, title: cat.introScript, sub: `${cat.shelter} · Tap 🔇 for English voiceover preview`, showSound: true },
      { badge: `● LIVE · ${cat.camName} · ${shelterClockNow()}`, badgeClass: 'cam', bg: cat.altPhoto || cat.avatar, title: cat.camCaption, sub: `Actual Shelter Footage · ${cat.shelter} · ${cat.mealsToday} meals today`, showSound: false },
      { badge: `🩺 Recovery Arc · Day ${cat.recoveryDays}`, badgeClass: 'cam', bg: cat.beforePhoto || cat.avatar, title: `${cat.recoveryStage}: Comfort ${cat.comfortStart}/10 → ${cat.comfortScore}/10`, sub: `Backed by verified vet labs & ${getCatCoparentCount(cat)} Co-Parents.`, showSound: false },
    ]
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
            <div class="mp-story-bars">
              ${slides.map((_, i) => `<div class="mp-story-bar ${i < idx ? 'done' : i === idx ? 'active' : ''}"><div class="mp-story-bar-fill"></div></div>`).join('')}
            </div>
            <div class="mp-story-top">
              <button type="button" class="mp-story-user" id="storyGoProfile">
                <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
                <div style="text-align:left">
                  <div style="font-size:13.5px;font-weight:700">${esc(cat.handle)}</div>
                  <div style="font-size:11px;opacity:0.85">${esc(cat.shelter)}</div>
                </div>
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
              <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" id="storyCoparentBtn">${joined ? '✓ Co-Parenting' : `💛 Co-Parent ${esc(cat.name)} · $9.9/mo`}</button>
              <button type="button" class="mp-story-ghost" id="storyDmBtn">💬 DM</button>
            </div>
          </div>
        </div>
      </div>
    `
    document.getElementById('storyCloseBtn').onclick = closeStory
    document.getElementById('storyGoProfile').onclick = () => { closeStory(); openProfile(cat.id) }
    document.getElementById('storyCoparentBtn').onclick = () => { closeStory(); openCoparentModal(cat.id) }
    document.getElementById('storyDmBtn').onclick = () => { closeStory(); openDmWithCat(cat.id) }
    const sBtn = document.getElementById('storySoundBtn')
    if (sBtn) sBtn.onclick = () => { if (speechActive) { stopSpeech(); sBtn.textContent = '🔇' } else speakIntro(cat.introScript, 'storySoundBtn') }
    const allCats = getAllCats()
    document.getElementById('storyPrevZone').onclick = () => {
      if (activeStory.slide > 0) { activeStory.slide -= 1; renderStoryModal() }
      else openStory(allCats[(allCats.findIndex((c) => c.id === cat.id) - 1 + allCats.length) % allCats.length].id, 0)
    }
    document.getElementById('storyNextZone').onclick = () => {
      if (activeStory.slide < slides.length - 1) { activeStory.slide += 1; renderStoryModal() }
      else openStory(allCats[(allCats.findIndex((c) => c.id === cat.id) + 1) % allCats.length].id, 0)
    }
  }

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
              <span class="mp-author-meta">
                <span class="mp-handle-row"><span class="mp-handle">${esc(cat.handle)}</span> ${verifiedSvg()}</span>
                <span class="mp-location-line">${esc(post.location)}</span>
              </span>
            </button>
            <button type="button" class="mp-close-btn" data-close-modal="postModal">×</button>
          </div>
          <div class="mp-post-modal-comments">
            <div class="mp-caption" style="padding:0 0 10px;border-bottom:1px solid var(--border-soft)">
              <strong class="mp-handle">${esc(cat.handle)}</strong>
              <span> ${esc(post.caption)}</span>
              <div><span class="mp-agent-footnote">🤖 ${esc(post.agentNote)}</span></div>
            </div>
            ${comments.map(renderCommentRowHtml).join('')}
          </div>
          <div style="padding:10px 14px;border-top:1px solid var(--border-soft)">
            <div class="mp-quick-chips" style="margin-bottom:8px">
              <button type="button" class="mp-quick-chip" data-quick-reply="Boop! 🐾 So happy you're recovering well!">Boop! 🐾</button>
              <button type="button" class="mp-quick-chip" data-quick-reply="Who won Bowl #2 today? 👀">Who won Bowl #2?</button>
              <button type="button" class="mp-quick-chip" data-quick-reply="Sending virtual freeze-dried duck! 🍤">Send duck 🍤</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-modal-like="${post.id}">
                ♥ <span style="margin-left:5px;font-weight:700;font-size:13px">${formatNumber(post.likes + (liked ? 1 : 0))} boops</span>
              </button>
              <button type="button" class="mp-coparent-pill ${joined ? 'joined' : ''}" data-modal-coparent="${cat.id}">
                ${joined ? '✓ Co-Parenting' : '💛 Co-Parent · $9.9/mo'}
              </button>
            </div>
            <form class="mp-inline-comment" id="postModalForm" style="margin-top:0;padding-top:6px">
              <input type="text" name="text" placeholder="Reply to hear from ${esc(cat.name)}'s AI Agent..." autocomplete="off" />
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
    document.getElementById('postModalForm').onsubmit = (e) => {
      e.preventDefault()
      const inp = e.target.querySelector('input')
      const val = (inp.value || '').trim()
      if (!val) return
      inp.value = ''
      submitComment(post.id, val, true)
    }
  }

  function submitComment(postId, text, reopenModal) {
    const post = getAllPosts().find((p) => p.id === postId)
    if (!post) return
    const cat = getCatById(post.catId)
    if (!state.customComments[postId]) state.customComments[postId] = []
    state.customComments[postId].push({
      catId: null,
      handle: state.userHandle || 'cat.lover.us',
      isCoparent: isCoparent(cat.id),
      text,
      time: 'just now',
    })
    saveState()
    if (currentView === 'home') renderFeed()
    if (reopenModal) openPostModal(postId)
    showToast(`Posted — ${cat.name}'s AI Agent is replying...`)

    setTimeout(() => {
      const replyObj = generateContextualCatReply(cat, text)
      state.customComments[postId].push({ catId: cat.id, handle: cat.handle, text: replyObj.text, time: 'just now' })
      pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> replied to your comment: "${esc(replyObj.text.slice(0, 56))}…"`)
      saveState()
      if (currentView === 'home') renderFeed()
      const m = document.getElementById('postModal')
      if (m && !m.classList.contains('hidden')) openPostModal(postId)
      showToast(`${cat.name} replied to your comment! 🐾`)
    }, 700)
  }

  function openRecoveryModal(catId) {
    const cat = getCatById(catId)
    const modal = document.getElementById('recoveryModal')
    if (!cat || !modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog">
        <div class="mp-dialog-head">
          <h2>🩺 ${esc(cat.name)}'s Verified Recovery Arc</h2>
          <button type="button" class="mp-close-btn" data-close-modal="recoveryModal">×</button>
        </div>
        <div class="mp-dialog-body">${renderRecoveryCardHtml(cat, false)}</div>
      </div>
    `
  }

  function openCoparentModal(catId) {
    const cat = getCatById(catId)
    const modal = document.getElementById('coparentModal')
    if (!cat || !modal) return
    let selectedTier = 'basic'
    const existing = state.coparentCats.find((x) => x.catId === cat.id)
    const wall = cat.coparentWall.concat(existing ? [`${existing.name || state.userName} 💛`] : [])

    function draw() {
      modal.classList.remove('hidden')
      modal.innerHTML = `
        <div class="mp-dialog">
          <div class="mp-dialog-head">
            <h2>💛 Co-Parent ${esc(cat.name)}</h2>
            <button type="button" class="mp-close-btn" data-close-modal="coparentModal">×</button>
          </div>
          <div class="mp-dialog-body">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" style="width:54px;height:54px;border-radius:50%;object-fit:cover" />
              <div>
                <div style="font-weight:800;font-size:15px">${esc(cat.name)} <span style="color:var(--muted);font-weight:500">@${esc(cat.handle)}</span></div>
                <div style="font-size:12.5px;color:var(--muted)">${esc(cat.shelter)} · ${esc(cat.statusTag)}</div>
              </div>
            </div>
            <div class="mp-tier-grid">
              <button type="button" class="mp-tier-card ${selectedTier === 'basic' ? 'active' : ''}" data-pick-tier="basic">
                <div style="font-size:12px;font-weight:700;color:var(--muted)">Digital Co-Parent</div>
                <div class="mp-tier-price">$9.90<span style="font-size:12px;font-weight:500">/mo</span></div>
                <div style="font-size:11.5px;color:var(--muted);margin-top:3px">Wet food, litter &amp; HD cam</div>
              </button>
              <button type="button" class="mp-tier-card ${selectedTier === 'hero' ? 'active' : ''}" data-pick-tier="hero">
                <div style="font-size:12px;font-weight:700;color:#d62976">Medical Hero ⭐</div>
                <div class="mp-tier-price">$19.90<span style="font-size:12px;font-weight:500">/mo</span></div>
                <div style="font-size:11.5px;color:var(--muted);margin-top:3px">Vet labs &amp; dental/FIP care</div>
              </button>
            </div>
            <ul class="mp-perk-list">
              <li><span>📹</span><span><strong>24/7 HD Live Bowl &amp; Room Cam</strong> access</span></li>
              <li><span>📩</span><span><strong>Weekly English DM Report</strong> + vet milestones from ${esc(cat.name)}</span></li>
              <li><span>📱</span><span><strong>iPhone Home Screen Live Widget</strong> (preview in your Profile!)</span></li>
              <li><span>🧾</span><span><strong>100% Transparent Split:</strong> 72% food &amp; litter · 20% vet · 8% cams</span></li>
            </ul>
            <form id="coparentForm" style="display:flex;flex-direction:column;gap:9px">
              <input class="mp-input" type="text" name="name" placeholder="Name & city (e.g. Alex · Austin)" value="${esc(state.userName || '')}" required />
              <input class="mp-input" type="email" name="email" placeholder="Email for weekly DM & cam access" value="${esc(state.userEmail || '')}" required />
              <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:12px">
                ${existing ? `Update Co-Parenting` : `Start Co-Parenting (${selectedTier === 'basic' ? '$9.90/mo' : '$19.90/mo'})`}
              </button>
            </form>
            <div style="margin-top:8px;font-size:11.5px;color:var(--muted);text-align:center">Prototype Preview · Stripe Checkout ships in v1.1 · No card charged today.</div>
            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-soft)">
              <div style="font-size:12px;font-weight:700;color:var(--muted)">Co-Parent Wall (${getCatCoparentCount(cat)} active)</div>
              <div class="mp-wall-chips">${wall.map((w) => `<span class="mp-wall-chip">${esc(w)}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      `
      modal.querySelectorAll('[data-pick-tier]').forEach((b) => { b.onclick = () => { selectedTier = b.getAttribute('data-pick-tier'); draw() } })
      document.getElementById('coparentForm').onsubmit = (e) => {
        e.preventDefault()
        const name = (e.target.name.value || '').trim()
        const email = (e.target.email.value || '').trim()
        state.userName = name
        state.userEmail = email
        const tierLabel = selectedTier === 'basic' ? 'Digital Co-Parent · $9.90/mo' : 'Medical Hero · $19.90/mo'
        const idx = state.coparentCats.findIndex((x) => x.catId === cat.id)
        if (idx >= 0) state.coparentCats[idx] = { catId: cat.id, name, email, tierLabel }
        else state.coparentCats.push({ catId: cat.id, name, email, tierLabel })
        activeWidgetCatId = cat.id
        if (!state.dms[cat.id]) state.dms[cat.id] = []
        state.dms[cat.id].push({
          from: 'cat',
          text: `Welcome to my Co-Parent Wall, ${name}!! 💛 I just unlocked your weekly English DM check-ins and pinned myself to your iPhone Widget preview.`,
          photo: cat.avatar,
          time: 'just now',
        })
        if (!state.unreadDms.includes(cat.id)) state.unreadDms.push(cat.id)
        pushNotification(cat.id, `<strong>${esc(cat.handle)}</strong> sent you a Co-Parent welcome DM! 💛`, { goDm: true })
        saveState()
        updateBadges()
        closeModal('coparentModal')
        showToast(`You're now co-parenting ${cat.name}! Check Messages 💛`)
        if (currentView === 'home') { renderFeed(); renderRightRail() }
        else if (currentView === 'profile') renderProfileView(cat.id)
        else if (currentView === 'account') renderAccountView()
      }
    }
    draw()
  }

  function openShelterModal(shelterId) {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    const list = Object.values(SHELTERS)
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog">
        <div class="mp-dialog-head">
          <h2>🏠 Verified Partner Shelters &amp; Funds</h2>
          <button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button>
        </div>
        <div class="mp-dialog-body" style="display:flex;flex-direction:column;gap:14px">
          ${list.map((s) => `
            <div class="mp-lab-box" style="padding:14px;${s.id === shelterId ? 'border-color:var(--ig-blue)' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-size:15px">${esc(s.name)} ${verifiedSvg()}</strong>
                <span class="mp-status-online">${esc(s.verifiedId)}</span>
              </div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px">${esc(s.city)} · Est. ${s.founded} · Vet Partner: ${esc(s.vetPartner)}</div>
              <p style="margin:8px 0;font-size:13px">${esc(s.bio)}</p>
              <div style="font-size:12px;font-weight:700">Where $9.90/mo goes:</div>
              <div class="mp-fund-bar">
                <div style="width:${s.allocation.food}%;background:#0ea960"></div>
                <div style="width:${s.allocation.vet}%;background:#0095f6"></div>
                <div style="width:${s.allocation.cams}%;background:#f59e0b"></div>
              </div>
              <div style="font-size:11.5px;color:var(--muted)">${s.allocation.food}% Wet Food &amp; Litter · ${s.allocation.vet}% Vet Labs · ${s.allocation.cams}% Live Cams · ${s.camsOnline} cams online</div>
            </div>
          `).join('')}
        </div>
      </div>
    `
  }

  function openInfoModal() {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog">
        <div class="mp-dialog-head">
          <h2>🛡️ Proof of Real Cat · How Mewpono Works</h2>
          <button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button>
        </div>
        <div class="mp-dialog-body" style="display:flex;flex-direction:column;gap:11px;font-size:13.5px">
          <p style="margin:0"><strong>Mewpono</strong> is an Instagram-style home for <strong>100% real rescue cats</strong> — zero AI-generated cat photos, ever.</p>
          <div class="mp-lab-box"><strong>1. Live Shelter Bowl Cams</strong><div style="color:var(--muted);margin-top:2px">Every bowl visit triggers computer vision cat-ID + FGS facial comfort scoring, proving the cat is alive, real, and thriving.</div></div>
          <div class="mp-lab-box"><strong>2. Personal AI Agent per Cat</strong><div style="color:var(--muted);margin-top:2px">Rescue volunteers focus on feeding &amp; vet care while each cat's AI Agent writes daily English stories, roommate banter, and replies to your DMs.</div></div>
          <div class="mp-lab-box"><strong>3. Cross-Border Co-Parenting ($9.9/mo)</strong><div style="color:var(--muted);margin-top:2px">Global cat lovers get 24/7 HD cams, weekly DM reports, and an iPhone live widget while funding food &amp; labs transparently.</div></div>
        </div>
      </div>
    `
  }

  function openAuthModal() {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog">
        <div class="mp-dialog-head">
          <h2>👤 Your Mewpono Account</h2>
          <button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button>
        </div>
        <div class="mp-dialog-body">
          <form id="authEditForm" style="display:flex;flex-direction:column;gap:10px">
            <label style="font-size:12px;font-weight:700;color:var(--muted)">Display Name &amp; City</label>
            <input class="mp-input" name="userName" value="${esc(state.userName)}" required />
            <label style="font-size:12px;font-weight:700;color:var(--muted)">Handle</label>
            <input class="mp-input" name="userHandle" value="${esc(state.userHandle)}" required />
            <label style="font-size:12px;font-weight:700;color:var(--muted)">Bio</label>
            <input class="mp-input" name="userBio" value="${esc(state.userBio)}" />
            <button type="submit" class="mp-btn-blue" style="justify-content:center;padding:11px;margin-top:4px">Save Account</button>
          </form>
        </div>
      </div>
    `
    document.getElementById('authEditForm').onsubmit = (e) => {
      e.preventDefault()
      state.userName = e.target.userName.value.trim() || 'Alex · Austin'
      state.userHandle = e.target.userHandle.value.trim().replace(/^@/, '') || 'cat.lover.us'
      state.userBio = e.target.userBio.value.trim()
      saveState()
      updateBadges()
      closeModal('infoModal')
      if (currentView === 'account') renderAccountView()
      showToast(`Saved profile @${state.userHandle}!`)
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id)
    if (el) { el.classList.add('hidden'); el.innerHTML = '' }
  }

  // ── 16. Interactions ──
  function toggleLike(postId, forceLike) {
    const idx = state.likedPosts.indexOf(postId)
    let nowLiked = false
    if (forceLike) { if (idx === -1) state.likedPosts.push(postId); nowLiked = true }
    else if (idx >= 0) { state.likedPosts.splice(idx, 1); nowLiked = false }
    else { state.likedPosts.push(postId); nowLiked = true }
    saveState()
    if (currentView === 'home') renderFeed()
    return nowLiked
  }

  function triggerHeartBurst(postId) {
    const b = document.getElementById('burst_' + postId)
    if (!b) return
    b.classList.remove('pop')
    void b.offsetWidth
    b.classList.add('pop')
  }

  function toggleFollow(catId) {
    const idx = state.followedCats.indexOf(catId)
    const cat = getCatById(catId)
    if (idx >= 0) { state.followedCats.splice(idx, 1); showToast(`Unfollowed @${cat.handle}`) }
    else { state.followedCats.push(catId); showToast(`Following @${cat.handle} 🐾`) }
    saveState()
    if (currentView === 'home') renderFeed()
    if (currentView === 'profile' && activeProfileCatId === catId) renderProfileView(catId)
  }

  function toggleSave(postId) {
    const idx = state.savedPosts.indexOf(postId)
    if (idx >= 0) { state.savedPosts.splice(idx, 1); showToast('Removed from saved') }
    else { state.savedPosts.push(postId); showToast('Saved to your Profile bookmarks 🔖') }
    saveState()
    if (currentView === 'home') renderFeed()
  }

  // Before/After drag slider live input handler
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

  // Delegated click handler
  let lastTapTime = 0
  let lastTapPost = ''

  document.addEventListener('click', (e) => {
    const t = e.target

    // Close More popover when clicking outside
    const pop = document.getElementById('morePopover')
    if (pop && !pop.classList.contains('hidden') && !t.closest('.mp-more-wrap')) {
      pop.classList.add('hidden')
    }

    const closeBtn = t.closest('[data-close-modal]')
    if (closeBtn) { closeModal(closeBtn.getAttribute('data-close-modal')); return }
    if (t.classList.contains('mp-modal')) { closeModal(t.id); return }
    if (t.id === 'storyModal') { closeStory(); return }
    if (t.id === 'drawerBackdrop') { closeDrawer(); return }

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

    const prevBtn = t.closest('[data-slide-prev]')
    if (prevBtn) { e.stopPropagation(); const pid = prevBtn.getAttribute('data-slide-prev'); carouselIndex[pid] = Math.max(0, (carouselIndex[pid] || 0) - 1); renderFeed(); return }
    const nextBtn = t.closest('[data-slide-next]')
    if (nextBtn) { e.stopPropagation(); const pid = nextBtn.getAttribute('data-slide-next'); const p = getAllPosts().find((x) => x.id === pid); if (p) { carouselIndex[pid] = Math.min(p.images.length - 1, (carouselIndex[pid] || 0) + 1); renderFeed() } return }

    const storyBtn = t.closest('[data-open-story]')
    if (storyBtn) { openStory(storyBtn.getAttribute('data-open-story'), storyBtn.getAttribute('data-story-slide') || 0); return }

    const profBtn = t.closest('[data-open-profile]')
    if (profBtn) { openProfile(profBtn.getAttribute('data-open-profile')); return }

    const dmBtn = t.closest('[data-open-dm]')
    if (dmBtn) { openDmWithCat(dmBtn.getAttribute('data-open-dm')); return }

    const recBtn = t.closest('[data-open-recovery]')
    if (recBtn) { openRecoveryModal(recBtn.getAttribute('data-open-recovery')); return }

    const cpBtn = t.closest('[data-open-coparent]')
    if (cpBtn) { openCoparentModal(cpBtn.getAttribute('data-open-coparent')); return }

    const shBtn = t.closest('[data-open-shelter]')
    if (shBtn) { openShelterModal(shBtn.getAttribute('data-open-shelter')); return }

    const postBtn = t.closest('[data-open-post]')
    if (postBtn) { openPostModal(postBtn.getAttribute('data-open-post')); return }

    const likeBtn = t.closest('[data-toggle-like]')
    if (likeBtn) { const liked = toggleLike(likeBtn.getAttribute('data-toggle-like'), false); if (liked) showToast('Booped! 🐾'); return }

    const followBtn = t.closest('[data-toggle-follow]')
    if (followBtn) { toggleFollow(followBtn.getAttribute('data-toggle-follow')); return }

    const saveBtn = t.closest('[data-toggle-save]')
    if (saveBtn) { toggleSave(saveBtn.getAttribute('data-toggle-save')); return }

    // Double-tap Boop on standard post media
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
      ;['postModal', 'recoveryModal', 'coparentModal', 'createModal', 'infoModal'].forEach(closeModal)
    } else if (currentView === 'reels' && !openDrawerType) {
      if (e.key === 'ArrowDown') { activeReelIndex += 1; reelShowRawCam = false; renderReelsView() }
      else if (e.key === 'ArrowUp') { activeReelIndex -= 1; reelShowRawCam = false; renderReelsView() }
    }
  })

  // Static buttons wiring
  document.getElementById('sidebarBrand').onclick = (e) => { e.preventDefault(); setView('home') }
  document.getElementById('mobileBrand').onclick = (e) => { e.preventDefault(); setView('home') }
  document.getElementById('sidebarCreateBtn').onclick = openCreateModal
  document.getElementById('mobileCreateBtn').onclick = openCreateModal
  document.getElementById('moreMenuBtn').onclick = () => document.getElementById('morePopover').classList.toggle('hidden')
  document.getElementById('toggleThemeBtn').onclick = () => { toggleTheme(); document.getElementById('morePopover').classList.add('hidden') }
  document.getElementById('openSheltersBtn').onclick = () => { openShelterModal('hangzhou'); document.getElementById('morePopover').classList.add('hidden') }
  document.getElementById('openHowItWorksBtn').onclick = () => { openInfoModal(); document.getElementById('morePopover').classList.add('hidden') }
  document.getElementById('openAuthModalBtn').onclick = () => { openAuthModal(); document.getElementById('morePopover').classList.add('hidden') }
  document.getElementById('railSwitchBtn').onclick = openAuthModal
  document.getElementById('railTransparencyBtn').onclick = () => openShelterModal('hangzhou')
  document.getElementById('footerAboutBtn').onclick = openInfoModal
  document.getElementById('footerSheltersBtn').onclick = () => openShelterModal('hangzhou')
  document.getElementById('footerThemeBtn').onclick = toggleTheme
  document.getElementById('resetProtoBtn').onclick = () => {
    localStorage.removeItem(STORE_KEY)
    state = defaultState()
    applyTheme()
    updateBadges()
    document.getElementById('morePopover').classList.add('hidden')
    setView('home')
    showToast('Reset Mewpono demo data ↺')
  }

  // Live ticking shelter clocks
  function tickClocks() {
    const nowStr = shelterClockNow()
    const railClock = document.getElementById('railClock')
    if (railClock) railClock.textContent = nowStr
    document.querySelectorAll('.js-live-clock').forEach((el) => { el.textContent = nowStr })
  }
  setInterval(tickClocks, 1000)

  // Deep-link hash routing
  function bootFromHash() {
    const hash = window.location.hash || ''
    if (hash.startsWith('#cat=')) {
      const h = decodeURIComponent(hash.slice(5))
      const cat = getCatByHandle(h) || getCatById(h)
      if (cat) { openProfile(cat.id); return }
    } else if (hash === '#explore') { setView('explore'); return }
    else if (hash === '#reels') { setView('reels'); return }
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
})()
