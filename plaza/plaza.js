/* Mewpono 1.0 (v29) — Clutter-Free Real Rescue Cat Experience
   Where AI Works for Pets.
   - 2 Tabs Only: Today | My Cats
   - 85% Pure 100% Real Camera Photos (Zero AI pet imagery, zero lip-sync mouth CGI)
   - Hold/Tap Bowl Cam raw peek + Deadpan Inner-Monologue Voiceover + Rescue Arc Slider & AI-Translated Chinese Vet Slip
   - Two-Line Editorial Contrast (Cat Claim vs. AI Cam Fact-Check) + Roommate Cat Banter
   - Single Floating $9.90 Feed Capsule -> Warm Oat Half-Screen Drawer -> iPhone Widget + Co-Parent Card + Personalized Thank-You */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v29_clean_state'

  const FOOD_DROPS = [
    {
      id: 'pate',
      emoji: '🥫',
      shortTitle: '6 Wet Pate Cans',
      fullTitle: '6× Duck & Chicken Pate Cans',
      note: 'Grain-free recovery favorite',
      ctaText: 'Send 6 Wet Cans · $9.90',
    },
    {
      id: 'kibble',
      emoji: '🥣',
      shortTitle: '1.5 kg Kibble',
      fullTitle: '1.5 kg Freeze-Dried Salmon Kibble',
      note: 'Fills Bowl #1 & #2 all week',
      ctaText: 'Send 1.5 kg Kibble · $9.90',
    },
    {
      id: 'dewormer',
      emoji: '🛡️',
      shortTitle: '1 Spot-On Care',
      fullTitle: '1× Monthly Flea & Dewormer Drop',
      note: 'Full month parasite shield',
      ctaText: 'Send Monthly Shield · $9.90',
    },
  ]

  // 8 Real Headliner Rescue Cats at Hangzhou Cat Haven (100% Real Camera Photos)
  const CATS = [
    {
      id: 'rusty',
      name: 'Rusty',
      station: 'Bowl #2 Regular',
      timeAgo: '14m ago',
      spotsFilled: 8,
      spotsMax: 10,
      freshToday: true,
      isDemo: true,
      license: 'Wikimedia Commons · Series "Jule" (CC BY-SA 3.0)',
      avatar: './demo/series/jule-09.jpg',
      rawCamPhoto: './demo/series/jule-07.jpg',
      rawCamStamp: 'RAW · BOWL CAM #2 · 17:42:08',
      beforePhoto: './demo/series/jule-01.jpg',
      beforeLabel: 'Week 8 Intake · 0.65 kg',
      afterLabel: 'Today · 4.30 kg Boss',
      arcPillLabel: '0.65 → 4.3 kg',
      vetPhoto: './demo/series/vet-04.jpg',
      photos: [
        './demo/series/jule-09.jpg',
        './demo/series/jule-08.jpg',
        './demo/series/jule-07.jpg',
        './demo/series/jule-06.jpg',
        './demo/series/jule-05.jpg',
        './demo/series/jule-04.jpg',
        './demo/series/jule-03.jpg',
        './demo/series/jule-02.jpg',
        './demo/series/jule-01.jpg',
      ],
      catClaim: '“I literally haven’t seen a single crumb of duck pate in three days. Wasting away over here.”',
      aiFactCheck: 'Ate 44g of duck pate at Bowl #2 eighteen minutes ago, then hip-checked Bella clean out of frame.',
      voDuration: '0:08',
      voScript: 'Technically, Bowl Number Two didn’t have Bella’s name on it. And forty-four grams is barely an appetizer.',
      likes: 1642,
      widgetQuip: 'Just cleared Bowl #2. Zero regrets.',
      vetSlipCn: {
        clinic: '杭州西湖猫科诊所 · 救助复查单',
        caseNo: '档案号 HZ-014 · 橘白幼猫 (Rusty)',
        lines: [
          '入站初诊：8周龄，体重 0.65kg，重度口炎拒食',
          '今日复查：体重 4.30kg（+3.65kg），口腔黏膜全愈',
          '医嘱结论：炎症指标 SAA 降至 2.1，准予停药正常干饭',
        ],
        stamp: '西湖猫科·复查合格',
      },
      vetSlipEn: {
        headline: 'Mouth soreness 100% healed · Weight 6.6× since rescue',
        points: [
          'Arrived at 8 weeks weighing just 0.65 kg (1.4 lbs) and too sore to chew.',
          'Today: 4.30 kg (9.5 lbs), gums completely healthy, inflammation marker back to normal (2.1 mg/L).',
          'Cleared for full wet-food meals — currently the fastest sprinter at Bowl #2.',
        ],
      },
      banter: [
        { catId: 'bella', text: 'You pushed my entire face out of Bowl #2 at 17:42. It’s literally on camera.' },
        { catId: 'mochi', text: 'Save the starving-orphan act, bro. We all heard you burp on the sunroom rug.' },
      ],
      aiReplies: [
        'Look, camera lenses distort perspective. Bella simply yielded the lane.',
        'My intern is leaking confidential feeder data again. Send duck pate to settle this.',
        '4.3 kilograms of pure athletic muscle requires four meals a day minimum.',
      ],
    },
    {
      id: 'mochi',
      name: 'Mochi',
      station: 'Feeder #1 Legend',
      timeAgo: '32m ago',
      spotsFilled: 9,
      spotsMax: 10,
      freshToday: true,
      isDemo: true,
      license: 'NineLivesCat Own Real Archive (Tuantuan) + CC0 Vet Cone Reference',
      avatar: '../media/cat-tuantuan.jpg',
      rawCamPhoto: './demo/real-cat-bsh-1.jpg',
      rawCamStamp: 'RAW · CERAMIC BOWL CAM · 17:19:44',
      beforePhoto: '../media/cat-tuantuan-kitten.jpg',
      beforeLabel: 'Day 1 · 1.2 lb Kitten',
      afterLabel: 'Day 84 · 11.9 lb Boss',
      arcPillLabel: '1.2 → 11.9 lb',
      vetPhoto: './demo/series/vet-01.jpg',
      photos: [
        '../media/cat-tuantuan.jpg',
        './demo/real-cat-bsh-1.jpg',
        './demo/series/vet-02.jpg',
        './demo/series/vet-01.jpg',
        '../media/cat-tuantuan-kitten.jpg',
      ],
      catClaim: '“The wide-angle feeder camera adds at least four pounds. This is winter fluff, not dinner.”',
      aiFactCheck: 'Visited Feeder #1 five times since noon and fell asleep with his chin resting inside the ceramic dish.',
      voDuration: '0:08',
      voScript: 'Check my Day One soup-mug photo before you judge me. Being this round is a medical triumph.',
      likes: 2190,
      widgetQuip: 'Chin currently parked inside Bowl #1.',
      vetSlipCn: {
        clinic: '杭州猫舍成长与拆圈档案 · 团团 (Mochi)',
        caseNo: '档案号 HZ-002 · 银渐层短毛',
        lines: [
          '救助初期：体重仅 0.55kg（茶杯大小），佩戴伊丽莎白圈护理',
          '第84天复查：体重 5.40kg，白球比 0.78，拆圈毕业',
          '医嘱结论：体态圆润结实，食欲全场第一',
        ],
        stamp: '九龄实拍·拆圈毕业',
      },
      vetSlipEn: {
        headline: 'Graduated from 1.2-lb palm kitten & cone era to 11.9-lb round boss',
        points: [
          'NineLives own real cat archive: started as a tiny 0.55 kg (1.2 lb) kitten.',
          'Powered through his plastic recovery cone weeks without missing a single dinner bell.',
          'Now 5.40 kg (11.9 lbs) with spotless bloodwork (A/G 0.78) and zero neck visible.',
        ],
      },
      banter: [
        { catId: 'rusty', text: 'Respect honestly. Your neck completely vanished somewhere around Day 60.' },
        { catId: 'tiedan', text: 'Leave at least three salmon kibbles for the evening shift, Mochi.' },
      ],
      aiReplies: [
        'Spherical is an aerodynamic shape. Ask any physicist.',
        'The ceramic bowl just happens to match the exact curvature of my chin.',
        'Retired my plastic cone forever—celebrating with fifth supper.',
      ],
    },
    {
      id: 'bella',
      name: 'Bella',
      station: 'Window Sill #1',
      timeAgo: '51m ago',
      spotsFilled: 8,
      spotsMax: 10,
      freshToday: true,
      isDemo: true,
      license: 'Wikimedia Commons · Series "Bella" (CC BY 2.0)',
      avatar: './demo/series/bella-08.jpg',
      rawCamPhoto: './demo/series/bella-07.jpg',
      rawCamStamp: 'RAW · FEEDER CAM #1 · 17:04:19',
      beforePhoto: './demo/series/bella-01.jpg',
      beforeLabel: 'Day 1 · 0.8 kg (A/G 0.36)',
      afterLabel: 'Day 84 · FIP Graduate',
      arcPillLabel: 'Day 1 → 84 FIP Free',
      vetPhoto: './demo/series/bella-02.jpg',
      photos: [
        './demo/series/bella-08.jpg',
        './demo/series/bella-07.jpg',
        './demo/series/bella-06.jpg',
        './demo/series/bella-05.jpg',
        './demo/series/bella-04.jpg',
        './demo/series/bella-03.jpg',
        './demo/series/bella-02.jpg',
        './demo/series/bella-01.jpg',
      ],
      catClaim: '“I gracefully allowed Rusty to eat first today because I am mature, poised, and above drama.”',
      aiFactCheck: 'Hissed twice at the pantry door, then quietly demolished 56g of chicken mousse at Feeder #1.',
      voDuration: '0:09',
      voScript: 'Eighty-four days of recovery earned me this winter mane. I don’t wrestle orange amateurs for Bowl Two.',
      likes: 2480,
      widgetQuip: 'Watching pigeons. Mane volume at 110%.',
      vetSlipCn: {
        clinic: '杭州西湖猫科诊所 · 传腹84天停针毕业单',
        caseNo: '档案号 HZ-009 · 长毛虎斑白 (Bella)',
        lines: [
          '初诊危重：体重 0.80kg，湿性传腹白球比(A/G)仅 0.36',
          '84天疗程终检：A/G 升至 0.78，SAA 由 168 降至 2.1 mg/L',
          '医嘱结论：腹水完全吸收，毛量暴增，正式停针毕业！',
        ],
        stamp: '84天传腹·正式毕业',
      },
      vetSlipEn: {
        headline: 'Officially graduated 84-day Wet FIP protocol!',
        points: [
          'Day 1 intake: fragile 0.80 kg kitten with critical 0.36 A/G ratio.',
          'Day 84 final bloodwork: A/G jumped to 0.78 and inflammation dropped 168 → 2.1 mg/L.',
          'Sleeps belly-up without tummy pain for the first time — winter ruff tripled in size.',
        ],
      },
      banter: [
        { catId: 'ellie', text: 'Glowing green eyes AND clean bloodwork, let Rusty keep his crumbs.' },
        { catId: 'rusty', text: 'Okay fine you get first dibs on Feeder #1 tomorrow morning ONLY.' },
      ],
      aiReplies: [
        '84 days of resilience and now my tail alone takes up half the window ledge.',
        'Chicken mousse > arguing with Rusty. Work smarter, not harder.',
        'Tell my Co-Parents my final blood panel came back 100% clear!',
      ],
    },
    {
      id: 'cola',
      name: 'Cola',
      station: 'Fountain & Top Shelf',
      timeAgo: '1h ago',
      spotsFilled: 6,
      spotsMax: 10,
      freshToday: true,
      isDemo: true,
      license: 'Wikimedia Commons · Series "Cola" (CC BY-SA 2.0) + Cone (CC BY-SA 4.0)',
      avatar: './demo/series/cola-01.jpg',
      rawCamPhoto: './demo/series/cola-08.jpg',
      rawCamStamp: 'RAW · FOUNTAIN CAM · 16:38:51',
      beforePhoto: './demo/series/vet-06.jpg',
      beforeLabel: 'Day 2 · Post-Op Cone',
      afterLabel: 'Day 30 · Cone Off!',
      arcPillLabel: 'Cone → Panther',
      vetPhoto: './demo/series/vet-06.jpg',
      photos: [
        './demo/series/cola-01.jpg',
        './demo/series/cola-08.jpg',
        './demo/series/cola-07.jpg',
        './demo/series/cola-06.jpg',
        './demo/series/cola-02.jpg',
        './demo/series/cola-03.jpg',
        './demo/series/vet-06.jpg',
        './demo/series/cola-04.jpg',
      ],
      catClaim: '“I have never worn a plastic lampshade cone in my life. Any photo claiming otherwise is doctored.”',
      aiFactCheck: 'Tap Rescue Arc on the photo — wore a clear cone for 12 days post-op; hit 7 water-fountain visits today.',
      voDuration: '0:08',
      voScript: 'That plastic cone ruined my aerodynamics for two weeks. Good luck catching me off the top shelf now.',
      likes: 1875,
      widgetQuip: '7th water fountain sip logged. Top shelf secured.',
      vetSlipCn: {
        clinic: '猫科泌尿急诊复查单 · 可乐 (Cola)',
        caseNo: '档案号 HZ-021 · 纯黑短毛',
        lines: [
          '急诊入院：急性尿闭导尿术后，佩戴透明伊丽莎白圈 12 天',
          '第30天复查：肌酐 248 → 118 μmol/L，尿比重恢复 1.032',
          '医嘱结论：正式拆圈！湿粮+流动饮水机日均饮水达 7 次',
        ],
        stamp: '泌尿康复·准予拆圈',
      },
      vetSlipEn: {
        headline: 'Cone retired forever · Kidney & hydration markers normalized',
        points: [
          'Survived emergency urinary blockage surgery and 12 grumpy days in a clear E-collar cone.',
          'Creatinine dropped from 248 → 118 μmol/L on an all-wet-pate + warm broth routine.',
          'Now visits the running fountain 7 times a day and owns the 6-foot cat tree penthouse.',
        ],
      },
      banter: [
        { catId: 'naro', text: 'From sad desk lamp to sleek house panther in 28 days.' },
        { catId: 'fiumi', text: 'Please stop launching off the cat tree during my 2 PM nap.' },
      ],
      aiReplies: [
        'Hydration is power. Wet pate + warm broth saved my nine lives.',
        'Delete the Day 2 cone photo immediately or I’m knocking a mug off the desk.',
        '42–0 undefeated against the feather wand since the cone came off.',
      ],
    },
    {
      id: 'ellie',
      name: 'Ellie',
      station: 'Office Desk Chair',
      timeAgo: '2h ago',
      spotsFilled: 7,
      spotsMax: 10,
      freshToday: true,
      isDemo: true,
      license: 'Wikimedia Commons · Series "Ellie" (CC BY 2.0) + Scale (CC BY-SA 4.0)',
      avatar: './demo/series/ellie-07.jpg',
      rawCamPhoto: './demo/series/ellie-05.jpg',
      rawCamStamp: 'RAW · OFFICE DESK CAM · 15:49:12',
      beforePhoto: './demo/series/ellie-01.jpg',
      beforeLabel: 'Day 1 · Sneezing Kitten',
      afterLabel: 'Day 45 · Chair Boss',
      arcPillLabel: 'Flu Clear · +420g',
      vetPhoto: './demo/series/vet-04.jpg',
      photos: [
        './demo/series/ellie-07.jpg',
        './demo/series/ellie-08.jpg',
        './demo/series/ellie-06.jpg',
        './demo/series/ellie-05.jpg',
        './demo/series/ellie-04.jpg',
        './demo/series/ellie-03.jpg',
        './demo/series/vet-04.jpg',
        './demo/series/ellie-01.jpg',
      ],
      catClaim: '“The volunteer stood up for four seconds to pour tea. Under sanctuary law, the swivel chair is mine.”',
      aiFactCheck: 'Held the ergonomic desk chair hostage for 3 hours straight; zero sneezes detected for 30 consecutive days.',
      voDuration: '0:08',
      voScript: 'When I arrived I was smaller than a plush mouse and sneezing nonstop. Now I run administration.',
      likes: 1730,
      widgetQuip: 'Chair still occupied. Volunteer sitting on a stool.',
      vetSlipCn: {
        clinic: '电子秤复查 & 鼻支转阴单 · Ellie',
        caseNo: '档案号 HZ-018 · 虎斑白短毛',
        lines: [
          '入园症状：幼猫疱疹病毒(FHV-1)喷嚏鼻塞，食欲仅 35%',
          '雾化第14天：生理盐水雾化治疗收官，拭子复测转阴',
          '上秤实拍：单月稳步增重 +420g，呼吸清亮无杂音',
        ],
        stamp: '鼻支转阴·上秤达标',
      },
      vetSlipEn: {
        headline: 'Cat flu (FHV-1) 100% cleared · +420g clinic scale jump',
        points: [
          'Arrived barely taller than a toy mouse with nonstop FHV-1 sneezing.',
          'Completed 14 days of gentle saline nebulizer care — zero congestion for a full month.',
          'Verified +420g weight gain on the digital vet scale (rewarded with two Churu tubes).',
        ],
      },
      banter: [
        { catId: 'rusty', text: 'Can confirm the human volunteer is still typing from a plastic stool.' },
        { catId: 'bella', text: 'Never surrender ergonomic lumbar support, Ellie.' },
      ],
      aiReplies: [
        'I am simply keeping the seat at optimal 38°C operating temperature.',
        'Zero sneezes, 100% executive authority over this desk.',
        'Pay rent in freeze-dried salmon cubes if you want the chair back.',
      ],
    },
    {
      id: 'naro',
      name: 'Naro',
      station: 'Patio Window',
      timeAgo: '3h ago',
      spotsFilled: 5,
      spotsMax: 10,
      freshToday: false,
      isDemo: true,
      license: 'Wikimedia Commons · Series "Naro" (CC BY-SA 4.0)',
      avatar: './demo/series/naro-06.jpg',
      rawCamPhoto: './demo/series/naro-08.jpg',
      rawCamStamp: 'RAW · PATIO FEEDER CAM · 14:58:02',
      beforePhoto: './demo/series/naro-01.jpg',
      beforeLabel: 'Day 1 · 39.8°C Voiceless',
      afterLabel: 'Day 24 · Full Opera Voice',
      arcPillLabel: 'Fever Gone · 4.5 kg',
      vetPhoto: './demo/series/naro-02.jpg',
      photos: [
        './demo/series/naro-06.jpg',
        './demo/series/naro-07.jpg',
        './demo/series/naro-08.jpg',
        './demo/series/naro-05.jpg',
        './demo/series/naro-04.jpg',
        './demo/series/naro-03.jpg',
        './demo/series/naro-02.jpg',
        './demo/series/naro-01.jpg',
      ],
      catClaim: '“Sitting quietly by the blossoms contemplating poetry. Definitely not yelling about dinner.”',
      aiFactCheck: 'Delivered a 9-second opera meow into the mic because supper service was two minutes behind schedule.',
      voDuration: '0:08',
      voScript: 'Three weeks ago I lost my voice in a freezing alley. Now my dinner countdown echoes down the hall.',
      likes: 1590,
      widgetQuip: 'Supper countdown begins in T-minus 12 minutes.',
      vetSlipCn: {
        clinic: '冬季呼吸道救助记录 · Naro',
        caseNo: '档案号 HZ-025 · 重点色混血',
        lines: [
          '雨夜入站：高烧 39.8°C，肺部啰音严重，喉咙沙哑失声',
          '第24天复查：体温 38.4°C 正常，肺音清亮，体重升至 4.50kg',
          '医嘱结论：完全康复，嗓门恢复至全院第一分贝',
        ],
        stamp: '退烧清肺·嗓音恢复',
      },
      vetSlipEn: {
        headline: 'From voiceless 39.8°C alley rescue to loudest purr in the house',
        points: [
          'Rescued from a damp alley running a 39.8°C fever, completely unable to meow.',
          'Three weeks of warm recovery care cleared his lungs and added +900g.',
          'Now famous for his ice-blue eyes and punctual 4:58 PM dinner aria.',
        ],
      },
      banter: [
        { catId: 'cola', text: 'Bro posed next to pink flowers like a French cologne commercial.' },
        { catId: 'fiumi', text: 'Who needs an alarm clock when Naro yells at 16:58 on the dot?' },
      ],
      aiReplies: [
        'Punctuality is a virtue. Two minutes late is practically famine.',
        'My blue eyes say poet; my stomach says open the salmon tin immediately.',
        'My lungs are clear and everyone in Hangzhou is going to hear about it.',
      ],
    },
    {
      id: 'fiumi',
      name: 'Fiumi',
      station: 'Sunbeam Rug #2',
      timeAgo: '4h ago',
      spotsFilled: 6,
      spotsMax: 10,
      freshToday: false,
      isDemo: true,
      license: 'Wikimedia Commons · Series "Fiumi" (CC BY 2.0)',
      avatar: './demo/series/fiumi-07.jpg',
      rawCamPhoto: './demo/series/fiumi-08.jpg',
      rawCamStamp: 'RAW · SUNROOM CAM #2 · 14:12:33',
      beforePhoto: './demo/series/fiumi-01.jpg',
      beforeLabel: 'Day 1 · Grade 3 Sore Gums',
      afterLabel: 'Day 26 · Zero Pain Napper',
      arcPillLabel: 'Dental Healed',
      vetPhoto: './demo/series/fiumi-02.jpg',
      photos: [
        './demo/series/fiumi-07.jpg',
        './demo/series/fiumi-08.jpg',
        './demo/series/fiumi-06.jpg',
        './demo/series/fiumi-05.jpg',
        './demo/series/fiumi-04.jpg',
        './demo/series/fiumi-03.jpg',
        './demo/series/fiumi-02.jpg',
        './demo/series/fiumi-01.jpg',
      ],
      catClaim: '“Brutal workload today. Had to rotate fifteen degrees left just to stay inside the afternoon sunbeam.”',
      aiFactCheck: 'Slept 16.4 hours out of 24, waking strictly to clear 48g of gentle salmon pate with zero gum soreness.',
      voDuration: '0:08',
      voScript: 'Ever since the vet fixed my sore teeth, chewing is effortless and napping is my full-time career.',
      likes: 1510,
      widgetQuip: 'Solar charging at 98%. Do not disturb.',
      vetSlipCn: {
        clinic: '口腔洁治与肠胃调理单 · Fiumi',
        caseNo: '档案号 HZ-027 · 金橘虎斑',
        lines: [
          '初诊记录：牙龈红肿指数 3 级，进食疼痛伴随软便(2/5)',
          '第26天复查：牙龈红肿降至 0 级痊愈，消化评分 5/5 理想',
          '医嘱结论：进食湿粮毫无抗拒，日均深度睡眠 15 小时以上',
        ],
        stamp: '牙科痊愈·安睡达标',
      },
      vetSlipEn: {
        headline: 'Gum inflammation Grade 3 → Grade 0 · Full appetite & deep rest',
        points: [
          'Came in guarding his mouth from Grade 3 gingivitis and sensitive digestion.',
          'Dental cleanup + gentle wet-pate diet eliminated all mouth pain within 26 days.',
          'Now logs 16 hours of belly-up sunbeam naps alongside his plush monkey.',
        ],
      },
      banter: [
        { catId: 'cola', text: 'Literally glowing like a buttered croissant on that rug.' },
        { catId: 'mochi', text: '16.4 hours of sleep? Teach me your productivity system.' },
      ],
      aiReplies: [
        'My AI intern handles the social media so I can focus on my 16-hour nap target.',
        'Zero toothaches = maximum salmon pate velocity.',
        'Rotating another 10 degrees right as the 4 PM sun shifts. Busy afternoon.',
      ],
    },
    {
      id: 'tiedan',
      name: 'Tiedan',
      station: 'Treat Cabinet Watch',
      timeAgo: '5h ago',
      spotsFilled: 7,
      spotsMax: 10,
      freshToday: false,
      isDemo: true,
      license: 'NineLivesCat Own Real Archive (Tiedan)',
      avatar: '../media/cat-tiedan-1.jpg',
      rawCamPhoto: '../media/cat-tiedan-2.jpg',
      rawCamStamp: 'RAW · PANTRY SHELF CAM · 13:05:27',
      beforePhoto: '../media/cat-tiedan-2.jpg',
      beforeLabel: 'Archive Day 1 · Shy Stare',
      afterLabel: 'Today · 4.9 kg Pantry Boss',
      arcPillLabel: 'Own Archive · 4.9 kg',
      vetPhoto: './demo/series/vet-02.jpg',
      photos: [
        '../media/cat-tiedan-1.jpg',
        '../media/cat-tiedan-2.jpg',
      ],
      catClaim: '“I wasn’t staring at the treat cabinet. I was conducting a structural inspection of the latch.”',
      aiFactCheck: 'Maintained unblinking eye contact with the freeze-dried chicken jar for 11 minutes until a volunteer caved.',
      voDuration: '0:08',
      voScript: 'Patience beats chaos. While Rusty and Bella argue at the bowl, the human hands snacks straight to me.',
      likes: 1680,
      widgetQuip: '11-minute staring contest won. Chicken secured.',
      vetSlipCn: {
        clinic: '九龄实拍原住民健康档案 · 铁蛋 (Tiedan)',
        caseNo: '档案号 HZ-003 · 九龄自有实拍档案',
        lines: [
          '体况评估：体重 4.90kg 肌肉匀称，心肺听诊清亮',
          '预防护理：年度三联疫苗与月度内外驱虫均已按期完成',
          '性格备注：极度沉稳，擅长用眼神说服志愿者开冻干罐',
        ],
        stamp: '九龄档案·体检全优',
      },
      vetSlipEn: {
        headline: 'NineLives own archive star · 4.90 kg solid health & vaccine cleared',
        points: [
          '100% authentic NineLivesCat family archive cat alongside Mochi (Tuantuan).',
          '4.90 kg prime condition, full annual vaccination and monthly parasite shield active.',
          'Undefeated staring-contest champion outside the freeze-dried chicken shelf.',
        ],
      },
      banter: [
        { catId: 'mochi', text: 'Silent psychological warfare works on volunteers every single time.' },
        { catId: 'ellie', text: 'Stay off my office chair and I won’t snitch about the extra chicken cube.' },
      ],
      aiReplies: [
        'Why bark or meow when one unblinking stare opens the jar in eleven minutes?',
        'Structural latch integrity confirmed. Also the chicken cubes were delicious.',
        'Tell Mochi night-shift negotiations went very well.',
      ],
    },
  ]

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        return {
          activeTab: parsed.activeTab === 'mycats' ? 'mycats' : 'today',
          selectedCatId: parsed.selectedCatId || 'rusty',
          patronName: parsed.patronName || 'Alex · Seattle',
          likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : [],
          fedCats: Array.isArray(parsed.fedCats) ? parsed.fedCats : [],
          userComments: parsed.userComments && typeof parsed.userComments === 'object' ? parsed.userComments : {},
        }
      }
    } catch (_) {}
    return {
      activeTab: 'today',
      selectedCatId: 'rusty',
      patronName: 'Alex · Seattle',
      likedIds: [],
      fedCats: [],
      userComments: {},
    }
  }

  let state = loadState()
  const photoIdxByCat = {}
  const arcOpenByCat = {}
  const rawCamLockedByCat = {}
  let playingVoCatId = null
  let voTimer = null
  let activeFoodChoiceId = 'pate'

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (_) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function getCat(catId) {
    return CATS.find((c) => c.id === catId) || CATS[0]
  }

  function getFedRecord(catId) {
    return state.fedCats.find((f) => f.catId === catId) || null
  }

  function getSpotStatus(cat) {
    const fed = getFedRecord(cat.id)
    const filled = Math.min(cat.spotsMax, cat.spotsFilled + (fed ? 1 : 0))
    return {
      fed,
      filled,
      max: cat.spotsMax,
      seatNumber: fed ? fed.seatNumber : Math.min(cat.spotsMax, cat.spotsFilled + 1),
    }
  }

  function showToast(msg) {
    const el = document.getElementById('mpToast')
    if (!el) return
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(showToast._t)
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2400)
  }

  // ── Deadpan Voiceover Engine (Web Speech API + Crisp Subtitle Overlay, Zero Lip-Sync CGI) ──
  function stopVoiceover() {
    clearTimeout(voTimer)
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch (_) {}
    }
    if (playingVoCatId) {
      const prevBtn = document.querySelector(`[data-vo-btn="${playingVoCatId}"]`)
      const prevSub = document.getElementById(`voSub_${playingVoCatId}`)
      if (prevBtn) prevBtn.classList.remove('playing')
      if (prevSub) prevSub.classList.remove('visible')
      playingVoCatId = null
    }
  }

  function playDeadpanVoice(catId, customText) {
    if (playingVoCatId === catId && !customText) {
      stopVoiceover()
      return
    }
    stopVoiceover()
    const cat = getCat(catId)
    const text = customText || cat.voScript
    playingVoCatId = catId

    const btn = document.querySelector(`[data-vo-btn="${catId}"]`)
    const sub = document.getElementById(`voSub_${catId}`)
    if (btn) btn.classList.add('playing')
    if (sub) {
      sub.innerHTML = `<span>“${esc(text)}”</span>`
      sub.classList.add('visible')
    }

    let handledBySpeech = false
    if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
      try {
        const u = new SpeechSynthesisUtterance(text)
        u.lang = 'en-US'
        u.rate = 0.96
        u.pitch = cat.id === 'bella' || cat.id === 'ellie' ? 1.08 : 0.88
        u.onend = () => {
          if (playingVoCatId === catId) stopVoiceover()
        }
        u.onerror = () => {}
        window.speechSynthesis.speak(u)
        handledBySpeech = true
      } catch (_) {}
    }

    const fallbackMs = Math.max(4200, Math.min(8500, text.length * 62))
    voTimer = setTimeout(() => {
      if (playingVoCatId === catId || !handledBySpeech) stopVoiceover()
    }, fallbackMs)
  }

  // ── Top Bar & Sticky Capsule Sync ──
  function syncChrome() {
    const tabToday = document.getElementById('tabBtnToday')
    const tabMyCats = document.getElementById('tabBtnMyCats')
    const viewToday = document.getElementById('viewToday')
    const viewMyCats = document.getElementById('viewMyCats')
    const badge = document.getElementById('myCatsCountBadge')

    const isToday = state.activeTab === 'today'
    tabToday.classList.toggle('active', isToday)
    tabToday.setAttribute('aria-selected', String(isToday))
    tabMyCats.classList.toggle('active', !isToday)
    tabMyCats.setAttribute('aria-selected', String(!isToday))

    viewToday.classList.toggle('hidden', !isToday)
    viewMyCats.classList.toggle('hidden', isToday)

    if (state.fedCats.length > 0) {
      badge.textContent = String(state.fedCats.length)
      badge.classList.remove('hidden')
    } else {
      badge.classList.add('hidden')
    }

    syncFloatingCapsule()
  }

  function syncFloatingCapsule() {
    const cat = getCat(state.selectedCatId)
    const sp = getSpotStatus(cat)
    const avatarEl = document.getElementById('stickyFeedAvatar')
    const labelEl = document.getElementById('stickyFeedLabel')
    const spotsEl = document.getElementById('stickyFeedSpots')
    if (!avatarEl || !labelEl || !spotsEl) return

    avatarEl.src = cat.avatar
    avatarEl.alt = cat.name
    if (sp.fed) {
      labelEl.textContent = `✓ Feeding ${cat.name} · Send Extra`
      spotsEl.textContent = `Co-Parent #${sp.seatNumber}/10`
    } else {
      labelEl.textContent = `Feed ${cat.name} · $9.90`
      spotsEl.textContent = `${sp.filled}/${sp.max} spots`
    }
  }

  // ── Render Headliner Cat Story Rings ──
  function renderStoriesBar() {
    const track = document.getElementById('catStoriesTrack')
    if (!track) return
    track.innerHTML = CATS.map((cat) => {
      const isAct = cat.id === state.selectedCatId
      const fed = getFedRecord(cat.id)
      return `
        <button type="button" class="mp-story-pill ${cat.freshToday ? 'fresh' : ''} ${isAct ? 'active' : ''}" data-select-cat="${esc(cat.id)}" aria-label="Switch to ${esc(cat.name)}">
          <span class="mp-story-ring">
            <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            ${fed ? '<span class="mp-story-fed-dot" title="You feed this cat">♥</span>' : ''}
          </span>
          <span class="mp-story-name">${esc(cat.name)}</span>
        </button>
      `
    }).join('')
  }

  // ── Render Single Cat Editorial Card ──
  function renderCatCardHtml(cat, isSpotlight) {
    const sp = getSpotStatus(cat)
    const pIdx = photoIdxByCat[cat.id] || 0
    const curPhoto = cat.photos[pIdx] || cat.photos[0]
    const isArc = !!arcOpenByCat[cat.id]
    const isRaw = !!rawCamLockedByCat[cat.id]
    const liked = state.likedIds.includes(cat.id)
    const likeCount = cat.likes + (liked ? 1 : 0)
    const extraComments = state.userComments[cat.id] || []

    return `
      <article class="mp-card" id="card_${esc(cat.id)}" data-cat-card="${esc(cat.id)}">
        <div class="mp-card-head">
          <button type="button" class="mp-cat-identity" data-select-cat="${esc(cat.id)}">
            <img class="mp-cat-avatar" src="${esc(cat.avatar)}" alt="${esc(cat.name)}" loading="lazy" />
            <div>
              <div class="mp-cat-title-row">
                <h2 class="mp-cat-name">${esc(cat.name)}</h2>
                ${cat.isDemo ? '<span class="mp-demo-micro">DEMO</span>' : ''}
              </div>
              <div class="mp-cat-sub">
                <span>${esc(cat.station)}</span>
                <span>·</span>
                <span>${esc(cat.timeAgo)}</span>
              </div>
            </div>
          </button>

          <button type="button" class="mp-spots-chip ${sp.fed ? 'is-fed' : ''}" data-open-feed="${esc(cat.id)}">
            ${sp.fed ? `✓ Seat #${sp.seatNumber}/10` : `${sp.filled}/${sp.max} spots`}
          </button>
        </div>

        <!-- 85% Pure 4:5 Real Cat Frame -->
        <div class="mp-frame ${isRaw && !isArc ? 'is-raw-cam' : ''}" id="frame_${esc(cat.id)}" data-dbllike="${esc(cat.id)}">
          <img class="mp-frame-img" src="${esc(curPhoto)}" alt="${esc(cat.name)} real sanctuary photo" loading="${isSpotlight ? 'eager' : 'lazy'}" />
          <img class="mp-frame-img raw-layer" src="${esc(cat.rawCamPhoto)}" alt="${esc(cat.name)} raw feeder cam" loading="lazy" />

          <div class="mp-raw-stamp">${esc(cat.rawCamStamp)}</div>

          ${
            isArc
              ? `
            <div class="mp-arc-stage">
              <div class="mp-arc-after"><img src="${esc(cat.photos[0])}" alt="${esc(cat.afterLabel)}" /></div>
              <div class="mp-arc-before" id="arcBefore_${esc(cat.id)}"><img src="${esc(cat.beforePhoto)}" alt="${esc(cat.beforeLabel)}" /></div>
              <div class="mp-arc-line" id="arcLine_${esc(cat.id)}"><div class="mp-arc-knob">↔</div></div>
              <input type="range" class="mp-arc-range" min="6" max="94" value="50" data-arc-slider="${esc(cat.id)}" aria-label="Drag to compare Day 1 intake vs today" />
              <span class="mp-arc-label left">${esc(cat.beforeLabel)}</span>
              <span class="mp-arc-label right">${esc(cat.afterLabel)}</span>
            </div>
          `
              : `
            <!-- Top-Right Zero-Second Authenticity Peek: Hold or Tap for Unfiltered Feeder Cam -->
            <button type="button" class="mp-glass-btn top-right ${isRaw ? 'active' : ''}" data-raw-peek="${esc(cat.id)}" title="Hold or tap for unfiltered feeder camera">
              <span class="mp-cam-dot"></span>
              <span>${isRaw ? 'Raw Cam On' : 'Bowl Cam'}</span>
            </button>

            <!-- Deadpan Inner-Monologue Voiceover Pill (100% Real Unedited Pixels + Voice) -->
            <button type="button" class="mp-glass-btn bottom-left ${playingVoCatId === cat.id ? 'playing' : ''}" data-vo-btn="${esc(cat.id)}">
              <span class="mp-wave"><i></i><i></i><i></i></span>
              <span>Excuse · ${esc(cat.voDuration)}</span>
            </button>
          `
          }

          <!-- Bottom-Right Rescue Arc Toggle -->
          <button type="button" class="mp-glass-btn bottom-right ${isArc ? 'active' : ''}" data-toggle-arc="${esc(cat.id)}">
            <span>${isArc ? '✕ Back to Today' : `Rescue Arc · ${cat.arcPillLabel}`}</span>
          </button>

          <div class="mp-vo-subtitle" id="voSub_${esc(cat.id)}"></div>

          <div class="mp-heart-pop" id="heartPop_${esc(cat.id)}" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="76" height="76" fill="#FF7A70"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
        </div>

        <!-- Signature Two-Line Contrast Typography: Cat Claim vs. Thin Coral Hairline AI Receipt -->
        <div class="mp-copy-block">
          <p class="mp-cat-claim">${esc(cat.catClaim)}</p>
          <p class="mp-ai-receipt">
            <strong>${esc(cat.name)}’s AI</strong> · ${esc(cat.aiFactCheck)}
          </p>
        </div>

        <!-- Quiet Meta Row: Heart Boop + Chinese Vet Slip (AI Translated) + Real Photo Series Stepper -->
        <div class="mp-meta-bar">
          <div class="mp-meta-left">
            <button type="button" class="mp-like-btn ${liked ? 'liked' : ''}" data-like-cat="${esc(cat.id)}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span>${likeCount.toLocaleString()}</span>
            </button>

            <button type="button" class="mp-vet-link" data-open-vetslip="${esc(cat.id)}">
              <span>Vet slip · AI translated</span>
            </button>
          </div>

          ${
            cat.photos.length > 1 && !isArc
              ? `
            <div class="mp-photo-stepper">
              <button type="button" class="mp-step-arrow" data-step-photo="${esc(cat.id)}" data-dir="-1" aria-label="Previous real photo">‹</button>
              <span>${pIdx + 1}/${cat.photos.length}</span>
              <button type="button" class="mp-step-arrow" data-step-photo="${esc(cat.id)}" data-dir="1" aria-label="Next real photo">›</button>
            </div>
          `
              : ''
          }
        </div>

        <!-- Roommate Cat Banter + Instant In-Character AI Reply -->
        <div class="mp-comments">
          ${cat.banter
            .map((b) => {
              const mate = getCat(b.catId)
              return `
              <div class="mp-comment-row">
                <button type="button" data-select-cat="${esc(mate.id)}">
                  <img class="mp-comment-avatar" src="${esc(mate.avatar)}" alt="${esc(mate.name)}" loading="lazy" />
                </button>
                <div>
                  <button type="button" class="mp-comment-author" data-select-cat="${esc(mate.id)}">${esc(mate.name)}</button>
                  <span class="mp-roommate-tag">Roommate</span>
                  <span>${esc(b.text)}</span>
                </div>
              </div>
            `
            })
            .join('')}

          ${extraComments
            .map((cm) => {
              if (cm.fromCatId) {
                const speaker = getCat(cm.fromCatId)
                return `
                  <div class="mp-comment-row">
                    <img class="mp-comment-avatar" src="${esc(speaker.avatar)}" alt="${esc(speaker.name)}" />
                    <div>
                      <span class="mp-comment-author">${esc(speaker.name)}’s AI</span>
                      <span>${esc(cm.text)}</span>
                    </div>
                  </div>
                `
              }
              return `
                <div class="mp-comment-row">
                  <span class="mp-comment-you">YOU</span>
                  <div>
                    <span class="mp-comment-author">${esc(cm.author || 'You')}</span>
                    <span>${esc(cm.text)}</span>
                  </div>
                </div>
              `
            })
            .join('')}

          <form class="mp-reply-form" data-reply-form="${esc(cat.id)}">
            <input type="text" name="msg" placeholder="Call ${esc(cat.name)} out (AI replies in character)..." autocomplete="off" />
            <button type="submit" class="mp-reply-submit">Send</button>
          </form>
        </div>
      </article>
    `
  }

  function renderTodayStage() {
    const stage = document.getElementById('todayStage')
    if (!stage) return
    const primary = getCat(state.selectedCatId)
    const others = CATS.filter((c) => c.id !== primary.id)

    stage.innerHTML =
      renderCatCardHtml(primary, true) +
      `<div class="mp-room-divider"><span>Also in the sanctuary room today</span></div>` +
      others.map((c) => renderCatCardHtml(c, false)).join('')
  }

  // ── Render Tab 2: My Cats (iPhone Widget + Co-Parent Cards + Handwritten Sign Unboxing Proof) ──
  function renderMyCatsStage() {
    const el = document.getElementById('myCatsStage')
    if (!el) return

    const activeRecord = state.fedCats[0] || null
    const widgetCat = activeRecord ? getCat(activeRecord.catId) : getCat(state.selectedCatId)
    const patronShort = (state.patronName || 'Alex').split('·')[0].trim() || 'friend'

    const fedCardsHtml = state.fedCats.length
      ? state.fedCats
          .map((rec) => {
            const cat = getCat(rec.catId)
            const food = FOOD_DROPS.find((f) => f.id === rec.foodId) || FOOD_DROPS[0]
            const personalLine = `Hey ${rec.patron || patronShort} — my AI intern told me you put ${food.shortTitle.toLowerCase()} in my Hangzhou box. Don’t tell my roommates, I’m not sharing.`
            return `
              <div class="mp-card" style="padding:15px">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <img class="mp-cat-avatar" src="${esc(cat.avatar)}" alt="${esc(cat.name)}" style="width:44px;height:44px;border:2px solid var(--coral)" />
                    <div>
                      <h3 class="mp-cat-name" style="font-size:17px">${esc(cat.name)}</h3>
                      <div class="mp-cat-sub">Co-Parent #${rec.seatNumber} of 10 · Queued: <strong>${esc(food.shortTitle)}</strong></div>
                    </div>
                  </div>
                  <button type="button" class="mp-spots-chip is-fed" data-play-thanks="${esc(cat.id)}" data-thanks-line="${esc(personalLine)}">
                    ▶ Voice Thank-You
                  </button>
                </div>
                <p class="mp-ai-receipt">
                  <strong>${esc(cat.name)}’s Thank-You Note</strong> · “${esc(personalLine)}”
                </p>
              </div>
            `
          })
          .join('')
      : `
        <div class="mp-card" style="padding:18px;text-align:center">
          <p class="mp-cat-claim" style="font-size:16px;margin-bottom:6px">You haven’t picked a cat’s food box yet.</p>
          <p style="font-size:13px;color:var(--cocoa-soft);margin:0 0 14px">
            Pick cans, kibble, or monthly dewormer ($9.90) to unlock your live iPhone Home Screen widget, #/10 Co-Parent pass, and personal thank-you voice note.
          </p>
          <button type="button" class="mp-primary-cta" style="max-width:260px" data-open-feed="${esc(widgetCat.id)}">
            Feed ${esc(widgetCat.name)} · $9.90
          </button>
        </div>
      `

    el.innerHTML = `
      <!-- 1. Live iPhone Home Screen Widget Showcase -->
      <div class="mp-widget-showcase">
        <div class="mp-section-eyebrow">
          <span>iPhone Home Screen Widget ${activeRecord ? '· Unlocked' : '· Live Preview'}</span>
          <span>Updates at mealtime</span>
        </div>

        <div class="mp-ios-widget">
          <img src="${esc(widgetCat.avatar)}" alt="${esc(widgetCat.name)} widget preview" />
          <div class="mp-ios-widget-grad">
            <div class="mp-ios-widget-top">
              <span class="mp-ios-widget-pill">● ${esc(widgetCat.name)} · ${esc(widgetCat.station)}</span>
              <span>${esc(widgetCat.timeAgo)}</span>
            </div>
            <div>
              <p class="mp-ios-widget-quote">“${esc(
                activeRecord
                  ? `Tell ${patronShort} the ${
                      (FOOD_DROPS.find((f) => f.id === activeRecord.foodId) || FOOD_DROPS[0]).shortTitle.toLowerCase()
                    } hits different.`
                  : widgetCat.widgetQuip
              )}”</p>
              <div class="mp-ios-widget-meta">Mewpono · Cut from 24h bowl cam by ${esc(widgetCat.name)}’s AI</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Your Co-Parent Passes & Personal Voice Thank-Yous -->
      <div>
        <div class="mp-section-eyebrow" style="padding:0 4px">
          <span>Your Sanctuary Co-Parent Seats (Max 10 / Cat)</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${fedCardsHtml}
        </div>
      </div>

      <!-- 3. Month-End Physical Drop Unboxing Proof (Handwritten Date Placard, Zero Cash Splits) -->
      <div class="mp-unbox-card">
        <div class="mp-section-eyebrow" style="margin-bottom:4px">
          <span>Month-End Physical Drop Proof</span>
          <span style="color:var(--sage)">✓ Verified Batch</span>
        </div>
        <h3 class="mp-cat-name" style="font-size:17px;margin-bottom:3px">Hangzhou Cat Haven · Consolidated Food Box</h3>
        <p style="font-size:12.5px;color:var(--cocoa-soft);margin:0">
          0% cash wire middlemen — we ship bulk cans, kibble &amp; dewormers straight to the room and photograph every box with a handwritten date sign.
        </p>

        <div class="mp-unbox-photo-wrap">
          <img src="./demo/series/jule-06.jpg" alt="Hangzhou Cat Haven real cat inspection" loading="lazy" />
          <div class="mp-handwritten-sign">
            Hangzhou Haven<br />Dec 2026 · 264 Cans ✓
          </div>
        </div>

        <p class="mp-ai-receipt">
          <strong>Sanctuary Roll-Call</strong> · 264 wet pate cans, 22 salmon kibble bags &amp; 18 spot-on dewormers unboxed on camera. Rusty inspected Box #1 first.
        </p>
      </div>
    `
  }

  // ── Bottom Sheet Controllers (Food Picker / Collectible Reveal / Chinese Vet Slip / Credits) ──
  function openSheet(html) {
    const backdrop = document.getElementById('sheetBackdrop')
    const sheet = document.getElementById('bottomSheet')
    const content = document.getElementById('sheetContent')
    if (!backdrop || !sheet || !content) return
    content.innerHTML = html
    backdrop.classList.remove('hidden')
    sheet.classList.remove('hidden')
  }

  function closeSheet() {
    const backdrop = document.getElementById('sheetBackdrop')
    const sheet = document.getElementById('bottomSheet')
    if (backdrop) backdrop.classList.add('hidden')
    if (sheet) sheet.classList.add('hidden')
  }

  function openFeedDrawer(catId) {
    const cat = getCat(catId)
    state.selectedCatId = cat.id
    saveState()
    renderStoriesBar()
    syncFloatingCapsule()

    const sp = getSpotStatus(cat)
    const chosen = FOOD_DROPS.find((f) => f.id === activeFoodChoiceId) || FOOD_DROPS[0]

    openSheet(`
      <div class="mp-sheet-medallion">
        <img src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
        <div>
          <h2 class="mp-sheet-title" id="sheetTitle">Feed ${esc(cat.name)}</h2>
          <p class="mp-sheet-sub">Seat #${sp.seatNumber} of 10 · 100% real food shipped to Hangzhou Haven</p>
        </div>
      </div>

      <div class="mp-food-grid" role="radiogroup" aria-label="Choose physical food item">
        ${FOOD_DROPS.map(
          (f) => `
          <button type="button" class="mp-food-option ${f.id === chosen.id ? 'selected' : ''}" data-pick-food="${esc(f.id)}" data-for-cat="${esc(cat.id)}">
            <span class="mp-food-emoji">${f.emoji}</span>
            <span class="mp-food-title">${esc(f.shortTitle)}</span>
            <span class="mp-food-note">${esc(f.note)}</span>
          </button>
        `
        ).join('')}
      </div>

      <div class="mp-patron-row">
        <label for="patronInput">Thank-you to:</label>
        <input id="patronInput" type="text" value="${esc(state.patronName)}" placeholder="Your name & city (e.g. Sarah · Chicago)" />
      </div>

      <div class="mp-unlock-strip">
        <div class="mp-mini-widget">
          <img src="${esc(cat.avatar)}" alt="" />
          <span>iOS Widget</span>
        </div>
        <div class="mp-unlock-copy">
          <strong>Unlocks instantly on your phone</strong>
          Live iPhone Home Screen widget + #${sp.seatNumber}/10 Co-Parent card + personal voice thank-you from ${esc(cat.name)}’s AI.
        </div>
      </div>

      <button type="button" class="mp-primary-cta" id="confirmFeedCta" data-confirm-feed="${esc(cat.id)}">
        ${esc(chosen.ctaText)}
      </button>
      <p class="mp-sheet-fineprint">Month-end handwritten date-sign unboxing photo delivered to My Cats · Cancel anytime</p>
    `)
  }

  function completeFeedAndReveal(catId) {
    const cat = getCat(catId)
    const patronInput = document.getElementById('patronInput')
    if (patronInput && patronInput.value.trim()) {
      state.patronName = patronInput.value.trim()
    }
    const food = FOOD_DROPS.find((f) => f.id === activeFoodChoiceId) || FOOD_DROPS[0]
    const existing = getFedRecord(cat.id)
    const seatNumber = existing ? existing.seatNumber : Math.min(cat.spotsMax, cat.spotsFilled + 1)

    if (existing) {
      existing.foodId = food.id
      existing.patron = state.patronName
    } else {
      state.fedCats.unshift({
        catId: cat.id,
        foodId: food.id,
        seatNumber,
        patron: state.patronName,
      })
    }
    saveState()
    renderStoriesBar()
    renderTodayStage()
    renderMyCatsStage()
    syncChrome()

    const firstName = state.patronName.split('·')[0].trim() || 'friend'
    const personalQuote = `Hey ${state.patronName} — my AI intern just told me you sent the ${food.shortTitle.toLowerCase()}. Don’t tell my roommates, I’m guarding this box myself.`

    openSheet(`
      <div class="mp-reveal-card">
        <span class="mp-reveal-kicker">Co-Parent #${seatNumber} of 10 · Unlocked</span>
        <div>
          <img class="mp-reveal-photo" src="${esc(cat.avatar)}" alt="${esc(cat.name)}" />
        </div>
        <h2 class="mp-sheet-title" id="sheetTitle" style="margin-top:10px">${esc(cat.name)} &amp; ${esc(firstName)}</h2>
        <p class="mp-sheet-sub">${esc(food.fullTitle)} queued for Hangzhou Cat Haven</p>

        <div class="mp-reveal-quote-box">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px">
            <strong style="font-size:12px;color:var(--cocoa)">🎙️ Personal Voice Note (${esc(cat.name)}’s AI)</strong>
            <button type="button" class="mp-spots-chip is-fed" data-play-thanks="${esc(cat.id)}" data-thanks-line="${esc(personalQuote)}">▶ Play Voice</button>
          </div>
          <p style="font-family:var(--font-serif);font-size:14px;line-height:1.42;margin:0;color:var(--cocoa)">
            “${esc(personalQuote)}”
          </p>
        </div>
      </div>

      <button type="button" class="mp-primary-cta" data-goto-mycats="1">
        Open My iPhone Widget &amp; Drop Proof →
      </button>
    `)

    playDeadpanVoice(cat.id, personalQuote)
  }

  function openVetSlipDrawer(catId) {
    const cat = getCat(catId)
    openSheet(`
      <div class="mp-sheet-medallion">
        <img src="${esc(cat.vetPhoto)}" alt="${esc(cat.name)} vet check" />
        <div>
          <h2 class="mp-sheet-title" id="sheetTitle">${esc(cat.name)}’s Shelter Vet Record</h2>
          <p class="mp-sheet-sub">Original Chinese clinic slip · Translated into plain English by ${esc(cat.name)}’s AI</p>
        </div>
      </div>

      <div class="mp-vetslip-grid">
        <div class="mp-cn-slip">
          <div style="font-weight:800;font-size:12.5px;margin-bottom:4px;border-bottom:1px solid rgba(43,33,30,0.12);padding-bottom:4px">
            ${esc(cat.vetSlipCn.clinic)}
          </div>
          <div style="font-size:11px;color:var(--cocoa-muted);margin-bottom:7px">${esc(cat.vetSlipCn.caseNo)}</div>
          ${cat.vetSlipCn.lines.map((l) => `<div style="margin-bottom:5px;line-height:1.4">• ${esc(l)}</div>`).join('')}
          <div class="mp-cn-stamp">${esc(cat.vetSlipCn.stamp)}</div>
        </div>

        <div class="mp-en-translation">
          <div style="font-size:11px;font-weight:800;color:var(--coral-deep);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px">
            AI Intern Plain-English Summary
          </div>
          <div style="font-family:var(--font-serif);font-weight:700;font-size:14.5px;margin-bottom:7px">
            ${esc(cat.vetSlipEn.headline)}
          </div>
          ${cat.vetSlipEn.points.map((p) => `<div style="margin-bottom:5px;color:var(--cocoa-soft)">• ${esc(p)}</div>`).join('')}
        </div>
      </div>

      <button type="button" class="mp-primary-cta" data-open-feed="${esc(cat.id)}">
        Feed ${esc(cat.name)} · $9.90 (${getSpotStatus(cat).filled}/10 spots)
      </button>
    `)
  }

  function openCreditsDrawer() {
    openSheet(`
      <h2 class="mp-sheet-title" id="sheetTitle" style="margin-bottom:6px">100% Real Camera Photos · Open Credits</h2>
      <p class="mp-sheet-sub" style="margin-bottom:12px">
        Mewpono strictly forbids AI-generated pet imagery. Every DEMO cat series uses authentic multi-photo real camera archives under open licenses or NineLivesCat’s own real pet archive:
      </p>
      <div style="display:flex;flex-direction:column;gap:7px;font-size:12px;color:var(--cocoa-soft);margin-bottom:16px">
        ${CATS.map((c) => `<div><strong style="color:var(--cocoa)">${esc(c.name)}</strong> — ${esc(c.license)}</div>`).join('')}
      </div>
      <button type="button" class="mp-primary-cta" id="closeCreditsCta">Got it</button>
    `)
    const btn = document.getElementById('closeCreditsCta')
    if (btn) btn.onclick = closeSheet
  }

  // ── Event Delegation (Clean, Fast, Desktop + Mobile Touch Friendly) ──
  function bindEvents() {
    // Tab switching
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopVoiceover()
        state.activeTab = btn.getAttribute('data-tab') === 'mycats' ? 'mycats' : 'today'
        saveState()
        if (state.activeTab === 'mycats') renderMyCatsStage()
        syncChrome()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
    })

    document.getElementById('brandHomeLink').addEventListener('click', (e) => {
      e.preventDefault()
      state.activeTab = 'today'
      saveState()
      syncChrome()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    document.getElementById('stickyFeedBtn').addEventListener('click', () => {
      openFeedDrawer(state.selectedCatId)
    })

    document.getElementById('sheetBackdrop').addEventListener('click', closeSheet)
    document.getElementById('sheetCloseBtn').addEventListener('click', closeSheet)
    document.getElementById('openCreditsBtn').addEventListener('click', openCreditsDrawer)

    document.getElementById('resetStateBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY)
      state = loadState()
      Object.keys(photoIdxByCat).forEach((k) => delete photoIdxByCat[k])
      Object.keys(arcOpenByCat).forEach((k) => delete arcOpenByCat[k])
      Object.keys(rawCamLockedByCat).forEach((k) => delete rawCamLockedByCat[k])
      renderStoriesBar()
      renderTodayStage()
      renderMyCatsStage()
      syncChrome()
      showToast('Demo reset to fresh first-visit state')
    })

    // Hold-to-peek Bowl Cam support (pointerdown/up + click toggle fallback)
    let holdStartAt = 0
    let holdingCatId = null

    document.addEventListener('pointerdown', (e) => {
      const peekBtn = e.target.closest('[data-raw-peek]')
      if (!peekBtn) return
      const catId = peekBtn.getAttribute('data-raw-peek')
      holdStartAt = Date.now()
      holdingCatId = catId
      const frame = document.getElementById(`frame_${catId}`)
      if (frame) frame.classList.add('is-raw-cam')
      peekBtn.classList.add('active')
    })

    document.addEventListener('pointerup', () => {
      if (!holdingCatId) return
      const elapsed = Date.now() - holdStartAt
      const catId = holdingCatId
      holdingCatId = null
      const frame = document.getElementById(`frame_${catId}`)
      const peekBtn = document.querySelector(`[data-raw-peek="${catId}"]`)
      if (elapsed >= 260) {
        // Released after a press-and-hold -> snap cleanly back to Today frame
        rawCamLockedByCat[catId] = false
        if (frame) frame.classList.remove('is-raw-cam')
        if (peekBtn) {
          peekBtn.classList.remove('active')
          const span = peekBtn.querySelector('span:last-child')
          if (span) span.textContent = 'Bowl Cam'
        }
      }
    })

    // Main click delegation
    document.addEventListener('click', (e) => {
      const selectBtn = e.target.closest('[data-select-cat]')
      if (selectBtn) {
        const catId = selectBtn.getAttribute('data-select-cat')
        stopVoiceover()
        state.selectedCatId = catId
        state.activeTab = 'today'
        saveState()
        renderStoriesBar()
        renderTodayStage()
        syncChrome()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const rawBtn = e.target.closest('[data-raw-peek]')
      if (rawBtn) {
        // Short tap toggles raw bowl cam on/off for effortless one-tap testing
        const catId = rawBtn.getAttribute('data-raw-peek')
        if (Date.now() - holdStartAt < 260) {
          rawCamLockedByCat[catId] = !rawCamLockedByCat[catId]
          const frame = document.getElementById(`frame_${catId}`)
          if (frame) frame.classList.toggle('is-raw-cam', rawCamLockedByCat[catId])
          rawBtn.classList.toggle('active', rawCamLockedByCat[catId])
          const span = rawBtn.querySelector('span:last-child')
          if (span) span.textContent = rawCamLockedByCat[catId] ? 'Raw Cam On' : 'Bowl Cam'
        }
        return
      }

      const voBtn = e.target.closest('[data-vo-btn]')
      if (voBtn) {
        playDeadpanVoice(voBtn.getAttribute('data-vo-btn'))
        return
      }

      const thanksBtn = e.target.closest('[data-play-thanks]')
      if (thanksBtn) {
        const catId = thanksBtn.getAttribute('data-play-thanks')
        const line = thanksBtn.getAttribute('data-thanks-line')
        playDeadpanVoice(catId, line)
        showToast(`Playing ${getCat(catId).name}’s voice thank-you`)
        return
      }

      const arcBtn = e.target.closest('[data-toggle-arc]')
      if (arcBtn) {
        stopVoiceover()
        const catId = arcBtn.getAttribute('data-toggle-arc')
        arcOpenByCat[catId] = !arcOpenByCat[catId]
        renderTodayStage()
        return
      }

      const stepBtn = e.target.closest('[data-step-photo]')
      if (stepBtn) {
        const catId = stepBtn.getAttribute('data-step-photo')
        const dir = Number(stepBtn.getAttribute('data-dir') || 1)
        const cat = getCat(catId)
        const cur = photoIdxByCat[catId] || 0
        photoIdxByCat[catId] = (cur + dir + cat.photos.length) % cat.photos.length
        renderTodayStage()
        return
      }

      const likeBtn = e.target.closest('[data-like-cat]')
      if (likeBtn) {
        const catId = likeBtn.getAttribute('data-like-cat')
        const idx = state.likedIds.indexOf(catId)
        if (idx >= 0) state.likedIds.splice(idx, 1)
        else state.likedIds.push(catId)
        saveState()
        renderTodayStage()
        return
      }

      const vetBtn = e.target.closest('[data-open-vetslip]')
      if (vetBtn) {
        openVetSlipDrawer(vetBtn.getAttribute('data-open-vetslip'))
        return
      }

      const feedBtn = e.target.closest('[data-open-feed]')
      if (feedBtn) {
        openFeedDrawer(feedBtn.getAttribute('data-open-feed'))
        return
      }

      const foodPick = e.target.closest('[data-pick-food]')
      if (foodPick) {
        activeFoodChoiceId = foodPick.getAttribute('data-pick-food')
        const catId = foodPick.getAttribute('data-for-cat')
        const patronInput = document.getElementById('patronInput')
        if (patronInput && patronInput.value.trim()) state.patronName = patronInput.value.trim()
        openFeedDrawer(catId)
        return
      }

      const confirmFeed = e.target.closest('[data-confirm-feed]')
      if (confirmFeed) {
        completeFeedAndReveal(confirmFeed.getAttribute('data-confirm-feed'))
        return
      }

      const gotoMyCats = e.target.closest('[data-goto-mycats]')
      if (gotoMyCats) {
        closeSheet()
        state.activeTab = 'mycats'
        saveState()
        renderMyCatsStage()
        syncChrome()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })

    // Double-click / double-tap photo to boop
    document.addEventListener('dblclick', (e) => {
      const frame = e.target.closest('[data-dbllike]')
      if (!frame || e.target.closest('button') || e.target.closest('input')) return
      const catId = frame.getAttribute('data-dbllike')
      if (!state.likedIds.includes(catId)) {
        state.likedIds.push(catId)
        saveState()
      }
      const pop = document.getElementById(`heartPop_${catId}`)
      if (pop) {
        pop.classList.add('show')
        setTimeout(() => {
          renderTodayStage()
        }, 520)
      }
    })

    // Before/After Rescue Arc Range Slider
    document.addEventListener('input', (e) => {
      const slider = e.target.closest('[data-arc-slider]')
      if (!slider) return
      const catId = slider.getAttribute('data-arc-slider')
      const pct = Number(slider.value)
      const beforeEl = document.getElementById(`arcBefore_${catId}`)
      const lineEl = document.getElementById(`arcLine_${catId}`)
      if (beforeEl) beforeEl.style.clipPath = `inset(0 ${100 - pct}% 0 0)`
      if (lineEl) lineEl.style.left = `${pct}%`
    })

    // Comment submission -> Instant In-Character Cat AI Reply (Remembers Co-Parent status!)
    document.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-reply-form]')
      if (!form) return
      e.preventDefault()
      const catId = form.getAttribute('data-reply-form')
      const input = form.querySelector('input[name="msg"]')
      const text = input ? input.value.trim() : ''
      if (!text) return
      input.value = ''

      const cat = getCat(catId)
      const fed = getFedRecord(catId)
      if (!state.userComments[catId]) state.userComments[catId] = []
      const patronFirst = (state.patronName || 'You').split('·')[0].trim()
      state.userComments[catId].push({
        author: fed ? `${patronFirst} (Co-Parent #${fed.seatNumber})` : 'You',
        text,
      })

      let aiLine = ''
      if (fed) {
        const food = FOOD_DROPS.find((f) => f.id === fed.foodId) || FOOD_DROPS[0]
        aiLine = `${patronFirst}! Wait—you’re Co-Parent #${fed.seatNumber} who sent my ${food.shortTitle.toLowerCase()}! You get VIP immunity, my roommates do not.`
      } else {
        const pool = cat.aiReplies
        aiLine = pool[state.userComments[catId].length % pool.length]
      }

      state.userComments[catId].push({
        fromCatId: cat.id,
        text: aiLine,
      })

      saveState()
      renderTodayStage()
    })

    // Update sticky floating capsule as user scrolls down through roommate cards in Today
    let scrollTick = false
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTick || state.activeTab !== 'today') return
        scrollTick = true
        requestAnimationFrame(() => {
          scrollTick = false
          const cards = document.querySelectorAll('[data-cat-card]')
          const mid = window.innerHeight * 0.42
          for (const card of cards) {
            const rect = card.getBoundingClientRect()
            if (rect.top <= mid && rect.bottom >= mid) {
              const cid = card.getAttribute('data-cat-card')
              if (cid && cid !== state.selectedCatId) {
                state.selectedCatId = cid
                syncFloatingCapsule()
                document.querySelectorAll('.mp-story-pill').forEach((p) => {
                  p.classList.toggle('active', p.getAttribute('data-select-cat') === cid)
                })
              }
              break
            }
          }
        })
      },
      { passive: true }
    )
  }

  function init() {
    if (window.location.hash === '#mycats') {
      state.activeTab = 'mycats'
    }
    renderStoriesBar()
    renderTodayStage()
    renderMyCatsStage()
    syncChrome()
    bindEvents()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
