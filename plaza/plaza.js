/* 九龄广场 · 猫狗双栖自适应交互 + 多图丰富Demo + AIGC帮写 + 0粉领粮&上剧生态版 */
(function () {
  'use strict'

  // ── 1. API 地址 ──
  const params = new URLSearchParams(window.location.search)
  const apiOverride = params.get('api')
  if (apiOverride) {
    try { localStorage.setItem('plaza_api_base', apiOverride.replace(/\/+$/, '')) } catch (e) {}
  }

  function resolveApiBase() {
    if (apiOverride) return apiOverride.replace(/\/+$/, '')
    const host = window.location.hostname
    if (host === 'localhost' || host === '127.0.0.1') {
      try {
        const saved = localStorage.getItem('plaza_api_base')
        if (saved) return saved
      } catch (e) {}
      return 'http://127.0.0.1:8005'
    }
    return 'https://catapi.jiulingmao.com'
  }

  const API_BASE = resolveApiBase()

  // ── 2. 与 cat_web 互通存储 ──
  function wxGet(k) {
    try {
      const s = localStorage.getItem('wx:' + k)
      if (!s) return ''
      const o = JSON.parse(s)
      return o && 'v' in o ? o.v : ''
    } catch (e) { return '' }
  }
  function wxSet(k, v) {
    try { localStorage.setItem('wx:' + k, JSON.stringify({ v })) } catch (e) {}
  }
  function wxRemove(k) {
    try { localStorage.removeItem('wx:' + k) } catch (e) {}
  }

  // ── 3. 猫狗自适应分区与话题词库 ──
  const ZONES = [
    { id: 'medical', label: '🏥 病友互助' },
    { id: 'daily', label: '📸 晒娃故事' },
    { id: 'campaigns', label: '🎁 领粮 & 上剧' },
  ]

  const CAT_MEDICAL_SUBTAGS = [
    { id: '', label: '全部猫病', kind: 'tag' },
    { id: '__help', label: '🆘 求助中', kind: 'status', val: 'help' },
    { id: '__recovered', label: '🎉 已康复', kind: 'status', val: 'recovered' },
    { id: '传腹', label: '#传腹', kind: 'tag' },
    { id: '慢性肾衰', label: '#肾衰', kind: 'tag' },
    { id: '口炎', label: '#口炎', kind: 'tag' },
    { id: '尿闭/泌尿', label: '#尿闭', kind: 'tag' },
    { id: '软便/肠胃', label: '#软便肠胃', kind: 'tag' },
    { id: '猫鼻支/呼吸道', label: '#猫鼻支', kind: 'tag' },
    { id: '肝胆/胰腺炎', label: '#肝胆胰腺', kind: 'tag' },
    { id: '皮肤/猫藓', label: '#猫藓', kind: 'tag' },
  ]

  const DOG_MEDICAL_SUBTAGS = [
    { id: '', label: '全部狗病', kind: 'tag' },
    { id: '__help', label: '🆘 求助中', kind: 'status', val: 'help' },
    { id: '__recovered', label: '🎉 已康复', kind: 'status', val: 'recovered' },
    { id: '胰腺炎/肠胃', label: '#胰腺炎/呕吐', kind: 'tag' },
    { id: '髌骨/关节', label: '#髌骨/关节', kind: 'tag' },
    { id: '细小/冠状', label: '#细小/冠状', kind: 'tag' },
    { id: '皮肤/趾间炎', label: '#皮肤/趾间炎', kind: 'tag' },
    { id: '心脏病/咳嗽', label: '#心脏/咳嗽', kind: 'tag' },
    { id: '耳道/驱虫', label: '#耳螨/驱虫', kind: 'tag' },
    { id: '慢性肾衰', label: '#老年犬肾病', kind: 'tag' },
  ]

  const ALL_MEDICAL_SUBTAGS = [
    { id: '', label: '全部病例', kind: 'tag' },
    { id: '__help', label: '🆘 求助中', kind: 'status', val: 'help' },
    { id: '__recovered', label: '🎉 已康复', kind: 'status', val: 'recovered' },
    { id: '传腹', label: '#猫传腹', kind: 'tag' },
    { id: '髌骨/关节', label: '#犬髌骨关节', kind: 'tag' },
    { id: '胰腺炎/肠胃', label: '#犬胰腺炎', kind: 'tag' },
    { id: '慢性肾衰', label: '#肾衰护理', kind: 'tag' },
    { id: '口炎', label: '#口炎拔牙', kind: 'tag' },
    { id: '尿闭/泌尿', label: '#公猫尿闭', kind: 'tag' },
    { id: '软便/肠胃', label: '#软便滴虫', kind: 'tag' },
    { id: '猫鼻支/呼吸道', label: '#猫鼻支', kind: 'tag' },
  ]

  const DAILY_SUBTAGS = [
    { id: '', label: '全部故事', kind: 'tag' },
    { id: '干饭日常', label: '#干饭日常', kind: 'tag' },
    { id: '遛弯拆家', label: '#遛弯拆家', kind: 'tag' },
    { id: '书店小剧场', label: '#书店小剧场', kind: 'tag' },
    { id: '真粮实测', label: '#真粮实测', kind: 'tag' },
    { id: '洗护变美', label: '#洗护除臭', kind: 'tag' },
    { id: '搞笑翻车', label: '#搞笑翻车', kind: 'tag' },
    { id: '成长对比', label: '#成长对比', kind: 'tag' },
  ]

  const PUB_CAT_MEDICAL_TAGS = [
    { id: '传腹', label: '传腹' },
    { id: '慢性肾衰', label: '慢性肾衰' },
    { id: '口炎', label: '口炎牙科' },
    { id: '尿闭/泌尿', label: '尿闭泌尿' },
    { id: '软便/肠胃', label: '软便肠胃' },
    { id: '猫鼻支/呼吸道', label: '鼻支呼吸' },
    { id: '肝胆/胰腺炎', label: '肝胆胰腺' },
    { id: '皮肤/猫藓', label: '猫藓皮肤' },
    { id: '体检/其他', label: '体检/其他' },
  ]

  const PUB_DOG_MEDICAL_TAGS = [
    { id: '胰腺炎/肠胃', label: '胰腺炎/呕吐' },
    { id: '髌骨/关节', label: '髌骨/关节' },
    { id: '细小/冠状', label: '细小/冠状' },
    { id: '皮肤/趾间炎', label: '皮肤/趾间炎' },
    { id: '心脏病/咳嗽', label: '心脏/咳嗽' },
    { id: '耳道/驱虫', label: '耳道/驱虫' },
    { id: '慢性肾衰', label: '老年犬肾病' },
    { id: '体检/其他', label: '体检/其他' },
  ]

  const PUB_DAILY_TAGS = [
    { id: '干饭日常', label: '干饭日常' },
    { id: '遛弯拆家', label: '遛弯拆家' },
    { id: '书店小剧场', label: '书店小剧场' },
    { id: '真粮实测', label: '真粮实测' },
    { id: '洗护变美', label: '洗护除臭' },
    { id: '搞笑翻车', label: '搞笑翻车' },
    { id: '成长对比', label: '成长对比' },
  ]

  const CAT_HEALTH_OPTIONS = [
    '😸 全健康干饭王',
    '🍽️ 挑食怪',
    '💩 玻璃胃/软便',
    '💧 泌尿敏感',
    '🦷 口炎/牙龈',
    '🧡 肾衰/高龄猫',
    '🏅 传腹康复喵',
  ]

  const DOG_HEALTH_OPTIONS = [
    '🐕 干饭模范犬',
    '🦴 玻璃胃/易软便',
    '🦵 髌骨/关节敏感',
    '🐾 泪痕/趾间炎',
    '⚡ 拆家精力王',
    '🫧 体味重求除臭',
    '🧡 高龄老年犬',
  ]

  const DAILY_TAG_IDS = new Set(PUB_DAILY_TAGS.map((t) => t.id))

  // ── 4. 丰富多图猫狗 Demo 库（即使云端后端未重启也能即刻呈现完整多图猫狗瀑布流，重启后按 ID 自动去重融合） ──
  const PHOTO_UPGRADE_MAP = {
    plz_demo_stoma_03: ['./demo/cat-tabby.jpg'],
    plz_demo_gi_05: ['./demo/cat-ragdoll.jpg'],
    plz_demo_daily_hezu_01: ['../media/hezu-niangao.jpg', '../media/hezu-key.jpg'],
    plz_demo_daily_food_03: ['./demo/cat-ragdoll.jpg'],
  }

  const nowSec = Date.now() / 1000
  const SHOWCASE_DEMOS = [
    {
      id: 'plz_demo_dog_patella_01',
      species: 'dog',
      section: 'medical',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '短腿柯基豆包' },
      disease_tag: '髌骨/关节',
      treatment_status: 'recovered',
      report_images: ['./demo/dog-corgi.jpg'],
      title: '3岁柯基后腿突然悬空不敢踩地！髌骨脱位2级没花9000盲目开刀，保守60天恢复正常跑',
      summary_story: '上个月豆包下沙发突然嗷了一嗓子，右后腿提着不敢着地，走两步甩一下。\n第一家医院拍片说是内侧髌骨脱位II级，直接催我们做滑车沟加深手术报价9200！幸好换了骨科专科复诊，医生说2级偶发跛行完全可以先保守观察：家里木地板全铺剑麻防滑地毯、严格减肥1.2kg、禁上下楼梯+每天吃氨糖软骨素和鱼油。坚持了两个月现在跑起来稳稳当当！',
      cat_profile: { name: '豆包', breed: '威尔士柯基', age: '3岁', weight: '13.8kg→12.5kg' },
      city: '上海',
      total_cost: 1280,
      duration_days: 60,
      medications: '全屋防滑地毯改造 + 严格控粮减重10% + 犬用绿唇贻贝软骨素 + 高纯度鱼油',
      indicators: [
        { short: 'MPL', name: '内侧髌骨脱位', value: 'II级', after_value: '稳定0跛行', unit: '', flag: 'improved' },
        { short: 'WEIGHT', name: '体重控制', value: '13.8', after_value: '12.5', unit: 'kg', flag: 'improved' },
      ],
      butler_reply: {
        headline: '犬髌骨脱位 1-2 级避坑黄金准则：无持续疼痛跛行优先「减重 + 全屋防滑 + 护软骨」，切勿盲目挨刀',
        indicator_explain: '柯基、泰迪、博美等极易发生髌骨脱位。体重每减轻 10%，膝关节韧带承受剪切力大幅下降，配合防滑地毯消除打滑诱因，多数 2 级犬可长期稳定免于手术。',
        action_tips: [
          '何时必须手术：进展至 3-4 级常年脱位无法复位、持续三脚跳或肌肉萎缩时需及时手术防十字韧带断裂。',
          '居家零成本细节：定期剃干净脚底毛露出肉垫防滑，严禁站立作揖与跳沙发。',
        ],
      },
      helpful_count: 94,
      hug_count: 39,
      created_at: nowSec - 3600 * 7,
    },
    {
      id: 'plz_demo_cat_uri_06',
      species: 'cat',
      section: 'medical',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '铁蛋麻麻' },
      disease_tag: '猫鼻支/呼吸道',
      treatment_status: 'recovered',
      report_images: ['../media/cat-tiedan-1.jpg', '../media/cat-tiedan-2.jpg'],
      title: '奶猫刚到家打喷嚏流脓眼泪！没买两千块干扰素套餐，泛昔洛韦+居家雾化7天¥620痊愈',
      summary_story: '铁蛋3个月刚接回家应激，第三天连打喷嚏、右眼糊满眼屎。医院查PCR是疱疹病毒（猫鼻支）阳性。\n没听推销连续打7天高价干扰素营养针，按体重开了泛昔洛韦抗病毒+妥布霉素滴眼液，自己花90块买静音雾化机早晚生理盐水雾化15分钟通鼻塞，第7天大蓝眼睛彻底清亮了！（左滑看第2张美照👉）',
      cat_profile: { name: '铁蛋', breed: '金渐层幼猫', age: '3个半月' },
      city: '杭州',
      total_cost: 620,
      duration_days: 7,
      medications: '泛昔洛韦口服 + 多西环素 + 妥布霉素滴眼液 + 0.9%生理盐水居家雾化',
      indicators: [
        { short: 'FHV-1', name: '猫疱疹病毒核酸', value: '阳性', after_value: '症状全消', unit: '', flag: 'improved' },
        { short: 'SAA', name: '炎症指标SAA', value: '46.5', after_value: '3.2', unit: 'mg/L', flag: 'improved' },
      ],
      butler_reply: {
        headline: '幼猫鼻支省钱教科书：口服泛昔洛韦直击疱疹病毒 + 生理盐水雾化保住嗅觉食欲',
        indicator_explain: '猫疱疹（FHV-1）首选高证据口服抗病毒药正是泛昔洛韦；幼猫鼻塞闻不到肉味会拒食低血糖，生理盐水雾化软化鼻痂比昂贵营养针管用得多。',
        action_tips: [
          '雾化避坑：只用 0.9% 无菌生理盐水保湿即可，切勿自行加庆大霉素（有耳肾毒性）！',
        ],
      },
      helpful_count: 82,
      hug_count: 36,
      created_at: nowSec - 3600 * 14,
    },
    {
      id: 'plz_demo_dog_panc_02',
      species: 'dog',
      section: 'medical',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '金毛麦兜家' },
      disease_tag: '胰腺炎/肠胃',
      treatment_status: 'help',
      report_images: ['./demo/dog-golden.jpg'],
      title: '急求支招！金毛偷吃半盘红烧肉连吐黄水弓背祈祷，查出cPL强阳+CRP 145，住院一天1800合理吗？',
      summary_story: '昨晚麦兜趁我不注意偷吃了半盘红烧肉，半夜狂吐5次黄水，早上前腿趴地屁股撅着（医生说是腹痛祈祷姿势）。\n刚抽完血 cPL 犬胰腺炎强阳，CRP 飙到 145。医院让输液止痛抑酸住院 4-5 天，每天预算 1800 元，大狗用药真这么贵吗？',
      cat_profile: { name: '麦兜', breed: '金毛寻回犬', age: '4岁', weight: '31kg' },
      city: '北京',
      total_cost: 7200,
      duration_days: 4,
      medications: '静脉流体输液 + 马罗匹坦止吐 + 布托啡诺镇痛 + 奥美拉唑抑酸',
      indicators: [
        { short: 'cPL', name: '犬胰腺脂肪酶', value: '485↑', after_value: '', unit: 'μg/L', flag: 'high' },
        { short: 'CRP', name: '犬C反应蛋白', value: '145.2↑', after_value: '', unit: 'mg/L', flag: 'high' },
      ],
      butler_reply: {
        headline: '⚠️ 典型高脂诱发犬急性胰腺炎（祈祷姿势=剧烈腹痛）！必须输液止痛止吐，大犬药费贵在按体重计价',
        indicator_explain: 'cPL 485 (>400确诊线) 叠加 CRP 145 重度炎症，急性胰腺炎明确。31kg 大型犬止吐针（马罗匹坦）按体重计费确实比小猫贵 5-6 倍。',
        action_tips: [
          '账单避坑：隔天单查 CRP 追踪炎症下降拐点即可，无需每天重复做全套大生化。',
          '尽早低脂进食：止吐满 24 小时后尽早少量喂超低脂处方湿粮，康复后彻底戒断人类红烧肉和肉汤！',
        ],
      },
      helpful_count: 58,
      hug_count: 47,
      created_at: nowSec - 3600 * 4,
    },
    {
      id: 'plz_demo_daily_cat_cute_07',
      species: 'cat',
      section: 'daily',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '金渐层小铁蛋' },
      disease_tag: '搞笑翻车',
      treatment_status: 'treating',
      report_images: ['../media/cat-tiedan-1.jpg', '../media/cat-tiedan-2.jpg'],
      title: '偷扒冻干桶被当场抓包！一秒歪头瞪大蓝眼睛装无辜，这谁舍得骂啊（左滑看图2心虚眼神👉）',
      summary_story: '刚拆封的鸡肉冻干忘了扣紧盖子，转头就听见咔嚓咔嚓响！\n走过去一抓现行，小家伙立刻缩成一颗金黄猕猴桃歪着脑袋盯我，嘴角还粘着冻干渣渣……算了算了，凭本事偷到的就算今日份加班工资吧！',
      cat_profile: { name: '小铁蛋', breed: '金渐层', age: '4个月' },
      city: '南京',
      helpful_count: 135,
      hug_count: 61,
      created_at: nowSec - 3600 * 2,
      butler_reply: {
        headline: '年糕店长裁决：嘴角证据确凿，但鉴于蓝眼睛过于无辜，判处免予追究！',
        indicator_explain: '4月龄幼猫生长期食欲旺盛，冻干桶记得扣紧防潮、防一次吃太多引起软便哦～',
        action_tips: ['这么上镜的小猕猴桃太适合拍剧了，快去『🎁 领粮&上剧』投递《合租的猫》试镜！'],
      },
    },
    {
      id: 'plz_demo_daily_dog_walk_04',
      species: 'dog',
      section: 'daily',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '柴犬秋刀鱼' },
      disease_tag: '遛弯拆家',
      treatment_status: 'treating',
      report_images: ['./demo/dog-shiba.jpg'],
      title: '夕阳草坪撒欢一小时死活拉不回家！回眸一笑企图赖掉洗脚，用AI写了篇本汪日记笑疯了',
      summary_story: '本汪秋刀鱼在此严正声明：只要我四条腿钉在草坪上假装看风景，两脚兽就休想把我拖回家洗脚！\n今天傍晚追了三只蝴蝶、和隔壁柯基互闻了五分钟屁股，回家用草本免洗泡沫擦完爪子香喷喷，炫了一大碗鲜肉烘焙粮，狗生圆满！',
      cat_profile: { name: '秋刀鱼', breed: '赤柴', age: '2岁' },
      city: '深圳',
      helpful_count: 106,
      hug_count: 48,
      created_at: nowSec - 3600 * 3,
      butler_reply: {
        headline: '年糕店长隔窗点评：固执柴犬的倔强眼神满分，钻完草坪记得检查脚丫缝防蜱虫哦！',
        indicator_explain: '草坪遛弯后用温和免洗清洁慕斯擦拭趾间并吹干，既防潮湿趾间炎，又能顺手排查外寄生虫。',
        action_tips: ['已累计真狗户外活跃度！可去『🎁 领粮&上剧』报名烘焙犬粮与草本洗护众测～'],
      },
    },
    {
      id: 'plz_demo_daily_hezu_01',
      species: 'cat',
      section: 'daily',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '晚风旧书店·年糕' },
      disease_tag: '书店小剧场',
      treatment_status: 'treating',
      report_images: ['../media/hezu-niangao.jpg', '../media/hezu-key.jpg'],
      title: '晚风旧书店值班第2555天：今天不仅有真猫投简历，还有修勾想来应聘门口保安',
      summary_story: '十点开门，六点下班，工资一罐主食罐，少一克我都不干。\n今天锅贴在门口小声喵了一嗓子，说九龄广场来了好多真猫和修勾想来《合租的猫》老街剧组客串。只要你是家里真宠，去『领粮&上剧』领张真宠证，书店柜台和门口草坪都有你的戏份。',
      cat_profile: { name: '年糕', breed: '橘白店长', age: '8岁' },
      city: '晚风老街',
      helpful_count: 88,
      hug_count: 42,
      created_at: nowSec - 3600 * 5,
      butler_reply: {
        headline: '《合租的猫》官方片场直通车已开启！真猫真狗晒日常均可报名出镜',
        indicator_explain: '发笔记时用『✨ AI 帮我写故事』选『晚风老街剧场风』，就能把你家毛孩子写进旧书店故事宇宙！',
        action_tips: ['点击顶部『🎁 领粮 & 上剧』即可生成真宠身价证并报名短剧客串。'],
      },
    },
    {
      id: 'plz_demo_daily_cat_glow_05',
      species: 'cat',
      section: 'daily',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '团团的小窝' },
      disease_tag: '成长对比',
      treatment_status: 'recovered',
      report_images: ['../media/cat-tuantuan-kitten.jpg', '../media/cat-tuantuan.jpg'],
      title: '从手掌大的小灰煤球养成11斤圆脸银渐层！翻出两年前照片差点没认出来（左滑看长大👉）',
      summary_story: '刚接团团回来的时候才一斤多，缩在沙发缝里像只小老鼠。\n一转眼两年过去，每天高肉主食罐+冻干伺候着，脖子都快胖没了哈哈！在九龄把它的成长照存成连载故事，准备报名下一集《合租的猫》！',
      cat_profile: { name: '团团', breed: '英短银渐层', age: '2岁3个月' },
      city: '成都',
      helpful_count: 119,
      hug_count: 55,
      created_at: nowSec - 3600 * 6,
      butler_reply: {
        headline: '年糕店长批准入职：这发腮圆脸很有保安队长气势！不过11斤可以稍微控控体脂啦',
        indicator_explain: '毛色干净透亮看得出喂养非常用心；成年英短维持在 5kg 左右对心脏和关节更轻松。',
        action_tips: ['双图成长对比最受星探欢迎，快去『🎁 领粮&上剧』投递试镜卡！'],
      },
    },
    {
      id: 'plz_demo_daily_dog_clean_06',
      species: 'dog',
      section: 'daily',
      media_type: 'image',
      source_type: 'hw_butler',
      author: { nickname: '金毛大黄铲屎官' },
      disease_tag: '洗护变美',
      treatment_status: 'recovered',
      report_images: ['./demo/dog-golden.jpg'],
      title: '0粉金毛靠真宠证领到的草本除臭洗护+烘焙粮！下雨天客厅终于没有湿狗味了',
      summary_story: '养大狗的痛谁懂，一到梅雨天家里一股浓浓的狗味，以前在小红书只有30个粉从来接不到置换。\n在九龄领了真宠证直接排上了百宠居家洗护和烘焙粮众测！植物氨基酸香波洗完蓬松五天，生物酶除臭喷雾喷狗窝一点不刺鼻，大黄干饭碗也舔得锃亮！',
      cat_profile: { name: '大黄', breed: '金毛寻回犬', age: '3岁半' },
      city: '杭州',
      helpful_count: 84,
      hug_count: 29,
      created_at: nowSec - 3600 * 9,
      butler_reply: {
        headline: '大型犬居家洗护真测标杆！温和无浓香精的生物酶除臭对狗狗嗅觉最友好',
        indicator_explain: '狗狗嗅觉灵敏度是人类的上千倍，用天然植物提取与生物酶分解异味源，既护皮脂膜又不刺激呼吸道。',
        action_tips: ['真实洗护反馈已入库，大黄的真宠等级已提升，下期正装优先派送！'],
      },
    },
    {
      id: 'plz_demo_daily_hw_02',
      species: 'cat',
      section: 'daily',
      media_type: 'image',
      source_type: 'hw_butler',
      author: { nickname: '锅贴的铲屎官' },
      disease_tag: '干饭日常',
      treatment_status: 'recovered',
      report_images: ['../media/hezu-guotie.jpg'],
      title: '【管家自动周报】锅贴本周干饭均量58g全勤！换冻干粮后软便0次',
      summary_story: '📡 本笔记由九龄智能喂食器抓拍 + AI管家自动生成：\n本周锅贴共光顾食盆 42 次，日均进食 58g（较上周 +6g），换入高肉烘焙粮第 12 天便便全部成型，玻璃胃彻底逆袭！',
      cat_profile: { name: '锅贴', breed: '橘白妹妹', age: '3岁' },
      city: '上海',
      helpful_count: 63,
      hug_count: 25,
      created_at: nowSec - 3600 * 10,
      butler_reply: {
        headline: '📡 硬件在位验证 100% 真宠数据！本周干饭曲线与肠胃状态双优',
        indicator_explain: '主人无需自己修图写文案，硬件管家已自动完成本周成长记录与商单活跃度累计。',
        action_tips: ['硬件原住民在『领粮&上剧』可免审优先接正装品牌测评。'],
      },
    },
    {
      id: 'plz_demo_daily_food_03',
      species: 'cat',
      section: 'daily',
      media_type: 'image',
      source_type: 'user',
      author: { nickname: '布丁不拉稀' },
      disease_tag: '真粮实测',
      treatment_status: 'recovered',
      report_images: ['./demo/cat-ragdoll.jpg'],
      title: '以前在小红书几十个粉从没接过广，布丁居然在九龄靠真宠证赚到第一袋冻干！',
      summary_story: '在病友区归档了之前的康复报告，顺手领了真宠身价证，上周匹配上了低敏兔肉主食冻干试吃！吃了两周每天复水骗水120ml，随手拍张干饭照让九龄AI帮我润色成小日记就交完作业啦！',
      cat_profile: { name: '布丁', breed: '海双布偶', age: '11个月' },
      city: '北京',
      helpful_count: 76,
      hug_count: 31,
      created_at: nowSec - 3600 * 16,
      butler_reply: {
        headline: '恭喜布丁赚到喵生第一份口粮工资！真实档案就是最硬核的接单名片',
        indicator_explain: '单一低敏兔肉源 + 复水 120ml 既照顾了脆弱肠道，又补足了日常饮水。',
        action_tips: ['如实反馈爱不爱吃、软不软便都能提升真宠信用分！'],
      },
    },
  ]

  const LOCAL_CAMPAIGNS_FALLBACK = [
    {
      id: 'camp_aigc_hezu_s2',
      kind: 'aigc_drama',
      target_species: 'all',
      badge: '🎬 AIGC 短剧选角 · 猫狗同招',
      title: '百万播放短剧《合租的猫》新番 · 真猫店员 & 狗狗邻居海选',
      subtitle: '把你家真猫真狗送进「晚风老街」和年糕店长同框飙戏！入选即获定制 AIGC 卡通分身立绘。',
      reward_desc: '正片出镜署名（抖音/TikTok/小红书宣发）+ 专属 Q 版数字桌宠立绘包',
      requirement_desc: '领《真宠身价证》并在「晒娃故事」发过至少 1 篇实拍照片或视频（0粉可报）',
      total_slots: 50,
      applied_count: 18,
      my_applied: false,
    },
    {
      id: 'camp_clean_all_02',
      kind: 'brand_trial',
      target_species: 'all',
      badge: '🫧 猫狗通用 · 居家洗护众测',
      title: '植物草本除菌沐浴露 & 生物酶除臭喷雾 · 百宠家庭体验官',
      subtitle: '专为养猫养狗家庭研发，0浓烈香精不刺鼻，实测梅雨天除味留香与舔舐安全度。',
      reward_desc: '免费寄 ¥129 洗护除臭正装双件套 + 交作业领 ¥30 零食补贴',
      requirement_desc: '0粉可报！真猫真狗家庭均可申请，收货后发 1 篇洗护/除味真实图文或视频',
      total_slots: 60,
      applied_count: 23,
      my_applied: false,
    },
    {
      id: 'camp_brand_freeze_01',
      kind: 'brand_trial',
      target_species: 'cat',
      badge: '🐱 猫咪专场 · 0粉领正装猫粮',
      title: '单一肉源高肉主食冻干 · 14 天真猫试吃官招募',
      subtitle: '拒绝营销号假吹！只找真实养猫家庭实测适口性与排便反馈，AI 帮你 10 秒写好试吃日记。',
      reward_desc: '免费寄 ¥138 正装主食冻干 1 袋 + 真实交作业领 ¥30 猫条补贴',
      requirement_desc: '领《真宠身价证》（选猫猫）登记目前在吃的主粮品牌，收货后发 1 篇真实反馈',
      total_slots: 30,
      applied_count: 14,
      my_applied: false,
    },
    {
      id: 'camp_dog_bake_03',
      kind: 'brand_trial',
      target_species: 'dog',
      badge: '🐶 狗狗专场 · 0粉领正装犬粮',
      title: '鲜肉低温烘焙犬粮 + 绿唇贻贝关节软骨素 · 真狗试吃官',
      subtitle: '拒绝油腻膨化粮泪痕！招募中小型与大型真狗家庭实测 14 天适口性与髌骨关节活力。',
      reward_desc: '免费寄 ¥158 低温烘焙犬粮正装 + 关节软骨素体验装 + ¥30 肉干补贴',
      requirement_desc: '领《真宠身价证》（选狗狗）登记目前在吃的狗粮品牌，收货后发 1 篇干饭实拍',
      total_slots: 35,
      applied_count: 12,
      my_applied: false,
    },
    {
      id: 'camp_medical_care_01',
      kind: 'medical_care',
      target_species: 'cat',
      badge: '🧪 病友档案优先 · 慢病关怀',
      title: '泌尿骗水主食湿粮 & 布拉迪护肠营养包 · 定向众测',
      subtitle: '专为有过软便、尿闭膀胱炎或老年肾指标波动的猫咪定制，全程由九龄管家跟踪改善。',
      reward_desc: '免费寄 ¥168 慢病护理正装礼盒 + 九龄管家深度报告解读权益',
      requirement_desc: '优先派给在「病友互助」归档过历史体检/化验单，或用过九龄 AI 检测的真猫',
      total_slots: 25,
      applied_count: 9,
      my_applied: false,
    },
  ]

  let savedSpecies = 'all'
  try {
    const sp = localStorage.getItem('plaza_species')
    if (sp === 'cat' || sp === 'dog' || sp === 'all') savedSpecies = sp
  } catch (e) {}

  const state = {
    species: savedSpecies, // 'all' | 'cat' | 'dog'
    zone: 'daily',         // 默认打开图片满满、热闹鲜活的「📸 晒娃故事」或可一键切「🏥 病友互助」！
    subKey: '',
    filterStatus: '',
    filterTag: '',
    query: '',

    posts: [],
    offset: 0,
    limit: 30,
    hasMore: false,
    loading: false,
    colCount: getColCount(),

    passport: null,
    passSpecies: 'cat',
    campaigns: [],
    certifiedCount: 142,
    pendingApplyCampaignId: '',
    passPhotoUrl: '',
    passHealthSet: new Set(['😸 全健康干饭王']),

    activePost: null,
    activeComments: [],
    slideIdx: 0,
    replyTo: null,
    butlerTimer: null,

    pubSpecies: 'cat',
    pubSection: 'daily',
    pubMode: 'image',
    pubStatus: 'treating',
    pubTag: '干饭日常',
    pubImages: [],
    pubVideoUrl: '',
    pubVideoPoster: '',
    pubVideoPreview: '',
    pubCoverStyle: 'mint',
    aigcStyle: 'cat_diary',
    autoIndicators: [],
    extractedSignals: {},

    pendingAction: null,
    otpSec: 0,
    otpTimer: null,

    maskIdx: -1,
    maskImg: null,
  }

  function getColCount() {
    const w = window.innerWidth
    if (w <= 640) return 2
    if (w <= 960) return 3
    return 4
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  function mediaUrl(u) {
    if (!u) return ''
    if (
      /^https?:\/\//i.test(u) ||
      u.startsWith('./') ||
      u.startsWith('../') ||
      u.startsWith('data:') ||
      u.startsWith('blob:')
    ) {
      return u
    }
    return API_BASE + (u.startsWith('/') ? u : '/' + u)
  }

  function inferSection(p) {
    if (p.section === 'daily' || p.section === 'medical') return p.section
    return DAILY_TAG_IDS.has(p.disease_tag) ? 'daily' : 'medical'
  }

  function inferSpecies(p) {
    if (p.species === 'dog' || p.species === 'cat') return p.species
    const txt = `${p.disease_tag || ''} ${p.title || ''} ${(p.cat_profile && p.cat_profile.breed) || ''}`
    if (/柯基|金毛|柴犬|泰迪|髌骨|细小|cPL|犬|修勾|狗狗|遛弯/.test(txt)) return 'dog'
    return 'cat'
  }

  function timeAgo(ts) {
    if (!ts) return ''
    const d = Math.max(0, Date.now() / 1000 - Number(ts))
    if (d < 60) return '刚刚'
    if (d < 3600) return Math.floor(d / 60) + '分钟前'
    if (d < 86400) return Math.floor(d / 3600) + '小时前'
    if (d < 86400 * 30) return Math.floor(d / 86400) + '天前'
    const dt = new Date(Number(ts) * 1000)
    return `${dt.getMonth() + 1}-${dt.getDate()}`
  }

  let toastT = null
  function toast(msg) {
    const el = document.getElementById('toast')
    el.textContent = msg
    el.classList.remove('hidden')
    clearTimeout(toastT)
    toastT = setTimeout(() => el.classList.add('hidden'), 2600)
  }

  function token() { return wxGet('auth_token') || '' }
  function user() { return wxGet('user_info') || null }

  async function tryRefresh() {
    const rt = wxGet('refresh_token')
    if (!rt) return false
    try {
      const r = await fetch(API_BASE + '/api/v1/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: rt }),
      })
      if (!r.ok) return false
      const d = await r.json()
      const tk = d.access_token || d.token
      if (tk) {
        wxSet('auth_token', tk)
        if (d.refresh_token) wxSet('refresh_token', d.refresh_token)
        return true
      }
    } catch (e) {}
    return false
  }

  async function api(path, opts = {}, retried = false) {
    const headers = Object.assign({}, opts.headers || {})
    const tk = token()
    if (tk) headers['Authorization'] = 'Bearer ' + tk
    if (!(opts.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json'
    }
    const resp = await fetch(API_BASE + path, Object.assign({}, opts, { headers }))
    if (resp.status === 401 && tk && !retried) {
      if (await tryRefresh()) return api(path, opts, true)
      wxRemove('auth_token')
      wxRemove('user_info')
      wxRemove('refresh_token')
      renderAuth()
    }
    let data = {}
    try { data = await resp.json() } catch (e) {}
    if (!resp.ok) {
      const err = new Error((data && (data.detail || data.message)) || `请求失败 (${resp.status})`)
      err.status = resp.status
      throw err
    }
    return data
  }

  function needLogin(fn) {
    if (token()) { fn(); return }
    state.pendingAction = fn
    document.getElementById('loginModal').classList.remove('hidden')
  }

  // ── 5. 顶栏物种胶囊 + 主分区 + 智能变形二级子列表 ──
  function renderSpeciesSwitch() {
    document.querySelectorAll('#globalSpeciesBar .x-sp-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-sp') === state.species)
    })
    const sInp = document.getElementById('searchInput')
    if (sInp) {
      if (state.species === 'dog') sInp.placeholder = '搜狗狗髌骨、胰腺炎、细小、烘焙犬粮…'
      else if (state.species === 'cat') sInp.placeholder = '搜猫咪传腹、肌酐、口炎、尿闭、冻干…'
      else sInp.placeholder = '搜传腹、髌骨、胰腺炎、冻干测评…'
    }
  }

  function renderAuth() {
    const box = document.getElementById('authArea')
    if (token()) {
      const u = user() || {}
      const name = u.nickname || (u.email ? u.email.split('@')[0] : '我')
      box.innerHTML = `<button type="button" class="x-user-btn" id="meBtn" title="${esc(name)}"><span class="x-ava">${esc(String(name).slice(0, 1))}</span></button>`
      document.getElementById('meBtn').addEventListener('click', () => {
        if (window.confirm(`当前登录：${name}\n确定退出登录吗？`)) {
          wxRemove('auth_token')
          wxRemove('user_info')
          wxRemove('refresh_token')
          state.passport = null
          if (state.zone === 'mine') state.zone = 'daily'
          renderAuth()
          renderNav()
          switchZoneView()
          toast('已退出登录')
        }
      })
    } else {
      box.innerHTML = `<button type="button" class="x-text-btn" id="loginOpenBtn">登录</button>`
      document.getElementById('loginOpenBtn').addEventListener('click', () => {
        state.pendingAction = null
        document.getElementById('loginModal').classList.remove('hidden')
      })
    }
  }

  function getActiveSubtagList() {
    if (state.zone === 'daily') return DAILY_SUBTAGS
    if (state.species === 'cat') return CAT_MEDICAL_SUBTAGS
    if (state.species === 'dog') return DOG_MEDICAL_SUBTAGS
    return ALL_MEDICAL_SUBTAGS
  }

  function renderNav() {
    renderSpeciesSwitch()
    const zBar = document.getElementById('zoneBar')
    const zList = token() ? ZONES.concat([{ id: 'mine', label: '我的' }]) : ZONES
    zBar.innerHTML = zList.map((z) => `
      <button type="button" class="x-chan ${state.zone === z.id ? 'active' : ''}" data-z="${esc(z.id)}">${esc(z.label)}</button>
    `).join('')
    zBar.querySelectorAll('.x-chan').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.zone = btn.getAttribute('data-z')
        state.subKey = ''
        state.filterStatus = ''
        state.filterTag = ''
        renderNav()
        switchZoneView()
      })
    })

    const subWrap = document.getElementById('subtagWrap')
    const subBar = document.getElementById('subtagBar')
    if (state.zone === 'campaigns' || state.zone === 'mine') {
      subWrap.classList.add('hidden')
      return
    }
    subWrap.classList.remove('hidden')
    const items = getActiveSubtagList()
    if (!items.some((x) => x.id === state.subKey)) {
      state.subKey = ''
      state.filterTag = ''
      state.filterStatus = ''
    }

    let extLink = ''
    if (state.zone === 'daily') {
      extLink = `<a class="x-ext-pill" href="../hezu/" target="_blank">🎬 看短剧《合租的猫》↗</a>`
    } else if (state.species !== 'dog') {
      extLink = `<a class="x-ext-pill" href="../web/?lang=zh#/pages/scan/scan" target="_blank">🔬 免费AI测猫痛/看便便 ↗</a>`
    }

    subBar.innerHTML = items.map((t) => `
      <button type="button" class="x-subtag ${state.subKey === t.id ? 'active' : ''}" data-sk="${esc(t.id)}">${esc(t.label)}</button>
    `).join('') + extLink

    subBar.querySelectorAll('.x-subtag').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sk = btn.getAttribute('data-sk') || ''
        state.subKey = sk
        const found = items.find((x) => x.id === sk)
        if (!found || !sk) {
          state.filterStatus = ''
          state.filterTag = ''
        } else if (found.kind === 'status') {
          state.filterStatus = found.val
          state.filterTag = ''
        } else {
          state.filterTag = found.id
          state.filterStatus = ''
        }
        renderNav()
        loadFeed(true)
      })
    })
  }

  function switchZoneView() {
    const feedView = document.getElementById('feedView')
    const campView = document.getElementById('campaignsView')
    if (state.zone === 'campaigns') {
      feedView.classList.add('hidden')
      campView.classList.remove('hidden')
      loadCampaignsHall()
    } else {
      campView.classList.add('hidden')
      feedView.classList.remove('hidden')
      loadFeed(true)
    }
  }

  // ── 6. 瀑布流加载、多图Demo融合与渲染 ──
  function enrichAndFilterPosts(serverItems, reset) {
    // 为旧版无图示范病例自动挂上实拍照片
    const upgraded = serverItems.map((item) => {
      const copy = Object.assign({}, item)
      if ((!copy.report_images || !copy.report_images.length) && PHOTO_UPGRADE_MAP[copy.id]) {
        copy.report_images = PHOTO_UPGRADE_MAP[copy.id]
        copy.media_type = 'image'
      }
      copy.section = inferSection(copy)
      copy.species = inferSpecies(copy)
      return copy
    })

    // 若云端尚未重启拉入最新猫狗多图 Demo，按 ID 去重补齐，重启后无缝走真实库！
    const existingIds = new Set(upgraded.map((x) => x.id))
    let combined = upgraded.slice()
    if (reset && state.zone !== 'mine') {
      SHOWCASE_DEMOS.forEach((demo) => {
        if (!existingIds.has(demo.id)) combined.push(demo)
      })
    }

    // 严格按 分区 + 物种 + 状态 + 标签 + 搜索词 过滤，绝不串区！
    combined = combined.filter((p) => {
      if (state.zone === 'daily' || state.zone === 'medical') {
        if (inferSection(p) !== state.zone) return false
      }
      if (state.species === 'cat' || state.species === 'dog') {
        if (inferSpecies(p) !== state.species) return false
      }
      if (state.filterStatus && p.treatment_status !== state.filterStatus) return false
      if (state.filterTag && p.disease_tag !== state.filterTag) return false
      if (state.query) {
        const hay = `${p.title || ''} ${p.summary_story || ''} ${p.disease_tag || ''} ${p.medications || ''} ${(p.cat_profile && p.cat_profile.breed) || ''}`.toLowerCase()
        if (!hay.includes(state.query.toLowerCase())) return false
      }
      return true
    })

    // 有图/多图的精品排前面，兼顾时间顺序
    combined.sort((a, b) => (Number(b.created_at || 0) - Number(a.created_at || 0)))
    return combined
  }

  async function loadFeed(reset = true) {
    if (state.loading) return
    state.loading = true
    const loadEl = document.getElementById('feedLoading')
    const emptyEl = document.getElementById('feedEmpty')
    const gridEl = document.getElementById('feedGrid')
    const moreBtn = document.getElementById('loadMoreBtn')

    if (reset) {
      state.offset = 0
      state.posts = []
      gridEl.innerHTML = ''
      emptyEl.classList.add('hidden')
      moreBtn.classList.add('hidden')
      loadEl.classList.remove('hidden')
    }

    try {
      const qs = new URLSearchParams()
      if (state.zone === 'mine') {
        qs.set('mine', 'true')
      } else if (state.zone === 'medical' || state.zone === 'daily') {
        qs.set('section', state.zone)
      }
      if (state.species === 'cat' || state.species === 'dog') {
        qs.set('species', state.species)
      }
      if (state.filterStatus) qs.set('status', state.filterStatus)
      if (state.filterTag) qs.set('disease_tag', state.filterTag)
      if (state.query) qs.set('q', state.query)
      qs.set('limit', String(state.limit))
      qs.set('offset', String(state.offset))

      let rawItems = []
      let hasMore = false
      try {
        const data = await api('/api/v1/plaza/posts?' + qs.toString())
        rawItems = Array.isArray(data.items) ? data.items : []
        hasMore = Boolean(data.has_more)
      } catch (apiErr) {
        if (state.zone === 'mine') throw apiErr
        rawItems = []
      }

      const items = enrichAndFilterPosts(rawItems, reset)
      state.posts = reset ? items : state.posts.concat(items)
      state.offset = state.posts.length
      state.hasMore = hasMore && rawItems.length >= state.limit

      loadEl.classList.add('hidden')
      renderWaterfall()
      emptyEl.classList.toggle('hidden', state.posts.length > 0)
      moreBtn.classList.toggle('hidden', !state.hasMore)
    } catch (err) {
      loadEl.classList.add('hidden')
      toast(err.message || '加载失败')
    } finally {
      state.loading = false
    }
  }

  function posterStyleForPost(p) {
    if (p.cover_style) return p.cover_style
    if (inferSection(p) === 'daily') return 'oat'
    if (p.treatment_status === 'recovered') return 'mint'
    if (p.treatment_status === 'help') return 'peach'
    return 'sky'
  }

  function buildPosterCardHtml(p) {
    const style = posterStyleForPost(p)
    const isDaily = inferSection(p) === 'daily'
    const spIco = inferSpecies(p) === 'dog' ? '🐶' : '🐱'
    const st = p.treatment_status || 'help'
    const badgeTxt = isDaily
      ? '真宠故事'
      : (st === 'recovered' ? '已康复' : (st === 'treating' ? '治疗中' : '求支招'))
    const firstInd = Array.isArray(p.indicators) && p.indicators.length ? p.indicators[0] : null

    let subHtml = ''
    let bigText = ''
    if (p.cover_text) {
      bigText = p.cover_text
    } else if (firstInd) {
      subHtml = `<div class="x-pc-sub">${esc(firstInd.name || firstInd.short)}</div>`
      bigText = firstInd.after_value
        ? `${firstInd.value} → ${firstInd.after_value}`
        : `${firstInd.value}${firstInd.unit ? ' ' + firstInd.unit : ''}`
    } else {
      bigText = (p.title || p.summary_story || '').slice(0, 26)
    }

    const footBits = [badgeTxt]
    if (p.total_cost > 0) footBits.push(`¥${p.total_cost.toLocaleString()}`)
    else if (p.source_type === 'hw_butler') footBits.push('📡 管家自动记录')

    return `
      <div class="x-poster-card ${esc(style)}">
        <div class="x-pc-top">${spIco} #${esc(p.disease_tag || '日常')}</div>
        <div class="x-pc-center">
          ${subHtml}
          <div class="x-pc-big">${esc(bigText)}</div>
        </div>
        <div class="x-pc-foot">${esc(footBits.join(' · '))}</div>
      </div>
    `
  }

  function buildCardCoverHtml(p) {
    const st = p.treatment_status || 'help'
    const spIco = inferSpecies(p) === 'dog' ? '🐶' : '🐱'
    const isHw = p.source_type === 'hw_butler'
    const isDaily = inferSection(p) === 'daily'
    let leftBadge = ''
    if (isHw) {
      leftBadge = `<span class="x-corner-badge hw">📡 ${spIco} 管家抓拍</span>`
    } else if (isDaily) {
      leftBadge = `<span class="x-corner-badge">${spIco} ${esc(p.disease_tag || '晒娃')}</span>`
    } else {
      const stTxt = st === 'recovered' ? '已康复' : (st === 'treating' ? '治疗中' : '求支招')
      leftBadge = `<span class="x-corner-badge ${esc(st)}">${spIco} ${stTxt}</span>`
    }

    const imgs = Array.isArray(p.report_images) ? p.report_images : []
    const isVideo = Boolean(p.video_url)

    if (isVideo) {
      const playBadge = `<span class="x-media-badge"><svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span>`
      if (imgs.length > 0) {
        return `<div class="x-cover"><img src="${esc(mediaUrl(imgs[0]))}" alt="" loading="lazy" />${leftBadge}${playBadge}</div>`
      }
      return `<div class="x-cover"><video src="${esc(mediaUrl(p.video_url))}#t=0.1" muted preload="metadata" playsinline></video>${leftBadge}${playBadge}</div>`
    }

    if (imgs.length > 0 && p.media_type !== 'text') {
      const multiBadge = imgs.length > 1
        ? `<span class="x-media-badge" title="共${imgs.length}张图"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="7" y="7" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg></span>`
        : ''
      return `<div class="x-cover"><img src="${esc(mediaUrl(imgs[0]))}" alt="" loading="lazy" />${leftBadge}${multiBadge}</div>`
    }

    return `<div class="x-cover">${buildPosterCardHtml(p)}</div>`
  }

  function buildCardHtml(p) {
    const nick = (p.author && p.author.nickname) || '宠友'
    const likes = (p.helpful_count || 0) + (p.hug_count || 0)
    return `
      <article class="x-card" data-id="${esc(p.id)}">
        ${buildCardCoverHtml(p)}
        <div class="x-card-body">
          <h3 class="x-card-title">${esc(p.title)}</h3>
          <div class="x-card-foot">
            <div class="x-card-user">
              <span class="x-ava">${esc(String(nick).slice(0, 1))}</span>
              <span class="x-card-uname">${esc(nick)}</span>
            </div>
            <button type="button" class="x-like-btn ${p.my_helpful ? 'liked' : ''}" data-like="${esc(p.id)}">
              <span>${p.my_helpful ? '♥' : '♡'}</span>
              <span>${likes}</span>
            </button>
          </div>
        </div>
      </article>
    `
  }

  function renderWaterfall() {
    const wrap = document.getElementById('feedGrid')
    if (!state.posts.length) {
      wrap.innerHTML = ''
      return
    }
    const colsNum = getColCount()
    state.colCount = colsNum
    const cols = Array.from({ length: colsNum }, () => [])
    state.posts.forEach((p, idx) => cols[idx % colsNum].push(buildCardHtml(p)))
    wrap.innerHTML = cols.map((c) => `<div class="x-wf-col">${c.join('')}</div>`).join('')

    wrap.querySelectorAll('.x-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const likeBtn = e.target.closest('[data-like]')
        if (likeBtn) {
          e.stopPropagation()
          toggleLike(likeBtn.getAttribute('data-like'))
          return
        }
        openDetail(card.getAttribute('data-id'))
      })
    })
  }

  async function toggleLike(postId) {
    needLogin(async () => {
      try {
        const res = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}/react`, {
          method: 'POST',
          body: JSON.stringify({ kind: 'helpful' }),
        })
        const item = state.posts.find((x) => x.id === postId)
        if (item) {
          item.helpful_count = res.helpful_count
          item.hug_count = res.hug_count
          item.my_helpful = res.active
          renderWaterfall()
        }
        if (state.activePost && state.activePost.id === postId) {
          state.activePost.helpful_count = res.helpful_count
          state.activePost.hug_count = res.hug_count
          state.activePost.my_helpful = res.active
          syncBottomLike()
        }
      } catch (err) {
        // 若为本地展示Demo且服务端尚未同步，本地乐观更新点赞体验
        const item = state.posts.find((x) => x.id === postId)
        if (item) {
          item.my_helpful = !item.my_helpful
          item.helpful_count = Math.max(0, (item.helpful_count || 0) + (item.my_helpful ? 1 : -1))
          renderWaterfall()
          if (state.activePost && state.activePost.id === postId) syncBottomLike()
          return
        }
        toast(err.message || '操作失败')
      }
    })
  }

  // ── 7. 🎁 领粮 & 上剧大厅 + 《九龄真宠身价证》（支持真猫 & 真狗） ──
  async function loadCampaignsHall() {
    try {
      const data = await api('/api/v1/plaza/campaigns')
      state.passport = data.passport || null
      const serverCamps = data.campaigns || []
      const seen = new Set(serverCamps.map((c) => c.id))
      const merged = serverCamps.slice()
      LOCAL_CAMPAIGNS_FALLBACK.forEach((fc) => {
        if (!seen.has(fc.id)) merged.push(fc)
      })
      state.campaigns = merged
      state.certifiedCount = Math.max(142, data.certified_cats_count || 142)
    } catch (err) {
      state.campaigns = LOCAL_CAMPAIGNS_FALLBACK
      state.certifiedCount = 142
    }
    document.getElementById('certCatCounter').textContent = `（已有 ${state.certifiedCount} 个真猫真狗家庭入驻）`
    renderPassportSlot()
    renderCampaignCards()
  }

  function renderPassportSlot() {
    const slot = document.getElementById('passportCardSlot')
    const pp = state.passport
    if (!pp) {
      slot.innerHTML = `
        <div class="x-passport-invite">
          <div class="x-pi-text">
            <h2>🐾 15秒领《九龄真宠身价证》· 让自家猫狗赚口粮钱 & 上短剧</h2>
            <p>只欢迎家里真有猫狗的主人入驻！登记毛孩子品种与正在吃的口粮品牌，测算接广身价，0粉报名正装试吃、草本洗护众测与百万播放短剧《合租的猫》选角。</p>
          </div>
          <button type="button" class="x-publish-btn" id="openPassportCreateBtn">立即领真宠证</button>
        </div>
      `
      document.getElementById('openPassportCreateBtn').addEventListener('click', () => openPassportModal())
      return
    }

    const spIco = pp.species === 'dog' ? '🐶' : '🐱'
    const avatarHtml = pp.cat_photo
      ? `<img class="x-pid-photo" src="${esc(mediaUrl(pp.cat_photo))}" alt="" />`
      : `<div class="x-pid-photo">${spIco}</div>`
    const tags = [
      `${spIco} ${pp.cat_breed} · ${pp.cat_age}`,
      `在吃：${pp.current_food_brand}`,
      ...(pp.health_tags || []).slice(0, 2),
      pp.has_hardware ? '📡 硬件原住民' : '',
    ].filter(Boolean)

    slot.innerHTML = `
      <div class="x-passport-idcard">
        <div class="x-pid-left">
          ${avatarHtml}
          <div>
            <div class="x-pid-no">九龄真宠身价证 · ${esc(pp.passport_no)}</div>
            <div class="x-pid-name">${esc(pp.cat_name)}</div>
            <div class="x-pid-persona">✨ ${esc(pp.persona_title)}</div>
            <div class="x-pid-meta">${tags.map((t) => `<span class="x-pid-chip">${esc(t)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="x-pid-right">
          <div class="x-pid-earn">
            <span>预估可接商单月赚口粮</span>
            <strong>¥${pp.est_monthly_earn}+ /月</strong>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="x-ghost-btn" style="height:30px;font-size:12px;padding:0 12px" id="editPassportBtn">更新档案</button>
            <button type="button" class="x-publish-btn sm" id="sharePassportBtn">炫耀身价卡</button>
          </div>
        </div>
      </div>
    `
    document.getElementById('editPassportBtn').addEventListener('click', () => openPassportModal())
    document.getElementById('sharePassportBtn').addEventListener('click', async () => {
      const txt = `${spIco} 我家「${pp.cat_name}」刚领到九龄真宠身价证（${pp.passport_no}）！\n星探评级：${pp.persona_title}，预估月赚口粮 ¥${pp.est_monthly_earn}+\n0粉也能带猫狗领试吃、报名短剧小演员 👉 ${window.location.origin}${window.location.pathname}`
      try {
        await navigator.clipboard.writeText(txt)
        toast('真宠身价炫耀文案已复制，快发到宠友群吧！')
      } catch (e) {
        window.prompt('复制分享到微信群：', txt)
      }
    })
  }

  function renderCampaignCards() {
    const box = document.getElementById('campaignList')
    const visible = state.campaigns.filter((c) => {
      if (state.species === 'all') return true
      const tsp = c.target_species || 'all'
      return tsp === 'all' || tsp === state.species
    })
    box.innerHTML = visible.map((c) => {
      const btnHtml = c.my_applied
        ? `<button type="button" class="x-ghost-btn" style="height:34px;font-size:13px" disabled>✅ 已报名待入选</button>`
        : `<button type="button" class="x-publish-btn sm" data-apply-camp="${esc(c.id)}">一键报名</button>`
      return `
        <article class="x-camp-card ${esc(c.kind)}">
          <span class="x-camp-badge">${esc(c.badge)}</span>
          <h4 class="x-camp-title">${esc(c.title)}</h4>
          <p class="x-camp-desc">${esc(c.subtitle)}</p>
          <div class="x-camp-reward">🎁 <b>福利：</b>${esc(c.reward_desc)}</div>
          <div class="x-camp-req">📋 条件：${esc(c.requirement_desc)}</div>
          <div class="x-camp-foot">
            <span class="x-camp-slots">已报名 <b>${c.applied_count}</b> / ${c.total_slots} 名额</span>
            ${btnHtml}
          </div>
        </article>
      `
    }).join('')

    box.querySelectorAll('[data-apply-camp]').forEach((btn) => {
      btn.addEventListener('click', () => handleApplyCampaign(btn.getAttribute('data-apply-camp')))
    })
  }

  function handleApplyCampaign(campaignId) {
    needLogin(async () => {
      if (!state.passport) {
        state.pendingApplyCampaignId = campaignId
        toast('先花 15 秒领张真宠证，马上自动为你完成报名！')
        openPassportModal()
        return
      }
      try {
        await api(`/api/v1/plaza/campaigns/${encodeURIComponent(campaignId)}/apply`, {
          method: 'POST',
          body: JSON.stringify({ note: '' }),
        })
        toast('🎉 报名成功！入选通知将通过站内与邮箱发送')
        loadCampaignsHall()
      } catch (err) {
        if (err.status === 428) {
          state.pendingApplyCampaignId = campaignId
          openPassportModal()
        } else {
          toast(err.message || '报名失败')
        }
      }
    })
  }

  function setPassSpecies(sp) {
    state.passSpecies = sp
    document.querySelectorAll('#passSpeciesSwitch .x-zpill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-pass-sp') === sp)
    })
    const opts = sp === 'dog' ? DOG_HEALTH_OPTIONS : CAT_HEALTH_OPTIONS
    if (!Array.from(state.passHealthSet).some((x) => opts.includes(x))) {
      state.passHealthSet = new Set([opts[0]])
    }
    const wrap = document.getElementById('passHealthPills')
    wrap.innerHTML = opts.map((label) => `
      <button type="button" class="x-pill ${state.passHealthSet.has(label) ? 'active' : ''}" data-ht="${esc(label)}">${esc(label)}</button>
    `).join('')
    wrap.querySelectorAll('[data-ht]').forEach((b) => {
      b.addEventListener('click', () => {
        const ht = b.getAttribute('data-ht')
        if (state.passHealthSet.has(ht) && state.passHealthSet.size > 1) state.passHealthSet.delete(ht)
        else state.passHealthSet.add(ht)
        setPassSpecies(state.passSpecies)
      })
    })
  }

  function openPassportModal() {
    needLogin(() => {
      const pp = state.passport
      const defaultSp = (pp && pp.species) || (state.species === 'dog' ? 'dog' : 'cat')
      if (pp) {
        document.getElementById('passCatName').value = pp.cat_name || ''
        document.getElementById('passCatBreed').value = pp.cat_breed || ''
        document.getElementById('passCatAge').value = pp.cat_age || ''
        document.getElementById('passFoodBrand').value = pp.current_food_brand || ''
        document.getElementById('passCity').value = pp.city || ''
        document.getElementById('passSpend').value = pp.monthly_spend || ''
        document.getElementById('passHasHw').checked = Boolean(pp.has_hardware)
        state.passPhotoUrl = pp.cat_photo || ''
        if (pp.health_tags && pp.health_tags.length) state.passHealthSet = new Set(pp.health_tags)
      }
      setPassSpecies(defaultSp)
      syncPassPhotoPreview()
      document.getElementById('passportModal').classList.remove('hidden')
    })
  }

  function syncPassPhotoPreview() {
    const img = document.getElementById('passPhotoPreview')
    const lbl = document.getElementById('passPhotoLabel')
    if (state.passPhotoUrl) {
      img.src = mediaUrl(state.passPhotoUrl)
      img.classList.remove('hidden')
      lbl.classList.add('hidden')
    } else {
      img.classList.add('hidden')
      lbl.classList.remove('hidden')
    }
  }

  // ── 8. 笔记详情（左图右文多图轮播 + 视频播放） ──
  function syncBottomLike() {
    const p = state.activePost
    if (!p) return
    const btn = document.getElementById('barLikeBtn')
    const ico = document.getElementById('barLikeIcon')
    const cnt = document.getElementById('barLikeCount')
    const likes = (p.helpful_count || 0) + (p.hug_count || 0)
    btn.classList.toggle('liked', Boolean(p.my_helpful))
    ico.textContent = p.my_helpful ? '♥' : '♡'
    cnt.textContent = likes
  }

  function buildMediaStageHtml(p, isMobileInline = false) {
    const imgs = Array.isArray(p.report_images) ? p.report_images : []
    if (p.video_url) {
      const posterAttr = imgs.length ? `poster="${esc(mediaUrl(imgs[0]))}"` : ''
      return `<video class="x-stage-video" src="${esc(mediaUrl(p.video_url))}" ${posterAttr} controls playsinline ${isMobileInline ? '' : 'autoplay'}></video>`
    }
    if (imgs.length > 0 && p.media_type !== 'text') {
      const cur = Math.min(state.slideIdx, imgs.length - 1)
      const curUrl = mediaUrl(imgs[cur])
      const navHtml = imgs.length > 1
        ? `
          <button type="button" class="x-nav-arrow prev" data-slide="-1">‹</button>
          <button type="button" class="x-nav-arrow next" data-slide="1">›</button>
          <span class="x-slide-counter">${cur + 1}/${imgs.length}</span>
          <div class="x-slide-dots">${imgs.map((_, i) => `<span class="x-sdot ${i === cur ? 'on' : ''}"></span>`).join('')}</div>
        `
        : ''
      return `<img class="x-stage-img" src="${esc(curUrl)}" data-zoom="${esc(curUrl)}" alt="" />${navHtml}`
    }
    return `<div class="x-stage-poster-wrap">${buildPosterCardHtml(p)}</div>`
  }

  function bindMediaStageEvents(container, imgsLen) {
    container.querySelectorAll('[data-slide]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation()
        const delta = Number(btn.getAttribute('data-slide'))
        state.slideIdx = (state.slideIdx + delta + imgsLen) % imgsLen
        renderDetailMediaOnly()
      })
    })
    container.querySelectorAll('[data-zoom]').forEach((img) => {
      img.addEventListener('click', () => {
        document.getElementById('lightboxImg').src = img.getAttribute('data-zoom')
        document.getElementById('lightbox').classList.remove('hidden')
      })
    })
  }

  function renderDetailMediaOnly() {
    const p = state.activePost
    if (!p) return
    const imgsLen = Array.isArray(p.report_images) ? p.report_images.length : 0
    const isMobile = window.innerWidth <= 768
    const stage = document.getElementById('detailMediaStage')
    stage.innerHTML = isMobile ? '' : buildMediaStageHtml(p, false)
    if (!isMobile) bindMediaStageEvents(stage, imgsLen)

    const mobBox = document.getElementById('mobileInlineMedia')
    if (mobBox) {
      mobBox.innerHTML = isMobile ? buildMediaStageHtml(p, true) : ''
      if (isMobile) bindMediaStageEvents(mobBox, imgsLen)
    }
  }

  async function openDetail(postId, setHash = true) {
    if (!postId) return
    clearInterval(state.butlerTimer)
    state.replyTo = null
    state.slideIdx = 0
    const modal = document.getElementById('detailModal')
    const body = document.getElementById('detailBody')
    const stage = document.getElementById('detailMediaStage')
    modal.classList.remove('hidden')
    document.body.style.overflow = 'hidden'
    document.getElementById('detailDeleteBtn').classList.add('hidden')
    document.getElementById('detailAuthorTop').innerHTML = ''
    document.getElementById('commentBarInput').placeholder = '说点什么…'
    stage.innerHTML = ''
    body.innerHTML = `<div class="x-state"><div class="x-spinner"></div></div>`

    if (setHash) history.replaceState(null, '', `#post=${encodeURIComponent(postId)}`)

    const localMatch = SHOWCASE_DEMOS.find((x) => x.id === postId) || state.posts.find((x) => x.id === postId)

    try {
      const data = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`)
      const p = data.post
      if ((!p.report_images || !p.report_images.length) && PHOTO_UPGRADE_MAP[p.id]) {
        p.report_images = PHOTO_UPGRADE_MAP[p.id]
        p.media_type = 'image'
      }
      state.activePost = p
      state.activeComments = data.comments || []
      renderDetail()

      if (!state.activePost.butler_reply && state.activePost.butler_status === 'pending') {
        let n = 0
        state.butlerTimer = setInterval(async () => {
          n++
          if (n > 6 || !state.activePost || state.activePost.id !== postId) {
            clearInterval(state.butlerTimer)
            return
          }
          try {
            const fresh = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`)
            if (fresh.post && fresh.post.butler_reply) {
              clearInterval(state.butlerTimer)
              state.activePost = fresh.post
              renderDetail()
            }
          } catch (e) {}
        }, 3500)
      }
    } catch (err) {
      if (localMatch) {
        state.activePost = localMatch
        state.activeComments = []
        renderDetail()
        return
      }
      body.innerHTML = `<div class="x-state"><p>${esc(err.message || '加载失败')}</p></div>`
    }
  }

  function closeDetail() {
    clearInterval(state.butlerTimer)
    document.querySelectorAll('#detailModal video').forEach((v) => {
      try { v.pause(); v.removeAttribute('src'); v.load() } catch (e) {}
    })
    state.activePost = null
    document.getElementById('detailModal').classList.add('hidden')
    document.body.style.overflow = ''
    if (window.location.hash.startsWith('#post=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  function renderDetail() {
    const p = state.activePost
    if (!p) return
    const nick = (p.author && p.author.nickname) || '宠友'
    const spIco = inferSpecies(p) === 'dog' ? '🐶' : '🐱'
    document.getElementById('detailAuthorTop').innerHTML = `
      <span class="x-ava">${esc(String(nick).slice(0, 1))}</span>
      <span>${esc(nick)}</span>
    `
    document.getElementById('detailDeleteBtn').classList.toggle('hidden', !p.is_mine)
    syncBottomLike()

    const chips = [`<span class="x-lchip">${spIco} #${esc(p.disease_tag)}</span>`]
    if (p.source_type === 'hw_butler') chips.push(`<span class="x-lchip">📡 九龄智能硬件自动记录</span>`)
    if (p.total_cost > 0) chips.push(`<span class="x-lchip">花费 ¥${p.total_cost.toLocaleString()}</span>`)
    if (p.duration_days > 0) chips.push(`<span class="x-lchip">${p.duration_days}天</span>`)
    const cat = p.cat_profile || {}
    const catTxt = [cat.name, cat.breed, cat.age, cat.weight].filter(Boolean).join('·')
    if (catTxt) chips.push(`<span class="x-lchip">${spIco} ${esc(catTxt)}</span>`)

    ;(p.indicators || []).forEach((ind) => {
      const cls = ind.flag === 'improved' ? 'good' : (ind.flag === 'normal' ? '' : 'bad')
      const val = ind.after_value ? `${ind.value}→${ind.after_value}` : `${ind.value}${ind.unit ? ind.unit : ''}`
      chips.push(`<span class="x-lchip ${cls}">${esc(ind.name || ind.short)} ${esc(val)}</span>`)
    })

    const medsHtml = p.medications
      ? `<div class="x-note-meds">💊 方案/口粮：${esc(p.medications)}</div>`
      : ''

    const metaBits = [timeAgo(p.created_at), p.city].filter(Boolean).join(' · ')
    const isDaily = inferSection(p) === 'daily'
    const butlerName = isDaily ? '🐾 年糕店长 & 九龄管家' : `🩺 九龄管家（${spIco === '🐶' ? '犬科' : '猫科'}解读）`
    const butlerBadge = isDaily ? '晚风老街翻牌' : '置顶解读'

    let butlerHtml = ''
    if (p.butler_reply && p.butler_reply.headline) {
      const b = p.butler_reply
      const tips = Array.isArray(b.action_tips) ? b.action_tips : []
      butlerHtml = `
        <div class="x-butler-pin">
          <div class="x-butler-head">
            <span>${butlerName}</span>
            <span class="x-pin-tag">${butlerBadge}</span>
          </div>
          <p class="x-butler-title">${esc(b.headline)}</p>
          ${b.indicator_explain ? `<p class="x-butler-body">${esc(b.indicator_explain)}</p>` : ''}
          ${tips.length ? `<ul class="x-butler-list">${tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        </div>
      `
    } else if (p.butler_status === 'pending') {
      butlerHtml = `<div class="x-butler-pin"><div class="x-butler-head"><span>${butlerName} 正在写置顶回复…</span></div></div>`
    }

    const commentsHtml = state.activeComments.map((c) => {
      const cn = (c.author && c.author.nickname) || '宠友'
      const badge = c.author && c.author.badge ? `<span class="x-cbadge">${esc(c.author.badge)}</span>` : ''
      const prefix = c.reply_to_nickname ? `<span style="color:var(--primary-dark)">回复 @${esc(c.reply_to_nickname)}：</span>` : ''
      const del = c.is_mine ? `<button type="button" class="x-text-btn" style="font-size:12px;padding:0 4px" data-del-c="${esc(c.id)}">删除</button>` : ''
      return `
        <div class="x-citem" data-reply-c="${esc(c.id)}" data-reply-n="${esc(cn)}">
          <div class="x-ctop">
            <span class="x-cname">${esc(cn)}</span>
            ${badge}
            <span class="x-ctime">${esc(timeAgo(c.created_at))} ${del}</span>
          </div>
          <p class="x-ctext">${prefix}${esc(c.content)}</p>
        </div>
      `
    }).join('')

    const showStory = p.summary_story && p.summary_story !== p.title
    const body = document.getElementById('detailBody')
    body.innerHTML = `
      <div class="x-mobile-media" id="mobileInlineMedia"></div>
      <h1 class="x-note-title">${esc(p.title)}</h1>
      ${showStory ? `<p class="x-note-story">${esc(p.summary_story)}</p>` : ''}
      <div class="x-light-chips">${chips.join('')}</div>
      ${medsHtml}
      <div class="x-note-meta">${esc(metaBits)}</div>
      ${butlerHtml}
      <div class="x-comments-title">共 ${state.activeComments.length} 条评论</div>
      <div>${commentsHtml}</div>
    `

    renderDetailMediaOnly()

    body.querySelectorAll('[data-reply-c]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-del-c]')) return
        state.replyTo = { id: row.getAttribute('data-reply-c'), nick: row.getAttribute('data-reply-n') }
        const inp = document.getElementById('commentBarInput')
        inp.placeholder = `回复 @${state.replyTo.nick}：`
        inp.focus()
      })
    })

    body.querySelectorAll('[data-del-c]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation()
        if (!window.confirm('删除这条评论？')) return
        const cid = btn.getAttribute('data-del-c')
        try {
          await api(`/api/v1/plaza/comments/${encodeURIComponent(cid)}`, { method: 'DELETE' })
          state.activeComments = state.activeComments.filter((x) => x.id !== cid)
          renderDetail()
          toast('已删除')
        } catch (err) {
          toast(err.message || '删除失败')
        }
      })
    })
  }

  // ── 9. 发布器（猫/狗智能切换 + ✨ AIGC 帮写故事） ──
  function setPubSpecies(sp) {
    state.pubSpecies = sp
    document.querySelectorAll('#pubSpeciesSwitch .x-zpill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-psp') === sp)
    })
    const fpBtn = document.getElementById('firstPersonStyleBtn')
    if (fpBtn) fpBtn.textContent = sp === 'dog' ? '🐶 本汪日记风' : '🐱 本喵日记风'
    renderPubTagPills()
  }

  function setPubSection(sec) {
    state.pubSection = sec
    document.querySelectorAll('#pubZoneSwitch .x-zpill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-sec') === sec)
    })
    const statusBox = document.getElementById('pubStatusPills')
    if (sec === 'daily') {
      statusBox.classList.add('hidden')
      state.pubStatus = 'treating'
    } else {
      statusBox.classList.remove('hidden')
    }
    renderPubTagPills()
  }

  function setPubMode(mode) {
    state.pubMode = mode
    document.querySelectorAll('#pubModeTabs .x-pmode').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-mode') === mode)
    })
    document.getElementById('pubPaneImage').classList.toggle('hidden', mode !== 'image')
    document.getElementById('pubPaneVideo').classList.toggle('hidden', mode !== 'video')
    document.getElementById('pubPaneText').classList.toggle('hidden', mode !== 'text')
  }

  function renderPubTagPills() {
    const box = document.getElementById('pubTagPills')
    const list = state.pubSection === 'daily'
      ? PUB_DAILY_TAGS
      : (state.pubSpecies === 'dog' ? PUB_DOG_MEDICAL_TAGS : PUB_CAT_MEDICAL_TAGS)
    if (!list.some((x) => x.id === state.pubTag)) {
      state.pubTag = list[0].id
    }
    box.innerHTML = list.map((t) => `
      <button type="button" class="x-pill ${state.pubTag === t.id ? 'active' : ''}" data-pt="${esc(t.id)}">#${esc(t.label)}</button>
    `).join('')
    box.querySelectorAll('[data-pt]').forEach((b) => {
      b.addEventListener('click', () => {
        state.pubTag = b.getAttribute('data-pt')
        renderPubTagPills()
      })
    })
  }

  function openPublish() {
    needLogin(() => {
      const defSp = state.species === 'dog' ? 'dog' : ((state.passport && state.passport.species) || 'cat')
      const defSec = state.zone === 'medical' ? 'medical' : 'daily'
      setPubSpecies(defSp)
      setPubSection(defSec)
      renderPubThumbs()
      document.getElementById('publishModal').classList.remove('hidden')
      document.body.style.overflow = 'hidden'
    })
  }

  function closePublish() {
    const vp = document.getElementById('pubVideoPlayer')
    try { vp.pause() } catch (e) {}
    document.getElementById('publishModal').classList.add('hidden')
    document.body.style.overflow = ''
  }

  function compressImg(file, maxSide = 1800) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const img = new Image()
        img.onload = () => {
          let w = img.naturalWidth || img.width
          let h = img.naturalHeight || img.height
          if (Math.max(w, h) > maxSide) {
            const r = maxSide / Math.max(w, h)
            w = Math.round(w * r)
            h = Math.round(h * r)
          }
          const c = document.createElement('canvas')
          c.width = w
          c.height = h
          const ctx = c.getContext('2d')
          ctx.fillStyle = '#fff'
          ctx.fillRect(0, 0, w, h)
          ctx.drawImage(img, 0, 0, w, h)
          c.toBlob((b) => (b ? resolve(b) : reject(new Error('压缩失败'))), 'image/jpeg', 0.86)
        }
        img.onerror = () => reject(new Error('图片读取失败'))
        img.src = reader.result
      }
      reader.onerror = () => reject(new Error('图片读取失败'))
      reader.readAsDataURL(file)
    })
  }

  function captureVideoPosterBlob(videoFile) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(videoFile)
      const v = document.createElement('video')
      v.preload = 'metadata'
      v.muted = true
      v.playsInline = true
      let done = false
      const finish = (blob) => {
        if (done) return
        done = true
        setTimeout(() => URL.revokeObjectURL(url), 1000)
        resolve(blob)
      }
      const timer = setTimeout(() => finish(null), 4000)
      v.onloadeddata = () => {
        try { v.currentTime = Math.min(0.15, (v.duration || 1) * 0.1) } catch (e) { finish(null) }
      }
      v.onseeked = () => {
        clearTimeout(timer)
        try {
          const vw = v.videoWidth || 640
          const vh = v.videoHeight || 480
          const scale = Math.min(1, 1080 / Math.max(vw, vh))
          const c = document.createElement('canvas')
          c.width = Math.max(1, Math.round(vw * scale))
          c.height = Math.max(1, Math.round(vh * scale))
          c.getContext('2d').drawImage(v, 0, 0, c.width, c.height)
          c.toBlob((b) => finish(b), 'image/jpeg', 0.85)
        } catch (e) { finish(null) }
      }
      v.onerror = () => { clearTimeout(timer); finish(null) }
      v.src = url
    })
  }

  async function uploadMediaFile(blobOrFile, filename) {
    const fd = new FormData()
    fd.append('file', blobOrFile, filename)
    return api('/api/v1/plaza/upload-media', { method: 'POST', body: fd })
  }

  function renderPubThumbs() {
    const wrap = document.getElementById('pubImageList')
    const trig = document.getElementById('pubUploadTrigger')
    wrap.querySelectorAll('.x-thumb').forEach((n) => n.remove())

    state.pubImages.forEach((it, i) => {
      const d = document.createElement('div')
      d.className = 'x-thumb'
      d.innerHTML = `
        <img src="${esc(it.preview || mediaUrl(it.url))}" alt="" />
        <button type="button" class="x-thumb-del" data-rm="${i}">×</button>
        <button type="button" class="x-thumb-mask" data-mk="${i}">打码</button>
      `
      wrap.insertBefore(d, trig)
    })
    trig.classList.toggle('hidden', state.pubImages.length >= 9)

    wrap.querySelectorAll('[data-rm]').forEach((b) => {
      b.addEventListener('click', () => {
        state.pubImages.splice(Number(b.getAttribute('data-rm')), 1)
        renderPubThumbs()
      })
    })
    wrap.querySelectorAll('[data-mk]').forEach((b) => {
      b.addEventListener('click', () => openMask(Number(b.getAttribute('data-mk'))))
    })
  }

  async function silentAnalyzeImages() {
    if (state.pubSection !== 'medical') return
    const hintBox = document.getElementById('pubAiHint')
    if (!state.pubImages.length) {
      hintBox.classList.add('hidden')
      return
    }
    hintBox.textContent = '✨ 九龄管家正在后台识别化验单指标…'
    hintBox.classList.remove('hidden')
    try {
      const res = await api('/api/v1/plaza/analyze-report', {
        method: 'POST',
        body: JSON.stringify({
          image_urls: state.pubImages.slice(0, 4).map((x) => x.url),
          user_hint: document.getElementById('pubTitle').value.trim(),
        }),
      })
      if (Array.isArray(res.indicators) && res.indicators.length) {
        state.autoIndicators = res.indicators
      }
      if (res.suggested_disease_tag) {
        state.pubTag = res.suggested_disease_tag
        renderPubTagPills()
      }
      const titleInp = document.getElementById('pubTitle')
      if (res.draft_title && !titleInp.value.trim()) titleInp.value = res.draft_title
      if (res.privacy_notice) {
        hintBox.textContent = `🛡️ 提醒：${res.privacy_notice}（点照片下方「打码」可遮挡）`
      } else if (state.autoIndicators.length) {
        hintBox.textContent = `✨ 已识别出 ${state.autoIndicators.length} 项化验单指标，发布后管家自动置顶解读`
      } else {
        hintBox.classList.add('hidden')
      }
    } catch (e) {
      hintBox.classList.add('hidden')
    }
  }

  // ── 10. 隐私涂抹打码 ──
  function openMask(idx) {
    const item = state.pubImages[idx]
    if (!item) return
    state.maskIdx = idx
    const canvas = document.getElementById('maskCanvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      state.maskImg = img
      canvas.width = img.naturalWidth || img.width
      canvas.height = img.naturalHeight || img.height
      ctx.drawImage(img, 0, 0)
      document.getElementById('maskModal').classList.remove('hidden')
    }
    img.src = item.preview || mediaUrl(item.url)
  }

  function bindMaskEvents() {
    const canvas = document.getElementById('maskCanvas')
    const ctx = canvas.getContext('2d')
    let drawing = false
    let prev = null

    function pt(e) {
      const r = canvas.getBoundingClientRect()
      const cx = e.touches ? e.touches[0].clientX : e.clientX
      const cy = e.touches ? e.touches[0].clientY : e.clientY
      return { x: ((cx - r.left) / r.width) * canvas.width, y: ((cy - r.top) / r.height) * canvas.height }
    }
    function line(p) {
      ctx.save()
      ctx.strokeStyle = '#222222'
      ctx.lineCap = 'round'
      ctx.lineWidth = Math.max(22, Math.round(Math.max(canvas.width, canvas.height) * 0.028))
      ctx.beginPath()
      ctx.moveTo(prev.x, prev.y)
      ctx.lineTo(p.x, p.y)
      ctx.stroke()
      ctx.restore()
      prev = p
    }
    const start = (e) => { e.preventDefault(); drawing = true; prev = pt(e); line({ x: prev.x + 0.5, y: prev.y + 0.5 }) }
    const move = (e) => { if (!drawing) return; e.preventDefault(); line(pt(e)) }
    const end = () => { drawing = false }

    canvas.addEventListener('mousedown', start)
    canvas.addEventListener('mousemove', move)
    window.addEventListener('mouseup', end)
    canvas.addEventListener('touchstart', start, { passive: false })
    canvas.addEventListener('touchmove', move, { passive: false })
    canvas.addEventListener('touchend', end)

    document.getElementById('maskResetBtn').addEventListener('click', () => {
      if (state.maskImg) ctx.drawImage(state.maskImg, 0, 0)
    })
    document.getElementById('maskCancelBtn').addEventListener('click', () => {
      document.getElementById('maskModal').classList.add('hidden')
    })
    document.getElementById('maskSaveBtn').addEventListener('click', () => {
      const btn = document.getElementById('maskSaveBtn')
      btn.disabled = true
      canvas.toBlob(async (blob) => {
        try {
          const up = await uploadMediaFile(blob, 'masked.jpg')
          state.pubImages[state.maskIdx] = { url: up.url, preview: URL.createObjectURL(blob) }
          renderPubThumbs()
          document.getElementById('maskModal').classList.add('hidden')
          toast('已保存打码图片')
        } catch (err) {
          toast(err.message || '保存失败')
        } finally {
          btn.disabled = false
        }
      }, 'image/jpeg', 0.88)
    })
  }

  // ── 11. 全局事件绑定 ──
  function bindEvents() {
    // 顶部全局物种开关（全部 / 猫猫 / 狗狗）
    document.querySelectorAll('#globalSpeciesBar .x-sp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.species = btn.getAttribute('data-sp') || 'all'
        try { localStorage.setItem('plaza_species', state.species) } catch (e) {}
        renderNav()
        if (state.zone === 'campaigns') renderCampaignCards()
        else loadFeed(true)
      })
    })

    document.getElementById('topPublishBtn').addEventListener('click', openPublish)
    document.getElementById('emptyPublishBtn').addEventListener('click', openPublish)
    document.getElementById('mobileFabBtn').addEventListener('click', openPublish)

    window.addEventListener('resize', () => {
      const nextCols = getColCount()
      if (nextCols !== state.colCount && state.zone !== 'campaigns') renderWaterfall()
      if (state.activePost) renderDetailMediaOnly()
    })

    let st = null
    const sInp = document.getElementById('searchInput')
    const sClr = document.getElementById('searchClearBtn')
    sInp.addEventListener('input', () => {
      const v = sInp.value.trim()
      sClr.classList.toggle('hidden', !v)
      clearTimeout(st)
      st = setTimeout(() => {
        state.query = v
        if (state.zone === 'campaigns') {
          state.zone = 'medical'
          renderNav()
          switchZoneView()
        } else {
          loadFeed(true)
        }
      }, 300)
    })
    sClr.addEventListener('click', () => {
      sInp.value = ''
      sClr.classList.add('hidden')
      state.query = ''
      loadFeed(true)
    })

    document.getElementById('loadMoreBtn').addEventListener('click', () => loadFeed(false))

    document.getElementById('detailCloseBtn').addEventListener('click', closeDetail)
    document.getElementById('detailModal').addEventListener('click', (e) => {
      if (e.target.id === 'detailModal') closeDetail()
    })
    document.getElementById('barLikeBtn').addEventListener('click', () => {
      if (state.activePost) toggleLike(state.activePost.id)
    })
    document.getElementById('detailCopyXhsBtn').addEventListener('click', async () => {
      if (!state.activePost) return
      const p = state.activePost
      const copyTxt = `${p.title}\n\n${p.summary_story}\n\n#${p.disease_tag} #九龄广场`
      try {
        await navigator.clipboard.writeText(copyTxt)
        toast('已复制爆款文案，可直接打开小红书/朋友圈粘贴发布！')
      } catch (e) {
        window.prompt('复制文案：', copyTxt)
      }
    })
    document.getElementById('detailShareBtn').addEventListener('click', async () => {
      if (!state.activePost) return
      const url = `${window.location.origin}${window.location.pathname}#post=${encodeURIComponent(state.activePost.id)}`
      const txt = `${state.activePost.title} - 九龄广场\n${url}`
      try {
        await navigator.clipboard.writeText(txt)
        toast('链接已复制，可直接发微信群')
      } catch (e) {
        window.prompt('复制分享链接：', txt)
      }
    })
    document.getElementById('detailDeleteBtn').addEventListener('click', async () => {
      if (!state.activePost || !window.confirm('确定删除这篇笔记吗？')) return
      try {
        const id = state.activePost.id
        await api(`/api/v1/plaza/posts/${encodeURIComponent(id)}`, { method: 'DELETE' })
        closeDetail()
        state.posts = state.posts.filter((x) => x.id !== id)
        renderWaterfall()
        toast('已删除')
      } catch (err) {
        toast(err.message || '删除失败')
      }
    })

    document.getElementById('commentBarForm').addEventListener('submit', (e) => {
      e.preventDefault()
      if (!state.activePost) return
      const inp = document.getElementById('commentBarInput')
      const content = inp.value.trim()
      if (!content) return
      needLogin(async () => {
        const btn = document.getElementById('barSendBtn')
        btn.disabled = true
        try {
          const res = await api(`/api/v1/plaza/posts/${encodeURIComponent(state.activePost.id)}/comments`, {
            method: 'POST',
            body: JSON.stringify({ content, reply_to_id: state.replyTo ? state.replyTo.id : '' }),
          })
          inp.value = ''
          inp.placeholder = '说点什么…'
          state.replyTo = null
          state.activeComments.push(res.comment)
          renderDetail()
          toast('评论已发布')
        } catch (err) {
          toast(err.message || '发送失败')
        } finally {
          btn.disabled = false
        }
      })
    })

    // 发布器物种、分区、模式与 AI 帮写
    document.getElementById('publishCloseBtn').addEventListener('click', closePublish)
    document.querySelectorAll('#pubSpeciesSwitch .x-zpill').forEach((b) => {
      b.addEventListener('click', () => setPubSpecies(b.getAttribute('data-psp')))
    })
    document.querySelectorAll('#pubZoneSwitch .x-zpill').forEach((b) => {
      b.addEventListener('click', () => setPubSection(b.getAttribute('data-sec')))
    })
    document.querySelectorAll('#pubModeTabs .x-pmode').forEach((b) => {
      b.addEventListener('click', () => setPubMode(b.getAttribute('data-mode')))
    })

    document.querySelectorAll('#aigcStylePills .x-astyle').forEach((b) => {
      b.addEventListener('click', () => {
        state.aigcStyle = b.getAttribute('data-st')
        document.querySelectorAll('#aigcStylePills .x-astyle').forEach((x) => x.classList.toggle('active', x === b))
      })
    })

    document.getElementById('runAiWriteBtn').addEventListener('click', async () => {
      const storyInp = document.getElementById('pubStory')
      const titleInp = document.getElementById('pubTitle')
      const coverInp = document.getElementById('pubCoverText')
      const raw = (storyInp.value || titleInp.value || coverInp.value || '').trim()
      const btn = document.getElementById('runAiWriteBtn')
      btn.disabled = true
      btn.textContent = '✨ 正在创作…'
      try {
        const res = await api('/api/v1/plaza/ai-write-story', {
          method: 'POST',
          body: JSON.stringify({
            raw_input: raw,
            style: state.aigcStyle,
            section: state.pubSection,
            species: state.pubSpecies,
            cat_name: document.getElementById('pubCatInfo').value.trim(),
          }),
        })
        if (res.title) titleInp.value = res.title
        if (res.story) storyInp.value = res.story
        if (state.pubMode === 'text' && res.title && !coverInp.value.trim()) coverInp.value = res.title
        if (res.suggested_tag) {
          state.pubTag = res.suggested_tag
          renderPubTagPills()
        }
        if (res.extracted_signals) state.extractedSignals = res.extracted_signals
        toast('✨ AI 已帮你写好故事，可直接发布或微调！')
      } catch (err) {
        toast(err.message || 'AI 帮写暂忙，请稍后再试')
      } finally {
        btn.disabled = false
        btn.textContent = '✨ AI 帮我写故事'
      }
    })

    document.querySelectorAll('#posterColorDots .x-cdot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const stName = dot.getAttribute('data-style')
        state.pubCoverStyle = stName
        document.querySelectorAll('#posterColorDots .x-cdot').forEach((d) => d.classList.toggle('active', d === dot))
        document.getElementById('posterPreview').className = 'x-poster-stage ' + stName
      })
    })

    document.querySelectorAll('#pubStatusPills .x-pill').forEach((b) => {
      b.addEventListener('click', () => {
        state.pubStatus = b.getAttribute('data-val')
        document.querySelectorAll('#pubStatusPills .x-pill').forEach((x) => x.classList.toggle('active', x === b))
      })
    })

    const fInp = document.getElementById('pubFileInput')
    fInp.addEventListener('change', async () => {
      const files = Array.from(fInp.files || []).slice(0, 9 - state.pubImages.length)
      fInp.value = ''
      if (!files.length) return
      toast('正在上传图片…')
      let ok = 0
      for (const f of files) {
        try {
          const blob = await compressImg(f)
          const up = await uploadMediaFile(blob, 'photo.jpg')
          state.pubImages.push({ url: up.url, preview: URL.createObjectURL(blob) })
          ok++
        } catch (err) {
          toast(err.message || '图片上传失败')
        }
      }
      renderPubThumbs()
      if (ok > 0) silentAnalyzeImages()
    })

    const vInp = document.getElementById('pubVideoInput')
    vInp.addEventListener('change', async () => {
      const file = (vInp.files || [])[0]
      vInp.value = ''
      if (!file) return
      if (file.size > 60 * 1024 * 1024) { toast('视频请控制在 60MB 以内'); return }
      toast('正在上传视频并生成封面…')
      const topBtn = document.getElementById('publishSubmitTopBtn')
      topBtn.disabled = true
      try {
        const [vidUp, posterBlob] = await Promise.all([
          uploadMediaFile(file, file.name || 'video.mp4'),
          captureVideoPosterBlob(file),
        ])
        state.pubVideoUrl = vidUp.url
        state.pubVideoPreview = URL.createObjectURL(file)
        if (posterBlob) {
          try {
            const pUp = await uploadMediaFile(posterBlob, 'poster.jpg')
            state.pubVideoPoster = pUp.url
          } catch (e) {}
        }
        document.getElementById('pubVideoPlayer').src = state.pubVideoPreview
        document.getElementById('videoEmptyBox').classList.add('hidden')
        document.getElementById('videoPreviewBox').classList.remove('hidden')
        toast('视频上传完成！')
      } catch (err) {
        toast(err.message || '视频上传失败')
      } finally {
        topBtn.disabled = false
      }
    })

    document.getElementById('removeVideoBtn').addEventListener('click', () => {
      const player = document.getElementById('pubVideoPlayer')
      try { player.pause(); player.removeAttribute('src') } catch (e) {}
      state.pubVideoUrl = ''
      state.pubVideoPoster = ''
      state.pubVideoPreview = ''
      document.getElementById('videoPreviewBox').classList.add('hidden')
      document.getElementById('videoEmptyBox').classList.remove('hidden')
    })

    async function submitPost() {
      const title = document.getElementById('pubTitle').value.trim()
      const story = document.getElementById('pubStory').value.trim()
      const coverText = document.getElementById('pubCoverText').value.trim()

      if (state.pubMode === 'image' && !state.pubImages.length && !title && !story) {
        toast('请上传图片或写两句文字')
        return
      }
      if (state.pubMode === 'video' && !state.pubVideoUrl) {
        toast('请先选择一段视频')
        return
      }
      if (state.pubMode === 'text' && !coverText && !title && !story) {
        toast('请在卡片上输入文字')
        return
      }

      const payload = {
        species: state.pubSpecies,
        section: state.pubSection,
        media_type: state.pubMode,
        disease_tag: state.pubTag,
        treatment_status: state.pubSection === 'daily' ? 'treating' : state.pubStatus,
        title: title || coverText.split('\n')[0] || story.slice(0, 28) || '分享真宠记录',
        summary_story: story || coverText || title || '分享真宠记录',
        total_cost: Number(document.getElementById('pubCost').value || 0),
        city: document.getElementById('pubCity').value.trim(),
        cat_name: document.getElementById('pubCatInfo').value.trim(),
        medications: document.getElementById('pubMeds').value.trim(),
        structured_signals: state.extractedSignals || {},
        wait_butler: true,
      }

      if (state.pubMode === 'video') {
        payload.video_url = state.pubVideoUrl
        payload.report_images = state.pubVideoPoster ? [state.pubVideoPoster] : []
      } else if (state.pubMode === 'image') {
        payload.report_images = state.pubImages.map((x) => x.url)
        payload.indicators = state.autoIndicators
        if (!state.pubImages.length) {
          payload.media_type = 'text'
          payload.cover_style = state.pubCoverStyle
          payload.cover_text = title || story.slice(0, 36)
        }
      } else {
        payload.cover_style = state.pubCoverStyle
        payload.cover_text = coverText || title || story.slice(0, 40)
      }

      const topBtn = document.getElementById('publishSubmitTopBtn')
      topBtn.disabled = true
      topBtn.textContent = '发布中…'
      try {
        const res = await api('/api/v1/plaza/posts', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
        document.getElementById('publishForm').reset()
        state.pubImages = []
        state.autoIndicators = []
        state.extractedSignals = {}
        state.pubVideoUrl = ''
        state.pubVideoPoster = ''
        document.getElementById('videoPreviewBox').classList.add('hidden')
        document.getElementById('videoEmptyBox').classList.remove('hidden')
        document.getElementById('pubAiHint').classList.add('hidden')
        closePublish()
        state.zone = state.pubSection
        if (state.species !== 'all' && state.species !== state.pubSpecies) {
          state.species = state.pubSpecies
        }
        state.subKey = ''
        state.filterTag = ''
        state.filterStatus = ''
        renderNav()
        switchZoneView()
        if (res.post && res.post.id) openDetail(res.post.id)
        toast('发布成功！')
      } catch (err) {
        toast(err.message || '发布失败')
      } finally {
        topBtn.disabled = false
        topBtn.textContent = '发布'
      }
    }

    document.getElementById('publishSubmitTopBtn').addEventListener('click', submitPost)
    document.getElementById('publishForm').addEventListener('submit', (e) => { e.preventDefault(); submitPost() })

    // ── 真宠身价证弹窗 ──
    document.getElementById('passportCloseBtn').addEventListener('click', () => {
      document.getElementById('passportModal').classList.add('hidden')
    })
    document.querySelectorAll('#passSpeciesSwitch .x-zpill').forEach((b) => {
      b.addEventListener('click', () => setPassSpecies(b.getAttribute('data-pass-sp')))
    })

    const passPhotoInp = document.getElementById('passPhotoInput')
    passPhotoInp.addEventListener('change', async () => {
      const f = (passPhotoInp.files || [])[0]
      passPhotoInp.value = ''
      if (!f) return
      toast('上传实拍头像中…')
      try {
        const blob = await compressImg(f, 900)
        const up = await uploadMediaFile(blob, 'pet_avatar.jpg')
        state.passPhotoUrl = up.url
        syncPassPhotoPreview()
      } catch (err) {
        toast(err.message || '头像上传失败')
      }
    })

    async function submitPassport() {
      const catName = document.getElementById('passCatName').value.trim()
      const catBreed = document.getElementById('passCatBreed').value.trim()
      const catAge = document.getElementById('passCatAge').value.trim()
      const foodBrand = document.getElementById('passFoodBrand').value.trim()
      if (!catName || !catBreed || !catAge || !foodBrand) {
        toast('请填写名字、品种、年龄及当前在吃的口粮品牌')
        return
      }
      const btn = document.getElementById('passportSaveTopBtn')
      btn.disabled = true
      btn.textContent = '生成中…'
      try {
        const res = await api('/api/v1/plaza/passport', {
          method: 'POST',
          body: JSON.stringify({
            species: state.passSpecies,
            cat_name: catName,
            cat_breed: catBreed,
            cat_age: catAge,
            cat_photo: state.passPhotoUrl,
            city: document.getElementById('passCity').value.trim(),
            current_food_brand: foodBrand,
            monthly_spend: document.getElementById('passSpend').value,
            health_tags: Array.from(state.passHealthSet),
            has_hardware: document.getElementById('passHasHw').checked,
          }),
        })
        state.passport = res.passport
        document.getElementById('passportModal').classList.add('hidden')
        toast(`🎉 已生成 ${res.passport.passport_no} 真宠身价证！`)
        if (state.pendingApplyCampaignId) {
          const cid = state.pendingApplyCampaignId
          state.pendingApplyCampaignId = ''
          await handleApplyCampaign(cid)
        } else {
          await loadCampaignsHall()
        }
      } catch (err) {
        toast(err.message || '保存失败')
      } finally {
        btn.disabled = false
        btn.textContent = '生成身价卡'
      }
    }

    document.getElementById('passportSaveTopBtn').addEventListener('click', submitPassport)
    document.getElementById('passportForm').addEventListener('submit', (e) => { e.preventDefault(); submitPassport() })

    // 登录
    document.getElementById('loginCloseBtn').addEventListener('click', () => {
      document.getElementById('loginModal').classList.add('hidden')
    })
    document.querySelectorAll('#loginTabs button').forEach((b) => {
      b.addEventListener('click', () => {
        const m = b.getAttribute('data-mode')
        document.querySelectorAll('#loginTabs button').forEach((x) => x.classList.toggle('active', x === b))
        document.getElementById('loginOtpForm').classList.toggle('hidden', m !== 'otp')
        document.getElementById('loginPwdForm').classList.toggle('hidden', m !== 'pwd')
      })
    })

    function finishLogin(d) {
      const tk = d.access_token || d.token
      if (!tk) { toast('登录异常'); return }
      wxSet('auth_token', tk)
      if (d.refresh_token) wxSet('refresh_token', d.refresh_token)
      if (d.user) wxSet('user_info', d.user)
      document.getElementById('loginModal').classList.add('hidden')
      renderAuth()
      renderNav()
      toast('登录成功')
      const fn = state.pendingAction
      state.pendingAction = null
      if (typeof fn === 'function') fn()
      else switchZoneView()
    }

    const otpBtn = document.getElementById('sendOtpBtn')
    otpBtn.addEventListener('click', async () => {
      if (state.otpSec > 0) return
      const email = document.getElementById('otpEmail').value.trim()
      if (!email.includes('@')) { toast('请输入正确邮箱'); return }
      otpBtn.disabled = true
      try {
        const r = await api('/api/v1/auth/send_email_code', {
          method: 'POST',
          body: JSON.stringify({ email }),
        })
        if (r.debug_code) {
          document.getElementById('otpCode').value = r.debug_code
          toast('测试验证码已填入')
        } else {
          toast('验证码已发送至邮箱')
        }
        state.otpSec = 60
        clearInterval(state.otpTimer)
        state.otpTimer = setInterval(() => {
          state.otpSec--
          if (state.otpSec <= 0) {
            clearInterval(state.otpTimer)
            otpBtn.disabled = false
            otpBtn.textContent = '发验证码'
          } else {
            otpBtn.textContent = state.otpSec + 's'
          }
        }, 1000)
      } catch (err) {
        otpBtn.disabled = false
        toast(err.message || '发送失败')
      }
    })

    document.getElementById('loginOtpForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      try {
        const d = await api('/api/v1/auth/email_code_login', {
          method: 'POST',
          body: JSON.stringify({
            email: document.getElementById('otpEmail').value.trim(),
            code: document.getElementById('otpCode').value.trim(),
          }),
        })
        finishLogin(d)
      } catch (err) {
        toast(err.message || '验证码错误')
      }
    })

    document.getElementById('loginPwdForm').addEventListener('submit', async (e) => {
      e.preventDefault()
      const acc = document.getElementById('pwdAccount').value.trim()
      const password = document.getElementById('pwdPass').value
      const isEmail = acc.includes('@')
      try {
        const d = await api(isEmail ? '/api/v1/auth/email_login' : '/api/v1/auth/phone_password_login', {
          method: 'POST',
          body: JSON.stringify(isEmail ? { email: acc, password } : { phone: acc, password }),
        })
        finishLogin(d)
      } catch (err) {
        toast(err.message || '账号或密码错误')
      }
    })

    document.getElementById('lightbox').addEventListener('click', () => {
      document.getElementById('lightbox').classList.add('hidden')
    })

    window.addEventListener('hashchange', () => {
      const h = window.location.hash || ''
      if (h.startsWith('#post=')) {
        const pid = decodeURIComponent(h.slice(6))
        if (!state.activePost || state.activePost.id !== pid) openDetail(pid, false)
      }
    })

    bindMaskEvents()
  }

  function boot() {
    renderAuth()
    renderNav()
    bindEvents()
    switchZoneView()
    if ((window.location.hash || '').startsWith('#post=')) {
      openDetail(decodeURIComponent(window.location.hash.slice(6)), false)
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
  else boot()
})()
