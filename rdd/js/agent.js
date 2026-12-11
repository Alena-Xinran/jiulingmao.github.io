// Dual-Mode Persona & Real-time Sentiment/Demand Extraction Engine (Polka Edition)

window.RDDAgent = (function () {
  const config = {
    mode: "local",
    apiBase: "https://api.deepseek.com/v1",
    apiKey: "",
    apiModel: "deepseek-chat"
  };

  function detectSku(text, sessionId) {
    const skuMap = [
      { kw: ["耳机", "盲盒耳机", "有线"], name: "有线耳机盲盒" },
      { kw: ["hobo", "托特", "波点包", "单肩包", "内胆", "拉链"], name: "经典波点 Hobo/托特包" },
      { kw: ["手偶", "城市限定"], name: "城市限定腊肠手偶" },
      { kw: ["搪胶", "公仔", "娃娃", "掉漆", "蹭色", "鼻头"], name: "搪胶盲盒公仔" },
      { kw: ["卫衣", "波点卫衣"], name: "RDDDRIP 甜酷波点卫衣" },
      { kw: ["家居服", "睡衣", "洗水标", "扎脖子"], name: "星星波点家居服" },
      { kw: ["发夹", "骨头夹"], name: "奶油骨头发夹" },
      { kw: ["快闪", "排队", "装置"], name: "线下波点主题快闪店" },
      { kw: ["杯", "马克杯", "保温杯"], name: "波点陶瓷/保温杯" },
      { kw: ["相册", "手机壳", "拍立得"], name: "波点手机壳/相册（许愿款）" },
      { kw: ["盒", "包装", "礼袋", "压扁"], name: "波点礼盒外包装" }
    ];
    const lower = text.toLowerCase();
    for (const item of skuMap) {
      if (item.kw.some((k) => lower.includes(k))) return item.name;
    }
    if (sessionId === "toys") return "RDD TOYS 潮玩系列";
    if (sessionId === "apparel") return "RDDDRIP 甜酷服饰包袋";
    return "RDD 波点周边系列";
  }

  function classifyMessage(text) {
    const t = text.toLowerCase();
    if (/抢不到|断货|秒空|黄牛|补货|加印|返场|溢价|闲鱼|买不到/.test(t)) {
      return {
        categoryKey: "stock",
        categoryLabel: "断货求补货",
        isNegativeBuffered: /气|烦|黄牛|骂|讨厌|无语|抢不到/.test(t),
        isRestockVote: true,
        isQcAlert: false,
        shift: "焦躁没抢到 😤 → 被顺毛并锁票 🥰"
      };
    }
    if (/压扁|瑕疵|掉漆|蹭色|接触不良|坏了|破了|质量|品控/.test(t)) {
      return {
        categoryKey: "qc",
        categoryLabel: "包装与品控",
        isNegativeBuffered: true,
        isRestockVote: false,
        isQcAlert: true,
        shift: "心疼委屈 😢 → 极速换新兜底 🐾"
      };
    }
    if (/发货|预售|物流|快递慢|等了|催|拆单|排队|快闪/.test(t)) {
      return {
        categoryKey: "shipping",
        categoryLabel: "履约与快闪",
        isNegativeBuffered: true,
        isRestockVote: false,
        isQcAlert: false,
        shift: "等待焦虑 ⏳ → 情绪软化 🌱"
      };
    }
    if (/尺码|偏小|xl|版型|扎脖子|洗水标|内胆|拉链|许愿|建议/.test(t)) {
      return {
        categoryKey: "sizing",
        categoryLabel: "甜酷共创建议",
        isNegativeBuffered: false,
        isRestockVote: /许愿/.test(t),
        isQcAlert: /偏小|扎脖子/.test(t),
        shift: "认真提议 💡 → 采纳共创 ✨"
      };
    }
    if (/防伪|正品|真假|山寨|验真|吊牌/.test(t)) {
      return {
        categoryKey: "emotion",
        categoryLabel: "拆袋防伪核验",
        isNegativeBuffered: false,
        isRestockVote: false,
        isQcAlert: false,
        shift: "谨慎核实 🔍 → 仪式感验真 🏷️"
      };
    }
    return {
      categoryKey: "emotion",
      categoryLabel: "吸狗贴贴互动",
      isNegativeBuffered: /累|难过|委屈|不开心/.test(t),
      isRestockVote: false,
      isQcAlert: false,
      shift: "日常倾诉 💬 → 多巴胺治愈 💖"
    };
  }

  function buildLocalResponse(sessionId, userText, meta, sku) {
    const cat = meta.categoryKey;

    if (sessionId === "doe") {
      if (cat === "stock") {
        return {
          reply: `汪呜呜！！快摸摸 Doe 的小肚皮消消气！！🐾🎀 我最讨厌抢咱们波点宝贝的坏黄牛啦（气得叼起磨牙棒乱甩）！我已经拿梅花爪印把「${sku} 求加印 + 真粉白名单」拍在团队桌子上啦！先塞给你 +15 骨头积分，攒够直接去【拆袋验真 & 骨头屋】换优先购 Pass，咱们把黄牛统统挡在门外好不好嘛～`,
          voice: { duration: "5''", transcript: "“嗷呜！坏黄牛走开！Doe 给真爱粉留着小后门呢！”" },
          aiAction: `私域成功化解抢购怒火；「${sku}」求补货票数 +1，引导骨头积分白名单转化`
        };
      }
      if (cat === "qc") {
        return {
          reply: `呜……看到你的「${sku}」受了小委屈，Doe 心疼得粉色波点蝴蝶结都耷拉下来了 🥺 对不起嘛！我已经帮你开启「小狗绿通免排队换新」，仓库哥哥还会把外箱升级成加硬五层盒！再偷偷塞给你 +15 骨头积分贴贴心口，原谅笨笨小狗这一次好不好呀？`,
          aiAction: `高危公域差评已在私域温柔消化；触发「${sku}」包装/品控预警 +1`
        };
      }
      if (cat === "shipping") {
        return {
          reply: `嗷呜～让你等急啦，Doe 顶着小骨头乖乖罚站赔罪！🙇‍♀️🐾 最近想要「${sku}」的姐妹实在太多啦，质检姐姐正在一个个检查波点印花和立体小鼻头呢。我已经去挠仓库大门催单啦，等包裹到家一定要第一时间来跟我拆箱晒图哦！`,
          aiAction: `柔化发货/排队等待焦虑；记录「${sku}」履约时效优化信号`
        };
      }
      if (cat === "sizing") {
        return {
          reply: `哇塞！！这个建议太有品味了吧！！✨🎀 Doe 竖起长耳朵记下来啦——「${sku}：${userText.replace(/【.*?】/, "").slice(0, 22)}」！露思姐姐和设计组每周都会翻我的波点手账本，要是下一季做出来，你就是咱们 RDD 的野生共创设计师！奖励 +15 骨头积分！🦴`,
          aiAction: `捕获高价值粉丝共创灵感（「${sku}」），自动归档至下季企划池`
        };
      }
      return {
        reply: `蹭蹭你的手心～🐾🎀 进到咱们的波点秘密小窝，今天的一切烦恼都要自动清零！Doe 把最喜欢的草莓波点小毯子分你一半，随时来找我和弟弟点点贴贴充能呀！（尾巴摇成小风扇✨）`,
        voice: { duration: "3''", transcript: "“汪～今天也要多一点点甜酷、多一点点开心哦！”" },
        aiAction: `强化腊肠犬 IP 陪伴感，提升粉丝私域打开率与情感留存`
      };
    }

    if (sessionId === "dian") {
      if (cat === "stock") {
        return {
          reply: `（乖乖坐正，扶好蓝波点领巾认真记本本📝）收到啦，「${sku}」难抢的问题点点已经帮你在后台标红加急了。团队正在推进「骨头积分实名优先购」，不让真粉寒心。先为你加上 +15 积分，点点陪你一起蹲补货好消息 🐾。`,
          aiAction: `稳重承接断货反馈；「${sku}」补货优先级权重 +1`
        };
      }
      if (cat === "qc") {
        return {
          reply: `抱抱你……「${sku}」出现小状况让你扫兴了，点点心里也很愧疚 😔。我已经生成了专属品控追踪单（#RDD-${Math.floor(100 + Math.random() * 899)}），售后管家会优先为你免费换新补寄，绝不推诿。`,
          aiAction: `自动建单跟进品控异常，拦截潜在社媒吐槽贴并同步品控复盘`
        };
      }
      if (cat === "shipping") {
        return {
          reply: `（轻轻把毛茸茸脑袋靠在你膝盖上）等快递的日子确实最漫长啦……点点刚去瞄了一眼，「${sku}」正在按序打包发出中。我也把「现货与预售先行拆单」记进周报递给运营哥哥了，谢谢你愿意温柔告诉点点 🦴。`,
          aiAction: `安抚催单焦虑；归入「拆单发货与快闪预约分流」改进项`
        };
      }
      return {
        reply: `（安静趴在你脚边，眉毛上的两颗小圆点一动一动🐾）辛苦啦，深呼吸放松一下～不管外面多忙，这里永远是你的松弛感角落。给你 +15 骨头积分，点点一直陪着你呢。`,
        voice: { duration: "4''", transcript: "“唔汪……点点在呢，慢慢来，今天你已经超棒啦。”" },
        aiAction: `提供温暖树洞情绪价值，沉淀高忠诚度品牌私域资产`
      };
    }

    if (sessionId === "toys") {
      return {
        reply: `收到潮玩反馈啦 🧸✨！关于「${sku}」的声音已直达打样与品控组。若是拆盒小瑕疵，免排队极速补发；若是补货/新款许愿，已为你加上 +15 骨头积分，攒够就能去顶部【拆袋验真 & 骨头屋】锁定下批优先购名额！`,
        aiAction: `RDD TOYS 专线直连：归档「${sku}」诉求，省去公域客服排队摩擦`
      };
    }

    if (sessionId === "apparel") {
      return {
        reply: `超棒的穿搭与包袋建议 👚🎀！已将你对「${sku}」的尺码/口袋细节置顶至周五版师共创会。RDDDRIP 会继续把波点甜酷与日常实用做到极致，送上 +15 骨头积分！`,
        aiAction: `RDDDRIP 版房共创录入：记录「${sku}」版型尺码与功能细节建议`
      };
    }

    return {
      reply: `收到啦 🛍️！管家已将「${sku}」相关建议同步至旗舰运营看板。如果你手边有刚拆封的正品波点周边，点击上方【🏷️ 拆袋验真 & 骨头屋】输入吊牌暗码，还能撕封条解锁小狗秘密手账哦！`,
      card: meta.categoryLabel === "拆袋防伪核验" ? {
        title: "🏷️ 一键前往波点礼袋拆箱验真屋",
        desc: "核验吊牌唯一暗码，辨别山寨高仿，立得 +80 骨头积分与隐藏手账。",
        btnText: "立即撕封条验真 ✨",
        targetView: "loyalty"
      } : null,
      aiAction: `旗舰店综合服务诉求分流完成；同步刷新服务体验指标`
    };
  }

  async function callLiveApi(session, userText, meta, sku) {
    const systemPrompt = `你是赵露思主理品牌 ROSYDOEDIAN（简称 RDD，标志性甜酷波点与腊肠犬人宠共生品牌）私域小程序“rdd family”里的拟人化对话窗口：${session.personaTitle}。
人设背景：${session.personaDesc}。
请用甜酷温暖、极具画面感的语气温柔承接粉丝关于断货、黄牛、物流、品控、波点包/卫衣建议或日常情绪的倾诉，化解怨气，告知已记在小本本反馈给团队并奖励 +15 骨头积分。回复 80~130 字。`;

    const endpoint = config.apiBase.replace(/\/+$/, "") + "/chat/completions";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`
      },
      body: JSON.stringify({
        model: config.apiModel || "deepseek-chat",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userText }
        ],
        temperature: 0.82
      })
    });
    if (!res.ok) throw new Error("API HTTP " + res.status);
    const data = await res.json();
    const replyText = data.choices?.[0]?.message?.content?.trim();
    if (!replyText) throw new Error("Empty reply");
    return {
      reply: replyText,
      aiAction: `[大模型实时生成] 已安抚用户并将「${sku} · ${meta.categoryLabel}」同步至后台雷达`
    };
  }

  async function generateReply(session, userText) {
    const sku = detectSku(userText, session.id);
    const meta = classifyMessage(userText);

    if (config.mode === "api" && config.apiKey) {
      try {
        const apiRes = await callLiveApi(session, userText, meta, sku);
        return {
          ...apiRes,
          insight: { ...meta, sku, aiAction: apiRes.aiAction }
        };
      } catch (err) {
        console.warn("Live API fallback to local engine:", err);
      }
    }

    await new Promise((r) => setTimeout(r, 580));
    const localRes = buildLocalResponse(session.id, userText, meta, sku);
    return {
      reply: localRes.reply,
      voice: localRes.voice || null,
      card: localRes.card || null,
      insight: {
        ...meta,
        sku,
        aiAction: localRes.aiAction
      }
    };
  }

  return {
    config,
    generateReply
  };
})();
