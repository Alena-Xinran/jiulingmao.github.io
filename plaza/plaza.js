/* Mewpono 1.0 — Pure English-Native Instagram Prototype for 100% Real Rescue Cats */
(function () {
  'use strict'

  // ── 1. Verified Rescue Cats (100% Real Camera Cat Photos Only) ──
  const CATS = [
    {
      id: 'rusty',
      handle: 'rusty.hangzhou',
      name: 'Rusty',
      breed: 'Orange & White Tabby',
      age: '4 yrs · Male',
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Bowl Cam #2',
      live: true,
      avatar: './demo/real-cat-orange-1.jpg',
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
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Hangzhou Cat Haven',
      camCaption: 'Auto-detected at Bowl #2 · Ate 42g wet duck · FGS Comfort 9.4/10',
      voiceHint: 'dry, confident diner regular',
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
      shelter: 'Hangzhou Cat Haven',
      city: 'Hangzhou, China',
      camName: 'Bowl Cam #2',
      live: true,
      avatar: '../media/cat-tuantuan.jpg',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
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
        '"Hey, I\'m Mochi. Swipe to see me at 1.2 pounds with a 0.36 A/G ratio. Eighty-four days later my bloodwork is spotless and my neck completely disappeared. Catch me stealing freeze-dried duck on Cam #2."',
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Hangzhou Cat Haven',
      camCaption: 'Auto-detected at Bowl #2 · Freeze-dried duck raid · FGS Comfort 9.8/10',
      voiceHint: 'chaotic proud younger brother',
      agentReplies: [
        '84 days of shots and I came out rounder than a bowling ball. Worth it.',
        'Do NOT listen to Rusty, he literally body-checked me away from the kibble.',
        'Thank you for visiting my page!! My co-parents funded my final blood panel 💛',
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
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Hangzhou Cat Haven',
      camCaption: 'Auto-detected at Nursery Cam #1 · Clear breathing · FGS Comfort 9.2/10',
      voiceHint: 'tiny innocent menace',
      agentReplies: [
        'My lawyer advised me not to comment on the open freeze-dried chicken jar.',
        'Zero sneezes today!! Just big blue-green eyes and pure chaos.',
        'If you co-parent me I promise to look directly into the camera at least twice a day.',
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
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Hangzhou Cat Haven',
      camCaption: 'Auto-detected at Feeder #1 · 58g gentle diet logged · Comfort 9.5/10',
      voiceHint: 'polite aristocratic critic',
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
        'Survived emergency urinary blockage (FIC) → now drinking water like a champ',
        'Will inspect every blanket fort for unauthorized treat bags',
      ],
      introScript:
        '"Name\'s Bean. Nineteen days ago an emergency vet saved my life after a urinary blockage. Now I hit my water fountain goal six days in a row and patrol the Chengdu blanket fort every evening."',
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Chengdu Alley Rescue',
      camCaption: 'Auto-detected at Water Fountain Cam · 6th hydration visit today · Comfort 9.1/10',
      voiceHint: 'overly serious security guard',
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
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Feeder Cam #3',
      live: true,
      avatar: './demo/real-cat-siamese-1.jpg',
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
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Chengdu Alley Rescue',
      camCaption: 'Auto-detected at Feeder #3 · Vocalizing 4 mins before dinner · Comfort 9.0/10',
      voiceHint: 'dramatic opera tenor',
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
      shelter: 'Chengdu Alley Rescue',
      city: 'Chengdu, China',
      camName: 'Sunroom Cam #2',
      live: false,
      avatar: './demo/real-cat-bsh-1.jpg',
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
      introSub: 'AI Voice Intro · 100% Real Rescue Cat · Chengdu Alley Rescue',
      camCaption: 'Last seen 18m ago on Sunroom Cam #2 · Napping in bowl · Comfort 9.3/10',
      voiceHint: 'sleepy Zen philosopher',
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

  const CAT_BY_ID = {}
  const CAT_BY_HANDLE = {}
  CATS.forEach((c) => {
    CAT_BY_ID[c.id] = c
    CAT_BY_HANDLE[c.handle] = c
  })

  // ── 2. Authentic Instagram Feed Posts (Real Camera Photos + Real-Event Cat Banter) ──
  const POSTS = [
    {
      id: 'post_rusty_bowl2',
      catId: 'rusty',
      kind: 'cam',
      timeAgo: '14m',
      location: 'Hangzhou Cat Haven · Bowl Cam #2',
      telemetry: '🥣 Auto-snapped at Bowl #2 · Comfort 9.4/10',
      images: ['./demo/real-cat-orange-1.jpg', './demo/real-cat-home-2.jpg'],
      caption:
        'Meal #4 secured before Mochi could even hear the can opener. Thirty-two days ago my mouth hurt too much to chew — today I am officially defending my undefeated title at Bowl #2. 🧡',
      agentNote: 'Auto-posted by Rusty\'s AI Agent · Triggered by Bowl Cam #2 visit',
      likes: 1284,
      comments: [
        {
          catId: 'mochi',
          handle: 'mochi.hangzhou',
          text: 'Bro you literally hip-checked me off Bowl #2 twice today 💀 check the replay',
          time: '9m',
        },
        {
          catId: 'rusty',
          handle: 'rusty.hangzhou',
          text: '@mochi.hangzhou early cat gets the freeze-dried duck, stay mad little bro',
          time: '7m',
        },
        {
          catId: null,
          handle: 'sarah.seattle',
          isCoparent: true,
          text: 'So proud of you Rusty!! Watching your comfort score go from 3.1 to 9.4 made my whole month 🥹',
          time: '4m',
        },
      ],
    },
    {
      id: 'post_mochi_fip_arc',
      catId: 'mochi',
      kind: 'recovery',
      timeAgo: '1h',
      location: 'Hangzhou Cat Haven · Lab Verification',
      telemetry: '🩺 Lab Check · Wet FIP Day 84 Graduated',
      images: ['../media/cat-tuantuan.jpg', '../media/cat-tuantuan-kitten.jpg'],
      caption:
        'Swipe right to meet 1.2-pound soup-mug me vs. today\'s 11.9-pound round boy. Final bloodwork just landed: A/G ratio jumped from 0.36 → 0.78 and SAA dropped from 168 → 2.1. Officially FIP-free!! 🎉',
      agentNote: 'Auto-drafted from vet lab OCR · Verified by Hangzhou Cat Haven',
      likes: 2640,
      comments: [
        {
          catId: 'dumpling',
          handle: 'dumpling.hangzhou',
          text: 'Thrilled for your clean labs, Mochi. Still requesting you stop chewing my tail at 3 AM.',
          time: '46m',
        },
        {
          catId: 'pebble',
          handle: 'pebble.hangzhou',
          text: 'HOW DID YOUR NECK DISAPPEAR LIKE THAT teach me your ways',
          time: '32m',
        },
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
        'Caught red-pawed with freeze-dried chicken dust on my chin. Tap the video to hear my 18-second AI voice intro — plus 5 seconds of completely unfiltered shelter proof right after. 👀',
      agentNote: 'Pinned AI Voice Intro Reel · Real kitten photo + real shelter footage',
      likes: 1895,
      comments: [
        {
          catId: 'rusty',
          handle: 'rusty.hangzhou',
          text: 'Respect the hustle kid. Next time slide a piece under the nursery door.',
          time: '1h',
        },
        {
          catId: null,
          handle: 'jess.chicago',
          isCoparent: true,
          text: 'Just signed up to co-parent Pebble!! Those innocent blue eyes won in 3 seconds 😭💛',
          time: '41m',
        },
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
        'Twelve consecutive days of hitting my 58g gentle-diet goal without a single upset stomach. Observing the boys fight over Bowl #2 from the upper shelf like a nature documentary.',
      agentNote: 'Auto-posted by Dumpling\'s AI Agent · Feeder Cam #1 telemetry',
      likes: 942,
      comments: [
        {
          catId: 'mochi',
          handle: 'mochi.hangzhou',
          text: 'We were NOT fighting it was a tactical negotiation over duck jerky',
          time: '2h',
        },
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
        'Shift report from Chengdu Alley Rescue: hit my water fountain target 6 days straight post-urinary recovery, inspected 3 blanket forts, and caught zero unauthorized treat smugglers (so far).',
      agentNote: 'Auto-posted by Bean\'s AI Agent · Water Fountain Cam + vet log',
      likes: 1120,
      comments: [
        {
          catId: 'sesame',
          handle: 'sesame.chengdu',
          text: 'Officer Bean please investigate why dinner was 4 minutes late at Bowl #3 tonight',
          time: '4h',
        },
        {
          catId: 'bean',
          handle: 'bean.chengdu',
          text: '@sesame.chengdu it was 90 seconds late and you woke up the entire block',
          time: '4h',
        },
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
        'Sixteen days after being pulled from a freezing courtyard with no voice, I am proud to announce my 5:56 PM pre-dinner aria has returned at full volume. Tap to meet me!',
      agentNote: 'Pinned AI Voice Intro · Verified rescue at Chengdu Alley Rescue',
      likes: 1410,
      comments: [
        {
          catId: 'boba',
          handle: 'boba.chengdu',
          text: 'Can confirm. My ceramic bowl vibrated during your high C.',
          time: '6h',
        },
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
        'Volunteer put a decorative ceramic bowl in the sunroom. Within 11 seconds I demonstrated that post-dental cats are 100% liquid. Zero gum pain, maximum roundness.',
      agentNote: 'Auto-posted by Boba\'s AI Agent · Sunroom Cam #2 snapshot',
      likes: 1756,
      comments: [
        {
          catId: 'bean',
          handle: 'bean.chengdu',
          text: 'Confirmed safe. Boba has not moved more than 2 inches since 1:15 PM.',
          time: '8h',
        },
      ],
    },
    {
      id: 'post_rusty_intro',
      catId: 'rusty',
      kind: 'intro',
      isPinnedIntro: true,
      timeAgo: '1d',
      location: 'Hangzhou Cat Haven · Bowl Cam #2',
      telemetry: '🎬 AI Voice Intro · 100% Real Rescue Cat',
      images: ['./demo/real-cat-orange-1.jpg'],
      introPreviewQuote: '"A month ago my mouth hurt too much to eat. Now I sprint when a can clicks."',
      caption:
        'My official Mewpono debut! Tap to play my 18-second AI voice intro, then check my live Bowl Cam #2 and Day-1 to Day-32 recovery labs right on my profile.',
      agentNote: 'Pinned AI Voice Intro Reel · Hangzhou Cat Haven',
      likes: 2180,
      comments: [
        {
          catId: 'mochi',
          handle: 'mochi.hangzhou',
          text: 'Why does your intro make you sound polite when you literally steal my kibble',
          time: '21h',
        },
      ],
    },
  ]

  // Extra authentic shelter camera snapshots for rich 3-column profiles & Explore grid
  const EXTRA_GRID_MOMENTS = [
    { id: 'grid_cam_hz_sun', catId: 'rusty', image: './demo/real-cat-home-2.jpg', label: 'Bowl #2 · 11:40', boops: 612, caption: 'Sunbeam inspection right after breakfast #2.' },
    { id: 'grid_cam_mochi_k', catId: 'mochi', image: '../media/cat-tuantuan-kitten.jpg', label: 'Day 1 Intake', boops: 1940, caption: 'Day 1 intake photo — 1.2 lbs before starting FIP care.' },
    { id: 'grid_cam_peb_nap', catId: 'pebble', image: '../media/cat-tiedan-2.jpg', label: 'Post-Snack Nap', boops: 845, caption: 'Fell asleep 90 seconds after warm goat milk & wet food.' },
    { id: 'grid_cam_dump_2', catId: 'dumpling', image: './demo/real-cat-ragdoll-1.jpg', label: 'Feeder Cam #1', boops: 704, caption: 'Morning grooming check — fluffy coat officially restored.' },
    { id: 'grid_cam_tabby', catId: 'bean', image: './demo/real-cat-tabby-1.jpg', label: 'Roommate Watch', boops: 531, caption: 'Monitoring the window ledge with Chengdu roommates.' },
    { id: 'grid_cam_kit', catId: 'pebble', image: './demo/real-cat-kitten-1.jpg', label: 'Nursery Play', boops: 690, caption: 'Nursery Cam #1 caught afternoon zoomies.' },
  ]

  // Live Shelter Cams Registry
  const LIVE_CAMS = [
    {
      id: 'cam_hz_bowl2',
      shelter: 'Hangzhou Cat Haven',
      name: 'Bowl Cam #2 (Main Wet Food Station)',
      catIds: ['rusty', 'mochi'],
      cover: './demo/real-cat-orange-1.jpg',
      viewers: 48,
      status: 'Rusty detected 2m ago · Comfort 9.4/10',
      mealsToday: 19,
    },
    {
      id: 'cam_hz_feeder1',
      shelter: 'Hangzhou Cat Haven',
      name: 'Feeder Cam #1 (Gentle Diet Shelf)',
      catIds: ['dumpling', 'pebble'],
      cover: './demo/real-cat-home-1.jpg',
      viewers: 31,
      status: 'Dumpling logged 58g meal · Comfort 9.5/10',
      mealsToday: 14,
    },
    {
      id: 'cam_cd_feeder3',
      shelter: 'Chengdu Alley Rescue',
      name: 'Feeder Cam #3 (Sichuan Dinner Hall)',
      catIds: ['sesame', 'bean'],
      cover: './demo/real-cat-siamese-1.jpg',
      viewers: 27,
      status: 'Sesame vocalizing for dinner · Comfort 9.0/10',
      mealsToday: 16,
    },
    {
      id: 'cam_cd_sunroom',
      shelter: 'Chengdu Alley Rescue',
      name: 'Sunroom Cam #2 (Bowl Nap Zone)',
      catIds: ['boba', 'bean'],
      cover: './demo/real-cat-bsh-1.jpg',
      viewers: 22,
      status: 'Boba curled in ceramic bowl · Comfort 9.3/10',
      mealsToday: 11,
    },
  ]

  // ── 3. Local State (Persisted in localStorage for Interactive Prototype) ──
  const STORE_KEY = 'mewpono_proto_v1'
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY)
      if (raw) return JSON.parse(raw)
    } catch (e) {}
    return {
      likedPosts: [],
      savedPosts: [],
      followedCats: ['rusty', 'mochi'],
      coparentCats: [],
      seenStories: [],
      customComments: {},
      userEmail: '',
      userName: '',
    }
  }
  const state = loadState()
  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state))
    } catch (e) {}
  }

  let currentView = 'home'
  let currentFilter = 'all'
  let activeProfileCatId = null
  let activeProfileTab = 'posts'
  const carouselIndex = {}
  let activeStory = null
  let storyTimer = null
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

  function formatNumber(n) {
    return Number(n || 0).toLocaleString('en-US')
  }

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
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400)
  }

  function isLiked(postId) {
    return state.likedPosts.includes(postId)
  }
  function isSaved(postId) {
    return state.savedPosts.includes(postId)
  }
  function isFollowing(catId) {
    return state.followedCats.includes(catId)
  }
  function isCoparent(catId) {
    return state.coparentCats.some((x) => x.catId === catId)
  }

  function getPostComments(post) {
    const extra = state.customComments[post.id] || []
    return post.comments.concat(extra)
  }

  function getCatCoparentCount(cat) {
    return cat.coparentCount + (isCoparent(cat.id) ? 1 : 0)
  }

  function stopSpeech() {
    speechActive = false
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel()
    } catch (e) {}
  }

  function speakIntro(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Voice preview unavailable in this browser — captions active!')
      return
    }
    try {
      window.speechSynthesis.cancel()
      const clean = text.replace(/^"|"$/g, '')
      const utter = new SpeechSynthesisUtterance(clean)
      utter.lang = 'en-US'
      utter.rate = 1.03
      utter.pitch = 1.08
      utter.onend = () => {
        speechActive = false
        updateStoryMuteIcon()
      }
      speechActive = true
      window.speechSynthesis.speak(utter)
      updateStoryMuteIcon()
    } catch (e) {}
  }

  function updateStoryMuteIcon() {
    const btn = document.getElementById('storySoundBtn')
    if (btn) btn.textContent = speechActive ? '🔊' : '🔇'
  }

  // ── 5. Navigation & Badges ──
  function updateCoparentBadges() {
    const count = state.coparentCats.length
    const sideBadge = document.getElementById('sidebarCoparentCount')
    const mobDot = document.getElementById('mobileCoparentDot')
    const railSub = document.getElementById('railMeSub')
    if (sideBadge) {
      sideBadge.textContent = String(count)
      sideBadge.classList.toggle('hidden', count === 0)
    }
    if (mobDot) mobDot.classList.toggle('hidden', count === 0)
    if (railSub) {
      railSub.textContent = count > 0
        ? `Co-Parenting ${count} rescue cat${count > 1 ? 's' : ''} 💛`
        : 'Guest · US / Global Preview'
    }
  }

  function setView(view, opts) {
    currentView = view
    activeProfileCatId = opts && opts.catId ? opts.catId : null

    const sections = {
      home: document.getElementById('viewHome'),
      live: document.getElementById('viewLive'),
      recovery: document.getElementById('viewRecovery'),
      explore: document.getElementById('viewExplore'),
      coparents: document.getElementById('viewCoparents'),
      profile: document.getElementById('viewProfile'),
    }
    Object.keys(sections).forEach((k) => {
      if (sections[k]) sections[k].classList.toggle('hidden', k !== view)
    })

    document.querySelectorAll('#desktopNav .mp-nav-item, #mobileNav .mp-tab-btn').forEach((btn) => {
      const target = btn.getAttribute('data-view')
      btn.classList.toggle('active', target === view)
    })

    if (view === 'home') {
      renderStories()
      renderFeed()
      renderRightRail()
      if (window.location.hash && window.location.hash !== '#home') {
        history.replaceState(null, '', '#home')
      }
    } else if (view === 'live') {
      renderLiveCamsView()
      history.replaceState(null, '', '#live')
    } else if (view === 'recovery') {
      renderRecoveryView()
      history.replaceState(null, '', '#recovery')
    } else if (view === 'explore') {
      renderExploreView()
      history.replaceState(null, '', '#explore')
    } else if (view === 'coparents') {
      renderCoparentsView()
      history.replaceState(null, '', '#coparents')
    } else if (view === 'profile' && activeProfileCatId) {
      renderProfileView(activeProfileCatId)
      const cat = CAT_BY_ID[activeProfileCatId]
      if (cat) history.replaceState(null, '', '#cat=' + cat.handle)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function openProfile(catId, tab) {
    activeProfileTab = tab || 'posts'
    setView('profile', { catId })
  }

  // ── 6. Render Stories Tray ──
  function renderStories() {
    const track = document.getElementById('storiesTrack')
    if (!track) return
    track.innerHTML = CATS.map((cat) => {
      const seen = state.seenStories.includes(cat.id)
      return `
        <button type="button" class="mp-story-item" data-open-story="${cat.id}" aria-label="Watch ${esc(cat.name)}'s AI Intro and Live Cam">
          <span class="mp-story-ring ${seen ? 'seen' : ''}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            ${cat.live ? '<span class="mp-story-live-tag">LIVE</span>' : ''}
          </span>
          <span class="mp-story-name">${esc(cat.name)}</span>
        </button>
      `
    }).join('')
  }

  // ── 7. Render Home IG Feed ──
  function renderFeed() {
    const stream = document.getElementById('feedStream')
    if (!stream) return
    const filtered = POSTS.filter((p) => currentFilter === 'all' || p.kind === currentFilter)
    stream.innerHTML = filtered.map((post) => renderPostCardHtml(post)).join('')
  }

  function renderPostCardHtml(post) {
    const cat = CAT_BY_ID[post.catId]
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

    return `
      <article class="mp-post" data-post-id="${post.id}">
        <div class="mp-post-head">
          <button type="button" class="mp-post-author" data-open-profile="${cat.id}">
            <span class="mp-avatar-sm">
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            </span>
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

        <div class="mp-media-wrap" data-media-post="${post.id}" data-media-kind="${post.kind}" data-media-cat="${cat.id}">
          <img class="mp-media-img" src="${esc(curImg)}" alt="${esc(cat.name)} real rescue photo" loading="lazy" />
          <div class="mp-telemetry-pill ${pillClass}">${esc(post.telemetry)}</div>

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
              <div class="mp-intro-sub">
                <span>Tap to watch 18s AI Intro + Live Cam proof</span>
              </div>
            </div>
          ` : ''}

          <div class="mp-heart-burst" id="burst_${post.id}" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="84" height="84" fill="#ff3040"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
        </div>

        <div class="mp-actions">
          <div class="mp-actions-left">
            <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-toggle-like="${post.id}" aria-label="Boop / Like">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button type="button" class="mp-act-btn" data-open-post="${post.id}" aria-label="Comments">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </button>
            <button type="button" class="mp-act-btn" data-share-cat="${cat.id}" aria-label="Share">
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

        ${previewComments.length ? `
          <div class="mp-banter">
            ${previewComments.map((cm) => renderCommentRowHtml(cm)).join('')}
          </div>
        ` : ''}

        <button type="button" class="mp-view-comments" data-open-post="${post.id}">
          View all ${allComments.length} comments (reply to get a live answer from ${esc(cat.name)}!)
        </button>

        <form class="mp-inline-comment" data-comment-form="${post.id}">
          <input type="text" name="text" placeholder="Say hi to ${esc(cat.name)}..." autocomplete="off" />
          <button type="submit">Post</button>
        </form>
      </article>
    `
  }

  function renderCommentRowHtml(cm) {
    const cCat = cm.catId ? CAT_BY_ID[cm.catId] : null
    const avatar = cCat ? cCat.avatar : './demo/real-cat-calico-1.jpg'
    const badge = cCat
      ? '<span class="mp-banter-badge">Shelter Cat AI</span>'
      : cm.isCoparent
      ? '<span class="mp-banter-badge" style="background:#fffbeb;color:#b45309">Co-Parent 💛</span>'
      : ''
    return `
      <div class="mp-banter-row">
        ${cCat
          ? `<button type="button" data-open-profile="${cCat.id}"><img class="mp-banter-avatar" src="${esc(avatar)}" alt="${esc(cm.handle)}" /></button>`
          : `<span class="mp-banter-avatar" style="display:inline-flex;align-items:center;justify-content:center;background:#efefef;font-size:11px">🐾</span>`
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

  // ── 8. Render Right Rail ──
  function renderRightRail() {
    const list = document.getElementById('railSuggestions')
    if (!list) return
    list.innerHTML = CATS.slice(0, 5).map((cat) => {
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

  // ── 9. Single Cat IG Profile View (#cat=<handle>) ──
  function renderProfileView(catId) {
    const wrap = document.getElementById('viewProfile')
    const cat = CAT_BY_ID[catId]
    if (!wrap || !cat) return

    const catPosts = POSTS.filter((p) => p.catId === cat.id)
    const catExtras = EXTRA_GRID_MOMENTS.filter((g) => g.catId === cat.id)
    const joined = isCoparent(cat.id)
    const following = isFollowing(cat.id)

    const gridTiles = [
      {
        pinned: true,
        badge: '📌 AI Intro · 18s',
        image: cat.avatar,
        boops: (catPosts[0] ? catPosts[0].likes : 1420),
        comments: (catPosts[0] ? getPostComments(catPosts[0]).length : 18),
        actionAttr: `data-open-story="${cat.id}"`,
      },
      ...catPosts.map((p) => ({
        pinned: false,
        badge: p.kind === 'recovery' ? '🩺 Lab Arc' : p.kind === 'cam' ? '🥣 Bowl Cam' : '🎬 Reel',
        image: p.images[0],
        boops: p.likes + (isLiked(p.id) ? 1 : 0),
        comments: getPostComments(p).length,
        actionAttr: `data-open-post="${p.id}"`,
      })),
      ...catExtras.map((g) => ({
        pinned: false,
        badge: g.label,
        image: g.image,
        boops: g.boops,
        comments: 6,
        actionAttr: `data-open-story="${cat.id}" data-story-slide="1"`,
      })),
    ]

    let tabBodyHtml = ''
    if (activeProfileTab === 'posts') {
      tabBodyHtml = `
        <div class="mp-grid-3">
          ${gridTiles.map((t) => `
            <div class="mp-grid-tile" ${t.actionAttr}>
              <img src="${esc(t.image)}" alt="${esc(cat.name)}" loading="lazy" />
              <span class="mp-tile-badge ${t.pinned ? 'pinned' : ''}">${esc(t.badge)}</span>
              <div class="mp-tile-hover">
                <span>♥ ${formatNumber(t.boops)}</span>
                <span>💬 ${t.comments}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `
    } else if (activeProfileTab === 'reels') {
      tabBodyHtml = `
        <div class="mp-cam-grid">
          <div class="mp-cam-card">
            <div class="mp-cam-stage" data-open-story="${cat.id}">
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)} AI Intro" />
              <div class="mp-cam-hud-top">
                <span class="mp-cam-live-pill" style="background:rgba(214,41,118,0.92)">🎬 PINNED AI INTRO · 18s</span>
                <span class="mp-cam-ts">EN Voice + Shelter Clip</span>
              </div>
              <div class="mp-cam-hud-bottom">
                <span>${esc(cat.introScript.slice(0, 88))}…</span>
                <strong>Play ▶</strong>
              </div>
            </div>
            <div class="mp-cam-body">
              <div>
                <strong>${esc(cat.name)}'s Debut Self-Intro</strong>
                <div style="font-size:12px;color:var(--muted)">12s AI Voice + 6s unfiltered shelter footage</div>
              </div>
              <button type="button" class="mp-btn-secondary" data-open-story="${cat.id}">Watch</button>
            </div>
          </div>

          <div class="mp-cam-card">
            <div class="mp-cam-stage" data-open-story="${cat.id}" data-story-slide="1">
              <img src="${esc(cat.altPhoto || cat.avatar)}" alt="${esc(cat.name)} Live Bowl Cam" />
              <div class="mp-cam-hud-top">
                <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${esc(cat.camName)}</span>
                <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
              </div>
              <div class="mp-cam-hud-bottom">
                <span>${esc(cat.camCaption)}</span>
              </div>
            </div>
            <div class="mp-cam-body">
              <div>
                <strong>${esc(cat.shelter)} · ${esc(cat.camName)}</strong>
                <div style="font-size:12px;color:var(--muted)">Auto-detects meals &amp; FGS facial comfort</div>
              </div>
              <button type="button" class="mp-btn-secondary" data-open-story="${cat.id}" data-story-slide="1">Open Cam</button>
            </div>
          </div>
        </div>
      `
    } else {
      tabBodyHtml = renderRecoveryCardHtml(cat, true)
    }

    wrap.innerHTML = `
      <button type="button" class="mp-profile-back" data-jump="home">← Back to Feed</button>

      <header class="mp-profile-header">
        <div class="mp-profile-avatar-wrap">
          <div class="mp-profile-ring" data-open-story="${cat.id}" title="Watch ${esc(cat.name)}'s AI Intro & Live Cam">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
            ${cat.live ? '<span class="mp-story-live-tag">LIVE</span>' : ''}
          </div>
        </div>

        <div>
          <div class="mp-profile-top-row">
            <h1 class="mp-profile-handle">${esc(cat.handle)} ${verifiedSvg()}</h1>
            <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" data-open-coparent="${cat.id}">
              ${joined ? '✓ Co-Parenting ($9.9/mo)' : '💛 Become Co-Parent · $9.9/mo'}
            </button>
            <button type="button" class="mp-btn-secondary" data-open-story="${cat.id}" data-story-slide="1">
              📹 Watch Live Cam
            </button>
            <button type="button" class="mp-btn-secondary" data-toggle-follow="${cat.id}">
              ${following ? 'Following' : 'Follow'}
            </button>
          </div>

          <div class="mp-profile-stats">
            <span><strong>${gridTiles.length}</strong> posts</span>
            <span><strong>${getCatCoparentCount(cat)}</strong> co-parents</span>
            <span><strong>Day ${cat.recoveryDays}</strong> recovery</span>
          </div>

          <div class="mp-profile-bio">
            <div class="mp-bio-name">${esc(cat.name)} · ${esc(cat.breed)} (${esc(cat.age)})</div>
            ${cat.bioLines.map((line) => `<div>${esc(line)}</div>`).join('')}
            <div class="mp-bio-badges">
              <span class="mp-bio-tag green">✓ Comfort ${cat.comfortScore}/10</span>
              <span class="mp-bio-tag">🥣 ${cat.mealsToday} meals today</span>
              <span class="mp-bio-tag">🏠 ${esc(cat.shelter)} · ${esc(cat.city)}</span>
            </div>
          </div>
        </div>
      </header>

      <div class="mp-highlights" aria-label="Profile highlights">
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-slide="0">
          <span class="mp-highlight-circle">🎬</span>
          <span>AI Intro</span>
        </button>
        <button type="button" class="mp-highlight-btn" data-open-recovery="${cat.id}">
          <span class="mp-highlight-circle">🩺</span>
          <span>Recovery Arc</span>
        </button>
        <button type="button" class="mp-highlight-btn" data-open-story="${cat.id}" data-story-slide="1">
          <span class="mp-highlight-circle">🥣</span>
          <span>Bowl Cam</span>
        </button>
        <button type="button" class="mp-highlight-btn" data-open-coparent="${cat.id}">
          <span class="mp-highlight-circle">💛</span>
          <span>Co-Parents</span>
        </button>
      </div>

      <div class="mp-profile-tabs" role="tablist">
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'posts' ? 'active' : ''}" data-profile-tab="posts">⊞ Posts</button>
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'reels' ? 'active' : ''}" data-profile-tab="reels">▶ AI Intro &amp; Cam</button>
        <button type="button" class="mp-profile-tab ${activeProfileTab === 'recovery' ? 'active' : ''}" data-profile-tab="recovery">🩺 Recovery Labs</button>
      </div>

      ${tabBodyHtml}
    `
  }

  // ── 10. Live Cams View ──
  function renderLiveCamsView() {
    const wrap = document.getElementById('viewLive')
    if (!wrap) return
    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Live Shelter &amp; Bowl Cams</h1>
          <p>Real-time camera telemetry from partner rescue shelters in China. Every bowl visit triggers AI cat-ID + FGS comfort scoring.</p>
        </div>
        <span class="mp-status-online" style="font-size:12px;padding:6px 12px">● 4 Cams Active · 100% Real Footage</span>
      </div>

      <div class="mp-cam-grid">
        ${LIVE_CAMS.map((cam) => {
          const primaryCat = CAT_BY_ID[cam.catIds[0]]
          return `
            <div class="mp-cam-card">
              <div class="mp-cam-stage" data-open-story="${primaryCat.id}" data-story-slide="1">
                <img src="${esc(cam.cover)}" alt="${esc(cam.name)}" loading="lazy" />
                <div class="mp-cam-hud-top">
                  <span class="mp-cam-live-pill"><span class="mp-live-dot" style="background:#fff"></span> LIVE · ${cam.viewers} watching</span>
                  <span class="mp-cam-ts js-live-clock">${shelterClockNow()}</span>
                </div>
                <div class="mp-cam-hud-bottom">
                  <span>${esc(cam.status)}</span>
                  <strong>${cam.mealsToday} meals</strong>
                </div>
              </div>
              <div class="mp-cam-body">
                <div>
                  <strong>${esc(cam.name)}</strong>
                  <div style="font-size:12px;color:var(--muted)">${esc(cam.shelter)} · Cats: ${cam.catIds.map((id) => '@' + CAT_BY_ID[id].handle).join(', ')}</div>
                </div>
                <button type="button" class="mp-btn-secondary" data-open-profile="${primaryCat.id}">Visit Cat</button>
              </div>
            </div>
          `
        }).join('')}
      </div>
    `
  }

  // ── 11. Recovery Arcs View & Chart Helper ──
  function buildSparklineSvg(values) {
    const w = 260
    const h = 64
    const min = 0
    const max = 10
    const pts = values.map((v, i) => {
      const x = Math.round((i / (values.length - 1)) * (w - 16) + 8)
      const y = Math.round(h - 10 - ((v - min) / (max - min)) * (h - 20))
      return `${x},${y}`
    })
    const area = `8,${h - 8} ${pts.join(' ')} ${w - 8},${h - 8}`
    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="64" style="display:block;background:#f8faf9;border-radius:10px;border:1px solid #e6f4ec">
        <polygon points="${area}" fill="rgba(14,169,96,0.12)" />
        <polyline points="${pts.join(' ')}" fill="none" stroke="#0ea960" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        ${pts.map((p) => {
          const [cx, cy] = p.split(',')
          return `<circle cx="${cx}" cy="${cy}" r="3" fill="#0ea960" />`
        }).join('')}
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

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px">
            <span style="font-size:12px;color:var(--muted)">Verified lab OCR + bowl cam meals (${cat.mealsToday} today)</span>
            <button type="button" class="mp-rail-cta" data-open-profile="${cat.id}">Full Profile →</button>
          </div>
        </div>
      </div>
    `
  }

  function renderRecoveryView() {
    const wrap = document.getElementById('viewRecovery')
    if (!wrap) return
    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Verified Recovery Arcs</h1>
          <p>Every rescue cat's journey from intake vet labs to daily pain-free meals — tracked by AI facial comfort scoring &amp; real shelter records.</p>
        </div>
      </div>
      <div class="mp-recovery-list">
        ${CATS.map((cat) => renderRecoveryCardHtml(cat, false)).join('')}
      </div>
    `
  }

  // ── 12. Explore 3-Column Grid View ──
  function renderExploreView() {
    const wrap = document.getElementById('viewExplore')
    if (!wrap) return
    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Explore Real Rescue Cats</h1>
          <p>Tap any cat to watch their 18-second AI Voice Intro, live shelter bowl cam, and recovery labs.</p>
        </div>
      </div>
      <div class="mp-grid-3">
        ${CATS.map((cat) => `
          <div class="mp-grid-tile" data-open-profile="${cat.id}">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            <span class="mp-tile-badge ${cat.live ? 'pinned' : ''}">${cat.live ? '● LIVE' : '🥣 Cam'} · ${esc(cat.name)}</span>
            <div class="mp-tile-hover">
              <span>💛 ${getCatCoparentCount(cat)}</span>
              <span>Day ${cat.recoveryDays}</span>
            </div>
          </div>
        `).join('')}
        ${EXTRA_GRID_MOMENTS.map((g) => {
          const cat = CAT_BY_ID[g.catId]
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
        }).join('')}
      </div>
    `
  }

  // ── 13. My Co-Parenting Dashboard View ──
  function renderCoparentsView() {
    const wrap = document.getElementById('viewCoparents')
    if (!wrap) return
    const list = state.coparentCats
    wrap.innerHTML = `
      <div class="mp-page-head">
        <div>
          <h1>Your Cross-Border Co-Parenting</h1>
          <p>Digital co-parenting ($9.9/mo) unlocks 24/7 HD shelter cams, weekly English DM reports from your cat's AI Agent, and funds wet food &amp; vet care.</p>
        </div>
      </div>

      ${list.length === 0 ? `
        <div style="border:1px solid var(--border);border-radius:16px;padding:32px 24px;text-align:center;background:var(--bg-soft)">
          <div style="font-size:38px;margin-bottom:8px">🐾</div>
          <h2 style="margin:0 0 6px;font-size:18px">Pick your first rescue cat to co-parent</h2>
          <p style="margin:0 auto 18px;max-width:440px;color:var(--muted)">
            Choose a cat from Hangzhou Cat Haven or Chengdu Alley Rescue to preview the $9.9/mo Co-Parent perks (prototype preview — no card charged).
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            ${CATS.slice(0, 3).map((cat) => `
              <button type="button" class="mp-btn-primary" data-open-coparent="${cat.id}">💛 Co-Parent ${esc(cat.name)}</button>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="mp-recovery-list">
          ${list.map((entry) => {
            const cat = CAT_BY_ID[entry.catId]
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
                  <div style="background:var(--bg-soft);border:1px solid var(--border-soft);border-radius:10px;padding:12px;font-size:13px">
                    <div style="font-weight:700;margin-bottom:4px">📩 Latest Weekly DM from ${esc(cat.name)}'s AI Agent</div>
                    <div>"Hey ${esc(entry.name || 'Co-Parent')}! I hit ${cat.mealsToday} full meals today and my FGS comfort score is ${cat.comfortScore}/10. Thanks for keeping my wet food stocked!"</div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button type="button" class="mp-btn-secondary" data-open-story="${cat.id}" data-story-slide="1">📹 Live Bowl Cam</button>
                    <button type="button" class="mp-btn-secondary" data-open-recovery="${cat.id}">🩺 Recovery Labs</button>
                    <button type="button" class="mp-btn-secondary" data-open-profile="${cat.id}">Open Profile</button>
                  </div>
                </div>
              </div>
            `
          }).join('')}
        </div>
      `}
    `
  }

  // ── 14. Full-Screen 9:16 IG Story / AI Voice Intro / Live Cam Viewer ──
  function openStory(catId, startSlide) {
    const cat = CAT_BY_ID[catId]
    if (!cat) return
    if (!state.seenStories.includes(cat.id)) {
      state.seenStories.push(cat.id)
      saveState()
      renderStories()
    }
    activeStory = {
      catId: cat.id,
      slide: Number(startSlide || 0),
    }
    renderStoryModal()
  }

  function closeStory() {
    clearTimeout(storyTimer)
    stopSpeech()
    activeStory = null
    const modal = document.getElementById('storyModal')
    if (modal) {
      modal.classList.add('hidden')
      modal.innerHTML = ''
    }
  }

  function renderStoryModal() {
    const modal = document.getElementById('storyModal')
    if (!modal || !activeStory) return
    const cat = CAT_BY_ID[activeStory.catId]
    if (!cat) return
    clearTimeout(storyTimer)
    stopSpeech()

    const slides = [
      {
        badge: '🎬 AI Voice Intro · 100% Real Rescue Cat',
        badgeClass: '',
        bg: cat.avatar,
        title: cat.introScript,
        sub: `${cat.introSub} · Tap 🔇 for voice preview`,
        showSound: true,
      },
      {
        badge: `● LIVE · ${cat.camName} · ${shelterClockNow()}`,
        badgeClass: 'cam',
        bg: cat.altPhoto || cat.avatar,
        title: cat.camCaption,
        sub: `Actual Shelter Footage · ${cat.shelter} (${cat.city}) · ${cat.mealsToday} meals auto-logged today`,
        showSound: false,
      },
      {
        badge: `🩺 Recovery Arc · Day ${cat.recoveryDays}`,
        badgeClass: 'cam',
        bg: cat.beforePhoto || cat.avatar,
        title: `${cat.recoveryStage}: Comfort ${cat.comfortStart}/10 → ${cat.comfortScore}/10`,
        sub: `Backed by verified vet labs & ${getCatCoparentCount(cat)} global Co-Parents.`,
        showSound: false,
      },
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
          <button type="button" id="storyPrevZone" aria-label="Previous slide"></button>
          <button type="button" id="storyNextZone" aria-label="Next slide"></button>
        </div>

        <div class="mp-story-chrome">
          <div>
            <div class="mp-story-bars">
              ${slides.map((_, i) => `
                <div class="mp-story-bar ${i < idx ? 'done' : i === idx ? 'active' : ''}">
                  <div class="mp-story-bar-fill"></div>
                </div>
              `).join('')}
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
                ${cur.showSound ? '<button type="button" class="mp-story-icon-btn" id="storySoundBtn" title="Toggle English AI Voice preview">🔇</button>' : ''}
                <button type="button" class="mp-story-icon-btn" id="storyCloseBtn" aria-label="Close">×</button>
              </div>
            </div>
          </div>

          <div class="mp-story-bottom">
            <span class="mp-story-badge ${cur.badgeClass}">${esc(cur.badge)}</span>
            <div class="mp-story-script">${esc(cur.title)}</div>
            <div class="mp-story-subtext">${esc(cur.sub)}</div>
            <div class="mp-story-cta-row">
              <button type="button" class="mp-btn-primary ${joined ? 'joined' : ''}" id="storyCoparentBtn">
                ${joined ? '✓ Co-Parenting' : `💛 Co-Parent ${esc(cat.name)} · $9.9/mo`}
              </button>
              <button type="button" class="mp-story-ghost" id="storyProfileBtn">Profile</button>
            </div>
          </div>
        </div>
      </div>
    `

    document.getElementById('storyCloseBtn').onclick = closeStory
    document.getElementById('storyGoProfile').onclick = () => {
      closeStory()
      openProfile(cat.id)
    }
    document.getElementById('storyProfileBtn').onclick = () => {
      closeStory()
      openProfile(cat.id)
    }
    document.getElementById('storyCoparentBtn').onclick = () => {
      closeStory()
      openCoparentModal(cat.id)
    }
    const soundBtn = document.getElementById('storySoundBtn')
    if (soundBtn) {
      soundBtn.onclick = () => {
        if (speechActive) {
          stopSpeech()
          updateStoryMuteIcon()
        } else {
          speakIntro(cat.introScript)
        }
      }
    }
    document.getElementById('storyPrevZone').onclick = () => {
      if (activeStory.slide > 0) {
        activeStory.slide -= 1
        renderStoryModal()
      } else {
        const prevIdx = (CATS.findIndex((c) => c.id === cat.id) - 1 + CATS.length) % CATS.length
        openStory(CATS[prevIdx].id, 0)
      }
    }
    document.getElementById('storyNextZone').onclick = () => {
      if (activeStory.slide < slides.length - 1) {
        activeStory.slide += 1
        renderStoryModal()
      } else {
        const nextIdx = (CATS.findIndex((c) => c.id === cat.id) + 1) % CATS.length
        openStory(CATS[nextIdx].id, 0)
      }
    }
  }

  // ── 15. Post Detail Modal & Live Cat AI Replies ──
  function openPostModal(postId) {
    const post = POSTS.find((p) => p.id === postId)
    if (!post) return
    const cat = CAT_BY_ID[post.catId]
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

          <div class="mp-post-modal-comments" id="postModalComments">
            <div class="mp-caption" style="padding:0 0 10px;border-bottom:1px solid var(--border-soft)">
              <strong class="mp-handle">${esc(cat.handle)}</strong>
              <span> ${esc(post.caption)}</span>
              <div><span class="mp-agent-footnote">🤖 ${esc(post.agentNote)}</span></div>
            </div>
            ${comments.map((cm) => renderCommentRowHtml(cm)).join('')}
          </div>

          <div class="mp-quick-chips">
            <button type="button" class="mp-quick-chip" data-quick-reply="Boop! 🐾 So happy you're feeling better!">Boop! 🐾</button>
            <button type="button" class="mp-quick-chip" data-quick-reply="Who actually won Bowl #2 today? 👀">Who won Bowl #2? 👀</button>
            <button type="button" class="mp-quick-chip" data-quick-reply="Sending virtual freeze-dried duck from the US! 💛">Send duck treats 💛</button>
          </div>

          <div style="padding:10px 14px;border-top:1px solid var(--border-soft);margin-top:8px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <button type="button" class="mp-act-btn ${liked ? 'liked' : ''}" data-modal-like="${post.id}">
                ♥ <span style="margin-left:5px;font-weight:700;font-size:13px">${formatNumber(post.likes + (liked ? 1 : 0))} boops</span>
              </button>
              <button type="button" class="mp-coparent-pill ${joined ? 'joined' : ''}" data-modal-coparent="${cat.id}">
                ${joined ? '✓ Co-Parenting' : '💛 Co-Parent · $9.9/mo'}
              </button>
            </div>
            <form class="mp-inline-comment" id="postModalForm" style="margin-top:0;padding-top:6px">
              <input type="text" name="text" placeholder="Comment to hear back from ${esc(cat.name)}'s AI Agent..." autocomplete="off" />
              <button type="submit">Post</button>
            </form>
          </div>
        </div>
      </div>
    `

    modal.querySelector('[data-modal-profile]').onclick = () => {
      closeModal('postModal')
      openProfile(cat.id)
    }
    modal.querySelector('[data-modal-coparent]').onclick = () => {
      closeModal('postModal')
      openCoparentModal(cat.id)
    }
    modal.querySelector('[data-modal-like]').onclick = () => {
      toggleLike(post.id, false)
      openPostModal(post.id)
    }
    modal.querySelectorAll('[data-quick-reply]').forEach((btn) => {
      btn.onclick = () => submitComment(post.id, btn.getAttribute('data-quick-reply'), true)
    })
    document.getElementById('postModalForm').onsubmit = (e) => {
      e.preventDefault()
      const input = e.target.querySelector('input')
      const val = (input.value || '').trim()
      if (!val) return
      input.value = ''
      submitComment(post.id, val, true)
    }
  }

  function submitComment(postId, text, reopenModal) {
    const post = POSTS.find((p) => p.id === postId)
    if (!post) return
    const cat = CAT_BY_ID[post.catId]
    if (!state.customComments[postId]) state.customComments[postId] = []
    state.customComments[postId].push({
      catId: null,
      handle: state.userName ? state.userName.toLowerCase().replace(/\s+/g, '.') : 'you.global',
      isCoparent: isCoparent(cat.id),
      text,
      time: 'just now',
    })
    saveState()
    if (currentView === 'home') renderFeed()
    if (reopenModal) openPostModal(postId)
    showToast(`Comment posted — ${cat.name}'s AI Agent is typing...`)

    setTimeout(() => {
      const replyList = cat.agentReplies || ['Meow! Thanks for visiting my live cam!']
      const reply = replyList[Math.floor(Math.random() * replyList.length)]
      state.customComments[postId].push({
        catId: cat.id,
        handle: cat.handle,
        text: reply,
        time: 'just now',
      })
      saveState()
      if (currentView === 'home') renderFeed()
      const modal = document.getElementById('postModal')
      if (modal && !modal.classList.contains('hidden')) openPostModal(postId)
      showToast(`${cat.name} replied to your comment! 🐾`)
    }, 750)
  }

  // ── 16. Recovery Modal ──
  function openRecoveryModal(catId) {
    const cat = CAT_BY_ID[catId]
    const modal = document.getElementById('recoveryModal')
    if (!cat || !modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog">
        <div class="mp-dialog-head">
          <h2>🩺 ${esc(cat.name)}'s Verified Recovery Arc</h2>
          <button type="button" class="mp-close-btn" data-close-modal="recoveryModal">×</button>
        </div>
        <div class="mp-dialog-body">
          ${renderRecoveryCardHtml(cat, false)}
        </div>
      </div>
    `
  }

  // ── 17. Co-Parent ($9.9/mo) Subscription Sheet ──
  function openCoparentModal(catId) {
    const cat = CAT_BY_ID[catId]
    const modal = document.getElementById('coparentModal')
    if (!cat || !modal) return

    let selectedTier = 'basic'
    const existing = state.coparentCats.find((x) => x.catId === cat.id)
    const wallNames = cat.coparentWall.concat(
      existing ? [`${existing.name || 'You'} · Global 💛`] : []
    )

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
              <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid var(--border-soft)" />
              <div>
                <div style="font-weight:800;font-size:15px">${esc(cat.name)} <span style="color:var(--muted);font-weight:500">@${esc(cat.handle)}</span></div>
                <div style="font-size:12.5px;color:var(--muted)">${esc(cat.shelter)} · ${esc(cat.statusTag)}</div>
              </div>
            </div>

            <div class="mp-tier-grid">
              <button type="button" class="mp-tier-card ${selectedTier === 'basic' ? 'active' : ''}" data-pick-tier="basic">
                <div style="font-size:12px;font-weight:700;color:var(--muted)">Digital Co-Parent</div>
                <div class="mp-tier-price">$9.90<span style="font-size:12px;font-weight:500">/mo</span></div>
                <div style="font-size:11.5px;color:var(--muted);margin-top:4px">Funds wet food &amp; litter</div>
              </button>
              <button type="button" class="mp-tier-card ${selectedTier === 'hero' ? 'active' : ''}" data-pick-tier="hero">
                <div style="font-size:12px;font-weight:700;color:#d62976">Medical Hero ⭐</div>
                <div class="mp-tier-price">$19.90<span style="font-size:12px;font-weight:500">/mo</span></div>
                <div style="font-size:11.5px;color:var(--muted);margin-top:4px">Funds vet labs &amp; dental/FIP care</div>
              </button>
            </div>

            <ul class="mp-perk-list">
              <li><span>📹</span><span><strong>24/7 HD Live Bowl &amp; Room Cam</strong> access for ${esc(cat.name)}</span></li>
              <li><span>📩</span><span><strong>Weekly English DM Report</strong> + lab milestones from ${esc(cat.name)}'s AI Agent</span></li>
              <li><span>📱</span><span><strong>iPhone Home Screen Live Widget</strong> with daily bowl cam snaps</span></li>
              <li><span>💛</span><span>Your name on <strong>${esc(cat.name)}'s Co-Parent Wall</strong> (${getCatCoparentCount(cat)} active)</span></li>
            </ul>

            <form id="coparentForm" style="display:flex;flex-direction:column;gap:10px">
              <input class="mp-input" type="text" name="name" placeholder="Your first name & city (e.g. Alex · Austin)" value="${esc(state.userName || '')}" required />
              <input class="mp-input" type="email" name="email" placeholder="Email for weekly DM & cam access" value="${esc(state.userEmail || '')}" required />
              <button type="submit" class="mp-btn-primary" style="justify-content:center;padding:12px">
                ${existing ? `Update Co-Parenting for ${esc(cat.name)}` : `Start Co-Parenting (${selectedTier === 'basic' ? '$9.90/mo' : '$19.90/mo'})`}
              </button>
            </form>

            <div style="margin-top:10px;font-size:11.5px;color:var(--muted);text-align:center">
              Prototype Preview · Stripe checkout coming in v1.1 · No card is charged today.
            </div>

            <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border-soft)">
              <div style="font-size:12px;font-weight:700;color:var(--muted)">Current Co-Parents of ${esc(cat.name)}</div>
              <div class="mp-wall-chips">
                ${wallNames.map((w) => `<span class="mp-wall-chip">${esc(w)}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `

      modal.querySelectorAll('[data-pick-tier]').forEach((btn) => {
        btn.onclick = () => {
          selectedTier = btn.getAttribute('data-pick-tier')
          draw()
        }
      })

      document.getElementById('coparentForm').onsubmit = (e) => {
        e.preventDefault()
        const name = (e.target.name.value || '').trim()
        const email = (e.target.email.value || '').trim()
        state.userName = name
        state.userEmail = email
        const tierLabel = selectedTier === 'basic' ? 'Digital Co-Parent · $9.90/mo' : 'Medical Hero · $19.90/mo'
        const idx = state.coparentCats.findIndex((x) => x.catId === cat.id)
        if (idx >= 0) {
          state.coparentCats[idx] = { catId: cat.id, name, email, tierLabel }
        } else {
          state.coparentCats.push({ catId: cat.id, name, email, tierLabel })
        }
        saveState()
        updateCoparentBadges()
        closeModal('coparentModal')
        showToast(`Welcome to ${cat.name}'s Co-Parent Wall! 💛`)
        if (currentView === 'home') {
          renderFeed()
          renderRightRail()
        } else if (currentView === 'profile') {
          renderProfileView(cat.id)
        } else if (currentView === 'coparents') {
          renderCoparentsView()
        } else if (currentView === 'recovery') {
          renderRecoveryView()
        }
      }
    }

    draw()
  }

  // ── 18. How Mewpono Works Modal ──
  function openInfoModal() {
    const modal = document.getElementById('infoModal')
    if (!modal) return
    modal.classList.remove('hidden')
    modal.innerHTML = `
      <div class="mp-dialog">
        <div class="mp-dialog-head">
          <h2>🐾 Proof of Real Cat · How Mewpono Works</h2>
          <button type="button" class="mp-close-btn" data-close-modal="infoModal">×</button>
        </div>
        <div class="mp-dialog-body" style="display:flex;flex-direction:column;gap:12px;font-size:13.5px">
          <p style="margin:0"><strong>Mewpono</strong> is an Instagram-style home where every account belongs to a <strong>100% real rescue cat</strong> — never AI-generated cat photos.</p>
          <div class="mp-lab-box">
            <strong>1. Real Shelter Bowl Cams</strong>
            <div style="color:var(--muted);margin-top:2px">When a rescue cat visits a bowl cam, computer vision identifies the cat, scores facial comfort (FGS), and logs the meal automatically.</div>
          </div>
          <div class="mp-lab-box">
            <strong>2. Each Cat Has an AI Agent</strong>
            <div style="color:var(--muted);margin-top:2px">Rescue volunteers are too busy caring for cats to run social media. Each cat's AI Agent turns real camera moments &amp; vet labs into daily English stories and roommate banter.</div>
          </div>
          <div class="mp-lab-box">
            <strong>3. Cross-Border Co-Parenting ($9.9/mo)</strong>
            <div style="color:var(--muted);margin-top:2px">Cat lovers in the US &amp; worldwide subscribe for live cam access, weekly DM reports, and recovery updates — directly funding wet food and vet bills.</div>
          </div>
          <button type="button" class="mp-btn-primary" style="justify-content:center" data-close-modal="infoModal">Back to Mewpono</button>
        </div>
      </div>
    `
  }

  function closeModal(id) {
    const el = document.getElementById(id)
    if (el) {
      el.classList.add('hidden')
      el.innerHTML = ''
    }
  }

  // ── 19. Post Interactions (Like / Double-Tap Boop / Follow / Save / Carousel) ──
  function toggleLike(postId, forceLike) {
    const idx = state.likedPosts.indexOf(postId)
    let nowLiked = false
    if (forceLike) {
      if (idx === -1) state.likedPosts.push(postId)
      nowLiked = true
    } else if (idx >= 0) {
      state.likedPosts.splice(idx, 1)
      nowLiked = false
    } else {
      state.likedPosts.push(postId)
      nowLiked = true
    }
    saveState()
    if (currentView === 'home') renderFeed()
    return nowLiked
  }

  function triggerHeartBurst(postId) {
    const burst = document.getElementById('burst_' + postId)
    if (!burst) return
    burst.classList.remove('pop')
    void burst.offsetWidth
    burst.classList.add('pop')
  }

  function toggleFollow(catId) {
    const idx = state.followedCats.indexOf(catId)
    const cat = CAT_BY_ID[catId]
    if (idx >= 0) {
      state.followedCats.splice(idx, 1)
      showToast(`Unfollowed @${cat.handle}`)
    } else {
      state.followedCats.push(catId)
      showToast(`Following @${cat.handle} 🐾`)
    }
    saveState()
    if (currentView === 'home') renderFeed()
    if (currentView === 'profile' && activeProfileCatId === catId) renderProfileView(catId)
  }

  function toggleSave(postId) {
    const idx = state.savedPosts.indexOf(postId)
    if (idx >= 0) {
      state.savedPosts.splice(idx, 1)
      showToast('Removed from saved')
    } else {
      state.savedPosts.push(postId)
      showToast('Saved to bookmarks')
    }
    saveState()
    if (currentView === 'home') renderFeed()
  }

  // ── 20. Delegated Event Listeners ──
  let lastTapTime = 0
  let lastTapPost = ''

  document.addEventListener('click', (e) => {
    const target = e.target

    // Close modals by close button or backdrop click
    const closeBtn = target.closest('[data-close-modal]')
    if (closeBtn) {
      closeModal(closeBtn.getAttribute('data-close-modal'))
      return
    }
    if (target.classList.contains('mp-modal')) {
      closeModal(target.id)
      return
    }
    if (target.id === 'storyModal') {
      closeStory()
      return
    }

    // Sidebar / mobile nav switching
    const navBtn = target.closest('[data-view]')
    if (navBtn) {
      setView(navBtn.getAttribute('data-view'))
      return
    }

    const jumpBtn = target.closest('[data-jump]')
    if (jumpBtn) {
      setView(jumpBtn.getAttribute('data-jump'))
      return
    }

    // Feed filter chips
    const filterChip = target.closest('#feedFilters [data-filter]')
    if (filterChip) {
      currentFilter = filterChip.getAttribute('data-filter')
      document.querySelectorAll('#feedFilters .mp-chip').forEach((c) => {
        c.classList.toggle('active', c === filterChip)
      })
      renderFeed()
      return
    }

    // Profile tabs
    const profTab = target.closest('[data-profile-tab]')
    if (profTab && activeProfileCatId) {
      activeProfileTab = profTab.getAttribute('data-profile-tab')
      renderProfileView(activeProfileCatId)
      return
    }

    // Carousel arrows
    const prevBtn = target.closest('[data-slide-prev]')
    if (prevBtn) {
      e.stopPropagation()
      const pid = prevBtn.getAttribute('data-slide-prev')
      carouselIndex[pid] = Math.max(0, (carouselIndex[pid] || 0) - 1)
      renderFeed()
      return
    }
    const nextBtn = target.closest('[data-slide-next]')
    if (nextBtn) {
      e.stopPropagation()
      const pid = nextBtn.getAttribute('data-slide-next')
      const post = POSTS.find((p) => p.id === pid)
      if (post) {
        carouselIndex[pid] = Math.min(post.images.length - 1, (carouselIndex[pid] || 0) + 1)
        renderFeed()
      }
      return
    }

    // Open Story / AI Intro / Live Cam
    const storyBtn = target.closest('[data-open-story]')
    if (storyBtn) {
      const cid = storyBtn.getAttribute('data-open-story')
      const slide = storyBtn.getAttribute('data-story-slide') || 0
      openStory(cid, slide)
      return
    }

    // Open Cat Profile
    const profBtn = target.closest('[data-open-profile]')
    if (profBtn) {
      openProfile(profBtn.getAttribute('data-open-profile'))
      return
    }

    // Open Recovery Modal
    const recBtn = target.closest('[data-open-recovery]')
    if (recBtn) {
      openRecoveryModal(recBtn.getAttribute('data-open-recovery'))
      return
    }

    // Open Co-Parent Modal
    const cpBtn = target.closest('[data-open-coparent]')
    if (cpBtn) {
      openCoparentModal(cpBtn.getAttribute('data-open-coparent'))
      return
    }

    // Open Post Modal
    const postBtn = target.closest('[data-open-post]')
    if (postBtn) {
      openPostModal(postBtn.getAttribute('data-open-post'))
      return
    }

    // Like / Follow / Save / Share
    const likeBtn = target.closest('[data-toggle-like]')
    if (likeBtn) {
      const pid = likeBtn.getAttribute('data-toggle-like')
      const liked = toggleLike(pid, false)
      if (liked) showToast('Booped! 🐾')
      return
    }
    const followBtn = target.closest('[data-toggle-follow]')
    if (followBtn) {
      toggleFollow(followBtn.getAttribute('data-toggle-follow'))
      return
    }
    const saveBtn = target.closest('[data-toggle-save]')
    if (saveBtn) {
      toggleSave(saveBtn.getAttribute('data-toggle-save'))
      return
    }
    const shareBtn = target.closest('[data-share-cat]')
    if (shareBtn) {
      const cat = CAT_BY_ID[shareBtn.getAttribute('data-share-cat')]
      const url = window.location.origin + window.location.pathname + '#cat=' + cat.handle
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast(`Copied @${cat.handle}'s link!`)).catch(() => showToast(url))
      } else {
        showToast(`Share link: #cat=${cat.handle}`)
      }
      return
    }

    // Double-tap on post photo to Boop!
    const mediaWrap = target.closest('[data-media-post]')
    if (mediaWrap && !target.closest('[data-open-story]')) {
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

  // Inline comment submit
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-comment-form]')
    if (!form) return
    e.preventDefault()
    const pid = form.getAttribute('data-comment-form')
    const input = form.querySelector('input')
    const val = (input.value || '').trim()
    if (!val) return
    input.value = ''
    submitComment(pid, val, false)
  })

  // Keyboard shortcuts (Escape closes modals/story)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeStory()
      closeModal('postModal')
      closeModal('recoveryModal')
      closeModal('coparentModal')
      closeModal('infoModal')
    }
  })

  // Brand & utility buttons
  const sidebarBrand = document.getElementById('sidebarBrand')
  const mobileBrand = document.getElementById('mobileBrand')
  if (sidebarBrand) sidebarBrand.onclick = (e) => { e.preventDefault(); setView('home') }
  if (mobileBrand) mobileBrand.onclick = (e) => { e.preventDefault(); setView('home') }

  const mobileLiveBtn = document.getElementById('mobileLiveBtn')
  const mobileCoparentBtn = document.getElementById('mobileCoparentBtn')
  if (mobileLiveBtn) mobileLiveBtn.onclick = () => setView('live')
  if (mobileCoparentBtn) mobileCoparentBtn.onclick = () => setView('coparents')

  const openHowItWorksBtn = document.getElementById('openHowItWorksBtn')
  const railSwitchBtn = document.getElementById('railSwitchBtn')
  if (openHowItWorksBtn) openHowItWorksBtn.onclick = openInfoModal
  if (railSwitchBtn) railSwitchBtn.onclick = openInfoModal

  // Live ticking shelter clocks
  function tickClocks() {
    const nowStr = shelterClockNow()
    const railClock = document.getElementById('railClock')
    if (railClock) railClock.textContent = nowStr
    document.querySelectorAll('.js-live-clock').forEach((el) => {
      el.textContent = nowStr
    })
  }
  setInterval(tickClocks, 1000)

  // Deep-link hash routing (#cat=<handle>, #live, #recovery, #explore, #coparents)
  function bootFromHash() {
    const hash = window.location.hash || ''
    if (hash.startsWith('#cat=')) {
      const handle = decodeURIComponent(hash.slice(5))
      const cat = CAT_BY_HANDLE[handle] || CAT_BY_ID[handle]
      if (cat) {
        openProfile(cat.id)
        return
      }
    } else if (hash === '#live') {
      setView('live')
      return
    } else if (hash === '#recovery') {
      setView('recovery')
      return
    } else if (hash === '#explore') {
      setView('explore')
      return
    } else if (hash === '#coparents') {
      setView('coparents')
      return
    }
    setView('home')
  }

  window.addEventListener('hashchange', bootFromHash)

  // Boot!
  updateCoparentBadges()
  bootFromHash()
  tickClocks()
})()
