/* Mewpono v32 — True Human-Pet Symbiosis (Human + Cat + Dog Accounts) & The Table of 10
   1. Three Account Types:
      - 👤 Human Accounts (open registration; shows active Cat/Dog seats & shaped care habits)
      - 🐱 Sanctuary Cat Accounts & 🐶 Sanctuary Dog Accounts (Phase 1 strictly limited to founder-verified partner sanctuaries!)
   2. Hard 10-Seat Cap per Rescue Pet ($9.90/mo):
      - Max 10 human seat-holders share exclusive 24/7 Live Cam + Monthly Rotating Shelter Food Drop + 10-Person Group Chat
      - Monthly renewal rotation: if a seat-holder doesn't renew next month, Queue #1 immediately snatches the seat
   3. Zero robotic browser TTS: 100% real recorded cat vocalizations (meows & purrs) + AI waveform translation
   4. Bidirectional Pod Agent:
      - Parent input -> Caretaker Care Action Ticket -> Real behavior/routine adjustment
      - Pet's real daily habits -> Proactive emotional comfort for parents */

(function () {
  'use strict'

  const STORAGE_KEY = 'mewpono_v32_state'

  const CAT_FOODS = [
    { id: 'pate', emoji: '🥫', title: '6 Duck Cans', note: 'Wet recovery pate' },
    { id: 'kibble', emoji: '🥣', title: '1.5 kg Kibble', note: 'High-protein salmon' },
    { id: 'shield', emoji: '🛡️', title: 'Dewormer + Treats', note: 'Monthly spot-on shield' },
  ]

  const DOG_FOODS = [
    { id: 'stew', emoji: '🥩', title: '6 Beef Stew Cans', note: 'Chunky sanctuary dinner' },
    { id: 'dogkibble', emoji: '🦴', title: '2 kg Dog Kibble', note: 'Roasted lamb & rice' },
    { id: 'dogshield', emoji: '🛡️', title: 'Tick Shield + Chews', note: 'Monthly outdoor guard' },
  ]

  const BASE_HUMANS = [
    { id: 'sarah', handle: 'sarah.seattle', name: 'Sarah M.', city: 'Seattle, US', bio: 'Apartment renter (no pets allowed) · Co-parenting @rusty.haven & @biscuit.haven from Seattle.', seats: ['rusty (#1)', 'biscuit (#2)'], shaped: 'Suggested Rusty’s ceramic slow-feeder bowl' },
    { id: 'kenji', handle: 'kenji.seattle', name: 'Kenji S.', city: 'Seattle, US', bio: 'Night-shift software engineer · Here for Mochi’s rainy-day purrs & Milo’s corgi sploots.', seats: ['mochi (#2)', 'milo (#1)'], shaped: 'Added Mochi’s 5-min pre-dinner feather wand cardio' },
    { id: 'elena', handle: 'elena.london', name: 'Elena R.', city: 'London, UK', bio: 'Tea drinker & rescue advocate supporting Hangzhou & Chengdu partner sanctuaries.', seats: ['bella (#3)', 'rusty (#3)'], shaped: 'Switched Bella to whisker-friendly flat porcelain saucer' },
    { id: 'marcus', handle: 'marcus.toronto', name: 'Marcus T.', city: 'Toronto, CA', bio: 'Golden retriever & black-cat enthusiast · Seat holder in 2 sanctuary pods.', seats: ['cola (#2)', 'biscuit (#1)'], shaped: 'Added 10-min afternoon tennis-ball fetch for Biscuit' },
    { id: 'chloe', handle: 'chloe.boston', name: 'Chloe W.', city: 'Boston, US', bio: 'Vet tech student cheering on FIP & post-op survivors.', seats: ['bella (#1)', 'cola (#4)'], shaped: 'Requested Cola’s 8 PM unsalted hydration broth' },
    { id: 'leo', handle: 'leo.sydney', name: 'Leo K.', city: 'Sydney, AU', bio: 'Checking Hangzhou morning bowl cams before bed in Australia.', seats: ['rusty (#6)', 'fiumi (#2)'], shaped: 'Moved Fiumi’s plush monkey onto the 2 PM sun rug' },
    { id: 'hannah', handle: 'hannah.austin', name: 'Hannah P.', city: 'Austin, US', bio: 'Gifted Mom a seat on @ellie.haven and kept one for myself.', seats: ['ellie (#1)', 'rusty (#7)'], shaped: 'Kept warm fleece pad on Ellie’s office chair' },
    { id: 'daniel', handle: 'daniel.berlin', name: 'Daniel F.', city: 'Berlin, DE', bio: 'Opera fan co-parenting Chengdu’s loudest Siamese tenor @naro.alley.', seats: ['naro (#1)', 'mochi (#8)'], shaped: 'Warmed Naro’s 5 PM wet dinner to 38°C' },
    { id: 'grace', handle: 'grace.taipei', name: 'Grace Y.', city: 'Taipei, TW', bio: 'Longtime NineLives viewer · Proud co-parent of Tuantuan (Mochi) & Tiedan.', seats: ['mochi (#9)', 'tiedan (#1)'], shaped: 'Tucked Tiedan’s chicken cubes into afternoon puzzle mat' },
    { id: 'noah', handle: 'noah.chicago', name: 'Noah B.', city: 'Chicago, US', bio: 'Grabbed Seat #10 on @mochi.haven after 2 weeks on the waitlist!', seats: ['mochi (#10)'], shaped: 'Voted for salmon mousse drop batch' },
  ]

  // Partner-Sanctuary Verified Pet Accounts (8 Cats + 2 Dogs — 100% Real Camera Photos)
  const PETS = [
    {
      id: 'rusty',
      species: 'cat',
      handle: 'rusty.haven',
      name: 'Rusty',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'Bowl Cam #2',
      caretaker: 'Caretaker Lin',
      timeAgo: '14m',
      spotsFilled: 8,
      queueWaiting: 5,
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
        'Ceramic ridge slow-feeder bowl (by @sarah.seattle)',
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
        { petId: 'biscuit', text: 'Wait there was duck today??' },
        { humanId: 'sarah', text: 'Rusty I literally bought you a slow-feeder bowl yesterday 😂' },
      ],
      clapbacks: [
        'Wide-angle camera lens. Doesn’t count.',
        '44 grams is legally a sample, not a meal.',
      ],
      podSeed: [
        {
          kind: 'parent',
          humanId: 'sarah',
          sender: '@sarah.seattle (Seat #1)',
          text: 'Watched Live Cam #2 — Rusty inhaled his duck pate in 35 seconds 😅 Can we switch him to a slow-feeder bowl so he stops hiccuping?',
        },
        {
          kind: 'action',
          code: 'CARE ACTION #HZ-204 · SYNCED TO CARETAKER LIN',
          text: 'Switched Bowl #2 to a ceramic ridge slow-feeder at dinner. Camera tracked Rusty’s meal pace slowing from 35s → 3m 10s, zero hiccups for 3 straight days!',
          photo: './demo/series/jule-07.jpg',
        },
        {
          kind: 'parent',
          humanId: 'leo',
          sender: '@leo.sydney (Seat #6)',
          text: 'My monthly rotation batch just renewed! Put my $9.90 toward 6 Duck Cans for Hangzhou this month 🥫',
        },
        {
          kind: 'emotion',
          title: 'FROM RUSTY’S 10 PM CHIN-REST HABIT',
          text: 'Rusty just did his favorite nightly habit again: licked Bowl #2 spotless, rested his chin on the warm ceramic rim for 3 quiet minutes, and slow-blinked twice at the lens. Whatever drained you today—your little orange guy is safe, full, and already purring enough for all 10 of you tonight.',
          audioUrl: '../web/audio/meow/sleep_purr.wav',
          audioTag: 'Play Rusty’s 3.6s Real Purr',
        },
      ],
    },
    {
      id: 'biscuit',
      species: 'dog',
      handle: 'biscuit.haven',
      name: 'Biscuit',
      shelter: 'Hangzhou Partner Sanctuary · Courtyard',
      camName: 'Patio Yard Cam #1',
      caretaker: 'Caretaker Lin',
      timeAgo: '26m',
      spotsFilled: 7,
      queueWaiting: 3,
      photo: './demo/real-dog-golden-1.jpg',
      camAngles: ['./demo/real-dog-golden-1.jpg', './demo/real-dog-golden-2.jpg'],
      camProof: './demo/real-dog-golden-2.jpg',
      camStamp: 'PATIO CAM #1 · 16:20:11',
      beforePhoto: './demo/real-dog-golden-2.jpg',
      beforeTag: 'Day 1 · Muddy Stray',
      afterTag: 'Now · 28 kg Good Boy',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Patio Tail-Thump Mic',
      headline: 'Guarding the cats’ snacks for safety.',
      voiceLine: 'Cola hissed at me twice today—pretty sure we’re best friends!',
      bio: '28 kg rescued golden retriever living in Hangzhou Sanctuary’s sunny courtyard. Gently nudges food boxes inside for the cats.',
      habits: [
        'Presses his nose to the cat-sunroom glass at 8 AM sharp to watch Rusty eat breakfast',
        'Carries his yellow tennis ball everywhere—even rests his chin on it during naps',
        'Thumps his tail 40 times a minute whenever Caretaker Lin picks up the leash',
      ],
      liveHabitNow: 'Chin resting on yellow tennis ball · Sunlit courtyard',
      defaultCareRules: [
        '10-min courtyard tennis-ball fetch at 4 PM (by @marcus.toronto)',
        'Weekly golden undercoat brushing',
      ],
      likes: 2310,
      vetSummary: 'Partner Sanctuary Canine Log #HZ-D01 → Rescued skinny with muddy coat; now 28 kg healthy courtyard guardian.',
      license: 'Open-License Real Camera Golden Retriever Archive',
      gallery: [
        { day: 'Now', img: './demo/real-dog-golden-1.jpg', note: '28 kg golden smile outside the cat sunroom' },
        { day: 'Day 14', img: './demo/real-dog-golden-2.jpg', note: 'Caught supervising the kibble delivery on Patio Cam' },
      ],
      thread: [
        { petId: 'cola', text: 'Drool on the patio glass says otherwise.', proof: './demo/real-dog-golden-2.jpg', stamp: 'PATIO CAM · 16:20' },
        { petId: 'rusty', text: 'He’s alright. He pushes cans closer.' },
        { humanId: 'marcus', text: 'Goodest courtyard boy!! Tell Lin to throw the ball twice for me 🎾' },
      ],
      clapbacks: [
        'Tail wagging intensifies!! Best friends now?!',
        'Only sniffed the beef stew crate for quality control!',
      ],
      podSeed: [
        {
          kind: 'parent',
          humanId: 'marcus',
          sender: '@marcus.toronto (Seat #1)',
          text: 'Biscuit looks so bouncy on Patio Cam today! Can Caretaker Lin toss his tennis ball for 10 extra minutes before dinner?',
        },
        {
          kind: 'action',
          code: 'CARE ACTION #HZ-D12 · SYNCED TO CARETAKER LIN',
          text: '10-min courtyard fetch completed! Biscuit did 14 happy retrieves, drank half a bowl of cool water, and flopped onto the grass smiling.',
          photo: './demo/real-dog-golden-1.jpg',
        },
        {
          kind: 'emotion',
          title: 'FROM BISCUIT’S 8 AM WINDOW-GREETING HABIT',
          text: 'Even though Cola hisses at him every single morning, Biscuit still trotted up to the sunroom glass at 8 AM wagging his whole body just to say good morning. His optimism is unstoppable—sending some of that golden-retriever warmth to your day too.',
        },
      ],
    },
    {
      id: 'mochi',
      species: 'cat',
      handle: 'mochi.haven',
      name: 'Mochi',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'Feeder Cam #1',
      caretaker: 'Caretaker Lin',
      timeAgo: '38m',
      spotsFilled: 10,
      queueWaiting: 12,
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
      bio: '1.2-lb palm kitten & cone survivor → 11.9-lb silver boss. All 10 seats currently full (12 humans waiting for a monthly drop!).',
      habits: [
        'Curls completely inside his round ceramic dish whenever it rains in Hangzhou',
        'Tucks both front paws under his chest like a silver loaf for 4-hour afternoon naps',
        'Chirps once politely before tapping the treat drawer with his left paw',
      ],
      liveHabitNow: 'Curled inside round dish · Deep loaf nap',
      defaultCareRules: [
        '5-min feather wand chase before dinner (by @kenji.seattle)',
        'Elevated ceramic bowl for neck comfort',
      ],
      likes: 2190,
      vetSummary: 'NineLives Archive (Tuantuan) → Grew from 1.2-lb kitten & E-collar recovery into an 11.9-lb healthy boss.',
      license: 'NineLivesCat Own Real Archive (Tuantuan) + CC0 Cone Archive',
      gallery: [
        { day: 'Now', img: '../media/cat-tuantuan.jpg', note: '11.9 lb round silver boss · 10/10 Pod Full' },
        { day: 'Day 60', img: './demo/real-cat-bsh-1.jpg', note: 'Signature habit: sleeping inside the ceramic dish' },
        { day: 'Day 40', img: './demo/real-cat-tabby-1.jpg', note: 'Locked onto the freeze-dried duck jar' },
        { day: 'Day 21', img: './demo/series/vet-02.jpg', note: '3 days before recovery cone graduation' },
        { day: 'Day 12', img: './demo/series/vet-01.jpg', note: 'Sunbeam nap in E-collar after vet check' },
        { day: 'Day 1', img: '../media/cat-tuantuan-kitten.jpg', note: '1.2-lb tiny kitten learning to eat mousse' },
      ],
      thread: [
        { petId: 'rusty', text: 'Bro you fell asleep inside the dish.', proof: './demo/real-cat-bsh-1.jpg', stamp: 'FEEDER #1 · 17:19' },
        { petId: 'milo', text: 'Low center of gravity is elite, Mochi.' },
        { humanId: 'noah', text: 'Waited 2 weeks in queue for Seat #10—never missing my renewal!!' },
      ],
      clapbacks: [
        'Pure winter fluff. Zero evidence.',
        'The ceramic dish simply fits my chin.',
      ],
      podSeed: [
        {
          kind: 'parent',
          humanId: 'kenji',
          sender: '@kenji.seattle (Seat #2)',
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
      id: 'milo',
      species: 'dog',
      handle: 'milo.haven',
      name: 'Milo',
      shelter: 'Hangzhou Partner Sanctuary · Courtyard',
      camName: 'Lawn Cam #2',
      caretaker: 'Caretaker Lin',
      timeAgo: '46m',
      spotsFilled: 9,
      queueWaiting: 4,
      photo: './demo/real-dog-corgi-1.jpg',
      camAngles: ['./demo/real-dog-corgi-1.jpg', './demo/real-dog-corgi-2.jpg'],
      camProof: './demo/real-dog-corgi-2.jpg',
      camStamp: 'LAWN CAM #2 · 16:02:45',
      beforePhoto: './demo/real-dog-corgi-2.jpg',
      beforeTag: 'Day 1 · Timid Pup',
      afterTag: 'Now · Radar Ears',
      audioUrl: '',
      purrUrl: '',
      audioLabel: 'Courtyard Tippy-Taps Mic',
      headline: 'Short legs. Still outran Rusty.',
      voiceLine: 'My ears hear the treat cupboard from forty meters out.',
      bio: 'Rescued pembroke corgi with satellite-dish ears & drumstick sploot legs. Only 1 of 10 seats left this month!',
      habits: [
        'Does full frog-leg "sploot" flat on the cool patio tiles after afternoon zoomies',
        'Tilts his head 45° left whenever Caretaker Lin says "dinner"',
        'Trots perimeter laps with Biscuit every morning at 8:30 AM',
      ],
      liveHabitNow: 'Full drumstick sploot on cool patio tiles',
      defaultCareRules: [
        'Low-impact grass ramp (protects corgi back & joints)',
        'Puzzle snuffle-mat kibble hunt at noon',
      ],
      likes: 1960,
      vetSummary: 'Partner Sanctuary Canine Log #HZ-D02 → Healthy 11.4 kg rescue corgi; spine & joints cleared!',
      license: 'Open-License Real Camera Pembroke Corgi Archive',
      gallery: [
        { day: 'Now', img: './demo/real-dog-corgi-1.jpg', note: 'Radar ears up · 9/10 seats filled' },
        { day: 'Day 18', img: './demo/real-dog-corgi-2.jpg', note: 'Post-zoomie lawn smile caught on Lawn Cam #2' },
      ],
      thread: [
        { petId: 'rusty', text: 'You tripped on a dandelion yesterday.', proof: './demo/real-dog-corgi-2.jpg', stamp: 'LAWN CAM #2 · 16:02' },
        { petId: 'biscuit', text: 'Team courtyard dogs!! 🐾' },
      ],
      clapbacks: [
        'Aerodynamic low chassis, Rusty!',
        'Heard a beef can open from three rooms away.',
      ],
      podSeed: [
        {
          kind: 'emotion',
          title: 'FROM MILO’S AFTERNOON SPLOOT HABIT',
          text: 'Milo just finished three joyful laps across the lawn and immediately pancaked into his signature drumstick sploot on the cool shade tiles, grinning ear to ear. Big goals don’t require long legs—just happy momentum.',
        },
      ],
    },
    {
      id: 'bella',
      species: 'cat',
      handle: 'bella.haven',
      name: 'Bella',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'Pantry Cam #1',
      caretaker: 'Caretaker Lin',
      timeAgo: '55m',
      spotsFilled: 9,
      queueWaiting: 7,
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
      bio: '84-day Wet FIP survivor (A/G 0.36 → 0.78). Fluffy green-eyed queen — only 1 seat left in her 10-person pod!',
      habits: [
        'Sits upright in the 9 AM window sunbeam grooming her chest ruff for 12 straight minutes',
        'Politely taps the pantry door twice instead of yelling when she wants mousse',
        'Sleeps stretched out on the highest warm fleece shelf overlooking the room',
      ],
      liveHabitNow: 'Grooming winter chest ruff by sunny window',
      defaultCareRules: [
        'Wide flat porcelain saucer (by @elena.london)',
        'Daily 2-min gentle chest-ruff brushing',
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
        { humanId: 'elena', text: 'Enjoy your flat porcelain mousse plate, Queen Bella 💛' },
      ],
      clapbacks: [
        'A queen never wrestles over crumbs.',
        'Chicken mousse was worth the wait.',
      ],
      podSeed: [
        {
          kind: 'parent',
          humanId: 'elena',
          sender: '@elena.london (Seat #3)',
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
          text: 'Bella spent 12 calm minutes in the morning sunbeam grooming her chest ruff like nothing bad ever happened to her. Eighty-four days ago she barely lifted her head—tough seasons really do pass.',
          audioUrl: '../web/audio/meow/love_you.wav',
          audioTag: 'Play Bella’s Real Sweet Chirp',
        },
      ],
    },
    {
      id: 'cola',
      species: 'cat',
      handle: 'cola.alley',
      name: 'Cola',
      shelter: 'Chengdu Partner Sanctuary',
      camName: 'Fountain Cam #3',
      caretaker: 'Caretaker Mei',
      timeAgo: '1h',
      spotsFilled: 6,
      queueWaiting: 2,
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
        'Extra urinary-support moisture broth at 8 PM (by @chloe.boston)',
        'Running ceramic fountain refreshed twice daily',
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
        { petId: 'cola', text: 'None of your business, golden boy.' },
      ],
      clapbacks: [
        'Delete that cone photo or the mug drops.',
        'Top shelf belongs to the void now.',
      ],
      podSeed: [
        {
          kind: 'parent',
          humanId: 'chloe',
          sender: '@chloe.boston (Seat #4)',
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
          text: 'Cola just finished fountain visit #6—watched the water bubbles for half a minute, shook one wet paw, and hopped up to his high perch. Go grab a sip of water for yourself right now too.',
          audioUrl: '../web/audio/meow/door.wav',
          audioTag: 'Play Cola’s Real Chirp',
        },
      ],
    },
    {
      id: 'fiumi',
      species: 'cat',
      handle: 'fiumi.alley',
      name: 'Fiumi',
      shelter: 'Chengdu Partner Sanctuary',
      camName: 'Sunroom Cam #2',
      caretaker: 'Caretaker Mei',
      timeAgo: '1h',
      spotsFilled: 7,
      queueWaiting: 2,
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
      ],
      liveHabitNow: 'Solar-charging on Sunroom rug · 15h sleep streak',
      defaultCareRules: [
        'Plush monkey placed on 2 PM sun rug (by @leo.sydney)',
        'Room-temp soft pate for healed gums',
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
          text: 'Fiumi rotated three times across the sunroom rug today just to stay inside the warm light, one paw tucked over his plush monkey. Permission granted for you to slow down tonight too.',
          audioUrl: '../web/audio/meow/sleep_purr.wav',
          audioTag: 'Play Fiumi’s 3.6s Sunbeam Purr',
        },
      ],
    },
    {
      id: 'ellie',
      species: 'cat',
      handle: 'ellie.haven',
      name: 'Ellie',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'Office Desk Cam',
      caretaker: 'Caretaker Lin',
      timeAgo: '2h',
      spotsFilled: 7,
      queueWaiting: 3,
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
      bio: 'Cat-flu graduate (+420g on vet scale) who claims any warm office chair within 4 seconds.',
      habits: [
        'Steals Caretaker Lin’s warm rolling chair within 4 seconds whenever he stands up',
        'Carries her green toy mouse to the food mat every morning before breakfast',
      ],
      liveHabitNow: 'Occupying warm office chair · Purring on cushion',
      defaultCareRules: [
        'Warm fleece pad kept on desk chair (by @hannah.austin)',
        'Morning green-mouse fetch session',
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
          text: 'Ellie carried her little green toy mouse over to the desk chair today and curled up right on the warm cushion while Caretaker Lin worked. If you’re still stuck at a desk right now, Ellie is keeping you company.',
          audioUrl: '../web/audio/meow/stay_good.wav',
          audioTag: 'Play Ellie’s Real Co-Worker Chirp',
        },
      ],
    },
    {
      id: 'naro',
      species: 'cat',
      handle: 'naro.alley',
      name: 'Naro',
      shelter: 'Chengdu Partner Sanctuary',
      camName: 'Courtyard Cam #1',
      caretaker: 'Caretaker Mei',
      timeAgo: '3h',
      spotsFilled: 5,
      queueWaiting: 1,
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
      bio: 'Found voiceless with a 39.8°C fever → ice-blue-eyed flame-point tenor who sings at 4:58 PM sharp.',
      habits: [
        'Starts singing his dramatic dinner aria at 4:58 PM sharp—two minutes before feeding time',
        'Sniffs the pink courtyard blossoms every morning after breakfast #1',
      ],
      liveHabitNow: 'Sniffing pink courtyard blossoms · Lungs 100% clear',
      defaultCareRules: [
        'Dinner warmed to 38°C at 5:00 PM (by @daniel.berlin)',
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
          text: 'Three weeks ago Naro couldn’t even make a sound; today he sang his 4:58 PM dinner aria right on cue, ate every bite, and went outside to sniff the pink courtyard flowers. Step away and take one deep breath today too.',
          audioUrl: '../web/audio/meow/food_wet.wav',
          audioTag: 'Play Naro’s Real Dinner Meow',
        },
      ],
    },
    {
      id: 'tiedan',
      species: 'cat',
      handle: 'tiedan.haven',
      name: 'Tiedan',
      shelter: 'Hangzhou Partner Sanctuary',
      camName: 'Pantry Cam #2',
      caretaker: 'Caretaker Lin',
      timeAgo: '4h',
      spotsFilled: 7,
      queueWaiting: 2,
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
      bio: '4.9 kg Zen master of Hangzhou Haven. Stares quietly until volunteers open the snack cabinet.',
      habits: [
        'Sits motionless facing the snack cabinet for 11 straight minutes until volunteers cave',
        'Head-boops newly rescued kittens gently on their first week out of quarantine',
      ],
      liveHabitNow: '11-minute Zen stare at snack cabinet',
      defaultCareRules: [
        '2 freeze-dried chicken cubes in puzzle mat (by @grace.taipei)',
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
          text: 'Tiedan sat calmly in front of the pantry for 11 quiet minutes today—zero panic, zero rushing—and sure enough got his two freeze-dried chicken cubes. Quiet persistence works.',
          audioUrl: '../web/audio/meow/greeting.wav',
          audioTag: 'Play Tiedan’s Real Greeting Chirp',
        },
      ],
    },
  ]

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (s) {
        return {
          tab: ['today', 'cats', 'pod', 'profile'].includes(s.tab) ? s.tab : 'today',
          dirFilter: ['all', 'cat', 'dog', 'human'].includes(s.dirFilter) ? s.dirFilter : 'all',
          petId: s.petId || 'rusty',
          profileKind: s.profileKind === 'human' ? 'human' : 'pet',
          profileHumanId: s.profileHumanId || 'me',
          meHandle: s.meHandle || 'alex.austin',
          meName: s.meName || 'Alex · Austin, US',
          meBio: s.meBio || 'Human Co-Parent on Mewpono · Helping partner sanctuary cats & dogs live better.',
          liked: Array.isArray(s.liked) ? s.liked : [],
          fed: Array.isArray(s.fed) ? s.fed : [],
          waitlist: Array.isArray(s.waitlist) ? s.waitlist : [],
          snatchedByQueue: s.snatchedByQueue && typeof s.snatchedByQueue === 'object' ? s.snatchedByQueue : {},
          openedSlot10: s.openedSlot10 && typeof s.openedSlot10 === 'object' ? s.openedSlot10 : {},
          livePeek: s.livePeek && typeof s.livePeek === 'object' ? s.livePeek : {},
          replies: s.replies && typeof s.replies === 'object' ? s.replies : {},
          podMsgs: s.podMsgs && typeof s.podMsgs === 'object' ? s.podMsgs : {},
          careRules: s.careRules && typeof s.careRules === 'object' ? s.careRules : {},
        }
      }
    } catch (_) {}
    return {
      tab: 'today',
      dirFilter: 'all',
      petId: 'rusty',
      profileKind: 'pet',
      profileHumanId: 'me',
      meHandle: 'alex.austin',
      meName: 'Alex · Austin, US',
      meBio: 'Human Co-Parent on Mewpono · Helping partner sanctuary cats & dogs live better.',
      liked: [],
      fed: [],
      waitlist: [],
      snatchedByQueue: {},
      openedSlot10: {},
      livePeek: {},
      replies: {},
      podMsgs: {},
      careRules: {},
    }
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
    return PETS.find((p) => p.id === clean || p.handle.toLowerCase() === clean) || PETS[0]
  }

  function getHuman(idOrHandle) {
    const clean = String(idOrHandle || '').replace(/^@/, '').toLowerCase()
    if (clean === 'me' || clean === 'you' || clean === state.meHandle.toLowerCase()) {
      return {
        id: 'me',
        isMe: true,
        handle: state.meHandle,
        name: state.meName,
        city: 'Verified Human Account',
        bio: state.meBio,
        seats: state.fed.map((f) => `${f.petId} (#${f.seatNo || 9})`),
        shaped: Object.keys(state.careRules).length
          ? Object.entries(state.careRules).map(([pid, arr]) => `@${pid}: ${arr[0]}`).join(' · ')
          : 'Join a 10-seat pod to suggest care habit adjustments!',
      }
    }
    return BASE_HUMANS.find((h) => h.id === clean || h.handle.toLowerCase() === clean) || BASE_HUMANS[0]
  }

  function getFoodsForPet(pet) {
    return pet.species === 'dog' ? DOG_FOODS : CAT_FOODS
  }

  function isFed(petId) {
    return state.fed.find((f) => f.petId === petId) || null
  }

  function isWaitlisted(petId) {
    return state.waitlist.includes(petId)
  }

  // ── THE TABLE OF 10: Compute Exact 10-Seat Roster & Monthly Rotation Status ──
  function getSeatStatus(pet) {
    const myRec = isFed(pet.id)
    const baseCount = state.openedSlot10[pet.id] ? Math.min(9, pet.spotsFilled - 1) : pet.spotsFilled
    const snatched = state.snatchedByQueue[pet.id] // e.g. { seatNo: 9, by: '@maya.toronto' }
    const seats = []

    for (let i = 1; i <= 10; i++) {
      const h = BASE_HUMANS[(i - 1 + pet.id.length) % BASE_HUMANS.length]
      if (myRec && myRec.seatNo === i) {
        seats.push({ no: i, status: 'you', label: '@' + state.meHandle.split('.')[0] + ' (You)', humanId: 'me' })
      } else if (snatched && snatched.seatNo === i) {
        seats.push({ no: i, status: 'taken', label: snatched.by, humanId: h.id })
      } else if (i <= baseCount) {
        seats.push({ no: i, status: 'taken', label: '@' + h.id, humanId: h.id })
      } else if (myRec && !myRec.seatNo && i === baseCount + 1) {
        seats.push({ no: i, status: 'you', label: '@' + state.meHandle.split('.')[0] + ' (You)', humanId: 'me' })
      } else {
        seats.push({ no: i, status: 'open', label: 'OPEN', humanId: null })
      }
    }

    const filledCount = seats.filter((s) => s.status !== 'open').length
    const openSeats = seats.filter((s) => s.status === 'open')
    const firstOpenNo = openSeats.length ? openSeats[0].no : null
    const queueCount = (pet.queueWaiting || 3) + (isWaitlisted(pet.id) ? 1 : 0)

    return {
      seats,
      filled: filledCount,
      left: 10 - filledCount,
      isFull: filledCount >= 10,
      firstOpenNo,
      queueCount,
      myRec,
    }
  }

  function findOpenRoommate(excludeId) {
    return PETS.find((p) => p.id !== excludeId && !getSeatStatus(p).isFull) || PETS[0]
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
    toast._t = setTimeout(() => el.classList.add('hidden'), 2600)
  }

  // ── 1. REAL ANIMAL VOCALIZATION ENGINE (Zero Robotic window.speechSynthesis!) ──
  function playGentlePatioCue() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      const ctx = new Ctx()
      ;[196, 247].forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.13)
        gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + idx * 0.13 + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.13 + 0.13)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(ctx.currentTime + idx * 0.13)
        osc.stop(ctx.currentTime + idx * 0.13 + 0.14)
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
        audio.play().catch(() => toast('Tap again to play real sanctuary audio'))
      } catch (_) {}
    } else {
      playGentlePatioCue()
    }

    voTimer = setTimeout(stopVoice, 4600)
  }

  // ── 2. NAVIGATION ──
  function syncHeaderMe() {
    const el = document.getElementById('navMeHandle')
    if (el) el.textContent = '@' + state.meHandle.split('.')[0]
  }

  function setView(tab, targetId, opts) {
    const options = opts || {}
    stopVoice()
    if (options.humanId) {
      state.profileKind = 'human'
      state.profileHumanId = options.humanId
    } else if (targetId) {
      state.profileKind = 'pet'
      state.petId = getPet(targetId).id
    }
    state.tab = tab
    save()
    syncHeaderMe()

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
      renderAccountsDirectory()
      history.replaceState(null, '', '#accounts')
    } else if (isProfile) {
      if (state.profileKind === 'human') {
        const h = getHuman(state.profileHumanId)
        renderHumanProfileView(h)
        history.replaceState(null, '', `#human=${h.handle}`)
      } else {
        const pet = getPet(state.petId)
        renderPetProfileView(pet)
        history.replaceState(null, '', `#pet=${pet.handle}`)
      }
    } else if (isPod) {
      renderPodView()
      history.replaceState(null, '', '#pod')
    }

    syncBottomPill()
    if (!options.skipScroll) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function syncBottomPill() {
    const dock = document.getElementById('floatDock')
    if (!dock) return
    if (state.tab === 'pod' || (state.tab === 'profile' && state.profileKind === 'human')) {
      dock.classList.add('hidden')
      return
    }
    dock.classList.remove('hidden')

    const pet = getPet(state.petId)
    const st = getSeatStatus(pet)
    const lbl = document.getElementById('stickyFeedLabel')
    const sub = document.getElementById('stickyFeedSub')

    if (st.myRec) {
      lbl.textContent = `💬 @${pet.id} Group Chat (Seat #${st.myRec.seatNo}/10)`
      sub.textContent = 'Live + Food Active'
    } else if (st.isFull) {
      lbl.textContent = `@${pet.id} 10/10 Full · Join Queue (${st.queueCount})`
      sub.textContent = 'Grab Dropped Seat'
    } else {
      lbl.textContent = `Claim @${pet.id} Seat #${st.firstOpenNo}/10 · $9.90`
      sub.textContent = 'Live + Food + Chat'
    }
  }

  // ── 3. TODAY STREAM (Clean v30 Aesthetic + Human × Cat × Dog Symbiosis) ──
  function renderStories() {
    const el = document.getElementById('petStoriesTrack')
    if (!el) return
    el.innerHTML = PETS.map((p) => `
      <button type="button" class="mp-pet-chip ${p.id === state.petId ? 'active' : ''}" data-open-pet="${esc(p.id)}" title="Open @${esc(p.handle)}">
        <span class="mp-pet-ring">
          <img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy" />
          <span class="mp-live-pip" aria-hidden="true"></span>
        </span>
        <span class="mp-pet-label">${p.species === 'dog' ? '🐶' : '🐱'} @${esc(p.id)}</span>
      </button>
    `).join('')
  }

  function renderSeatDotsHtml(st) {
    return `<span class="mp-seat-dots">${st.seats.map((s) => `<i class="mp-seat-dot ${s.status}"></i>`).join('')}</span>`
  }

  function renderPostCard(pet, eager) {
    const liked = state.liked.includes(pet.id)
    const count = pet.likes + (liked ? 1 : 0)
    const userReplies = state.replies[pet.id] || []
    const st = getSeatStatus(pet)
    const roleLabel = pet.species === 'dog' ? '🐶 Dog' : '🐱 Cat'
    const roleCls = pet.species === 'dog' ? 'dog' : ''

    return `
      <article class="mp-post" data-card-pet="${esc(pet.id)}">
        <!-- Visible @Account Header + 10-Seat Status Pill -->
        <div class="mp-post-top">
          <button type="button" class="mp-acct-trigger" data-open-pet="${esc(pet.id)}">
            <img class="mp-acct-avatar" src="${esc(pet.photo)}" alt="${esc(pet.name)}" loading="lazy" />
            <span class="mp-acct-meta">
              <span class="mp-acct-name-row">
                <h2 class="mp-post-name">${esc(pet.name)}</h2>
                <span class="mp-acct-handle">@${esc(pet.handle)}</span>
                <span class="mp-role-tag ${roleCls}">${roleLabel}</span>
              </span>
              <span class="mp-acct-sub">
                <i class="mp-live-dot-sm"></i>
                <span>${esc(pet.shelter)} · ${esc(pet.timeAgo)}</span>
              </span>
            </span>
          </button>
          <button type="button" class="mp-acct-pill ${st.isFull && !st.myRec ? 'full' : ''}" data-feed="${esc(pet.id)}">
            ${st.myRec ? `✓ Seat #${st.myRec.seatNo}/10` : st.isFull ? `10/10 Full · ${st.queueCount} wait` : `${st.filled}/10 Seats`}
          </button>
        </div>

        <!-- Clean Unobstructed Real Photo + Real Vocalization Mic -->
        <div class="mp-photo-box" data-dbl="${esc(pet.id)}">
          <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" loading="${eager ? 'eager' : 'lazy'}" />
          <div class="mp-vo-toast" id="vo_${esc(pet.id)}"></div>
          <button type="button" class="mp-sound-dot" data-vo="${esc(pet.id)}" aria-label="Hear ${esc(pet.name)}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>${pet.species === 'dog' ? 'Patio' : 'Meow'}</span>
            <span class="mp-wave-bars" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>

        <!-- Crisp 4-6 Word Title -->
        <h3 class="mp-headline">${esc(pet.headline)}</h3>

        <!-- Symbiosis Thread: Cats, Dogs & Human Co-Parents All Interact Together! -->
        <div class="mp-thread">
          ${pet.thread.map((m) => {
            if (m.humanId) {
              const h = getHuman(m.humanId)
              return `
                <div class="mp-msg">
                  <div class="mp-msg-left">
                    <button type="button" class="mp-msg-you" data-open-human="${esc(h.id)}" title="Human Co-Parent Account">👤</button>
                    <div class="mp-msg-line">
                      <button type="button" data-open-human="${esc(h.id)}"><strong>@${esc(h.handle)}</strong></button>
                      <span class="mp-role-tag human" style="margin-right:4px">Human</span>
                      <span>${esc(m.text)}</span>
                    </div>
                  </div>
                </div>
              `
            }
            const mate = getPet(m.petId)
            return `
              <div class="mp-msg">
                <div class="mp-msg-left">
                  <button type="button" data-open-pet="${esc(mate.id)}" title="Open @${esc(mate.handle)}">
                    <img class="mp-msg-avatar" src="${esc(mate.photo)}" alt="${esc(mate.name)}" loading="lazy" />
                  </button>
                  <div class="mp-msg-line">
                    <button type="button" data-open-pet="${esc(mate.id)}"><strong>@${esc(mate.id)}</strong></button>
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
                    <button type="button" data-open-pet="${esc(p.id)}"><img class="mp-msg-avatar" src="${esc(p.photo)}" alt="${esc(p.name)}" /></button>
                    <div class="mp-msg-line"><button type="button" data-open-pet="${esc(p.id)}"><strong>@${esc(p.id)}</strong></button><span>${esc(r.text)}</span></div>
                  </div>
                </div>
              `
            }
            return `
              <div class="mp-msg">
                <div class="mp-msg-left">
                  <button type="button" class="mp-msg-you" data-open-human="me">YOU</button>
                  <div class="mp-msg-line">
                    <button type="button" data-open-human="me"><strong>@${esc(state.meHandle)}</strong></button>
                    <span class="mp-role-tag human" style="margin-right:4px">Human</span>
                    <span>${esc(r.text)}</span>
                  </div>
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
            <button type="button" class="mp-story-link" data-go-pod="${esc(pet.id)}">10-Seat Chat</button>
          </div>

          <form class="mp-quick-input" data-chat-form="${esc(pet.id)}">
            <input type="text" name="q" placeholder="Reply as @${esc(state.meHandle.split('.')[0])}..." autocomplete="off" />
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

  // ── 4. ACCOUNTS DIRECTORY (Sanctuary Cats + Sanctuary Dogs + Human Co-Parents + Phase-1 Governance) ──
  function renderAccountsDirectory() {
    const stage = document.getElementById('catsStage')
    if (!stage) return
    const f = state.dirFilter
    const catCount = PETS.filter((p) => p.species === 'cat').length
    const dogCount = PETS.filter((p) => p.species === 'dog').length
    const humans = [getHuman('me')].concat(BASE_HUMANS.slice(0, 5))

    const showPets = f === 'all' ? PETS : f === 'cat' || f === 'dog' ? PETS.filter((p) => p.species === f) : []
    const showHumans = f === 'all' || f === 'human' ? humans : []

    stage.innerHTML = `
      <div class="mp-dir-intro">
        <h2>Human-Pet Symbiosis Accounts</h2>
        <p>Humans, Sanctuary Cats &amp; Sanctuary Dogs share one social world. Max 10 human seats per rescue pet ($9.90/mo).</p>
      </div>

      <!-- Phase-1 Strict Supply Governance Banner -->
      <div class="mp-sanctuary-gate">
        <div>
          <strong style="color:var(--ink)">🔒 Phase-1 Account Rule:</strong> Human accounts are open to everyone. Cat &amp; Dog accounts come <strong>100% from founder-verified partner sanctuaries</strong> (zero unverified pet uploads).
        </div>
        <button type="button" class="mp-acct-pill" data-open-onboard="1">Join / Rules →</button>
      </div>

      <div class="mp-filter-bar">
        <button type="button" class="mp-filter-pill ${f === 'all' ? 'active' : ''}" data-dir-filter="all">All (${PETS.length + humans.length})</button>
        <button type="button" class="mp-filter-pill ${f === 'cat' ? 'active' : ''}" data-dir-filter="cat">🐱 Sanctuary Cats (${catCount})</button>
        <button type="button" class="mp-filter-pill ${f === 'dog' ? 'active' : ''}" data-dir-filter="dog">🐶 Sanctuary Dogs (${dogCount})</button>
        <button type="button" class="mp-filter-pill ${f === 'human' ? 'active' : ''}" data-dir-filter="human">👤 Humans (${humans.length})</button>
      </div>

      ${showPets.map((c) => {
        const st = getSeatStatus(c)
        const thumbs = (c.gallery || []).slice(0, 2)
        return `
          <div class="mp-dir-card">
            <div class="mp-dir-head">
              <button type="button" class="mp-acct-trigger" data-open-pet="${esc(c.id)}">
                <img class="mp-acct-avatar" src="${esc(c.photo)}" alt="${esc(c.name)}" style="width:46px;height:46px" />
                <span class="mp-acct-meta">
                  <span class="mp-acct-name-row">
                    <strong class="mp-post-name" style="font-size:18px">${esc(c.name)}</strong>
                    <span class="mp-acct-handle" style="color:var(--coral-deep)">@${esc(c.handle)}</span>
                    <span class="mp-role-tag ${c.species === 'dog' ? 'dog' : ''}">${c.species === 'dog' ? '🐶 Partner Dog' : '🐱 Partner Cat'}</span>
                  </span>
                  <span class="mp-acct-sub"><i class="mp-live-dot-sm"></i> ${esc(c.shelter)}</span>
                </span>
              </button>
              <button type="button" class="mp-acct-pill ${st.isFull && !st.myRec ? 'full' : ''}" data-feed="${esc(c.id)}">
                ${st.myRec ? `✓ Seat #${st.myRec.seatNo}` : st.isFull ? `10/10 · Queue (${st.queueCount})` : `Claim #${st.firstOpenNo}/10`}
              </button>
            </div>

            <div class="mp-seat-strip" style="margin:0">
              ${renderSeatDotsHtml(st)}
              <span style="font-weight:700;color:${st.isFull ? 'var(--coral-deep)' : 'var(--ink-2)'}">
                ${st.isFull ? `Full · ${st.queueCount} waiting for next month's drop` : `${st.left} of 10 seats open · $9.90/mo`}
              </span>
            </div>

            ${thumbs.length > 1 ? `
              <button type="button" class="mp-dir-thumbs" style="grid-template-columns:repeat(2,1fr)" data-open-pet="${esc(c.id)}">
                ${thumbs.map((t) => `<img src="${esc(t.img)}" alt="${esc(t.note)}" style="aspect-ratio:16/10" loading="lazy" />`).join('')}
              </button>
            ` : ''}
          </div>
        `
      }).join('')}

      ${showHumans.map((h) => `
        <div class="mp-dir-card">
          <div class="mp-dir-head">
            <button type="button" class="mp-acct-trigger" data-open-human="${esc(h.id)}">
              <span class="mp-cmsg-av-badge" style="width:44px;height:44px;font-size:13px">${h.isMe ? 'YOU' : '👤'}</span>
              <span class="mp-acct-meta">
                <span class="mp-acct-name-row">
                  <strong class="mp-post-name" style="font-size:17px">${esc(h.name)}</strong>
                  <span class="mp-acct-handle">@${esc(h.handle)}</span>
                  <span class="mp-role-tag human">👤 Human</span>
                </span>
                <span class="mp-acct-sub">${esc(h.city)} · Seats: ${esc((h.seats && h.seats.length ? h.seats.join(', ') : 'None yet'))}</span>
              </span>
            </button>
            <button type="button" class="mp-acct-pill" data-open-human="${esc(h.id)}">View →</button>
          </div>
          <div style="font-size:12px;color:var(--ink-2)"><strong>Care Impact:</strong> ${esc(h.shaped)}</div>
        </div>
      `).join('')}
    `
  }

  // ── 5. SINGLE ACCOUNT PROFILES (PET PROFILE + HUMAN PROFILE) ──
  function render10SeatsGridHtml(pet, st) {
    return `
      <div class="mp-seats-grid">
        ${st.seats.map((s) => {
          if (s.status === 'open') {
            return `
              <button type="button" class="mp-seat-box open" data-feed="${esc(pet.id)}">
                <div class="mp-seat-num">SEAT #${s.no}</div>
                <div class="mp-seat-holder">+ Claim</div>
              </button>
            `
          }
          return `
            <button type="button" class="mp-seat-box ${s.status}" ${s.humanId ? `data-open-human="${esc(s.humanId)}"` : ''}>
              <div class="mp-seat-num">SEAT #${s.no}</div>
              <div class="mp-seat-holder">${esc(s.label)}</div>
            </button>
          `
        }).join('')}
      </div>
    `
  }

  function renderPetProfileView(pet) {
    const stage = document.getElementById('profileStage')
    if (!stage) return
    const st = getSeatStatus(pet)
    const gal = pet.gallery || []

    stage.innerHTML = `
      <div class="mp-back-row">
        <button type="button" class="mp-back-btn" data-back-today="1">← Today</button>
        <button type="button" class="mp-acct-pill" data-open-cats="1">All Accounts</button>
      </div>

      <div class="mp-prof-card">
        <div class="mp-prof-top">
          <button type="button" class="mp-prof-avatar-btn" data-open-live="${esc(pet.id)}" title="10-Seat Live Cam">
            <img src="${esc(pet.photo)}" alt="${esc(pet.name)}" />
            <span class="mp-prof-live-tag">● LIVE</span>
          </button>
          <div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <h1 class="mp-prof-title">${esc(pet.name)}</h1>
              <span class="mp-role-tag ${pet.species === 'dog' ? 'dog' : ''}">${pet.species === 'dog' ? '🐶 Partner Sanctuary Dog' : '🐱 Partner Sanctuary Cat'}</span>
            </div>
            <div class="mp-prof-handle">@${esc(pet.handle)} · ${esc(pet.shelter)}</div>
            <div class="mp-prof-stats">
              <span><strong>${st.filled}/10</strong> seats</span>
              <span><strong>${st.queueCount}</strong> in queue</span>
              <span><strong>${esc(pet.camName)}</strong></span>
            </div>
          </div>
        </div>

        <p class="mp-prof-bio">${esc(pet.bio)}</p>

        <div style="margin-bottom:12px">
          <button type="button" class="mp-audio-pill" data-prof-vo="${esc(pet.id)}">
            <span>🔊 ${esc(pet.audioLabel)}</span>
            <span style="color:var(--ink-3);font-weight:500">· “${esc(pet.voiceLine)}”</span>
          </button>
        </div>

        <!-- Visual Table of 10 Seats + Monthly Drop Rotation Rule -->
        <div class="mp-habit-title">🪑 The Table of 10 ($9.90/mo · Unrenewed Seats Drop to Queue #1)</div>
        ${render10SeatsGridHtml(pet, st)}

        ${st.myRec ? `
          <div class="mp-rotation-banner">
            <strong>✓ You hold Seat #${st.myRec.seatNo}/10</strong> (${esc(st.myRec.foodTitle)} queued). ${st.queueCount} people are waiting outside—if you skip next month, Queue #1 immediately takes Seat #${st.myRec.seatNo}.
            <div style="margin-top:6px">
              <button type="button" class="mp-acct-pill full" data-skip-renewal="${esc(pet.id)}">⏭️ Test: Skip Next Month (Watch Queue Snatch It)</button>
            </div>
          </div>
        ` : ''}

        <!-- Observed Daily Habits -->
        <div class="mp-habit-box">
          <div class="mp-habit-title">🐾 Observed Daily Habits (${esc(pet.caretaker)} &amp; Cam AI)</div>
          ${(pet.habits || []).map((h) => `<div>• ${esc(h)}</div>`).join('')}
        </div>

        <div class="mp-prof-actions">
          ${st.myRec
            ? `<button type="button" class="mp-btn-coral" data-go-pod="${esc(pet.id)}">💬 Enter 10-Seat Group Chat &amp; Live</button>`
            : st.isFull
              ? `<button type="button" class="mp-btn-coral" data-feed="${esc(pet.id)}">⏳ 10/10 Full · Join Queue (${st.queueCount} Waiting)</button>`
              : `<button type="button" class="mp-btn-coral" data-feed="${esc(pet.id)}">Claim Seat #${st.firstOpenNo}/10 · $9.90/mo</button>`
          }
          <button type="button" class="mp-btn-outline" data-open-live="${esc(pet.id)}">📹 Live Cam</button>
          <button type="button" class="mp-btn-outline" data-open-story="${esc(pet.id)}">🩺 Rescue Arc</button>
        </div>
      </div>

      <div class="mp-grid-title">@${esc(pet.handle)} · Verified Real Photos (${gal.length})</div>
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

  function renderHumanProfileView(h) {
    const stage = document.getElementById('profileStage')
    if (!stage) return

    stage.innerHTML = `
      <div class="mp-back-row">
        <button type="button" class="mp-back-btn" data-back-today="1">← Today</button>
        <button type="button" class="mp-acct-pill" data-open-cats="1">All Accounts</button>
      </div>

      <div class="mp-prof-card">
        <div class="mp-prof-top">
          <div class="mp-cmsg-av-badge" style="width:72px;height:72px;font-size:18px;border:2px solid var(--emerald)">
            ${h.isMe ? 'YOU' : '👤'}
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <h1 class="mp-prof-title">${esc(h.name)}</h1>
              <span class="mp-role-tag human">👤 Human Co-Parent</span>
            </div>
            <div class="mp-prof-handle" style="color:var(--emerald)">@${esc(h.handle)} · ${esc(h.city)}</div>
          </div>
        </div>

        <p class="mp-prof-bio">${esc(h.bio)}</p>

        <div class="mp-habit-box">
          <div class="mp-habit-title">🪑 Bound $9.90/mo Sanctuary Seats</div>
          <div>${h.seats && h.seats.length ? esc(h.seats.join(' · ')) : 'No active seats yet — claim an open 1/10 seat on any Sanctuary Cat or Dog!'}</div>
          <div class="mp-habit-title" style="margin-top:8px">📋 Real Pet Habits Shaped via Agent</div>
          <div>${esc(h.shaped)}</div>
        </div>

        <div class="mp-prof-actions">
          ${h.isMe ? `<button type="button" class="mp-btn-outline" data-open-onboard="1">✏️ Edit My Human Account</button>` : ''}
          <button type="button" class="mp-btn-coral" data-open-cats="1">Browse Cat &amp; Dog Seats →</button>
        </div>
      </div>
    `
  }

  // ── 6. 10-SEAT EXCLUSIVE GROUP CHAT + LIVE CAM + BIDIRECTIONAL AGENT ──
  function renderPodView() {
    const stage = document.getElementById('podStage')
    if (!stage) return
    const activePet = getPet(state.petId)
    const st = getSeatStatus(activePet)
    const rules = getPetCareRules(activePet)
    const msgs = getPodMessages(activePet)
    const angles = activePet.camAngles || [activePet.photo]
    const curCamImg = angles[camAngleIndex % angles.length]
    const canWatchLive = !!st.myRec || !!state.livePeek[activePet.id]

    stage.innerHTML = `
      <!-- Switch Between Partner-Sanctuary Cat & Dog 10-Seat Pods -->
      <div class="mp-pod-switcher" role="tablist" aria-label="Switch Pet Pod">
        ${PETS.map((c) => {
          const cst = getSeatStatus(c)
          return `
            <button type="button" class="mp-pod-tab ${c.id === activePet.id ? 'active' : ''}" data-switch-pod="${esc(c.id)}">
              <img src="${esc(c.photo)}" alt="${esc(c.name)}" />
              <span>${c.species === 'dog' ? '🐶' : '🐱'} @${esc(c.id)} (${cst.filled}/10)</span>
            </button>
          `
        }).join('')}
      </div>

      <!-- 1. 10-Seat Exclusive Live Sanctuary Cam -->
      <div class="mp-live-card">
        <img src="${esc(curCamImg)}" alt="${esc(activePet.name)} live sanctuary cam" />
        ${!canWatchLive ? `
          <div class="mp-live-lock">
            <div style="font-size:13px;font-weight:800">🔒 10-Seat Exclusive Live Cam · @${esc(activePet.handle)}</div>
            <div style="font-size:11.5px;opacity:0.88;max-width:320px">
              Reserved for ${esc(activePet.name)}’s 10 monthly co-parents (${st.filled}/10 bound · ${st.queueCount} in queue).
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
              <button type="button" class="mp-pod-send" data-feed="${esc(activePet.id)}">
                ${st.isFull ? `Join Waitlist (${st.queueCount})` : `Claim Seat #${st.firstOpenNo}/10 · $9.90`}
              </button>
              <button type="button" class="mp-live-angle-btn" data-peek-live="${esc(activePet.id)}">👀 10s Free Peek</button>
            </div>
          </div>
        ` : `
          <div class="mp-live-top">
            <span class="mp-live-badge">
              <i class="mp-live-pulse"></i>
              <span>${esc(activePet.camName.toUpperCase())} · 10-SEAT LIVE · <span class="js-sanctuary-clock">${esc(sanctuaryTimeNow())}</span></span>
            </span>
            <button type="button" class="mp-live-angle-btn" data-cycle-cam="1">Angle ↻</button>
          </div>
          <div class="mp-live-bottom">
            <span class="mp-live-habit-pill">🐾 Habit now: ${esc(activePet.liveHabitNow)}</span>
            <button type="button" class="mp-live-angle-btn" data-pod-purr="${esc(activePet.id)}">🔊 Mic</button>
          </div>
        `}
      </div>

      <!-- 2 & 3. 10-Seat Roster + Rotating Shelter Food Pool + Bidirectional Group Chat -->
      <div class="mp-chat-shell">
        <div class="mp-chat-head">
          <div>
            <h2 class="mp-chat-title">@${esc(activePet.handle)} · 10-Seat Family Group</h2>
            <div class="mp-chat-sub">
              ${st.filled}/10 Seats Bound · ${st.queueCount} Waiting · Monthly Rotating Drop to ${esc(activePet.shelter)}
            </div>
          </div>
          <button type="button" class="mp-food-badge" data-feed="${esc(activePet.id)}">
            ${st.myRec ? `Seat #${st.myRec.seatNo} · ${esc(st.myRec.foodTitle)} ✓` : st.isFull ? `10/10 Full (${st.queueCount} wait)` : `Claim #${st.firstOpenNo}/10`}
          </button>
        </div>

        ${render10SeatsGridHtml(activePet, st)}

        ${st.myRec ? `
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;background:var(--amber-bg);padding:7px 10px;border-radius:11px">
            <span>🔄 Seat #${st.myRec.seatNo} auto-renews monthly (${st.queueCount} queued behind you).</span>
            <button type="button" style="font-weight:800;color:var(--coral-deep)" data-skip-renewal="${esc(activePet.id)}">Skip Next Month →</button>
          </div>
        ` : ''}

        <!-- Active Parent-Shaped Care Habits -->
        <div class="mp-rules-box">
          <div class="mp-rules-label">📋 Parent-Shaped Care Habits Active at ${esc(activePet.shelter)}</div>
          <div class="mp-rules-list">
            ${rules.map((r) => `<span class="mp-rule-pill">✓ ${esc(r)}</span>`).join('')}
          </div>
        </div>

        <!-- Group Chat Stream -->
        <div class="mp-chat-list" id="podChatList">
          ${msgs.map((m, idx) => renderPodMessageHtml(activePet, m, idx)).join('')}
        </div>

        <!-- One-Tap Prompts for Both Agent Directions -->
        <div class="mp-prompt-row">
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Add warm water to dinner so ${esc(activePet.name)} stays hydrated">💧 +Warm water at dinner</button>
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Do 5 mins of active playtime after nap for ${esc(activePet.name)}">🎾 +5m afternoon play</button>
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Move ${esc(activePet.name)}'s bed into the sunny spot">☀️ Move bed to sunbeam</button>
          <button type="button" class="mp-prompt-chip" data-pod-prompt="Exhausting day at work today, how is ${esc(activePet.name)}?">😮‍💨 Exhausted today — comfort me</button>
        </div>

        <form class="mp-pod-form" id="podChatForm" data-pod-pet="${esc(activePet.id)}">
          <input type="text" name="msg" placeholder="Chat with the 10-seat pod, shape ${esc(activePet.name)}’s routine, or share your mood..." autocomplete="off" />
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
    if (m.kind === 'system') {
      return `
        <div class="mp-rotation-banner" style="margin:0;text-align:center;font-weight:700">
          ${esc(m.text)}
        </div>
      `
    }
    if (m.kind === 'parent') {
      return `
        <div class="mp-cmsg">
          <button type="button" class="mp-cmsg-av-badge" ${m.humanId ? `data-open-human="${esc(m.humanId)}"` : ''}>👤</button>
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
              <span>🔊 ${esc(m.audioTag || 'Play Real Sanctuary Audio')}</span>
            </button>
          ` : ''}
        </div>
      </div>
    `
  }

  // Bidirectional Agent Brain (English & 中文)
  function handlePodUserMessage(petId, text) {
    const pet = getPet(petId)
    if (!state.podMsgs[pet.id]) state.podMsgs[pet.id] = []
    state.podMsgs[pet.id].push({ kind: 'me', text })
    save()
    renderPodView()

    const lower = text.toLowerCase()
    const isCareDirective =
      /water|drink|hydration|slow|bowl|dish|play|wand|ball|fetch|walk|toy|exercise|run|diet|weight|sun|window|bed|blanket|warm|brush|groom|snack|treat|pate|can|food|水|喝|慢食|碗|玩|逗|球|遛|运动|减肥|晒|太阳|窗|窝|毯|梳毛|冻干|罐头|加餐|换|挪/.test(lower)

    setTimeout(() => {
      if (isCareDirective) {
        let shortRule = `Care tweak (by @${state.meHandle.split('.')[0]})`
        let outcome = ''
        if (/water|drink|hydration|水|喝/.test(lower)) {
          shortRule = `+20ml warm water at dinner (by @${state.meHandle.split('.')[0]})`
          outcome = `Agent synced your hydration note to ${pet.caretaker} → Mixed 38°C warm water into ${pet.name}’s evening meal. ${pet.name} drank every drop first before finishing the bowl!`
        } else if (/play|wand|ball|fetch|walk|toy|exercise|run|玩|逗|球|遛|运动|减肥/.test(lower)) {
          const game = pet.species === 'dog' ? 'courtyard ball-fetch' : 'feather-wand play'
          shortRule = `5-min ${game} after nap (by @${state.meHandle.split('.')[0]})`
          outcome = `Agent scheduled 5-min ${game} with ${pet.caretaker} → ${pet.name} did energetic zoomies after waking up and trotted over to ${pet.camName} beaming!`
        } else if (/sun|window|bed|blanket|warm|晒|太阳|窗|窝|毯|挪/.test(lower)) {
          shortRule = `Fleece bed moved into sunbeam (by @${state.meHandle.split('.')[0]})`
          outcome = `Agent notified ${pet.caretaker} → Shifted ${pet.name}’s bed straight into the afternoon sunspot. Within 2 minutes ${pet.name} flopped down happily!`
        } else if (/slow|bowl|dish|慢食|碗/.test(lower)) {
          shortRule = `Slow-feeder dish pacing (by @${state.meHandle.split('.')[0]})`
          outcome = `Agent updated meal station for ${pet.caretaker} → Switched ${pet.name} to a ridge slow-feeder dish. Mealtime stretched calmly with zero gulping!`
        } else {
          const trimmed = text.length > 26 ? text.slice(0, 25) + '…' : text
          shortRule = `${trimmed} (by @${state.meHandle.split('.')[0]})`
          outcome = `Agent translated your message into a weekly Care Action for ${pet.caretaker} at ${pet.shelter} → Applied to ${pet.name}’s routine and tracked on ${pet.camName}!`
        }

        if (!state.careRules[pet.id]) state.careRules[pet.id] = []
        state.careRules[pet.id].unshift(shortRule)

        const ticketNo = Math.floor(220 + Math.random() * 75)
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
        const habit = (pet.habits && pet.habits[0]) || pet.liveHabitNow
        const comfortText = `Hearing you—long days are heavy. Right before you wrote in, ${pet.name} was doing a signature sanctuary habit: "${habit.toLowerCase()}." Completely unhurried, safe, and well-fed because this 10-person pod has ${pet.name}’s back. Take a quiet breath tonight too 💛`

        state.podMsgs[pet.id].push({
          kind: 'emotion',
          title: `FROM ${pet.name.toUpperCase()}’S REAL HABIT → FOR @${state.meHandle.toUpperCase()}`,
          text: comfortText,
          photo: pet.photo,
          audioUrl: pet.species === 'cat' ? (pet.purrUrl || '../web/audio/meow/sleep_purr.wav') : '',
          audioTag: pet.species === 'cat' ? `Play ${pet.name}’s Real Comfort Purr (3.6s)` : '',
        })
        save()
        if (state.tab === 'pod') renderPodView()
        if (pet.species === 'cat') {
          playRealPetAudio(pet.id, {
            key: 'auto_purr_' + Date.now(),
            audioUrl: pet.purrUrl || '../web/audio/meow/sleep_purr.wav',
            noOverlay: true,
          })
        }
      }
    }, 500)
  }

  // ── 7. SEAT ROTATION MECHANICS (CLAIM SEAT / WAITLIST / SKIP NEXT MONTH -> QUEUE SNATCHES SEAT!) ──
  function simulateSkipNextMonth(petId) {
    const pet = getPet(petId)
    const rec = isFed(pet.id)
    if (!rec) return
    const droppedNo = rec.seatNo || 9
    state.fed = state.fed.filter((f) => f.petId !== pet.id)
    delete state.livePeek[pet.id]
    state.snatchedByQueue[pet.id] = { seatNo: droppedNo, by: '@maya.ca (Queue #1)' }

    if (!state.podMsgs[pet.id]) state.podMsgs[pet.id] = []
    state.podMsgs[pet.id].push({
      kind: 'system',
      text: `🔄 Seat #${droppedNo} was not renewed for next month → Instantly claimed by Queue #1 (@maya.ca)!`,
    })
    save()
    syncBottomPill()
    if (state.tab === 'pod') renderPodView()
    else if (state.tab === 'profile') renderPetProfileView(pet)
    else renderToday()
    toast(`Seat #${droppedNo} dropped → Snatched by Queue #1 (@maya.ca)!`)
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

  function openFeedSheet(petId) {
    const pet = getPet(petId)
    state.petId = pet.id
    save()
    syncBottomPill()

    const st = getSeatStatus(pet)
    const foods = getFoodsForPet(pet)
    if (!foods.some((f) => f.id === pickedFoodId)) pickedFoodId = foods[0].id
    const chosen = foods.find((f) => f.id === pickedFoodId) || foods[0]

    // Case A: All 10 Seats Full (and user isn't holding one) -> Waitlist Queue + Roommate Overflow + Demo Rotation!
    if (st.isFull && !st.myRec) {
      const mate = findOpenRoommate(pet.id)
      const mateSt = getSeatStatus(mate)
      const queued = isWaitlisted(pet.id)
      openSheet(`
        <h3 class="mp-sheet-h">@${esc(pet.handle)} · 10 / 10 Seats Full</h3>
        <p class="mp-sheet-p">${st.queueCount} humans waiting · Unrenewed seats unlock on the 1st of next month</p>

        ${render10SeatsGridHtml(pet, st)}

        <div class="mp-rotation-banner">
          <strong>🔄 Monthly Seat Rotation:</strong> Each pet binds max 10 people ($9.90/mo). The moment any of the 10 skips next month’s renewal, Queue #1 grabs their seat!
        </div>

        <div style="display:flex;flex-direction:column;gap:8px">
          <button type="button" class="mp-cta-btn" data-join-queue="${esc(pet.id)}">
            ${queued ? `✓ You’re #${st.queueCount} in Queue (Alert Active)` : `🔔 Join Seat Queue (#${st.queueCount + 1} in Line)`}
          </button>
          <button type="button" class="mp-btn-outline" style="width:100%;padding:11px" data-demo-drop10="${esc(pet.id)}">
            ⚡ Demo: Simulate Seat #10 Skipping Next Month → Snatch It Now!
          </button>
          <button type="button" class="mp-btn-outline" style="width:100%;padding:11px;color:var(--coral-deep)" data-feed="${esc(mate.id)}">
            Or grab open Seat #${mateSt.firstOpenNo}/10 on @${esc(mate.handle)} (${mateSt.left} left) →
          </button>
        </div>
      `)
      return
    }

    const seatNo = st.myRec ? st.myRec.seatNo : st.firstOpenNo || 9

    openSheet(`
      <h3 class="mp-sheet-h">${st.myRec ? `Your Seat #${seatNo}/10 on @${esc(pet.handle)}` : `Claim Seat #${seatNo}/10 · $9.90/mo`}</h3>
      <p class="mp-sheet-p">Max 10 humans bound to ${esc(pet.name)} · Monthly rotating drop to ${esc(pet.shelter)}</p>

      ${render10SeatsGridHtml(pet, st)}

      <div class="mp-perks-strip">
        <div class="mp-perk-pill"><span>📹</span>10-Seat Live</div>
        <div class="mp-perk-pill"><span>🥫</span>Shelter Food</div>
        <div class="mp-perk-pill"><span>💬</span>10-Seat Chat</div>
      </div>

      <div style="font-size:11.5px;font-weight:800;color:var(--ink-2);margin-bottom:7px">
        Pick what physical food your monthly seat sends to ${esc(pet.shelter)}:
      </div>
      <div class="mp-food-row">
        ${foods.map((f) => `
          <button type="button" class="mp-food-card ${f.id === chosen.id ? 'sel' : ''}" data-pick-food="${esc(f.id)}" data-pet="${esc(pet.id)}">
            <div style="font-size:22px;margin-bottom:3px">${f.emoji}</div>
            <div style="font-size:12px;font-weight:800">${esc(f.title)}</div>
            <div style="font-size:10.5px;color:var(--ink-3);margin-top:2px">${esc(f.note)}</div>
          </button>
        `).join('')}
      </div>

      <button type="button" class="mp-cta-btn" data-confirm-feed="${esc(pet.id)}" data-seat-no="${seatNo}">
        ${st.myRec ? `Update Monthly Food to ${esc(chosen.title)} ✓` : `Claim Seat #${seatNo}/10 (${esc(chosen.title)}) · $9.90/mo`}
      </button>
      <div style="text-align:center;font-size:11px;color:var(--ink-3);margin-top:8px">
        Keep renewing monthly to hold Seat #${seatNo}; unrenewed seats rotate to the waitlist (${st.queueCount} waiting) · DEMO
      </div>
    `)
  }

  function confirmFeed(petId, seatNo) {
    const pet = getPet(petId)
    const foods = getFoodsForPet(pet)
    const chosen = foods.find((f) => f.id === pickedFoodId) || foods[0]
    delete state.snatchedByQueue[pet.id]

    const existing = isFed(pet.id)
    if (existing) {
      existing.foodTitle = chosen.title
    } else {
      state.fed.unshift({ petId: pet.id, foodTitle: chosen.title, seatNo: Number(seatNo) || 9 })
    }

    if (!state.podMsgs[pet.id]) state.podMsgs[pet.id] = []
    state.podMsgs[pet.id].push({
      kind: 'emotion',
      title: `SEAT #${seatNo}/10 LOCKED · WELCOME @${state.meHandle.toUpperCase()}!`,
      text: `You’re officially bound to Seat #${seatNo}/10! Exclusive Live Cam is unlocked and your ${chosen.title} is added to ${pet.shelter}’s monthly rotating food drop. Tell me anytime to adjust ${pet.name}’s daily care routine!`,
      audioUrl: pet.species === 'cat' ? (pet.audioUrl || '../web/audio/meow/can_food.wav') : '',
      audioTag: pet.species === 'cat' ? `Play ${pet.name}’s Real Welcome Meow` : '',
    })

    save()
    closeSheet()
    setView('pod', pet.id)
    if (pet.species === 'cat') {
      playRealPetAudio(pet.id, {
        key: 'welcome_' + Date.now(),
        audioUrl: pet.audioUrl || '../web/audio/meow/can_food.wav',
        noOverlay: true,
      })
    }
    toast(`Locked Seat #${seatNo}/10 on @${pet.handle}!`)
  }

  // Phase-1 Account Creation & Partner Sanctuary Policy Sheet
  function openOnboardRuleSheet() {
    openSheet(`
      <h3 class="mp-sheet-h">Human × Cat × Dog Symbiosis</h3>
      <p class="mp-sheet-p">How accounts work on Mewpono Phase 1</p>

      <div class="mp-habit-box" style="background:var(--emerald-bg);color:#14492E">
        <div class="mp-habit-title" style="color:#14492E">✅ 1. Human Accounts — Open to Everyone</div>
        <form id="humanAccountForm" style="display:flex;flex-direction:column;gap:7px;margin-top:6px">
          <input type="text" name="handle" value="${esc(state.meHandle)}" placeholder="Your @handle" style="padding:8px 11px;border-radius:10px;border:1px solid rgba(0,0,0,0.12);font-size:12.5px" required />
          <input type="text" name="name" value="${esc(state.meName)}" placeholder="Your Name & City" style="padding:8px 11px;border-radius:10px;border:1px solid rgba(0,0,0,0.12);font-size:12.5px" required />
          <button type="submit" class="mp-pod-send" style="align-self:flex-start">Save My Human Account ✓</button>
        </form>
      </div>

      <div class="mp-habit-box" style="border:1px dashed rgba(43,33,30,0.22)">
        <div class="mp-habit-title">🔒 2. Cat &amp; Dog Accounts — Partner Sanctuaries Only</div>
        <div>
          To guarantee <strong>100% real rescue animals, real live cameras, and real caretaker habit execution</strong>, Phase-1 Cat (🐱) &amp; Dog (🐶) accounts cannot be self-registered by the public—they are onboarded <strong>exclusively from founder-verified partner sanctuaries</strong>.
        </div>
      </div>
    `)
    const form = document.getElementById('humanAccountForm')
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault()
        state.meHandle = (form.handle.value || '').trim().replace(/^@/, '') || 'alex.austin'
        state.meName = (form.name.value || '').trim() || 'Alex · Austin'
        save()
        syncHeaderMe()
        closeSheet()
        if (state.tab === 'cats') renderAccountsDirectory()
        else if (state.tab === 'profile' && state.profileKind === 'human') renderHumanProfileView(getHuman('me'))
        else renderToday()
        toast(`Saved human account @${state.meHandle}!`)
      }
    }
  }

  function openLiveCamSheet(petId) {
    const pet = getPet(petId)
    const st = getSeatStatus(pet)
    const angles = pet.camAngles || [pet.photo]
    const img = angles[camAngleIndex % angles.length]
    const unlocked = !!st.myRec || !!state.livePeek[pet.id]

    openSheet(`
      <h3 class="mp-sheet-h">@${esc(pet.handle)} · ${esc(pet.camName)}</h3>
      <p class="mp-sheet-p">10-Seat Exclusive Live · ${esc(pet.shelter)} · <span class="js-sanctuary-clock">${esc(sanctuaryTimeNow())}</span></p>
      <div class="mp-live-card" style="margin-bottom:12px">
        <img src="${esc(img)}" alt="${esc(pet.name)} live cam" />
        ${!unlocked ? `
          <div class="mp-live-lock">
            <div style="font-size:13px;font-weight:800">🔒 Reserved for ${esc(pet.name)}’s 10 Bound Seats</div>
            <div style="font-size:11.5px;opacity:0.88">${st.filled}/10 seats bound ($9.90/mo) · ${st.queueCount} waiting</div>
            <button type="button" class="mp-live-angle-btn" data-sheet-peek="${esc(pet.id)}">👀 Unlock 10s Free Preview</button>
          </div>
        ` : `
          <div class="mp-live-top">
            <span class="mp-live-badge"><i class="mp-live-pulse"></i> 10-SEAT LIVE STREAM</span>
            <button type="button" class="mp-live-angle-btn" data-sheet-angle="${esc(pet.id)}">Angle ↻</button>
          </div>
          <div class="mp-live-bottom">
            <span class="mp-live-habit-pill">🐾 ${esc(pet.liveHabitNow)}</span>
          </div>
        `}
      </div>
      ${st.myRec
        ? `<button type="button" class="mp-cta-btn" data-go-pod="${esc(pet.id)}">💬 Open 10-Seat Group Chat (Seat #${st.myRec.seatNo}) →</button>`
        : `<button type="button" class="mp-cta-btn" data-feed="${esc(pet.id)}">${st.isFull ? `10/10 Full · Join Waitlist (${st.queueCount})` : `Claim Seat #${st.firstOpenNo}/10 · $9.90/mo`}</button>`
      }
    `)
  }

  function openCamReceipt(petId, byName) {
    const pet = getPet(petId)
    openSheet(`
      <h3 class="mp-sheet-h">Receipt dropped by ${esc(byName)}</h3>
      <p class="mp-sheet-p">Unfiltered sanctuary camera snapshot · ${esc(pet.camStamp)}</p>
      <div style="border-radius:18px;overflow:hidden;aspect-ratio:4/3.2;margin-bottom:13px">
        <img src="${esc(pet.camProof)}" alt="Raw cam proof" style="width:100%;height:100%;object-fit:cover;display:block" />
      </div>
      <div style="display:flex;gap:8px">
        <button type="button" class="mp-btn-outline" style="flex:1" data-open-pet="${esc(pet.id)}">View @${esc(pet.handle)}</button>
        <button type="button" class="mp-btn-coral" style="flex:1.4" data-feed="${esc(pet.id)}">View 10 Seats · $9.90</button>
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
      <button type="button" class="mp-cta-btn" data-feed="${esc(pet.id)}">Check @${esc(pet.id)}’s 10 Seats · $9.90/mo</button>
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
      <button type="button" class="mp-cta-btn" data-feed="${esc(pet.id)}">Check 10-Seat Availability · $9.90/mo</button>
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

  function openDropProofSheet() {
    openSheet(`
      <h3 class="mp-sheet-h">Monthly Rotating Shelter Food Drops</h3>
      <p class="mp-sheet-p">Each pet’s 10 seats ($9.90/mo) pool into monthly physical food shipments to partner sanctuaries · 0% personal cash</p>
      <div style="position:relative;border-radius:18px;overflow:hidden;aspect-ratio:16/10;margin-bottom:11px">
        <img src="./demo/series/jule-06.jpg" style="width:100%;height:100%;object-fit:cover;display:block" alt="Unboxed food batch" />
        <div class="mp-hand-placard">Hangzhou Partner Haven · Dec 2026 ✓</div>
      </div>
      <p style="font-size:12.5px;color:var(--ink-2);line-height:1.45;margin:0">
        264 wet cans, 22 kibble bags &amp; 18 shields unboxed with handwritten date placards on camera.
      </p>
    `)
  }

  // ── 8. EVENT BINDINGS ──
  function bind() {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => setView(b.getAttribute('data-tab'))
    })

    document.getElementById('brandHomeLink').onclick = (e) => {
      e.preventDefault()
      setView('today')
    }

    document.getElementById('openMeAccountBtn').onclick = () => {
      setView('profile', null, { humanId: 'me' })
    }

    document.getElementById('openOnboardRuleBtn').onclick = openOnboardRuleSheet

    document.getElementById('stickyFeedBtn').onclick = () => {
      const pet = getPet(state.petId)
      if (isFed(pet.id)) {
        setView('pod', pet.id)
      } else {
        openFeedSheet(pet.id)
      }
    }

    document.getElementById('sheetBackdrop').onclick = closeSheet
    document.getElementById('sheetCloseBtn').onclick = closeSheet
    document.getElementById('openDropProofBtn').onclick = openDropProofSheet

    document.getElementById('openCreditsBtn').onclick = () => {
      openSheet(`
        <h3 class="mp-sheet-h">100% Real Partner-Sanctuary Demo Assets</h3>
        <p class="mp-sheet-p">Zero AI pet imagery, zero robotic TTS. Open-licensed &amp; own real archives:</p>
        <div style="display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--ink-2);margin-bottom:10px">
          ${PETS.map((p) => `<div><strong>@${esc(p.handle)}</strong> (${p.species}) — ${esc(p.license)}</div>`).join('')}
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
      const openPet = e.target.closest('[data-open-pet]')
      if (openPet) {
        closeSheet()
        setView('profile', openPet.getAttribute('data-open-pet'))
        return
      }

      const openHuman = e.target.closest('[data-open-human]')
      if (openHuman) {
        closeSheet()
        setView('profile', null, { humanId: openHuman.getAttribute('data-open-human') })
        return
      }

      const dirF = e.target.closest('[data-dir-filter]')
      if (dirF) {
        state.dirFilter = dirF.getAttribute('data-dir-filter')
        save()
        renderAccountsDirectory()
        return
      }

      const onboard = e.target.closest('[data-open-onboard]')
      if (onboard) {
        openOnboardRuleSheet()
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
        setView('pod', switchPod.getAttribute('data-switch-pod'), { skipScroll: true })
        return
      }

      const peekLive = e.target.closest('[data-peek-live]')
      if (peekLive) {
        const pid = peekLive.getAttribute('data-peek-live')
        state.livePeek[pid] = true
        save()
        renderPodView()
        toast('Unlocked 10s Live Preview — claim a seat for 24/7 access!')
        return
      }

      const sheetPeek = e.target.closest('[data-sheet-peek]')
      if (sheetPeek) {
        const pid = sheetPeek.getAttribute('data-sheet-peek')
        state.livePeek[pid] = true
        save()
        openLiveCamSheet(pid)
        return
      }

      const skipRen = e.target.closest('[data-skip-renewal]')
      if (skipRen) {
        simulateSkipNextMonth(skipRen.getAttribute('data-skip-renewal'))
        return
      }

      const joinQ = e.target.closest('[data-join-queue]')
      if (joinQ) {
        const pid = joinQ.getAttribute('data-join-queue')
        if (!state.waitlist.includes(pid)) state.waitlist.push(pid)
        save()
        openFeedSheet(pid)
        syncBottomPill()
        toast('Added to seat queue! We alert you the second someone skips renewal.')
        return
      }

      const drop10 = e.target.closest('[data-demo-drop10]')
      if (drop10) {
        const pid = drop10.getAttribute('data-demo-drop10')
        state.openedSlot10[pid] = true
        save()
        openFeedSheet(pid)
        toast('Seat #10 didn’t renew — grab Seat #10 before Queue #2!')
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
        confirmFeed(confirm.getAttribute('data-confirm-feed'), confirm.getAttribute('data-seat-no'))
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
          ? `Wait—@${state.meHandle.split('.')[0]} holds one of my 10 seats! Everyone listen to my co-parent.`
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
                c.classList.toggle('active', c.getAttribute('data-open-pet') === id)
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
    syncHeaderMe()
    const h = (window.location.hash || '').trim()
    if (h.startsWith('#cat=') || h.startsWith('#pet=')) {
      const target = decodeURIComponent(h.split('=')[1] || '')
      setView('profile', getPet(target).id, { skipScroll: true })
      return
    }
    if (h.startsWith('#human=')) {
      const target = decodeURIComponent(h.split('=')[1] || '')
      setView('profile', null, { humanId: target, skipScroll: true })
      return
    }
    if (h === '#accounts' || h === '#cats') {
      setView('cats', null, { skipScroll: true })
      return
    }
    if (h === '#pod') {
      setView('pod', null, { skipScroll: true })
      return
    }
    setView(state.tab || 'today', state.petId, { skipScroll: true })
  }

  window.addEventListener('hashchange', bootFromHash)
  bind()
  bootFromHash()
})()
