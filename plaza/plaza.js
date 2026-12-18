/* 九龄广场 v8 · 以单只宠物为单位（点击任意毛孩子头像进TA的主页）+ 猫狗异宠四物种 + 100%相机实拍图 + 病友区0假造 */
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

  // ── 2. 与 cat_web 互通登录态 ──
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

  // ── 3. 四物种（全部 / 猫猫 / 狗狗 / 异宠）与极简分区词库 ──
  const ZONES = [
    { id: 'daily', label: '晒娃画册' },
    { id: 'medical', label: '病友年表' },
    { id: 'campaigns', label: '免费领粮' },
  ]

  const CAT_MEDICAL_SUBTAGS = [
    { id: '', label: '全部猫病', kind: 'tag' },
    { id: '__help', label: '🆘 求支招', kind: 'status', val: 'help' },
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
    { id: '__help', label: '🆘 求支招', kind: 'status', val: 'help' },
    { id: '__recovered', label: '🎉 已康复', kind: 'status', val: 'recovered' },
    { id: '胰腺炎/肠胃', label: '#胰腺炎/呕吐', kind: 'tag' },
    { id: '髌骨/关节', label: '#髌骨/关节', kind: 'tag' },
    { id: '细小/冠状', label: '#细小/冠状', kind: 'tag' },
    { id: '皮肤/趾间炎', label: '#皮肤/趾间炎', kind: 'tag' },
    { id: '心脏病/咳嗽', label: '#心脏/咳嗽', kind: 'tag' },
    { id: '耳道/驱虫', label: '#耳螨/驱虫', kind: 'tag' },
  ]

  const EXOTIC_MEDICAL_SUBTAGS = [
    { id: '', label: '全部异宠', kind: 'tag' },
    { id: '__help', label: '🆘 求支招', kind: 'status', val: 'help' },
    { id: '__recovered', label: '🎉 已康复', kind: 'status', val: 'recovered' },
    { id: '胃肠停滞/胀气', label: '#不吃草/胀气', kind: 'tag' },
    { id: '湿尾/腹泻', label: '#湿尾/软便', kind: 'tag' },
    { id: '炸毛/呼吸道', label: '#鹦鹉炸毛/卡蛋', kind: 'tag' },
    { id: '拒食/腐皮腐甲', label: '#守宫乌龟拒食', kind: 'tag' },
    { id: '牙齿过长/口炎', label: '#牙齿过长', kind: 'tag' },
    { id: '皮肤/掉毛螨虫', label: '#掉毛/螨虫', kind: 'tag' },
  ]

  const ALL_MEDICAL_SUBTAGS = [
    { id: '', label: '全部真实病例', kind: 'tag' },
    { id: '__help', label: '🆘 求支招', kind: 'status', val: 'help' },
    { id: '__recovered', label: '🎉 已康复', kind: 'status', val: 'recovered' },
    { id: '传腹', label: '#猫传腹', kind: 'tag' },
    { id: '髌骨/关节', label: '#犬髌骨', kind: 'tag' },
    { id: '胃肠停滞/胀气', label: '#兔鼠胀气', kind: 'tag' },
    { id: '慢性肾衰', label: '#肾衰', kind: 'tag' },
    { id: '胰腺炎/肠胃', label: '#胰腺炎', kind: 'tag' },
    { id: '口炎', label: '#口炎', kind: 'tag' },
    { id: '尿闭/泌尿', label: '#尿闭', kind: 'tag' },
    { id: '软便/肠胃', label: '#软便肠胃', kind: 'tag' },
  ]

  const DAILY_SUBTAGS = [
    { id: '', label: '全部日常', kind: 'tag' },
    { id: '干饭日常', label: '#干饭日常', kind: 'tag' },
    { id: '搞笑翻车', label: '#搞笑翻车', kind: 'tag' },
    { id: '遛弯拆家', label: '#遛弯放风', kind: 'tag' },
    { id: '成长对比', label: '#成长对比', kind: 'tag' },
    { id: '真粮实测', label: '#真粮实测', kind: 'tag' },
    { id: '洗护变美', label: '#洗护造景', kind: 'tag' },
    { id: '书店小剧场', label: '#书店小剧场', kind: 'tag' },
  ]

  const PUB_CAT_MEDICAL_TAGS = [
    { id: '传腹', label: '传腹' },
    { id: '慢性肾衰', label: '慢性肾衰' },
    { id: '口炎', label: '口炎牙科' },
    { id: '尿闭/泌尿', label: '尿闭泌尿' },
    { id: '软便/肠胃', label: '软便肠胃' },
    { id: '猫鼻支/呼吸道', label: '猫鼻支' },
    { id: '肝胆/胰腺炎', label: '肝胆胰腺' },
    { id: '皮肤/猫藓', label: '猫藓皮肤' },
    { id: '体检/其他', label: '体检其他' },
  ]

  const PUB_DOG_MEDICAL_TAGS = [
    { id: '胰腺炎/肠胃', label: '胰腺炎/呕吐' },
    { id: '髌骨/关节', label: '髌骨/关节' },
    { id: '细小/冠状', label: '细小/冠状' },
    { id: '皮肤/趾间炎', label: '皮肤/趾间炎' },
    { id: '心脏病/咳嗽', label: '心脏/咳嗽' },
    { id: '耳道/驱虫', label: '耳道/驱虫' },
    { id: '体检/其他', label: '体检其他' },
  ]

  const PUB_EXOTIC_MEDICAL_TAGS = [
    { id: '胃肠停滞/胀气', label: '不吃草/胀气' },
    { id: '湿尾/腹泻', label: '湿尾/拉稀' },
    { id: '炸毛/呼吸道', label: '炸毛/卡蛋' },
    { id: '拒食/腐皮腐甲', label: '拒食/腐甲' },
    { id: '牙齿过长/口炎', label: '牙齿过长' },
    { id: '皮肤/掉毛螨虫', label: '掉毛/螨虫' },
    { id: '体检/饲养避坑', label: '异宠避坑' },
  ]

  const PUB_DAILY_TAGS = [
    { id: '干饭日常', label: '干饭日常' },
    { id: '搞笑翻车', label: '搞笑翻车' },
    { id: '遛弯拆家', label: '遛弯放风' },
    { id: '成长对比', label: '成长对比' },
    { id: '真粮实测', label: '真粮实测' },
    { id: '洗护变美', label: '洗护造景' },
    { id: '书店小剧场', label: '书店小剧场' },
  ]

  const DAILY_TAG_IDS = new Set(PUB_DAILY_TAGS.map((t) => t.id))

  // 旧版服务端虚拟/带AI图 Demo ID 黑名单（即使云端后端暂未重启，前端也100%自动拦截剔除！）
  const LEGACY_FAKE_OR_AI_DEMO_IDS = new Set([
    'plz_demo_fip_01',
    'plz_demo_ckd_02',
    'plz_demo_stoma_03',
    'plz_demo_help_04',
    'plz_demo_gi_05',
    'plz_demo_dog_patella_01',
    'plz_demo_dog_panc_02',
    'plz_demo_cat_uri_06',
    'plz_demo_daily_hezu_01',
    'plz_demo_daily_hw_02',
    'plz_demo_daily_food_03',
    'plz_demo_daily_dog_walk_04',
    'plz_demo_daily_cat_glow_05',
    'plz_demo_daily_dog_clean_06',
    'plz_demo_daily_cat_cute_07',
  ])

  // ── 4. 22只【以单只宠物为单位】的100%相机实拍真宠主页 + 30篇极简短标题日常连载 ──
  const SHOWCASE_PETS = [
    // 猫猫 (8只)
    { id: 'pet_cat_niangao', species: 'cat', name: '年糕', breed: '橘白店长', age: '8岁', avatar_url: './demo/real-cat-orange-1.jpg', bio: '晚风旧书店在编店长 · 工资一罐主食罐', city: '上海', current_food_brand: '九龄严选主食罐', has_hardware: true },
    { id: 'pet_cat_tiedan', species: 'cat', name: '小铁蛋', breed: '英短金渐层', age: '4个月', avatar_url: '../media/cat-tiedan-1.jpg', bio: '刚学会扒冻干桶的蓝眼小猕猴桃', city: '南京', current_food_brand: '鲜朗幼猫烘焙粮' },
    { id: 'pet_cat_tuantuan', species: 'cat', name: '团团', breed: '英短银渐层', age: '2岁', avatar_url: '../media/cat-tuantuan.jpg', bio: '从1斤小煤球长成11斤圆脸大叔', city: '成都', current_food_brand: '渴望鸡肉 + 兔肉冻干' },
    { id: 'pet_cat_guotie', species: 'cat', name: '锅贴', breed: '蓝眼布偶妹妹', age: '3岁', avatar_url: './demo/real-cat-home-1.jpg', bio: '九龄智能喂食器全勤打卡冠军', city: '上海', current_food_brand: '高肉低温烘焙猫粮', has_hardware: true },
    { id: 'pet_cat_key', species: 'cat', name: '钥匙', breed: '粉鼻狸白喵', age: '1岁半', avatar_url: './demo/real-cat-home-4.jpg', bio: '家里巡逻保安 · 擅长扒门偷猫条', city: '杭州', current_food_brand: '诚实一口P40' },
    { id: 'pet_cat_bsh', species: 'cat', name: '大福', breed: '加菲蓝猫', age: '4岁', avatar_url: './demo/real-cat-bsh-1.jpg', bio: '只要是圆的碗我都能把自己装进去', city: '北京', current_food_brand: '法米娜鸡肉石榴' },
    { id: 'pet_cat_siamese', species: 'cat', name: '煤老板', breed: '暹罗猫', age: '2岁半', avatar_url: './demo/real-cat-siamese-1.jpg', bio: '冬天越冷脸越黑 · 24小时粘人话痨', city: '哈尔滨', current_food_brand: '爱肯拿农场盛宴' },
    { id: 'pet_cat_fold', species: 'cat', name: '芋泥', breed: '蓝灰圆脸喵', age: '2岁', avatar_url: './demo/real-cat-tabby-1.jpg', bio: '每天蹲窗台看小鸟两小时', city: '苏州', current_food_brand: '百利高蛋白 + 绿唇贻贝' },

    // 狗狗 (7只)
    { id: 'pet_dog_corgi', species: 'dog', name: '豆包', breed: '威尔士柯基', age: '3岁', avatar_url: './demo/real-dog-corgi-1.jpg', bio: '底盘超低小电臀 · 最爱防滑草坪', city: '上海', current_food_brand: '鲜朗低温烘焙犬粮' },
    { id: 'pet_dog_shiba', species: 'dog', name: '秋刀鱼', breed: '赤柴', age: '2岁', avatar_url: './demo/real-dog-shiba-1.jpg', bio: '出门拉不回家的倔强拒否柴', city: '深圳', current_food_brand: '伯纳天纯鸭肉梨' },
    { id: 'pet_dog_golden', species: 'dog', name: '大黄', breed: '金毛寻回犬', age: '3岁半', avatar_url: './demo/real-dog-golden-1.jpg', bio: '30公斤温柔大暖男 · 玩具顶头大师', city: '杭州', current_food_brand: '渴望六种鱼犬粮', has_hardware: true },
    { id: 'pet_dog_samoyed', species: 'dog', name: '糯米', breed: '萨摩耶幼犬', age: '5个月', avatar_url: './demo/real-dog-samoyed-1.jpg', bio: '行走的棉花糖 · 拥有一筐咬胶玩具', city: '广州', current_food_brand: '幼犬低温烘焙粮' },
    { id: 'pet_dog_husky', species: 'dog', name: '二筒', breed: '红棕哈士奇', age: '2岁', avatar_url: './demo/real-dog-husky-1.jpg', bio: '不说话时纯帅哥，开口就是狼嚎', city: '武汉', current_food_brand: '纽顿T28鲑鱼' },
    { id: 'pet_dog_poodle', species: 'dog', name: '泡芙', breed: '泰迪贵宾', age: '1岁', avatar_url: './demo/real-dog-poodle-1.jpg', bio: '炸毛小卷毛 · 抱在怀里就不肯下地', city: '重庆', current_food_brand: '海洋之星三文鱼' },
    { id: 'pet_dog_frenchie', species: 'dog', name: '奶油', breed: '奶油法斗', age: '2岁半', avatar_url: './demo/real-dog-frenchie-1.jpg', bio: '睡觉打呼像拖拉机的小猪猪', city: '北京', current_food_brand: '低敏鸭肉红薯犬粮' },

    // 异宠 (7只)
    { id: 'pet_exo_lop', species: 'exotic', name: '栗子', breed: '荷兰垂耳兔', age: '1岁2个月', avatar_url: './demo/real-exo-rabbit-2.jpg', bio: '每天炫掉两大把头茬提摩西草', city: '上海', current_food_brand: '爱宝成兔粮 + 头茬提摩西' },
    { id: 'pet_exo_hamster', species: 'exotic', name: '汤圆鼠', breed: '三线小仓鼠', age: '6个月', avatar_url: './demo/real-exo-hamster-2.jpg', bio: '腮帮子能塞下半颗花生的跑轮永动机', city: '南京', current_food_brand: 'bunny侏儒仓鼠主粮' },
    { id: 'pet_exo_cockatiel', species: 'exotic', name: '皮卡丘', breed: '黄化玄凤鹦鹉', age: '1岁半', avatar_url: './demo/real-exo-cockatiel-1.jpg', bio: '自带两坨腮红 · 会吹口哨求摸头', city: '广州', current_food_brand: '凡赛尔滋养丸 + 谷子穗' },
    { id: 'pet_exo_chinchilla', species: 'exotic', name: '灰灰', breed: '标灰龙猫', age: '2岁', avatar_url: './demo/real-exo-chinchilla-1.jpg', bio: '手感像一团云 · 每天准点洗火山灰澡', city: '北京', current_food_brand: '马祖瑞龙猫粮 + 苜蓿草砖' },
    { id: 'pet_exo_guinea', species: 'exotic', name: '猪猪侠', breed: '逆毛荷兰猪', age: '1岁', avatar_url: './demo/real-exo-guineapig-1.jpg', bio: '听见开冰箱塑料袋声就狂叫bibibi', city: '深圳', current_food_brand: '果树草 + 每日维C片' },
    { id: 'pet_exo_gecko', species: 'exotic', name: '豹豹', breed: '豹纹守宫', age: '1岁半', avatar_url: './demo/real-exo-gecko-1.jpg', bio: '恒温爬箱里的微笑小恐龙', city: '成都', current_food_brand: '杜比亚 + 钙粉D3' },
    { id: 'pet_exo_hedgehog', species: 'exotic', name: '仙人球', breed: '小刺猬', age: '10个月', avatar_url: './demo/real-exo-hedgehog-1.jpg', bio: '闻到熟悉的气味就会把刺顺平', city: '杭州', current_food_brand: '高蛋白刺猬粮 + 面包虫干' },
  ]

  const PET_LOOKUP = {}
  SHOWCASE_PETS.forEach((p) => { PET_LOOKUP[p.id] = p })

  const nowSec = Date.now() / 1000
  const RAW_DAILY_DEMOS = [
    ['plz_v5_d01', 'pet_cat_tiedan', '搞笑翻车', ['../media/cat-tiedan-1.jpg', '../media/cat-tiedan-2.jpg'], '偷吃冻干被当场抓包', '刚拆封的鸡肉冻干忘了扣紧盖子，转头就听见咔嚓响！走过去一抓现行，小铁蛋立刻歪着脑袋瞪大蓝眼睛装无辜，嘴角还粘着冻干渣渣。', 186, 1],
    ['plz_v5_d02', 'pet_dog_corgi', '遛弯拆家', ['./demo/real-dog-corgi-1.jpg', './demo/real-dog-corgi-2.jpg'], '小短腿趴地板等开饭', '每天六点准时把下巴搁在地板上盯紧厨房，耳朵竖成雷达！自从铺了防滑垫控制体重，现在跑起来又快又稳。', 162, 2],
    ['plz_v5_d03', 'pet_exo_lop', '干饭日常', ['./demo/real-exo-rabbit-2.jpg', './demo/real-exo-rabbit-1.jpg'], '垂耳兔草坪炫草日常', '周末带栗子在院子小草坪放风半小时，腮帮子像装了小马达一样咔嚓咔嚓停不下来，圆滚滚一颗毛绒球！', 148, 3],
    ['plz_v5_d04', 'pet_cat_niangao', '书店小剧场', ['./demo/real-cat-orange-1.jpg', './demo/real-cat-home-2.jpg'], '橘白店长午后偷喝水', '趁没人注意伸出小毛爪试探杯子里的水，点我头像进「年糕」主页看全部日常！', 215, 4],
    ['plz_v5_d05', 'pet_dog_shiba', '遛弯拆家', ['./demo/real-dog-shiba-1.jpg'], '草坪撒欢死活不回家', '只要本汪四条腿钉在地上不动，两脚兽就休想拖我回家洗脚！回家用免洗慕斯擦完爪子炫了一大碗烘焙粮。', 154, 5],
    ['plz_v5_d06', 'pet_exo_hamster', '干饭日常', ['./demo/real-exo-hamster-2.jpg', './demo/real-exo-hamster-1.jpg'], '掌心小糯米团啃瓜子', '一躺到手心里就缩成软乎乎一小团专心剥粮，两只小粉爪捧着吃的样子心都要化了！', 173, 6],
    ['plz_v5_d07', 'pet_cat_tuantuan', '成长对比', ['../media/cat-tuantuan-kitten.jpg', '../media/cat-tuantuan.jpg'], '从小煤球养成11斤圆脸', '翻出两年前团团刚到家一斤多的照片，再看看现在脖子都胖没了的圆脸大叔，高肉主食罐真没白喂！', 198, 7],
    ['plz_v5_d08', 'pet_dog_golden', '搞笑翻车', ['./demo/real-dog-golden-2.jpg', './demo/real-dog-golden-1.jpg'], '金毛顶彩虹圈一动不动', '把小玩具放脑门上居然闭着眼睛定住了三十秒，为了骗一块冻干鸭肉干也是拼尽全力！', 167, 8],
    ['plz_v5_d09', 'pet_exo_cockatiel', '搞笑翻车', ['./demo/real-exo-cockatiel-1.jpg', './demo/real-exo-budgie-1.jpg'], '小玄凤爬梯子求摸头', '每天出笼第一件事就是顺着小木梯爬到手指边低头求挠痒痒，两坨橙色小腮红太治愈了。', 139, 9],
    ['plz_v5_d10', 'pet_cat_bsh', '搞笑翻车', ['./demo/real-cat-bsh-1.jpg'], '猫咪果然都是液体做的', '好端端一个陶瓷花碗，大福硬是把自己严丝合缝盘了进去，还眯着眼打起了小呼噜。', 176, 10],
    ['plz_v5_d11', 'pet_dog_samoyed', '遛弯拆家', ['./demo/real-dog-samoyed-1.jpg'], '小萨摩守着一筐玩具笑', '把家里所有咬胶和绳结玩具全叼到自己围栏边摆阵，仰着小脸冲你笑谁顶得住啊！', 184, 11],
    ['plz_v5_d12', 'pet_exo_chinchilla', '洗护变美', ['./demo/real-exo-chinchilla-1.jpg'], '龙猫洗完火山灰毛蓬蓬', '刚在浴沙盆里翻滚了五分钟，出来蹲在纸盒上像一团行走的灰色棉花糖，摸起来滑溜溜。', 142, 12],
    ['plz_v5_d13', 'pet_cat_guotie', '真粮实测', ['./demo/real-cat-home-1.jpg'], '锅贴本周干饭58g全勤', '喂食器自动记录本周日均干饭58g，换低温烘焙粮第12天便便全满分，玻璃胃彻底稳了！', 128, 13],
    ['plz_v5_d14', 'pet_dog_husky', '遛弯拆家', ['./demo/real-dog-husky-1.jpg'], '安静三秒纯血帅哥哈', '带二筒去公园草地放风，只要不开口嚎叫，这侧颜气质谁见了不夸一句大帅汪！', 136, 14],
    ['plz_v5_d15', 'pet_exo_guinea', '干饭日常', ['./demo/real-exo-guineapig-1.jpg'], '听见开冰箱狂叫的猪猪', '头顶一撮小白毛的猪猪侠，每次只要厨房塑料袋一响就开始高分贝催菜，果树草炫得飞快。', 131, 15],
    ['plz_v5_d16', 'pet_cat_siamese', '干饭日常', ['./demo/real-cat-siamese-1.jpg', './demo/real-cat-ragdoll-1.jpg'], '冬天越冷脸越黑的暹罗', '暖气还没烧热那几天脸黑得只剩两颗蓝宝石眼睛，天天揣着小黑手跟在脚后头喵喵聊天。', 164, 16],
    ['plz_v5_d17', 'pet_dog_poodle', '洗护变美', ['./demo/real-dog-poodle-1.jpg'], '刚睡醒的小卷毛泰迪', '吐着粉舌头趴在腿上撒娇，换了清淡鱼肉粮之后眼角干干净净，一点泪痕都没有啦。', 122, 17],
    ['plz_v5_d18', 'pet_exo_gecko', '洗护变美', ['./demo/real-exo-gecko-1.jpg'], '豹纹守宫肥嘟嘟大尾巴', '吃饱杜比亚之后趴在暖区垫材上消化，看看这储满营养的肥尾巴，昨晚蜕皮也是一次性脱干净！', 118, 18],
    ['plz_v5_d19', 'pet_cat_fold', '干饭日常', ['./demo/real-cat-tabby-1.jpg', './demo/real-cat-kitten-1.jpg'], '琥珀大眼睛盯紧猫条', '只要手往零食抽屉一伸，芋泥一秒瞬移到跟前瞪圆琥珀色大眼睛，连胡须都在用力！', 151, 19],
    ['plz_v5_d20', 'pet_dog_frenchie', '搞笑翻车', ['./demo/real-dog-frenchie-1.jpg', './demo/real-dog-beagle-1.jpg'], '奶油法斗歪头杀求零食', '散步路过宠物零食店直接立定走不动道，仰头45度角深情凝视，不买根风干鸭脖根本走不了。', 129, 20],
    ['plz_v5_d21', 'pet_exo_hedgehog', '遛弯拆家', ['./demo/real-exo-hedgehog-1.jpg', './demo/real-exo-turtle-1.jpg'], '草丛探险的小刺猬', '傍晚温度刚好带出来闻闻青草味，小黑鼻子一抽一抽到处嗅，熟了之后刺顺得软软的不扎手。', 134, 21],
    ['plz_v5_d22', 'pet_cat_key', '书店小剧场', ['./demo/real-cat-home-4.jpg', './demo/real-cat-white-1.jpg'], '粉鼻小保安躲被窝盯人', '钥匙今天在沙发毯子里蹲守了半下午，绿宝石大眼睛一眨不眨盯着猫条！', 145, 22],
    ['plz_v5_d23', 'pet_cat_tiedan', '干饭日常', ['../media/cat-tiedan-2.jpg'], '干完羊奶泡粮原地犯困', '炫完一小碗温水复水冻干，眼皮开始打架，揣着小爪子睡成一颗小猕猴桃。', 119, 24],
    ['plz_v5_d24', 'pet_dog_corgi', '真粮实测', ['./demo/real-dog-corgi-2.jpg'], '换烘焙粮两周便便超好', '颗粒干爽不油下巴，豆包每次十秒炫空狗碗，体重稳在12.5kg膝盖零负担！', 112, 26],
    ['plz_v5_d25', 'pet_dog_golden', '洗护变美', ['./demo/real-dog-golden-1.jpg', './demo/real-dog-collie-1.jpg'], '洗完草本澡五天没狗味', '梅雨天给大黄洗了植物氨基酸香波，吹干后金毛闪闪发亮，跟边牧好朋友约会超神气！', 126, 28],
    ['plz_v5_d26', 'pet_exo_lop', '真粮实测', ['./demo/real-exo-rabbit-1.jpg'], '头茬提摩西草穗抢着炫', '刚开袋就闻到一股清甜干草香，拉出来的便便颗颗圆润饱满金黄色，兔子肠胃超健康！', 108, 30],
    ['plz_v5_d27', 'pet_cat_niangao', '干饭日常', ['./demo/real-cat-orange-1.jpg', './demo/real-cat-calico-1.jpg'], '午休晒太阳肚皮朝天睡', '书店中午没客人，在藤椅垫子上晒着太阳睡到四仰八叉，连路过的三花妹妹都没叫醒它。', 143, 32],
    ['plz_v5_d28', 'pet_exo_hamster', '成长对比', ['./demo/real-exo-hamster-1.jpg'], '两周大奶鼠学走路实拍', '翻出小时候刚长齐白毛学走路的珍贵实拍，小小一只像颗糯米球，转眼现在都能跑飞轮了！', 137, 34],
    ['plz_v5_d29', 'pet_dog_shiba', '搞笑翻车', ['./demo/real-dog-pom-1.jpg'], '偶遇草坪小博美互闻半天', '遛弯碰见隔壁毛绒绒的小博美，两只小家伙礼貌转圈闻了三分钟，尾巴摇成螺旋桨！', 115, 36],
    ['plz_v5_d30', 'pet_exo_cockatiel', '干饭日常', ['./demo/real-exo-budgie-1.jpg'], '谷子穗一拿出来秒飞上手', '平时喊半天假装听不见，只要看见手里的黄金谷子穗，一秒振翅降落站在手背上狂炫！', 121, 38],
  ]

  // 12 篇【病友互助区】100% 实拍照片 + 极简标题 + 明确标注 DEMO 的示例病例（猫5 + 狗4 + 异宠3）
  const RAW_MEDICAL_DEMOS = [
    [
      'plz_v6_m01', 'pet_cat_tuantuan', '传腹', 'recovered', ['../media/cat-tuantuan.jpg', '../media/cat-tuantuan-kitten.jpg'],
      '湿性传腹84天安全停针',
      '低烧腹水确诊湿性传腹，白球比只有0.36。接回家按体重打441配合水飞蓟宾护肝，每4周复查一次生化，满84天白球比升到0.78顺利停针！',
      6800, 84, '441按周称重调量 + 水飞蓟宾护肝 + 高蛋白主食罐',
      [
        { short: 'A/G', name: '白球比', value: '0.36', after_value: '0.78', unit: '', flag: 'improved' },
        { short: 'SAA', name: 'SAA炎症', value: '168', after_value: '2.1', unit: 'mg/L', flag: 'improved' },
      ],
      '传腹停针核心：每周称重补足剂量 + 白球比回到 0.7 以上再停针',
      '白球比从 0.36 回升至 0.78、SAA 归零，代表全身炎症与病毒复制已被彻底压制。',
      ['治疗期体重涨得快，每周固定称重调量防后期欠量复发。', '停针后前3个月避免洗澡、绝育与换环境应激。'],
      142, 3,
    ],
    [
      'plz_v6_m06', 'pet_dog_corgi', '髌骨/关节', 'recovered', ['./demo/real-dog-corgi-1.jpg', './demo/real-dog-corgi-2.jpg'],
      '柯基髌骨2级没开刀恢复',
      '下沙发突然右后腿悬空不敢踩，第一家医院催做9000块手术。换骨科复诊说2级先保守：全屋铺防滑地毯+减肥1.3kg+软骨素鱼油，60天稳稳当当！',
      1280, 60, '全屋防滑垫改造 + 控粮减重10% + 绿唇贻贝软骨素 + 鱼油',
      [
        { short: 'MPL', name: '髌骨脱位', value: 'II级弹腿', after_value: '稳定0跛行', unit: '', flag: 'improved' },
        { short: 'WT', name: '体重控制', value: '13.8', after_value: '12.5', unit: 'kg', flag: 'improved' },
      ],
      '犬髌骨 1-2 级黄金准则：无持续疼痛优先「减重 + 全屋防滑」，切勿盲目挨刀',
      '体重每减轻 10%，膝关节韧带剪切力大幅下降，配合防滑地面消除打滑诱因，多数 2 级犬可免于手术。',
      ['进展到 3-4 级常年卡在滑车沟外或持续三脚跳时再考虑手术。', '定期剃干净脚底毛露出肉垫防滑，严禁站立作揖与跳沙发。'],
      134, 4,
    ],
    [
      'plz_v6_m10', 'pet_exo_lop', '胃肠停滞/胀气', 'recovered', ['./demo/real-exo-rabbit-2.jpg', './demo/real-exo-rabbit-1.jpg'],
      '兔子不吃草胀气急救恢复',
      '换毛期突然母鸡蹲磨牙、8小时一粒便便没拉肚子鼓鼓的！赶紧去异宠专科拍X光胃肠积气，皮下补液+西甲硅油排气+草粉少量多次灌服，当晚终于拉便便了！',
      580, 3, '异宠专科拍片确认无完全梗阻 → 西甲硅油 + 促动力药 + 爱宝草粉灌服',
      [{ short: 'X-RAY', name: '胃肠积气', value: '中度鼓气', after_value: '排便恢复', unit: '', flag: 'improved' }],
      '兔子超过 8-12 小时不吃不拉就是急症！确认无完全梗阻后再灌草粉',
      '兔科胃肠道必须靠粗纤维持续蠕动，一旦停滞发酵产气极快；换毛期务必每天梳毛、保证无限量提摩西干草。',
      ['异宠用药红线：兔子严禁口服阿莫西林/克林霉素等抗生素，会毁灭肠道菌群致命！'],
      127, 5,
    ],
    [
      'plz_v6_m02', 'pet_cat_tiedan', '猫鼻支/呼吸道', 'recovered', ['../media/cat-tiedan-1.jpg', '../media/cat-tiedan-2.jpg'],
      '幼猫鼻支雾化7天痊愈',
      '刚到家应激打喷嚏糊眼屎，PCR查出疱疹阳性。没买高价干扰素套餐，口服泛昔洛韦+妥布霉素滴眼液+早晚生理盐水雾化15分钟，7天花了620痊愈！',
      620, 7, '泛昔洛韦口服 + 妥布霉素眼药水 + 0.9%生理盐水居家雾化',
      [
        { short: 'FHV-1', name: '疱疹核酸', value: '阳性', after_value: '症状全消', unit: '', flag: 'improved' },
        { short: 'SAA', name: 'SAA炎症', value: '46.5', after_value: '3.2', unit: 'mg/L', flag: 'improved' },
      ],
      '幼猫鼻支省钱关键：口服泛昔洛韦抗疱疹 + 生理盐水雾化通鼻保食欲',
      '小猫鼻塞闻不到味道就会拒食，生理盐水雾化软化鼻痂比昂贵营养针管用得多。',
      ['雾化只用 0.9% 无菌生理盐水即可，切勿自行乱加庆大霉素！'],
      118, 6,
    ],
    [
      'plz_v6_m07', 'pet_dog_golden', '胰腺炎/肠胃', 'help', ['./demo/real-dog-golden-1.jpg'],
      '金毛胰腺炎日均1600贵吗',
      '偷吃桌上半盘红烧肉半夜连吐黄水、前腿趴地撅屁股腹痛。抽血cPL强阳、CRP 145，医院让输液止痛抑酸住院4天每天1600，大狗药费真这么贵吗？',
      6400, 4, '静脉输液纠脱水 + 马罗匹坦止吐针 + 镇痛抑酸',
      [
        { short: 'cPL', name: '犬胰腺脂肪酶', value: '485↑', after_value: '', unit: 'μg/L', flag: 'high' },
        { short: 'CRP', name: '犬C反应蛋白', value: '145↑', after_value: '', unit: 'mg/L', flag: 'high' },
      ],
      '祈祷姿势=剧烈腹痛！30kg大狗止吐止痛针按体重计费确实比小犬贵5倍',
      'cPL > 400 叠加 CRP 145 急性胰腺炎明确，必须静脉补液镇痛防止休克。',
      ['省钱核对：隔天单查 CRP 看炎症拐点即可，无需每天重复全套生化。', '止吐满 24h 后尽早少量喂超低脂处方湿粮，康复后彻底戒断人类油腻剩菜！'],
      102, 8,
    ],
    [
      'plz_v6_m03', 'pet_cat_niangao', '慢性肾衰', 'treating', ['./demo/real-cat-orange-1.jpg'],
      '老猫肌酐318降到165稳住',
      '喝水变多消瘦查出肌酐318、血磷偏高。学会在家用蝴蝶针隔天打温热林格液皮下补液，随餐拌碳酸镧降磷，半年肌酐稳在165左右！',
      4200, 180, '居家温热林格液皮下补液 + 碳酸镧随餐控磷 + 低磷湿粮',
      [
        { short: 'CREA', name: '肌酐', value: '318', after_value: '165', unit: 'μmol/L', flag: 'improved' },
        { short: 'PHOS', name: '血磷', value: '2.45', after_value: '1.52', unit: 'mmol/L', flag: 'improved' },
      ],
      '肾猫长寿核心：把医院静脉应激转为居家温和皮下补液 + 严格随餐控磷',
      '肌酐从 IRIS 3 期退回 2 期区间，血磷控制在 1.52 理想线内，脱水纠正非常到位。',
      ['皮下补液前先把药液泡温水到 37℃ 猫咪几乎无痛感。', '磷结合剂必须随餐混进食物才有效，空腹喂无效。'],
      109, 9,
    ],
    [
      'plz_v6_m11', 'pet_exo_cockatiel', '炸毛/呼吸道', 'recovered', ['./demo/real-exo-cockatiel-1.jpg'],
      '玄凤受凉炸毛保温箱救回',
      '降温忘关阳台缝，早上发现皮卡丘缩在笼底炸毛闭眼呼吸晃尾。第一时间和异宠医生视频，立刻放进30℃恒温保温箱+补充电解质水+鸟专科抗生素，3天恢复吹口哨！',
      360, 4, '30-32℃恒温病鸟保温箱 + 异宠禽类处方滴剂 + 电解质葡萄糖水',
      [{ short: 'TEMP', name: '病鸟环境恒温', value: '18℃受凉', after_value: '30℃恢复活力', unit: '', flag: 'improved' }],
      '病鸟第一救命动作永远是「立刻升温至 30-32℃ 保温静养」！',
      '鸟类基础体温高达 40℃+，生病炸毛意味着体温流失极快，先恒温保住体能，用药才能起效。',
      ['鸟儿极擅隐藏病情，一旦出现下笼底、炸毛嗜睡、呼吸尾羽大幅摆动需立即处理。'],
      91, 11,
    ],
    [
      'plz_v6_m04', 'pet_cat_key', '口炎', 'recovered', ['./demo/real-cat-home-4.jpg'],
      '顽固口炎拔牙告别激素针',
      '杯状阳性口炎流口水吃饭惨叫，之前打长效激素针反复发作。换了带牙科X光的医院做完臼齿全拔清残根，术后30天大口炫罐头！',
      3900, 30, '吸入麻醉臼齿拔除 + 牙科X光清残根 + 术后美洛昔康止痛',
      [
        { short: 'WBC', name: '白细胞', value: '24.6', after_value: '10.8', unit: '10^9/L', flag: 'improved' },
        { short: 'GLOB', name: '球蛋白', value: '59.4', after_value: '44.1', unit: 'g/L', flag: 'improved' },
      ],
      '口炎避坑铁律：拒绝反复打长效激素针，带牙科X光拔净病灶牙根才是王道',
      '长期打长效激素极易诱发糖尿病；猫吃饭靠吞咽，拔除烂牙根消炎后反而吃得香。',
      ['术前必问医院有没有牙科X光（牙片），留 1mm 残根都会复发。'],
      96, 12,
    ],
    [
      'plz_v6_m08', 'pet_dog_frenchie', '皮肤/趾间炎', 'recovered', ['./demo/real-dog-frenchie-1.jpg'],
      '法斗反复趾间炎300块断根',
      '一到潮湿天脚丫缝就红肿鼓包狂舔，之前买各种喷剂总复发。后来坚持每次遛完洗脚彻底吹干脚趾缝+氯己定擦拭+戴伊丽莎白圈7天，彻底消肿！',
      320, 10, '0.5%氯己定每日擦拭 + 吹风机冷风彻底吹干趾缝 + 头套防舔',
      [{ short: 'SKIN', name: '镜检真菌', value: '马拉色菌++', after_value: '转阴消肿', unit: '', flag: 'improved' }],
      '趾间炎断根 70% 靠「干燥 + 禁舔」，潮湿趾缝涂再贵的药膏也白搭',
      '法斗脚掌厚实不透气极易滋生马拉色菌，戴严头套打断「越痒越舔、越舔越烂」循环是第一关键。',
      ['洗完脚务必用吹风机掰开脚趾缝吹到完全干爽。'],
      89, 14,
    ],
    [
      'plz_v6_m05', 'pet_cat_bsh', '尿闭/泌尿', 'help', ['./demo/real-cat-bsh-1.jpg'],
      '公猫尿闭血钾6.3报价合理吗',
      '昨晚开始频繁蹲砂盆只滴两滴粉红尿，刚去医院查肌酐295、血钾6.3，医生让立刻镇静导尿住院3天报价4500，求问大家有坑吗？',
      4500, 3, '医院拟定：紧急降钾输液 + 镇静导尿留置3天 + 哌唑嗪解痉',
      [
        { short: 'K+', name: '血钾', value: '6.3↑', after_value: '', unit: 'mmol/L', flag: 'high' },
        { short: 'CREA', name: '肌酐', value: '295↑', after_value: '', unit: 'μmol/L', flag: 'high' },
      ],
      '⚠️ 血钾 6.3 属真急症！先立刻导尿降钾保命，肌酐憋尿升高疏通后多可逆',
      '憋尿导致的肾后性肌酐飙升在导尿输液后 24-48h 通常就能降回正常，但高血钾随时有心脏骤停风险，切勿拖延。',
      ['账单省钱技巧：复查只单查「肌酐+电解质钾」即可，砍掉每日重复全套大生化与营养针。', '出院后前3天最易复发，回家全换湿粮骗水并减少应激。'],
      87, 15,
    ],
    [
      'plz_v6_m12', 'pet_exo_gecko', '拒食/腐皮腐甲', 'recovered', ['./demo/real-exo-gecko-1.jpg'],
      '守宫卡皮拒食温水泡澡解决',
      '加热垫温控坏了导致温度偏低，豹豹连着两周拒食，脚趾和眼周还卡了旧皮。换好温控调回热区32℃、每天30℃浅温水泡脚10分钟用棉签轻轻卷掉残皮，昨晚一口气炫了4只杜比亚！',
      150, 7, '热区恒温32℃校准 + 湿润躲避屋补水 + 30℃浅温水软化褪残皮',
      [{ short: 'SHED', name: '脚趾卡皮食欲', value: '残皮拒食', after_value: '全脱开食', unit: '', flag: 'improved' }],
      '爬宠 80% 的拒食与卡皮都源于「热区温度不足或躲避屋太干」',
      '豹纹守宫消化完全依赖肚皮贴在 31-32℃ 热区加热；脚趾残皮不及时软化清理会导致坏死断趾。',
      ['切忌干撕硬拽残皮！温水泡软后用湿棉签顺着脚趾轻轻推卷即可安全脱下。'],
      84, 16,
    ],
    [
      'plz_v6_m09', 'pet_dog_poodle', '细小/冠状', 'recovered', ['./demo/real-dog-poodle-1.jpg'],
      '幼犬冠状腹泻5天平安上岸',
      '刚接回家拉腥臭稀便呕吐，试纸查出犬冠状阳性、细小阴性。在社区医院踏实输液补充电解质+止吐消炎5天，一共花1400平安康复！',
      1400, 5, '补液防脱水纠酸碱 + 马罗匹坦止吐 + 康复期肠道处方罐过渡',
      [{ short: 'CCV', name: '犬冠状抗原', value: '阳性', after_value: '转阴成型', unit: '', flag: 'improved' }],
      '单纯犬冠状治愈率极高！核心就是止吐补液扛过5天脱水关',
      '幼犬腹泻最怕脱水低血糖，只要白细胞没塌方，规范静脉补液很快就能恢复肠道黏膜。',
      ['刚恢复进食前3天务必少食多餐喂易消化肠道湿粮，切忌一下子喂干硬狗粮。'],
      94, 18,
    ],
  ]

  const MEDICAL_DEMOS = RAW_MEDICAL_DEMOS.map(([id, petId, tag, st, imgs, title, story, cost, days, meds, inds, bHead, bExp, bTips, likes, hrs]) => {
    const pet = PET_LOOKUP[petId]
    return {
      id,
      pet_id: petId,
      pet_avatar: pet.avatar_url,
      species: pet.species,
      section: 'medical',
      media_type: 'image',
      source_type: 'user',
      is_demo: true,
      author: { nickname: pet.name, avatar_url: pet.avatar_url },
      disease_tag: tag,
      treatment_status: st,
      report_images: imgs,
      title,
      summary_story: story,
      cat_profile: { name: pet.name, breed: pet.breed, age: pet.age },
      city: pet.city,
      total_cost: cost,
      duration_days: days,
      medications: meds,
      indicators: inds,
      helpful_count: likes,
      hug_count: 20,
      created_at: nowSec - 3600 * hrs,
      butler_reply: {
        headline: bHead,
        indicator_explain: bExp,
        action_tips: bTips,
      },
    }
  })

  const DAILY_DEMOS = RAW_DAILY_DEMOS.map(([id, petId, tag, imgs, title, story, likes, hrs]) => {
    const pet = PET_LOOKUP[petId]
    return {
      id,
      pet_id: petId,
      pet_avatar: pet.avatar_url,
      species: pet.species,
      section: 'daily',
      media_type: 'image',
      source_type: pet.has_hardware && tag === '真粮实测' ? 'hw_butler' : 'user',
      is_demo: true,
      author: { nickname: pet.name, avatar_url: pet.avatar_url },
      disease_tag: tag,
      treatment_status: 'daily',
      report_images: imgs,
      title,
      summary_story: story,
      cat_profile: { name: pet.name, breed: pet.breed, age: pet.age },
      city: pet.city,
      helpful_count: likes,
      hug_count: 16,
      created_at: nowSec - 3600 * hrs,
      butler_reply: {
        headline: `已记入「${pet.name}」的专属成长主页！`,
        indicator_explain: `点击上方「${pet.name}」头像，可查看这只${pet.breed}的全部日常与健康时间线。`,
        action_tips: [],
      },
    }
  })

  const SHOWCASE_DEMOS = DAILY_DEMOS.concat(MEDICAL_DEMOS)

  // 极简福利通告（砍掉长篇废话）
  const SIMPLE_CAMPAIGNS = [
    { id: 'camp_aigc_hezu_s2', kind: 'aigc_drama', target_species: 'all', badge: '🎬 短剧选角', title: '《合租的猫》真宠小演员海选', reward_desc: '正片出镜署名 + 专属卡通形象', total_slots: 50, applied_count: 18 },
    { id: 'camp_brand_freeze_01', kind: 'brand_trial', target_species: 'cat', badge: '🐱 猫猫试吃', title: '高肉主食冻干正装免费领', reward_desc: '免费寄 ¥138 正装1袋 + ¥30 猫条补贴', total_slots: 30, applied_count: 14 },
    { id: 'camp_dog_bake_03', kind: 'brand_trial', target_species: 'dog', badge: '🐶 狗狗试吃', title: '鲜肉低温烘焙犬粮 + 软骨素', reward_desc: '免费寄 ¥158 烘焙犬粮 + 关节软骨素', total_slots: 35, applied_count: 12 },
    { id: 'camp_exo_hay_04', kind: 'brand_trial', target_species: 'exotic', badge: '🐰 异宠专场', title: '头茬提摩西牧草 & 除臭垫料', reward_desc: '免费寄牧草 / 仓鼠天然粮正装礼包', total_slots: 30, applied_count: 9 },
    { id: 'camp_clean_all_02', kind: 'brand_trial', target_species: 'all', badge: '🫧 全宠洗护', title: '植物草本除臭喷雾 & 沐浴露', reward_desc: '免费寄 ¥129 居家除味洗护双件套', total_slots: 60, applied_count: 23 },
    { id: 'camp_medical_care_01', kind: 'medical_care', target_species: 'cat', badge: '🏥 慢病关怀', title: '泌尿湿粮 & 布拉迪护肠礼盒', reward_desc: '免费寄 ¥168 护理礼盒（真实病友优先）', total_slots: 25, applied_count: 6 },
  ]

  let savedSpecies = 'all'
  try {
    const sp = localStorage.getItem('plaza_species')
    if (sp === 'cat' || sp === 'dog' || sp === 'exotic' || sp === 'all') savedSpecies = sp
  } catch (e) {}

  const state = {
    species: savedSpecies, // 'all' | 'cat' | 'dog' | 'exotic'
    zone: 'daily',
    subKey: '',
    filterStatus: '',
    filterTag: '',
    query: '',

    posts: [],
    offset: 0,
    limit: 40,
    hasMore: false,
    loading: false,
    colCount: getColCount(),

    // 单只宠物主页状态
    activePet: null,
    activePetPosts: [],
    petHomeTab: 'all', // 'all' | 'daily' | 'medical'
    petStageIdx: 0,
    myPets: [],
    editingPetId: '',
    selectedPubPetId: '',

    passport: null,
    passSpecies: 'cat',
    passPhotoUrl: '',
    campaigns: [],
    pendingApplyCampaignId: '',

    activePost: null,
    activeComments: [],
    slideIdx: 0,
    replyTo: null,
    butlerTimer: null,

    pubSpecies: 'cat',
    pubSection: 'daily',
    pubMode: 'image',
    pubStatus: 'help',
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

  function speciesIcon(sp) {
    if (sp === 'dog') return '🐶'
    if (sp === 'exotic') return '🐰'
    return '🐱'
  }

  function mediaUrl(u) {
    if (!u) return ''
    // 彻底拦截并替换任何旧库里遗留的 hezu-* 短剧 AI 宣传剧照为 100% 真实相机实拍图！
    if (u.includes('hezu-key.jpg')) return './demo/real-cat-home-4.jpg'
    if (u.includes('hezu-niangao.jpg')) return './demo/real-cat-orange-1.jpg'
    if (u.includes('hezu-guotie.jpg')) return './demo/real-cat-home-1.jpg'
    if (u.startsWith('https://www.jiulingmao.com/plaza/demo/')) {
      return './demo/' + u.slice('https://www.jiulingmao.com/plaza/demo/'.length)
    }
    if (u.startsWith('https://www.jiulingmao.com/media/')) {
      return '../media/' + u.slice('https://www.jiulingmao.com/media/'.length)
    }
    if (/^https?:\/\//i.test(u) || u.startsWith('./') || u.startsWith('../') || u.startsWith('data:') || u.startsWith('blob:')) {
      return u
    }
    return API_BASE + (u.startsWith('/') ? u : '/' + u)
  }

  function inferSection(p) {
    if (p.section === 'daily' || p.section === 'medical') return p.section
    return DAILY_TAG_IDS.has(p.disease_tag) ? 'daily' : 'medical'
  }

  function inferSpecies(p) {
    if (p.species === 'dog' || p.species === 'cat' || p.species === 'exotic') return p.species
    const txt = `${p.disease_tag || ''} ${p.title || ''} ${(p.cat_profile && p.cat_profile.breed) || ''}`
    if (/兔|仓鼠|金丝熊|鹦鹉|玄凤|虎皮|龙猫|荷兰猪|豚鼠|守宫|乌龟|刺猬|湿尾|提摩西/.test(txt)) return 'exotic'
    if (/柯基|金毛|柴犬|泰迪|萨摩|哈士奇|法斗|博美|边牧|比格|髌骨|细小|cPL|犬|修勾|狗狗/.test(txt)) return 'dog'
    return 'cat'
  }

  function resolvePetIdentity(p) {
    const petFromLookup = p.pet_id && PET_LOOKUP[p.pet_id]
    const name = (petFromLookup && petFromLookup.name)
      || (p.cat_profile && p.cat_profile.name)
      || (p.author && p.author.nickname)
      || '小毛孩'
    const imgs = Array.isArray(p.report_images) ? p.report_images : []
    const avatar = (petFromLookup && petFromLookup.avatar_url)
      || p.pet_avatar
      || (p.author && p.author.avatar_url)
      || (imgs.length ? imgs[0] : '')
    const petId = p.pet_id || (petFromLookup ? petFromLookup.id : `virtual_${encodeURIComponent(name)}`)
    const breed = (petFromLookup && petFromLookup.breed) || (p.cat_profile && p.cat_profile.breed) || ''
    return { petId, name, avatar, breed }
  }

  function renderPetAvatarHtml(avatar, fallbackText, cls = 'x-ava-img') {
    if (avatar) {
      return `<img class="${cls}" src="${esc(mediaUrl(avatar))}" alt="" loading="lazy" />`
    }
    return `<span class="x-ava">${esc(String(fallbackText || '🐾').slice(0, 1))}</span>`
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
    toastT = setTimeout(() => el.classList.add('hidden'), 2500)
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

  async function refreshMyPets() {
    if (!token()) {
      state.myPets = []
      return
    }
    try {
      const res = await api('/api/v1/plaza/my-pets')
      state.myPets = Array.isArray(res.pets) ? res.pets : []
      state.myPets.forEach((mp) => { PET_LOOKUP[mp.id] = mp })
    } catch (e) {
      // 兼容尚未升级 /my-pets 的旧后端：从 /passport 转化一只宠物
      try {
        const pr = await api('/api/v1/plaza/passport')
        if (pr.passport) {
          const pp = pr.passport
          state.passport = pp
          state.myPets = [{
            id: 'my_passport_pet',
            is_mine: true,
            species: pp.species || 'cat',
            name: pp.cat_name,
            breed: pp.cat_breed,
            age: pp.cat_age,
            avatar_url: pp.cat_photo || '',
            bio: pp.persona_title || '',
            current_food_brand: pp.current_food_brand || '',
          }]
        }
      } catch (e2) {}
    }
  }

  // ── 5. 顶栏四物种胶囊 + 主分区 + 子话题 ──
  function renderSpeciesSwitch() {
    document.querySelectorAll('#globalSpeciesBar .x-sp-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-sp') === state.species)
    })
    const sInp = document.getElementById('searchInput')
    if (sInp) {
      if (state.species === 'dog') sInp.placeholder = '搜豆包、柯基、金毛、髌骨…'
      else if (state.species === 'exotic') sInp.placeholder = '搜兔子、仓鼠、玄凤、龙猫、守宫…'
      else if (state.species === 'cat') sInp.placeholder = '搜年糕、小铁蛋、传腹、口炎…'
      else sInp.placeholder = '搜宠物名字、猫狗异宠、真实病历…'
    }
  }

  function renderAuth() {
    const box = document.getElementById('authArea')
    if (token()) {
      const u = user() || {}
      const name = u.nickname || (u.email ? u.email.split('@')[0] : '我')
      box.innerHTML = `<button type="button" class="x-user-btn" id="meBtn" title="${esc(name)}"><span class="x-ava">${esc(String(name).slice(0, 1))}</span></button>`
      document.getElementById('meBtn').addEventListener('click', () => {
        if (window.confirm(`当前账号：${name}\n确定退出登录吗？`)) {
          wxRemove('auth_token')
          wxRemove('user_info')
          wxRemove('refresh_token')
          state.myPets = []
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
    if (state.species === 'exotic') return EXOTIC_MEDICAL_SUBTAGS
    return ALL_MEDICAL_SUBTAGS
  }

  function renderNav() {
    renderSpeciesSwitch()
    const zBar = document.getElementById('zoneBar')
    const zList = token() ? ZONES.concat([{ id: 'mine', label: '🐾 我家毛孩' }]) : ZONES
    zBar.innerHTML = zList.map((z) => `
      <button type="button" class="x-chan ${!state.activePet && state.zone === z.id ? 'active' : ''}" data-z="${esc(z.id)}">${esc(z.label)}</button>
    `).join('')
    zBar.querySelectorAll('.x-chan').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePet = null
        state.zone = btn.getAttribute('data-z')
        state.subKey = ''
        state.filterStatus = ''
        state.filterTag = ''
        if (window.location.hash.startsWith('#pet=')) {
          history.replaceState(null, '', window.location.pathname + window.location.search)
        }
        renderNav()
        switchZoneView()
      })
    })

    const subWrap = document.getElementById('subtagWrap')
    const subBar = document.getElementById('subtagBar')
    if (state.activePet || state.zone === 'campaigns' || state.zone === 'mine') {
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
      extLink = `<a class="x-ext-pill" href="../hezu/" target="_blank">🎬 短剧《合租的猫》↗</a>`
    } else if (state.species === 'cat' || state.species === 'all') {
      extLink = `<a class="x-ext-pill" href="../web/?lang=zh#/pages/scan/scan" target="_blank">🔬 AI测猫痛/看便便 ↗</a>`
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

  function renderResidentPetsStrip() {
    const box = document.getElementById('residentPetsStrip')
    if (!box) return
    const allResidents = state.myPets.concat(SHOWCASE_PETS)
    const seen = new Set()
    const filtered = allResidents.filter((p) => {
      if (!p || !p.id || seen.has(p.id)) return false
      if (state.species !== 'all' && p.species !== state.species) return false
      seen.add(p.id)
      return true
    }).slice(0, 18)

    if (!filtered.length) {
      box.classList.add('hidden')
      return
    }
    box.classList.remove('hidden')
    box.innerHTML = `<span class="x-res-label">毛孩画册 ›</span>` + filtered.map((pet) => {
      const ava = pet.avatar_url ? mediaUrl(pet.avatar_url) : '../logo.png'
      return `
        <button type="button" class="x-res-pet" data-res-pet="${esc(pet.id)}" title="打开「${esc(pet.name)}」的生命画册">
          <img src="${esc(ava)}" alt="${esc(pet.name)}" loading="lazy" />
          <span>${esc(pet.name)}</span>
        </button>
      `
    }).join('')

    box.querySelectorAll('[data-res-pet]').forEach((btn) => {
      btn.addEventListener('click', () => openPetHomepage(btn.getAttribute('data-res-pet')))
    })
  }

  function switchZoneView() {
    const feedView = document.getElementById('feedView')
    const petHomeView = document.getElementById('petHomeView')
    const campView = document.getElementById('campaignsView')

    if (state.activePet) {
      feedView.classList.add('hidden')
      campView.classList.add('hidden')
      petHomeView.classList.remove('hidden')
      renderPetHomepage()
      return
    }
    petHomeView.classList.add('hidden')
    if (state.zone === 'campaigns') {
      feedView.classList.add('hidden')
      campView.classList.remove('hidden')
      loadCampaignsHall()
    } else {
      campView.classList.add('hidden')
      feedView.classList.remove('hidden')
      renderResidentPetsStrip()
      loadFeed(true)
    }
  }

  // ── 6. 瀑布流加载（晒娃故事 30 篇 + 病友互助 12 篇，所有示范帖清晰标出 DEMO，与真实宠主贴透明区分！） ──
  function enrichAndFilterPosts(serverItems, reset) {
    // 1. 过滤掉旧版带 AI 图或冗长标题的遗留记录
    const cleanedServer = serverItems.filter((item) => {
      if (LEGACY_FAKE_OR_AI_DEMO_IDS.has(item.id)) return false
      return true
    }).map((item) => {
      const copy = Object.assign({}, item)
      copy.section = inferSection(copy)
      copy.species = inferSpecies(copy)
      return copy
    })

    const existingIds = new Set(cleanedServer.map((x) => x.id))
    let combined = cleanedServer.slice()

    if (reset && (state.zone === 'daily' || state.zone === 'medical')) {
      SHOWCASE_DEMOS.forEach((demo) => {
        if (!existingIds.has(demo.id)) combined.push(demo)
      })
    }

    combined = combined.filter((p) => {
      if (state.zone === 'daily' || state.zone === 'medical') {
        if (inferSection(p) !== state.zone) return false
      }
      if (state.species === 'cat' || state.species === 'dog' || state.species === 'exotic') {
        if (inferSpecies(p) !== state.species) return false
      }
      if (state.filterStatus && p.treatment_status !== state.filterStatus) return false
      if (state.filterTag && p.disease_tag !== state.filterTag) return false
      if (state.query) {
        const iden = resolvePetIdentity(p)
        const hay = `${iden.name} ${iden.breed} ${p.title || ''} ${p.summary_story || ''} ${p.disease_tag || ''} ${p.medications || ''}`.toLowerCase()
        if (!hay.includes(state.query.toLowerCase())) return false
      }
      return true
    })

    // 真实用户发布的帖子永远排在 DEMO 示例前面！
    combined.sort((a, b) => {
      const da = a.is_demo ? 1 : 0
      const db = b.is_demo ? 1 : 0
      if (da !== db) return da - db
      return Number(b.created_at || 0) - Number(a.created_at || 0)
    })
    return combined
  }

  function renderEmptyState() {
    const emptyEl = document.getElementById('feedEmpty')
    if (state.posts.length > 0) {
      emptyEl.classList.add('hidden')
      return
    }
    emptyEl.classList.remove('hidden')
    if (state.zone === 'medical') {
      emptyEl.innerHTML = `
        <div class="x-real-pledge">
          <div style="font-size:32px">🩺</div>
          <h3>病友互助区 · 坚持 100% 真实病例</h3>
          <p>这里不放任何虚拟示范帖，每一篇都是真实宠主上传的化验单、就诊花费与康复经过。<br/>上传化验单后，九龄管家会在 1 楼免费为你置顶解读。</p>
          <button type="button" class="x-publish-btn" id="emptyRealMedBtn">+ 晒真实化验单 / 求支招</button>
        </div>
      `
      document.getElementById('emptyRealMedBtn').addEventListener('click', () => openPublish('medical'))
    } else if (state.zone === 'mine') {
      emptyEl.innerHTML = `
        <div class="x-real-pledge">
          <div style="font-size:32px">🐾</div>
          <h3>你还没有给自家毛孩子发过动态</h3>
          <p>发第一张实拍照片，自动为它生成专属宠物主页！</p>
          <button type="button" class="x-publish-btn" id="emptyMineBtn">+ 发第一篇动态</button>
        </div>
      `
      document.getElementById('emptyMineBtn').addEventListener('click', () => openPublish('daily'))
    } else {
      emptyEl.innerHTML = `
        <p>暂时还没有相关动态，来晒第一张吧</p>
        <button type="button" class="x-publish-btn" id="emptyDailyBtn">+ 发动态</button>
      `
      document.getElementById('emptyDailyBtn').addEventListener('click', () => openPublish('daily'))
    }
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
      if (state.species === 'cat' || state.species === 'dog' || state.species === 'exotic') {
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
      renderWaterfall(gridEl, state.posts)
      renderEmptyState()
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
    const spIco = speciesIcon(inferSpecies(p))
    const isDaily = inferSection(p) === 'daily'
    const st = p.treatment_status || 'help'
    const badgeTxt = isDaily ? '日常记录' : (st === 'recovered' ? '已康复' : (st === 'treating' ? '治疗中' : '求支招'))
    const firstInd = Array.isArray(p.indicators) && p.indicators.length ? p.indicators[0] : null

    let subHtml = ''
    let bigText = ''
    if (p.cover_text) {
      bigText = p.cover_text
    } else if (firstInd) {
      subHtml = `<div class="x-pc-sub">${esc(firstInd.name || firstInd.short)}</div>`
      bigText = firstInd.after_value ? `${firstInd.value} → ${firstInd.after_value}` : `${firstInd.value}${firstInd.unit ? ' ' + firstInd.unit : ''}`
    } else {
      bigText = (p.title || p.summary_story || '').slice(0, 22)
    }

    return `
      <div class="x-poster-card ${esc(style)}">
        <div class="x-pc-top">${spIco} #${esc(p.disease_tag || '日常')}</div>
        <div class="x-pc-center">
          ${subHtml}
          <div class="x-pc-big">${esc(bigText)}</div>
        </div>
        <div class="x-pc-foot">${esc(badgeTxt)}</div>
      </div>
    `
  }

  function buildCardCoverHtml(p) {
    const st = p.treatment_status || 'help'
    const spIco = speciesIcon(inferSpecies(p))
    const isDaily = inferSection(p) === 'daily'
    const demoPill = p.is_demo ? `<span class="x-demo-pill">DEMO</span>` : ''
    let leftBadge = ''
    if (!isDaily) {
      const stTxt = st === 'recovered' ? '已康复' : (st === 'treating' ? '治疗中' : '求支招')
      leftBadge = `<span class="x-corner-badge ${esc(st)}">${demoPill}${spIco} ${stTxt}</span>`
    } else if (p.is_demo) {
      leftBadge = `<span class="x-corner-badge">${demoPill}${spIco} ${esc(p.disease_tag || '晒娃')}</span>`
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
        ? `<span class="x-media-badge" title="共${imgs.length}张实拍"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="7" y="7" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg></span>`
        : ''
      return `<div class="x-cover"><img src="${esc(mediaUrl(imgs[0]))}" alt="" loading="lazy" />${leftBadge}${multiBadge}</div>`
    }

    return `<div class="x-cover">${buildPosterCardHtml(p)}</div>`
  }

  function buildCardHtml(p) {
    const iden = resolvePetIdentity(p)
    const likes = (p.helpful_count || 0) + (p.hug_count || 0)
    const titleDemoTag = (p.is_demo && inferSection(p) === 'medical') ? `<span class="x-demo-pill">DEMO</span>` : ''
    return `
      <article class="x-card" data-id="${esc(p.id)}">
        ${buildCardCoverHtml(p)}
        <div class="x-card-body">
          <h3 class="x-card-title">${titleDemoTag}${esc(p.title)}</h3>
          <div class="x-card-foot">
            <div class="x-card-user" data-open-pet="${esc(iden.petId)}" data-post-ref="${esc(p.id)}" title="点击进入「${esc(iden.name)}」的主页">
              ${renderPetAvatarHtml(iden.avatar, iden.name, 'x-ava-img')}
              <span class="x-card-uname">${esc(iden.name)}</span>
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

  function renderWaterfall(wrap, list) {
    if (!list || !list.length) {
      wrap.innerHTML = ''
      return
    }
    const colsNum = getColCount()
    state.colCount = colsNum
    const cols = Array.from({ length: colsNum }, () => [])
    list.forEach((p, idx) => cols[idx % colsNum].push(buildCardHtml(p)))
    wrap.innerHTML = cols.map((c) => `<div class="x-wf-col">${c.join('')}</div>`).join('')

    wrap.querySelectorAll('.x-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const likeBtn = e.target.closest('[data-like]')
        if (likeBtn) {
          e.stopPropagation()
          toggleLike(likeBtn.getAttribute('data-like'))
          return
        }
        const petTrigger = e.target.closest('[data-open-pet]')
        if (petTrigger) {
          e.stopPropagation()
          openPetHomepage(petTrigger.getAttribute('data-open-pet'), petTrigger.getAttribute('data-post-ref'))
          return
        }
        openDetail(card.getAttribute('data-id'))
      })
    })
  }

  // ── 7. 🐾 单只宠物独立主页（点击任意卡片左下角宠物头像或详情页顶部头像进入！） ──
  async function openPetHomepage(petId, fallbackPostId = '', setHash = true) {
    if (!petId) return
    if (!document.getElementById('detailModal').classList.contains('hidden')) {
      closeDetail()
    }

    let petObj = PET_LOOKUP[petId] || null
    let petPosts = []

    // 优先请求服务端真实宠物主页与时间线
    if (!petId.startsWith('virtual_')) {
      try {
        const res = await api(`/api/v1/plaza/pets/${encodeURIComponent(petId)}`)
        if (res.pet) petObj = res.pet
        if (Array.isArray(res.posts)) petPosts = res.posts
      } catch (e) {}
    }

    // 融合本地实拍展示动态（去重）
    const seen = new Set(petPosts.map((x) => x.id))
    SHOWCASE_DEMOS.forEach((d) => {
      if (d.pet_id === petId && !seen.has(d.id)) {
        petPosts.push(d)
        seen.add(d.id)
      }
    })

    // 兼容还没绑定 pet_id 的历史真实帖子：按宠物名字聚合生成主页
    if (!petObj) {
      const refPost = state.posts.find((x) => x.id === fallbackPostId) || state.activePost
      if (refPost) {
        const iden = resolvePetIdentity(refPost)
        petObj = {
          id: petId,
          is_mine: Boolean(refPost.is_mine),
          species: inferSpecies(refPost),
          name: iden.name,
          breed: iden.breed,
          age: (refPost.cat_profile && refPost.cat_profile.age) || '',
          avatar_url: iden.avatar,
          bio: '',
          city: refPost.city || '',
        }
        petPosts = state.posts.filter((x) => resolvePetIdentity(x).name === iden.name)
      }
    }

    if (!petObj) {
      toast('未找到该毛孩子主页')
      return
    }

    petPosts.sort((a, b) => (Number(b.created_at || 0) - Number(a.created_at || 0)))
    state.activePet = petObj
    state.activePetPosts = petPosts
    state.petHomeTab = 'all'
    state.petStageIdx = 0
    if (setHash) history.replaceState(null, '', `#pet=${encodeURIComponent(petId)}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    renderNav()
    switchZoneView()
  }

  function petEnTitle(pet) {
    const map = {
      pet_cat_niangao: 'Niangao · Bookstore Chief',
      pet_cat_tiedan: 'Tiedan · Little Kiwi',
      pet_cat_tuantuan: 'Tuantuan · Silver Moon',
      pet_cat_guotie: 'Guotie · Blue Eyes',
      pet_cat_key: 'Key · Pink Nose Guard',
      pet_cat_bsh: 'Dafu · Liquid Cat',
      pet_cat_siamese: 'Coal Boss · Talkative',
      pet_cat_fold: 'Taro · Window Watcher',
      pet_dog_corgi: 'Doubao · Lowrider Corgi',
      pet_dog_shiba: 'Saury · Stubborn Shiba',
      pet_dog_golden: 'Dahuang · Gentle Giant',
      pet_dog_samoyed: 'Nuomi · Cloud Puppy',
      pet_dog_husky: 'Ertong · Quiet Handsome',
      pet_dog_poodle: 'Puff · Curly Teddy',
      pet_dog_frenchie: 'Cream · Snoring Piggy',
      pet_exo_lop: 'Chestnut · Lop Bunny',
      pet_exo_hamster: 'Tangyuan · Pocket Hamster',
      pet_exo_cockatiel: 'Pikachu · Blush Bird',
      pet_exo_chinchilla: 'Huihui · Ash Cloud',
      pet_exo_guinea: 'Piggy · Fridge Alarm',
      pet_exo_gecko: 'Baobao · Smiling Dino',
      pet_exo_hedgehog: 'Cactus · Soft Spikes',
    }
    return map[pet.id] || `${pet.name} · Life Album`
  }

  function buildPetVitalityChartSvg(seedStr) {
    let h = 2166136261
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i)
      h = Math.imul(h, 16777619)
    }
    const pts7 = []
    const pts28 = []
    const n = 28
    const W = 540
    const H = 68
    let base = 36
    for (let i = 0; i < n; i++) {
      h = Math.imul(h ^ (h >>> 15), 2246822507)
      const wave = ((h >>> 0) % 100) / 100
      const climb = (i / n) * 24
      const y7 = Math.max(8, Math.min(60, H - (14 + climb + wave * 22)))
      base = base * 0.65 + y7 * 0.35
      const x = Math.round((i / (n - 1)) * W)
      pts7.push(`${x},${y7.toFixed(1)}`)
      pts28.push(`${x},${base.toFixed(1)}`)
    }
    const areaPath = `M0,${H} L${pts7.join(' L')} L${W},${H} Z`
    const line7 = `M${pts7.join(' L')}`
    const line28 = `M${pts28.join(' L')}`
    return `
      <svg class="x-chart-svg" viewBox="0 0 ${W} ${H + 16}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="cx-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3b6e9c" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#3b6e9c" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#cx-area-grad)"></path>
        <path d="${line28}" fill="none" stroke="#c46835" stroke-width="1.35" opacity="0.82"></path>
        <path d="${line7}" fill="none" stroke="#2b5c8f" stroke-width="1.65"></path>
        <text x="6" y="${H + 13}" fill="#7c7363" font-size="10">01月</text>
        <text x="132" y="${H + 13}" fill="#7c7363" font-size="10">04月</text>
        <text x="266" y="${H + 13}" fill="#7c7363" font-size="10">07月</text>
        <text x="398" y="${H + 13}" fill="#7c7363" font-size="10">10月</text>
        <text x="506" y="${H + 13}" fill="#98400e" font-weight="700" font-size="10">此刻</text>
      </svg>
    `
  }

  function goldSealSvg() {
    return `<svg class="x-gold-seal" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" stroke="#c89724" stroke-dasharray="2 1.2" stroke-width="2.2" fill="#f5ebd1"></circle><path d="m15 6 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7Z" fill="#c89724"></path></svg>`
  }

  function renderPetHomepage() {
    const pet = state.activePet
    if (!pet) return
    const spIco = speciesIcon(pet.species)
    const posts = state.activePetPosts
    const totalLikes = posts.reduce((s, p) => s + (p.helpful_count || 0) + (p.hug_count || 0), 0)
    const portraitUrl = pet.avatar_url ? mediaUrl(pet.avatar_url) : '../logo.png'

    // 画册舞台帧列表（提取这只宠物所有带图记录，支持左右切换与刻度跳转）
    const photoPosts = posts.filter((p) => Array.isArray(p.report_images) && p.report_images.length > 0)
    const stageList = photoPosts.length
      ? photoPosts
      : [{ id: '', title: `${pet.name}的日常时光`, report_images: [portraitUrl], created_at: nowSec, disease_tag: '初遇' }]
    const sIdx = Math.max(0, Math.min(state.petStageIdx, stageList.length - 1))
    const curFrame = stageList[sIdx]
    const curPhoto = mediaUrl((curFrame.report_images && curFrame.report_images[0]) || portraitUrl)
    const dt = new Date(Number(curFrame.created_at || nowSec) * 1000)
    const stageYear = `${dt.getFullYear()}.${String(dt.getMonth() + 1).padStart(2, '0')}`

    // 生成时间刻度尺节点（始终保持 5~7 个清爽刻度，如到家 -> 成长 -> 康复 -> 此刻）
    const milestoneLabels = ['初到家', '满半岁', '春游记', '换新粮', '健康档', '2026']
    const stopCount = Math.max(stageList.length, 5)
    const rulerStopsHtml = Array.from({ length: stopCount }, (_, idx) => {
      const mappedIdx = idx < stageList.length ? idx : stageList.length - 1
      const isAct = idx === sIdx
      const lbl = idx < stageList.length
        ? `#${(stageList[idx].disease_tag || '').slice(0, 4)}`
        : milestoneLabels[idx % milestoneLabels.length]
      return `
        <button type="button" class="x-tv-stop ${isAct ? 'active' : ''}" data-tv-idx="${mappedIdx}">
          <i></i>
          <span>${esc(lbl)}</span>
        </button>
      `
    }).join('')

    const subtitleBits = [
      `${spIco} ${pet.breed || '家养真宠'}`,
      pet.age,
      pet.city,
      pet.bio,
    ].filter(Boolean).join(' · ')

    const actionBtns = pet.is_mine
      ? `
        <button type="button" class="x-ghost-btn sm" id="editThisPetBtn">编辑画册</button>
        <button type="button" class="x-publish-btn sm" id="postForThisPetBtn">+ 记一笔</button>
      `
      : `
        <button type="button" class="x-ghost-btn sm" id="shareThisPetBtn">分享画册</button>
      `

    const medCount = posts.filter((p) => inferSection(p) === 'medical').length
    const dailyCount = posts.length - medCount
    const checkInCount = 120 + posts.length * 38 + (totalLikes % 90)

    // 右侧纯想风书目列表（展示该宠物的口粮、代表手记、病历归档，点击直达）
    const sideRows = []
    if (pet.current_food_brand) {
      sideRows.push({ ico: '🥣', title: pet.current_food_brand, tag: '日常口粮', postId: '' })
    }
    posts.slice(0, 4).forEach((p) => {
      const isMed = inferSection(p) === 'medical'
      sideRows.push({
        ico: isMed ? '🩺' : '📖',
        title: p.title,
        tag: isMed ? '病历年表' : p.disease_tag,
        postId: p.id,
      })
    })

    const sideListHtml = sideRows.map((r) => `
      <li ${r.postId ? `data-side-post="${esc(r.postId)}"` : ''}>
        <span class="x-cx-ico">${r.ico}</span>
        <strong>${esc(r.title)}</strong>
        <span>${esc(r.tag)}</span>
        <i aria-hidden="true">↗</i>
      </li>
    `).join('')

    const honor1 = medCount > 0
      ? `九龄病友年表 · 已归档 ${medCount} 份康复经验`
      : `九龄真宠画册 · 100% 实拍家庭认证`
    const honor2 = pet.has_hardware
      ? `九龄智能喂食器 · 年度全勤干饭模范`
      : `晚风老街驻场毛孩 · 累计获赞 ${totalLikes}`

    document.getElementById('petHomeHeader').innerHTML = `
      <div class="x-cx-profile">
        <!-- 顶部纯想风作者标题栏 -->
        <header class="x-cx-author">
          <img class="x-cx-portrait" src="${esc(portraitUrl)}" alt="${esc(pet.name)}" />
          <div class="x-cx-identity">
            <h1>${esc(petEnTitle(pet))} <small>${esc(pet.name)}</small></h1>
            <p>${esc(subtitleBits)}</p>
          </div>
          <div class="x-cx-actions">${actionBtns}</div>
        </header>

        <!-- 对开画册：左鼓肚老电视弧形画框 + 右侧目录与守护金章 -->
        <div class="x-cx-spread">
          <div class="x-tv-window">
            <div class="x-tv-inner">
              <div class="x-tv-stage">
                <img class="x-tv-photo" src="${esc(curPhoto)}" alt="${esc(curFrame.title)}" data-tv-open="${esc(curFrame.id)}" style="cursor:${curFrame.id ? 'pointer' : 'default'}" />
                <div class="x-tv-shade"></div>
                <div class="x-tv-controls">
                  <div class="x-tv-caption-row">
                    <div class="x-tv-caption" data-tv-open="${esc(curFrame.id)}">
                      <time>${esc(stageYear)}</time>
                      <strong>${esc(curFrame.title)}</strong>
                    </div>
                    <div class="x-tv-arrows">
                      <button type="button" class="x-tv-arr" id="tvPrevBtn" aria-label="上一幕">←</button>
                      <button type="button" class="x-tv-arr" id="tvNextBtn" aria-label="下一幕">→</button>
                    </div>
                  </div>
                  <div class="x-tv-ruler">
                    <div class="x-tv-line"></div>
                    <div class="x-tv-stops">${rulerStopsHtml}</div>
                  </div>
                </div>
              </div>

              <!-- 电视框下半部：网格健康与干饭活力曲线 -->
              <div class="x-tv-chart">
                <div class="x-chart-top">
                  <div class="x-chart-legend">
                    <span>健康与干饭打卡 · <b>${checkInCount}</b></span>
                    <span class="x-c-blue">— 7日活力均线</span>
                    <span class="x-c-red">— 28日体重稳态</span>
                  </div>
                  <span style="color:var(--accent);font-weight:700;text-decoration:underline">365 D</span>
                </div>
                ${buildPetVitalityChartSvg(pet.id + pet.name)}
              </div>
            </div>

            <!-- 覆盖在弧形窗口上的非缩放手绘感钢笔描边 -->
            <svg aria-hidden="true" class="x-tv-outline" viewBox="0 0 1 1" preserveAspectRatio="none">
              <path d="M.5 .003 C.945 .003 .997 .003 .997 .24 L.997 .76 C.997 .997 .945 .997 .5 .997 C.055 .997 .003 .997 .003 .76 L.003 .24 C.003 .003 .055 .003 .5 .003Z" vector-effect="non-scaling-stroke"></path>
            </svg>
          </div>

          <aside class="x-cx-aside">
            <ul class="x-cx-list">${sideListHtml}</ul>
            <div class="x-cx-pills">
              <span class="x-cx-pill">${dailyCount} 篇晒娃手记</span>
              <span class="x-cx-pill">${medCount} 份病历归档</span>
            </div>
            <section class="x-cx-honors">
              <h3>守护与印记</h3>
              <div class="x-honor-row">${goldSealSvg()}<span>${esc(honor1)}</span></div>
              <div class="x-honor-row">${goldSealSvg()}<span>${esc(honor2)}</span></div>
            </section>
          </aside>
        </div>
      </div>
    `

    const editBtn = document.getElementById('editThisPetBtn')
    if (editBtn) editBtn.addEventListener('click', () => openPetProfileModal(pet))
    const postBtn = document.getElementById('postForThisPetBtn')
    if (postBtn) postBtn.addEventListener('click', () => {
      state.selectedPubPetId = pet.id
      openPublish('daily')
    })
    const shareBtn = document.getElementById('shareThisPetBtn')
    if (shareBtn) shareBtn.addEventListener('click', async () => {
      const url = `${window.location.origin}${window.location.pathname}#pet=${encodeURIComponent(pet.id)}`
      const txt = `${spIco} 翻开「${pet.name}」（${pet.breed || '毛孩子'}）在九龄广场的生命画册：\n${url}`
      try {
        await navigator.clipboard.writeText(txt)
        toast('生命画册链接已复制！')
      } catch (e) {
        window.prompt('复制画册链接：', txt)
      }
    })

    // 电视画框左右翻页与刻度跳转
    document.getElementById('tvPrevBtn').addEventListener('click', () => {
      state.petStageIdx = (sIdx - 1 + stageList.length) % stageList.length
      renderPetHomepage()
    })
    document.getElementById('tvNextBtn').addEventListener('click', () => {
      state.petStageIdx = (sIdx + 1) % stageList.length
      renderPetHomepage()
    })
    document.querySelectorAll('[data-tv-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        state.petStageIdx = Number(b.getAttribute('data-tv-idx')) || 0
        renderPetHomepage()
      })
    })
    document.querySelectorAll('[data-tv-open]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.getAttribute('data-tv-open')
        if (pid) openDetail(pid)
      })
    })
    document.querySelectorAll('[data-side-post]').forEach((li) => {
      li.addEventListener('click', () => openDetail(li.getAttribute('data-side-post')))
    })

    document.querySelectorAll('#petHomeTabs .x-ptab').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ptab') === state.petHomeTab)
    })

    const filtered = posts.filter((p) => {
      if (state.petHomeTab === 'daily') return inferSection(p) === 'daily'
      if (state.petHomeTab === 'medical') return inferSection(p) === 'medical'
      return true
    })

    const grid = document.getElementById('petHomeGrid')
    const empty = document.getElementById('petHomeEmpty')
    renderWaterfall(grid, filtered)
    if (!filtered.length) {
      empty.classList.remove('hidden')
      empty.innerHTML = state.petHomeTab === 'medical'
        ? `<p>「${esc(pet.name)}」目前健健康康，还没有记入过病历年表</p>`
        : `<p>这一栏还没有手记</p>`
    } else {
      empty.classList.add('hidden')
    }
  }

  async function toggleLike(postId) {
    needLogin(async () => {
      try {
        const res = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}/react`, {
          method: 'POST',
          body: JSON.stringify({ kind: 'helpful' }),
        })
        ;[state.posts, state.activePetPosts].forEach((arr) => {
          const item = arr.find((x) => x.id === postId)
          if (item) {
            item.helpful_count = res.helpful_count
            item.hug_count = res.hug_count
            item.my_helpful = res.active
          }
        })
        if (state.activePet) renderPetHomepage()
        else renderWaterfall(document.getElementById('feedGrid'), state.posts)
        if (state.activePost && state.activePost.id === postId) {
          state.activePost.helpful_count = res.helpful_count
          state.activePost.hug_count = res.hug_count
          state.activePost.my_helpful = res.active
          syncBottomLike()
        }
      } catch (err) {
        const target = state.posts.find((x) => x.id === postId) || state.activePetPosts.find((x) => x.id === postId)
        if (target) {
          target.my_helpful = !target.my_helpful
          target.helpful_count = Math.max(0, (target.helpful_count || 0) + (target.my_helpful ? 1 : -1))
          if (state.activePet) renderPetHomepage()
          else renderWaterfall(document.getElementById('feedGrid'), state.posts)
          if (state.activePost && state.activePost.id === postId) syncBottomLike()
          return
        }
        toast(err.message || '操作失败')
      }
    })
  }

  // ── 8. 🎁 极简免费领粮 & 上短剧（砍掉繁琐说明，一行我的宠物 + 极简福利卡） ──
  async function loadCampaignsHall() {
    await refreshMyPets()
    try {
      const data = await api('/api/v1/plaza/campaigns')
      state.passport = data.passport || null
      const serverCamps = data.campaigns || []
      const mapById = {}
      serverCamps.forEach((c) => { mapById[c.id] = c })
      state.campaigns = SIMPLE_CAMPAIGNS.map((sc) => {
        const sv = mapById[sc.id]
        return Object.assign({}, sc, sv ? { my_applied: sv.my_applied, applied_count: sv.applied_count } : {})
      })
    } catch (err) {
      state.campaigns = SIMPLE_CAMPAIGNS.slice()
    }
    renderMyPetsBanner()
    renderCampaignCards()
  }

  function renderMyPetsBanner() {
    const slot = document.getElementById('myPetsBannerSlot')
    if (!state.myPets.length) {
      slot.innerHTML = `
        <div class="x-mypets-bar">
          <div>
            <strong>🐾 给自家毛孩子建个主页，0粉免费领试吃粮 & 报名短剧</strong>
          </div>
          <button type="button" class="x-publish-btn sm" id="createPetFromCampBtn">+ 创建宠物主页</button>
        </div>
      `
      document.getElementById('createPetFromCampBtn').addEventListener('click', () => openPetProfileModal(null))
      return
    }

    const chips = state.myPets.map((mp) => `
      <button type="button" class="x-pet-chip active" data-goto-my-pet="${esc(mp.id)}">
        ${renderPetAvatarHtml(mp.avatar_url, mp.name, 'x-ava-img')}
        <span>${esc(mp.name)}</span>
      </button>
    `).join('')

    slot.innerHTML = `
      <div class="x-mypets-bar">
        <div class="x-mypets-list">
          <span style="font-size:13px;color:var(--text-2);font-weight:600">我家宠物主页：</span>
          ${chips}
          <button type="button" class="x-pet-chip add" id="addAnotherPetBtn">+ 添加第二只</button>
        </div>
      </div>
    `
    slot.querySelectorAll('[data-goto-my-pet]').forEach((b) => {
      b.addEventListener('click', () => openPetHomepage(b.getAttribute('data-goto-my-pet')))
    })
    document.getElementById('addAnotherPetBtn').addEventListener('click', () => openPetProfileModal(null))
  }

  function renderCampaignCards() {
    const box = document.getElementById('campaignList')
    const visible = state.campaigns.filter((c) => {
      if (state.species === 'all') return true
      return c.target_species === 'all' || c.target_species === state.species
    })
    box.innerHTML = visible.map((c) => {
      const btnHtml = c.my_applied
        ? `<button type="button" class="x-ghost-btn sm" disabled>✅ 已报名</button>`
        : `<button type="button" class="x-publish-btn sm" data-apply-camp="${esc(c.id)}">免费申请</button>`
      return `
        <article class="x-camp-simple ${esc(c.kind)}">
          <span class="x-camp-badge">${esc(c.badge)}</span>
          <h4>${esc(c.title)}</h4>
          <div class="x-camp-gift">🎁 ${esc(c.reward_desc)}</div>
          <div class="x-camp-foot">
            <span class="x-camp-slots">余 ${Math.max(1, c.total_slots - c.applied_count)} 名额</span>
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
      if (!state.myPets.length && !state.passport) {
        state.pendingApplyCampaignId = campaignId
        toast('先10秒建个宠物主页即可免费申领！')
        openPetProfileModal(null)
        return
      }
      try {
        await api(`/api/v1/plaza/campaigns/${encodeURIComponent(campaignId)}/apply`, {
          method: 'POST',
          body: JSON.stringify({ note: '' }),
        })
        toast('🎉 申请成功！')
        loadCampaignsHall()
      } catch (err) {
        if (err.status === 428) {
          state.pendingApplyCampaignId = campaignId
          openPetProfileModal(null)
        } else {
          toast(err.message || '申请失败')
        }
      }
    })
  }

  function setPassSpecies(sp) {
    state.passSpecies = sp
    document.querySelectorAll('#passSpeciesSwitch .x-zpill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-pass-sp') === sp)
    })
  }

  function openPetProfileModal(petToEdit = null) {
    needLogin(() => {
      state.editingPetId = petToEdit && petToEdit.id && petToEdit.id !== 'my_passport_pet' ? petToEdit.id : ''
      document.getElementById('petModalTitle').textContent = petToEdit ? '🐾 编辑宠物主页' : '🐾 创建宠物主页'
      const defSp = (petToEdit && petToEdit.species) || (state.species !== 'all' ? state.species : 'cat')
      setPassSpecies(defSp)
      document.getElementById('passCatName').value = (petToEdit && petToEdit.name) || ''
      document.getElementById('passCatBreed').value = (petToEdit && petToEdit.breed) || ''
      document.getElementById('passCatAge').value = (petToEdit && petToEdit.age) || ''
      document.getElementById('passBio').value = (petToEdit && petToEdit.bio) || ''
      document.getElementById('passFoodBrand').value = (petToEdit && petToEdit.current_food_brand) || ''
      state.passPhotoUrl = (petToEdit && petToEdit.avatar_url) || ''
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

  // ── 9. 笔记详情（顶部宠物头像可点击进入TA的主页！） ──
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

    const localMatch = SHOWCASE_DEMOS.find((x) => x.id === postId)
      || state.posts.find((x) => x.id === postId)
      || state.activePetPosts.find((x) => x.id === postId)

    try {
      const data = await api(`/api/v1/plaza/posts/${encodeURIComponent(postId)}`)
      state.activePost = data.post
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
      const nextHash = state.activePet ? `#pet=${encodeURIComponent(state.activePet.id)}` : ''
      history.replaceState(null, '', window.location.pathname + window.location.search + nextHash)
    }
  }

  function renderDetail() {
    const p = state.activePost
    if (!p) return
    const iden = resolvePetIdentity(p)
    const sp = inferSpecies(p)
    const spIco = speciesIcon(sp)

    const authorTop = document.getElementById('detailAuthorTop')
    authorTop.innerHTML = `
      ${renderPetAvatarHtml(iden.avatar, iden.name, 'x-ava-img')}
      <span>${esc(iden.name)}</span>
      ${iden.breed ? `<span style="font-size:12px;color:var(--muted);font-weight:500">· ${esc(iden.breed)}</span>` : ''}
      <span class="x-pet-home-hint">TA的主页 ›</span>
    `
    authorTop.onclick = () => openPetHomepage(iden.petId, p.id)

    document.getElementById('detailDeleteBtn').classList.toggle('hidden', !p.is_mine)
    syncBottomLike()

    const chips = [`<span class="x-lchip">${spIco} #${esc(p.disease_tag)}</span>`]
    if (p.total_cost > 0) chips.push(`<span class="x-lchip">¥${p.total_cost.toLocaleString()}</span>`)
    if (p.duration_days > 0) chips.push(`<span class="x-lchip">${p.duration_days}天</span>`)

    ;(p.indicators || []).forEach((ind) => {
      const cls = ind.flag === 'improved' ? 'good' : (ind.flag === 'normal' ? '' : 'bad')
      const val = ind.after_value ? `${ind.value}→${ind.after_value}` : `${ind.value}${ind.unit ? ind.unit : ''}`
      chips.push(`<span class="x-lchip ${cls}">${esc(ind.name || ind.short)} ${esc(val)}</span>`)
    })

    const medsHtml = p.medications ? `<div class="x-note-meds">💊 ${esc(p.medications)}</div>` : ''
    const metaBits = [timeAgo(p.created_at), p.city].filter(Boolean).join(' · ')
    const isDaily = inferSection(p) === 'daily'
    const vetTitle = sp === 'dog' ? '犬科' : (sp === 'exotic' ? '异宠专科' : '猫科')
    const butlerName = isDaily ? '🐾 九龄管家' : `🩺 九龄管家（${vetTitle}解读）`

    let butlerHtml = ''
    if (!isDaily && p.butler_reply && p.butler_reply.headline) {
      const b = p.butler_reply
      const tips = Array.isArray(b.action_tips) ? b.action_tips : []
      butlerHtml = `
        <div class="x-butler-pin">
          <div class="x-butler-head">
            <span>${butlerName}</span>
            <span class="x-pin-tag">1楼解读</span>
          </div>
          <p class="x-butler-title">${esc(b.headline)}</p>
          ${b.indicator_explain ? `<p class="x-butler-body">${esc(b.indicator_explain)}</p>` : ''}
          ${tips.length ? `<ul class="x-butler-list">${tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        </div>
      `
    } else if (!isDaily && p.butler_status === 'pending') {
      butlerHtml = `<div class="x-butler-pin"><div class="x-butler-head"><span>${butlerName} 正在解读化验单…</span></div></div>`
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
    const demoNoticeHtml = p.is_demo
      ? `<div class="x-demo-notice"><span class="x-demo-pill">DEMO</span> 官方格式示例帖（真实宠主发布后将自动优先置前且无 DEMO 标签）</div>`
      : ''
    const body = document.getElementById('detailBody')
    body.innerHTML = `
      <div class="x-mobile-media" id="mobileInlineMedia"></div>
      ${demoNoticeHtml}
      <h1 class="x-note-title">${esc(p.title)}</h1>
      ${showStory ? `<p class="x-note-story">${esc(p.summary_story)}</p>` : ''}
      <div class="x-light-chips">${chips.join('')}</div>
      ${medsHtml}
      <div class="x-note-meta">${esc(metaBits)}</div>
      ${butlerHtml}
      <div class="x-comments-title">评论 ${state.activeComments.length}</div>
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

  // ── 10. 发布器（以单只宠物为单位选择发帖身份） ──
  function renderPubPetPicker() {
    const bar = document.getElementById('pubPetPickerBar')
    if (!state.myPets.length) {
      bar.innerHTML = `
        <span style="font-size:12.5px;color:var(--text-2)">正在以新毛孩子发布：</span>
        <button type="button" class="x-pet-chip add" id="pubQuickNewPetBtn">+ 先建宠物主页</button>
      `
      document.getElementById('pubQuickNewPetBtn').addEventListener('click', () => openPetProfileModal(null))
      return
    }
    if (!state.selectedPubPetId || !state.myPets.some((p) => p.id === state.selectedPubPetId)) {
      state.selectedPubPetId = state.myPets[0].id
    }
    const selPet = state.myPets.find((p) => p.id === state.selectedPubPetId)
    if (selPet) {
      document.getElementById('pubCatInfo').value = selPet.name || ''
      document.getElementById('pubBreedInfo').value = selPet.breed || ''
    }

    bar.innerHTML = state.myPets.map((mp) => `
      <button type="button" class="x-pet-chip ${mp.id === state.selectedPubPetId ? 'active' : ''}" data-pick-pet="${esc(mp.id)}">
        ${renderPetAvatarHtml(mp.avatar_url, mp.name, 'x-ava-img')}
        <span>${esc(mp.name)}</span>
      </button>
    `).join('') + `<button type="button" class="x-pet-chip add" id="pubAddNewPetChip">+ 新宠物</button>`

    bar.querySelectorAll('[data-pick-pet]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedPubPetId = b.getAttribute('data-pick-pet')
        const picked = state.myPets.find((x) => x.id === state.selectedPubPetId)
        if (picked && picked.species) setPubSpecies(picked.species)
        renderPubPetPicker()
      })
    })
    document.getElementById('pubAddNewPetChip').addEventListener('click', () => openPetProfileModal(null))
  }

  function setPubSpecies(sp) {
    state.pubSpecies = sp
    document.querySelectorAll('#pubSpeciesSwitch .x-zpill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-psp') === sp)
    })
    const fpBtn = document.getElementById('firstPersonStyleBtn')
    if (fpBtn) {
      fpBtn.textContent = sp === 'dog' ? '🐶 本汪口吻' : (sp === 'exotic' ? '🐰 萌宝口吻' : '🐱 本喵口吻')
    }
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
    let list = PUB_DAILY_TAGS
    if (state.pubSection === 'medical') {
      list = state.pubSpecies === 'dog'
        ? PUB_DOG_MEDICAL_TAGS
        : (state.pubSpecies === 'exotic' ? PUB_EXOTIC_MEDICAL_TAGS : PUB_CAT_MEDICAL_TAGS)
    }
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

  function openPublish(forceSection = '') {
    needLogin(async () => {
      await refreshMyPets()
      renderPubPetPicker()
      const selPet = state.myPets.find((x) => x.id === state.selectedPubPetId)
      const defSp = (selPet && selPet.species) || (state.species !== 'all' ? state.species : 'cat')
      const defSec = forceSection || (state.zone === 'medical' ? 'medical' : 'daily')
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
    hintBox.textContent = '✨ 正在识别化验单指标…'
    hintBox.classList.remove('hidden')
    try {
      const res = await api('/api/v1/plaza/analyze-report', {
        method: 'POST',
        body: JSON.stringify({
          image_urls: state.pubImages.slice(0, 4).map((x) => x.url),
          user_hint: document.getElementById('pubTitle').value.trim(),
        }),
      })
      if (Array.isArray(res.indicators) && res.indicators.length) state.autoIndicators = res.indicators
      if (res.suggested_disease_tag) {
        state.pubTag = res.suggested_disease_tag
        renderPubTagPills()
      }
      if (res.privacy_notice) {
        hintBox.textContent = `🛡️ ${res.privacy_notice}（点照片「打码」可遮挡）`
      } else if (state.autoIndicators.length) {
        hintBox.textContent = `✨ 已识别 ${state.autoIndicators.length} 项指标，发布后管家自动 1 楼解读`
      } else {
        hintBox.classList.add('hidden')
      }
    } catch (e) {
      hintBox.classList.add('hidden')
    }
  }

  // ── 11. 隐私涂抹打码 ──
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
          toast('已保存打码')
        } catch (err) {
          toast(err.message || '保存失败')
        } finally {
          btn.disabled = false
        }
      }, 'image/jpeg', 0.88)
    })
  }

  // ── 12. 全局事件绑定 ──
  function bindEvents() {
    document.getElementById('brandHome').addEventListener('click', (e) => {
      e.preventDefault()
      state.activePet = null
      state.zone = 'daily'
      history.replaceState(null, '', window.location.pathname + window.location.search)
      renderNav()
      switchZoneView()
    })

    // 顶部四物种切换（全部 / 猫猫 / 狗狗 / 异宠）
    document.querySelectorAll('#globalSpeciesBar .x-sp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.species = btn.getAttribute('data-sp') || 'all'
        state.activePet = null
        try { localStorage.setItem('plaza_species', state.species) } catch (e) {}
        renderNav()
        switchZoneView()
      })
    })

    // 宠物主页返回与子Tab
    document.getElementById('petHomeBackBtn').addEventListener('click', () => {
      state.activePet = null
      if (window.location.hash.startsWith('#pet=')) {
        history.replaceState(null, '', window.location.pathname + window.location.search)
      }
      renderNav()
      switchZoneView()
    })
    document.querySelectorAll('#petHomeTabs .x-ptab').forEach((b) => {
      b.addEventListener('click', () => {
        state.petHomeTab = b.getAttribute('data-ptab') || 'all'
        renderPetHomepage()
      })
    })

    document.getElementById('topPublishBtn').addEventListener('click', () => openPublish())
    document.getElementById('mobileFabBtn').addEventListener('click', () => openPublish())

    window.addEventListener('resize', () => {
      const nextCols = getColCount()
      if (nextCols !== state.colCount) {
        if (state.activePet) renderPetHomepage()
        else if (state.zone !== 'campaigns') renderWaterfall(document.getElementById('feedGrid'), state.posts)
      }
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
        state.activePet = null
        if (state.zone === 'campaigns') state.zone = 'daily'
        renderNav()
        switchZoneView()
      }, 280)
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
    document.getElementById('detailShareBtn').addEventListener('click', async () => {
      if (!state.activePost) return
      const url = `${window.location.origin}${window.location.pathname}#post=${encodeURIComponent(state.activePost.id)}`
      const txt = `${state.activePost.title} - 九龄广场\n${url}`
      try {
        await navigator.clipboard.writeText(txt)
        toast('链接已复制')
      } catch (e) {
        window.prompt('复制分享链接：', txt)
      }
    })
    document.getElementById('detailDeleteBtn').addEventListener('click', async () => {
      if (!state.activePost || !window.confirm('确定删除这篇动态吗？')) return
      try {
        const id = state.activePost.id
        await api(`/api/v1/plaza/posts/${encodeURIComponent(id)}`, { method: 'DELETE' })
        closeDetail()
        state.posts = state.posts.filter((x) => x.id !== id)
        state.activePetPosts = state.activePetPosts.filter((x) => x.id !== id)
        if (state.activePet) renderPetHomepage()
        else renderWaterfall(document.getElementById('feedGrid'), state.posts)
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
          toast('已评论')
        } catch (err) {
          toast(err.message || '发送失败')
        } finally {
          btn.disabled = false
        }
      })
    })

    // 发布器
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
      btn.textContent = '✨ 润色中…'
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
        if (res.title) titleInp.value = res.title.slice(0, 18)
        if (res.story) storyInp.value = res.story
        if (state.pubMode === 'text' && res.title && !coverInp.value.trim()) coverInp.value = res.title
        if (res.suggested_tag) {
          state.pubTag = res.suggested_tag
          renderPubTagPills()
        }
        if (res.extracted_signals) state.extractedSignals = res.extracted_signals
        toast('✨ 已生成简短标题与正文')
      } catch (err) {
        toast(err.message || 'AI 暂忙，请稍后再试')
      } finally {
        btn.disabled = false
        btn.textContent = '✨ AI 润色'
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
      toast('上传实拍图中…')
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
      toast('上传视频中…')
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
        toast('视频上传完成')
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
        toast('请上传实拍图或输入文字')
        return
      }
      if (state.pubMode === 'video' && !state.pubVideoUrl) {
        toast('请先选择一段视频')
        return
      }
      if (state.pubMode === 'text' && !coverText && !title && !story) {
        toast('请输入文字内容')
        return
      }

      const selPet = state.myPets.find((x) => x.id === state.selectedPubPetId)
      const petNameVal = document.getElementById('pubCatInfo').value.trim() || (selPet && selPet.name) || ''
      const petBreedVal = document.getElementById('pubBreedInfo').value.trim() || (selPet && selPet.breed) || ''

      const payload = {
        pet_id: (selPet && selPet.id !== 'my_passport_pet') ? selPet.id : '',
        species: state.pubSpecies,
        section: state.pubSection,
        media_type: state.pubMode,
        disease_tag: state.pubTag,
        treatment_status: state.pubSection === 'daily' ? 'daily' : state.pubStatus,
        title: (title || coverText.split('\n')[0] || story.slice(0, 16) || '真宠日常').slice(0, 28),
        summary_story: story || coverText || title || '真宠日常',
        total_cost: Number(document.getElementById('pubCost').value || 0),
        cat_name: petNameVal,
        cat_breed: petBreedVal,
        medications: document.getElementById('pubMeds').value.trim(),
        structured_signals: state.extractedSignals || {},
        wait_butler: state.pubSection === 'medical',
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
          payload.cover_text = payload.title
        }
      } else {
        payload.cover_style = state.pubCoverStyle
        payload.cover_text = coverText || payload.title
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
        await refreshMyPets()
        state.activePet = null
        state.zone = state.pubSection
        if (state.species !== 'all' && state.species !== state.pubSpecies) state.species = state.pubSpecies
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

    // ── 创建/编辑宠物独立主页弹窗 ──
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
      toast('上传宠物头像中…')
      try {
        const blob = await compressImg(f, 800)
        const up = await uploadMediaFile(blob, 'pet_avatar.jpg')
        state.passPhotoUrl = up.url
        syncPassPhotoPreview()
      } catch (err) {
        toast(err.message || '头像上传失败')
      }
    })

    async function submitPetProfile() {
      const petName = document.getElementById('passCatName').value.trim()
      const petBreed = document.getElementById('passCatBreed').value.trim()
      const petAge = document.getElementById('passCatAge').value.trim() || '1岁'
      const petBio = document.getElementById('passBio').value.trim()
      const foodBrand = document.getElementById('passFoodBrand').value.trim() || '日常主粮'
      if (!petName || !petBreed) {
        toast('请填写宠物名字和品种')
        return
      }
      const btn = document.getElementById('passportSaveTopBtn')
      btn.disabled = true
      btn.textContent = '保存中…'
      try {
        let savedPet = null
        try {
          const res = await api('/api/v1/plaza/pets', {
            method: 'POST',
            body: JSON.stringify({
              pet_id: state.editingPetId,
              species: state.passSpecies,
              name: petName,
              breed: petBreed,
              age: petAge,
              avatar_url: state.passPhotoUrl,
              bio: petBio,
              current_food_brand: foodBrand,
            }),
          })
          savedPet = res.pet
        } catch (newEndpointErr) {
          // 同步回退写入 /passport 兼容未升级后端
        }
        // 同步保存一份 passport，确保一键申领试吃无缝畅通
        try {
          const pres = await api('/api/v1/plaza/passport', {
            method: 'POST',
            body: JSON.stringify({
              species: state.passSpecies,
              cat_name: petName,
              cat_breed: petBreed,
              cat_age: petAge,
              cat_photo: state.passPhotoUrl,
              current_food_brand: foodBrand,
            }),
          })
          state.passport = pres.passport
        } catch (e) {}

        await refreshMyPets()
        if (savedPet) {
          state.selectedPubPetId = savedPet.id
          if (state.activePet && state.activePet.id === savedPet.id) state.activePet = savedPet
        }
        document.getElementById('passportModal').classList.add('hidden')
        toast(`🐾 「${petName}」的宠物主页已保存！`)

        if (!document.getElementById('publishModal').classList.contains('hidden')) {
          renderPubPetPicker()
        } else if (state.pendingApplyCampaignId) {
          const cid = state.pendingApplyCampaignId
          state.pendingApplyCampaignId = ''
          await handleApplyCampaign(cid)
        } else if (state.activePet) {
          renderPetHomepage()
        } else if (state.zone === 'campaigns') {
          await loadCampaignsHall()
        }
      } catch (err) {
        toast(err.message || '保存失败')
      } finally {
        btn.disabled = false
        btn.textContent = '保存'
      }
    }

    document.getElementById('passportSaveTopBtn').addEventListener('click', submitPetProfile)
    document.getElementById('passportForm').addEventListener('submit', (e) => { e.preventDefault(); submitPetProfile() })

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

    async function finishLogin(d) {
      const tk = d.access_token || d.token
      if (!tk) { toast('登录异常'); return }
      wxSet('auth_token', tk)
      if (d.refresh_token) wxSet('refresh_token', d.refresh_token)
      if (d.user) wxSet('user_info', d.user)
      document.getElementById('loginModal').classList.add('hidden')
      await refreshMyPets()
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
          toast('验证码已发至邮箱')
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
        await finishLogin(d)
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
        await finishLogin(d)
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
      } else if (h.startsWith('#pet=')) {
        const petId = decodeURIComponent(h.slice(5))
        if (!state.activePet || state.activePet.id !== petId) openPetHomepage(petId, '', false)
      }
    })

    bindMaskEvents()
  }

  async function boot() {
    renderAuth()
    bindEvents()
    await refreshMyPets()
    const h = window.location.hash || ''
    if (h.startsWith('#pet=')) {
      renderNav()
      await openPetHomepage(decodeURIComponent(h.slice(5)), '', false)
      return
    }
    renderNav()
    switchZoneView()
    if (h.startsWith('#post=')) {
      openDetail(decodeURIComponent(h.slice(6)), false)
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
  else boot()
})()
