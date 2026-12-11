// Main Interactive Controller for "rdd family · ROSYDOEDIAN" Polka-Dot Edition

(function () {
  const state = {
    theme: "pink",
    activeView: "chat",
    activeSessionId: "doe",
    searchQuery: "",
    points: 260,
    verifiedCount: 2,
    dashUnreadBadge: 4,
    isSending: false,
    sessions: window.RDD_SESSIONS,
    stories: window.RDD_INITIAL_STORIES,
    rewards: window.RDD_REWARDS,
    analytics: window.RDD_ANALYTICS
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const wrap = $("toastContainer");
    const el = document.createElement("div");
    el.className = "toast-item";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  // Delightful Floating Polka / Heart / Paw Particle Burst
  function spawnParticles(originEl, symbols = ["💗", "🐾", "🎀", "✨", "🦴"]) {
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 40, height: 40 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 7; i++) {
      const span = document.createElement("span");
      span.className = "floating-fx";
      span.textContent = symbols[i % symbols.length];
      const dx = Math.round((Math.random() - 0.5) * 110) + "px";
      const rot = Math.round((Math.random() - 0.5) * 50) + "deg";
      span.style.left = cx + (Math.random() - 0.5) * 24 + "px";
      span.style.top = cy + "px";
      span.style.setProperty("--dx", dx);
      span.style.setProperty("--rot", rot);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 1100);
    }
  }

  // Cheerful synthesized puppy chime
  function playCuteVoiceTone(isDian) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = isDian ? [392, 466.16, 523.25] : [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.055, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.18);
      });
    } catch (_) {}
  }

  function updatePointsDisplay() {
    $("userPointsVal").textContent = state.points;
    $("loyaltyPointsBig").textContent = state.points;
  }

  function updateUnreadBadges() {
    const total = state.sessions.reduce((sum, s) => sum + (s.unread || 0), 0);
    const badge = $("totalUnreadBadge");
    if (total > 0) {
      badge.style.display = "flex";
      badge.textContent = total;
    } else {
      badge.style.display = "none";
    }

    const dashBadge = $("dashNewCount");
    if (state.dashUnreadBadge > 0) {
      dashBadge.style.display = "inline-flex";
      dashBadge.textContent = state.dashUnreadBadge;
    } else {
      dashBadge.style.display = "none";
    }
  }

  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".view-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".rail-icon-btn[data-rail]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.rail === viewName);
    });

    $("viewChat").classList.toggle("active", viewName === "chat");
    $("viewLoyalty").classList.toggle("active", viewName === "loyalty");
    $("viewDashboard").classList.toggle("active", viewName === "dashboard");

    if (viewName === "loyalty") {
      renderLoyaltyView();
    } else if (viewName === "dashboard") {
      state.dashUnreadBadge = 0;
      updateUnreadBadges();
      renderDashboardView();
    }
  }

  // ==================== CHAT VIEW ====================
  function getActiveSession() {
    return state.sessions.find((s) => s.id === state.activeSessionId) || state.sessions[0];
  }

  function renderSessionList() {
    const container = $("sessionListContainer");
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = state.sessions.filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.personaDesc.toLowerCase().includes(q)
    );

    const pets = filtered.filter((s) => s.roleType === "pet");
    const officials = filtered.filter((s) => s.roleType !== "pet");

    const renderGroup = (title, list) => {
      if (!list.length) return "";
      return `
        <div class="session-group-label">${title}</div>
        ${list
          .map((s) => {
            const lastMsg = s.messages[s.messages.length - 1];
            const preview = lastMsg ? (lastMsg.sticker ? `[波点贴纸] ${lastMsg.sticker.label}` : lastMsg.text) : "";
            return `
            <div class="session-item ${s.pinned ? "pinned" : ""} ${s.id === state.activeSessionId ? "active" : ""}" data-session-id="${s.id}">
              <div class="avatar-box">
                <div class="avatar-svg-wrap">${window.RDD_AVATARS[s.id] || window.RDD_AVATARS.doe}</div>
                ${s.unread > 0 ? `<span class="unread-bubble">${s.unread}</span>` : ""}
              </div>
              <div class="session-meta">
                <div class="session-title-row">
                  <div class="session-name">
                    <span>${escapeHtml(s.name)}</span>
                    <span class="role-tag ${s.roleType}">${escapeHtml(s.roleTag)}</span>
                  </div>
                  <span class="session-time">${escapeHtml(s.time)}</span>
                </div>
                <div class="session-preview">${escapeHtml(preview)}</div>
              </div>
            </div>
          `;
          })
          .join("")}
      `;
    };

    container.innerHTML =
      renderGroup("🎀 灵魂小狗情绪树洞（高亲和 AI Agent）", pets) +
      renderGroup("🛍️ 品类专属售后与甜酷共创窗", officials);

    container.querySelectorAll(".session-item").forEach((item) => {
      item.addEventListener("click", () => {
        state.activeSessionId = item.dataset.sessionId;
        getActiveSession().unread = 0;
        const wl = $("wechatLayout");
        if (wl) wl.classList.add("mobile-chat-open");
        updateUnreadBadges();
        renderSessionList();
        renderActiveChat();
      });
    });
  }

  function renderActiveChat() {
    const session = getActiveSession();
    session.unread = 0;
    updateUnreadBadges();

    $("headerPetAvatar").innerHTML = window.RDD_AVATARS[session.id] || window.RDD_AVATARS.doe;
    $("activeChatTitle").textContent = session.name;
    $("activeChatStatus").textContent = session.statusMood;
    $("patPuppyBtn").innerHTML = session.roleType === "pet" ? "✋ 摸摸小狗头" : "✨ 点赞管家";

    const feed = $("chatMessagesContainer");
    feed.innerHTML = `
      <div class="chat-system-notice">
        🎀 ROSYDOEDIAN 私域温暖树洞 · 每句吐槽都被小狗温柔接住，并匿名化作改进灵感直达品牌核心团队
      </div>
      ${session.messages
        .map((m, idx) => {
          const isUser = m.sender === "user";
          const avatarSvg = isUser
            ? window.RDD_AVATARS.user
            : window.RDD_AVATARS[session.id] || window.RDD_AVATARS.doe;

          return `
          <div class="msg-row ${isUser ? "user" : "agent"}">
            <div class="msg-avatar">${avatarSvg}</div>
            <div class="msg-content-col">
              <div class="msg-sender-label">${escapeHtml(isUser ? "我（露思的小腊肠）" : m.name || session.name)}</div>
              ${
                m.sticker
                  ? `
                <div class="sticker-bubble-card">
                  <div class="sticker-emoji-art">${m.sticker.svg}</div>
                  <span class="sticker-caption">${escapeHtml(m.sticker.label)}</span>
                </div>
              `
                  : `<div class="msg-bubble">${escapeHtml(m.text)}</div>`
              }
              ${
                m.voice
                  ? `
                <div class="voice-bar-card" data-voice-idx="${idx}">
                  <span>🔊 小狗原声条</span>
                  <div class="voice-waves"><span></span><span></span><span></span></div>
                  <strong>${escapeHtml(m.voice.duration)}</strong>
                </div>
                <div class="voice-transcript">${escapeHtml(m.voice.transcript)}</div>
              `
                  : ""
              }
              ${
                m.card
                  ? `
                <div class="chat-action-card">
                  <h4>${escapeHtml(m.card.title)}</h4>
                  <p>${escapeHtml(m.card.desc)}</p>
                  <button class="chat-card-btn" data-card-target="${escapeHtml(m.card.targetView)}">${escapeHtml(m.card.btnText)}</button>
                </div>
              `
                  : ""
              }
              ${
                m.radarTag
                  ? `<div class="msg-radar-tag" title="点击跳转至后台需求雷达查看实时记录">📡 ${escapeHtml(m.radarTag)}</div>`
                  : ""
              }
            </div>
          </div>
        `;
        })
        .join("")}
    `;

    feed.querySelectorAll(".voice-bar-card").forEach((vCard) => {
      vCard.addEventListener("click", () => {
        vCard.classList.add("playing");
        playCuteVoiceTone(session.id === "dian");
        spawnParticles(vCard, ["🎵", "🐾", "💗", "✨"]);
        setTimeout(() => vCard.classList.remove("playing"), 1500);
      });
    });

    feed.querySelectorAll(".chat-card-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.cardTarget || "loyalty"));
    });
    feed.querySelectorAll(".msg-radar-tag").forEach((tag) => {
      tag.addEventListener("click", () => switchView("dashboard"));
    });

    feed.scrollTop = feed.scrollHeight;

    // Render quick scenario chips
    const chipsWrap = $("scenarioChipsContainer");
    chipsWrap.innerHTML =
      `<span class="scenario-label">💡 点选槽点/许愿：</span>` +
      session.quickChips
        .map((chip) => `<button class="scenario-chip">${escapeHtml(chip)}</button>`)
        .join("");

    chipsWrap.querySelectorAll(".scenario-chip").forEach((btn) => {
      btn.addEventListener("click", () => sendUserMessage(btn.textContent));
    });

    renderInspector(session);
  }

  function renderInspector(session) {
    $("personaProfileCard").innerHTML = `
      <div class="persona-top">
        <div style="width:46px;height:46px;border-radius:14px;border:1.5px solid var(--ink-dark);overflow:hidden;flex-shrink:0;background:#fff;">
          ${window.RDD_AVATARS[session.id] || window.RDD_AVATARS.doe}
        </div>
        <div>
          <div style="font-size:13.5px;font-weight:800;color:var(--ink-dark);">${escapeHtml(session.personaTitle)}</div>
          <div style="font-size:11px;color:var(--accent-primary);font-weight:800;margin-top:2px;">● 私域高容错情绪缓冲池</div>
        </div>
      </div>
      <div class="persona-bio">${escapeHtml(session.personaDesc)}</div>
    `;

    $("liveSyncFeed").innerHTML = state.analytics.tickets
      .slice(0, 4)
      .map(
        (t) => `
      <div class="sync-log-card">
        <div class="sync-log-header">
          <span class="cat-pill">${escapeHtml(t.category)}</span>
          <span class="sentiment-shift">${escapeHtml(t.shift)}</span>
        </div>
        <div class="sync-log-summary">${escapeHtml(t.aiAction)}</div>
        <div class="sync-log-meta">
          <span>📍 ${escapeHtml(t.windowName)}</span>
          <span>·</span>
          <span>🏷️ ${escapeHtml(t.sku)}</span>
          <span>·</span>
          <span>${escapeHtml(t.time)}</span>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderStickerPopover() {
    const grid = $("stickerGrid");
    grid.innerHTML = window.RDD_STICKERS.map(
      (stk) => `
      <button class="sticker-pick-btn" data-sticker-id="${stk.id}">
        <div style="width:52px;height:52px;">${stk.svg}</div>
        <span style="font-size:11px;font-weight:800;color:var(--ink-dark);white-space:nowrap;">${escapeHtml(stk.label)}</span>
      </button>
    `
    ).join("");

    grid.querySelectorAll(".sticker-pick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stk = window.RDD_STICKERS.find((s) => s.id === btn.dataset.stickerId);
        $("stickerPopover").classList.remove("open");
        if (stk) sendUserMessage(stk.promptText, stk);
      });
    });
  }

  async function sendUserMessage(rawText, stickerObj = null) {
    const text = (rawText !== undefined ? rawText : $("chatInputTextarea").value).trim();
    if (!text || state.isSending) return;

    const session = getActiveSession();
    if (!stickerObj) $("chatInputTextarea").value = "";
    state.isSending = true;

    session.messages.push({
      sender: "user",
      text,
      sticker: stickerObj
    });
    session.time = "刚刚";
    renderSessionList();
    renderActiveChat();

    const prevMood = session.statusMood;
    $("activeChatStatus").textContent =
      session.roleType === "pet" ? "🐾 正在疯狂摇尾巴组织语言..." : "✍️ 正在核实并同步至需求雷达...";

    const result = await window.RDDAgent.generateReply(session, text);
    state.isSending = false;
    $("activeChatStatus").textContent = prevMood;

    state.points += 15;
    updatePointsDisplay();

    const ins = result.insight;
    state.analytics.totalChats += 1;
    if (ins.isNegativeBuffered) {
      state.analytics.bufferedNegativeCount += 1;
      state.analytics.bufferRate = Math.min(97.2, Number((state.analytics.bufferRate + 0.2).toFixed(1)));
    }
    if (ins.isRestockVote) state.analytics.restockVotes += 1;
    if (ins.isQcAlert) state.analytics.qcAlerts += 1;

    const catObj = state.analytics.categories.find((c) => c.key === ins.categoryKey);
    if (catObj) catObj.count += 1;

    state.analytics.tickets.unshift({
      time: "刚刚",
      windowName: session.name,
      category: ins.categoryLabel,
      sku: ins.sku,
      rawSnippet: stickerObj ? `[波点贴纸] ${stickerObj.label}` : text,
      shift: ins.shift,
      aiAction: ins.aiAction,
      isNew: true
    });

    state.dashUnreadBadge += 1;
    updateUnreadBadges();

    session.messages.push({
      sender: "agent",
      name: session.name,
      text: result.reply,
      voice: result.voice,
      card: result.card,
      radarTag: `已脱敏入库：${ins.categoryLabel}（${ins.sku}） · 骨头积分 +15`
    });

    renderSessionList();
    renderActiveChat();
    spawnParticles($("headerPointsPill"), ["🦴", "✨", "💗"]);
    showToast(`🦴 互动成功！骨头积分 +15，声音已实时同步品牌雷达`);
  }

  // Pat Puppy Head Delight Interaction
  function handlePatPuppy(originEl) {
    const session = getActiveSession();
    const avatarEl = $("headerPetAvatar");
    avatarEl.classList.remove("wiggle");
    void avatarEl.offsetWidth;
    avatarEl.classList.add("wiggle");

    playCuteVoiceTone(session.id === "dian");
    spawnParticles(originEl || avatarEl, ["💗", "🐾", "🎀", "✨", "🦴"]);

    state.points += 5;
    updatePointsDisplay();

    const reactions = {
      doe: "嗷呜～被你摸得波点蝴蝶结都歪啦！好舒服呀，奖励你 +5 骨头积分！🐾🎀",
      dian: "（舒服得眯起眼睛，小尾巴轻轻拍地板）谢谢你的顺毛，点点能量满格啦 +5 🦴！",
      default: "收到你的贴贴鼓励啦！我们会把 RDD 每一份波点包裹做得更用心 +5 🦴✨"
    };
    showToast(reactions[session.id] || reactions.default);
  }

  // ==================== LOYALTY & UNBOXING VIEW ====================
  function renderLoyaltyView() {
    updatePointsDisplay();
    const unlockedCount = state.stories.filter((s) => s.unlocked).length;
    $("verifiedCountLabel").textContent = state.verifiedCount;
    $("unlockedStoryCountLabel").textContent = `${unlockedCount} / ${state.stories.length}`;

    const storyGrid = $("storyGridContainer");
    storyGrid.innerHTML = state.stories
      .map(
        (st) => `
      <div class="story-card ${st.unlocked ? "unlocked" : "locked"}">
        <div style="flex:1;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
            <span class="story-badge ${st.unlocked ? "unlocked" : "locked"}">${st.unlocked ? "🔓 已拆封点亮" : "🔒 待撕封条"}</span>
            <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">${escapeHtml(st.skuTag)}</span>
          </div>
          <div style="font-size:14px;font-weight:800;color:var(--ink-dark);margin-bottom:4px;">${escapeHtml(st.title)}</div>
          <div style="font-size:12px;color:var(--ink-body);line-height:1.52;">
            ${st.unlocked ? escapeHtml(st.content.slice(0, 54)) + "..." : `凭正品波点吊牌暗码（演示码：${st.code}）撕封解锁`}
          </div>
        </div>
        <button class="redeem-btn" data-story-id="${st.id}" style="background:${st.unlocked ? "var(--accent-primary)" : "#fff"};color:${st.unlocked ? "#fff" : "var(--ink-dark)"};">
          ${st.unlocked ? "翻阅手账 📖" : "填入暗码"}
        </button>
      </div>
    `
      )
      .join("");

    storyGrid.querySelectorAll("[data-story-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const story = state.stories.find((s) => s.id === btn.dataset.storyId);
        if (!story) return;
        if (story.unlocked) {
          openStoryModal(story);
        } else {
          $("antiFakeCodeInput").value = story.code;
          $("antiFakeCodeInput").focus();
          showToast(`已填入演示暗码 ${story.code}，点击「✨ 撕开封条验真」体验拆箱！`);
        }
      });
    });

    const rewardWrap = $("rewardListContainer");
    rewardWrap.innerHTML = state.rewards
      .map(
        (rw) => `
      <div class="reward-item">
        <div>
          <div style="font-size:13.5px;font-weight:800;color:var(--ink-dark);margin-bottom:4px;">${escapeHtml(rw.title)}</div>
          <div style="font-size:12px;color:var(--ink-body);margin-bottom:6px;">${escapeHtml(rw.desc)}</div>
          <div style="font-size:12px;font-weight:800;color:var(--accent-primary);">🦴 消耗 ${rw.cost} 骨头积分</div>
        </div>
        <button class="redeem-btn ${rw.redeemed ? "redeemed" : ""}" data-reward-id="${rw.id}">
          ${rw.redeemed ? "已锁白名单 ✓" : "立即兑换 ✨"}
        </button>
      </div>
    `
      )
      .join("");

    rewardWrap.querySelectorAll("[data-reward-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rw = state.rewards.find((r) => r.id === btn.dataset.rewardId);
        if (!rw || rw.redeemed) return;
        if (state.points < rw.cost) {
          showToast(`⚠️ 骨头积分还差 ${rw.cost - state.points} 分，去摸摸小狗或验真正品即可攒够！`);
          return;
        }
        state.points -= rw.cost;
        rw.redeemed = true;
        spawnParticles(btn, ["🎉", "🎀", "🦴", "✨", "💗"]);
        playCuteVoiceTone(false);
        renderLoyaltyView();
        showToast(`🎉 兑换成功！已锁定「${rw.title}」专属白名单资格！`);
      });
    });
  }

  function openStoryModal(story) {
    $("storyModalTitle").textContent = story.title;
    $("storyModalSubtitle").textContent = story.skuTag;
    $("storyModalBody").innerHTML = escapeHtml(story.content).replace(/\n/g, "<br/>");
    $("storyReaderModal").classList.add("open");
  }

  function handleVerifyAntiFakeCode() {
    const btn = $("verifyCodeSubmitBtn");
    const code = $("antiFakeCodeInput").value.trim().toUpperCase();
    if (!code) {
      showToast("请输入波点吊牌暗码，或点击下方一键体验拆箱码～");
      return;
    }

    if (code.includes("FAKE")) {
      showToast("🚨 假货拦截预警：该编码非 ROSYDOEDIAN 正品序列！已自动上报法务防伪雷达！");
      state.analytics.tickets.unshift({
        time: "刚刚",
        windowName: "拆箱防伪雷达",
        category: "山寨高仿拦截",
        sku: "疑似非官方高仿周边",
        rawSnippet: `用户核验异常防伪编码 ${code}`,
        shift: "识破山寨 🛡️ → 保护正版",
        aiAction: "防伪护城河生效！拦截高仿编码并引导粉丝前往官方正规门店",
        isNew: true
      });
      state.dashUnreadBadge += 1;
      updateUnreadBadges();
      return;
    }

    spawnParticles(btn, ["🎀", "✨", "🐾", "🎉", "🦴"]);
    playCuteVoiceTone(false);

    const matched = state.stories.find((s) => s.code.toUpperCase() === code);
    if (matched) {
      if (matched.unlocked) {
        openStoryModal(matched);
        showToast("该正品波点礼袋已点亮，为你展开秘密手账 📖");
        return;
      }
      matched.unlocked = true;
      matched.skuTag = matched.skuTag.replace("待撕封条解锁", "刚拆封点亮");
      state.verifiedCount += 1;
      state.points += 80;
      $("antiFakeCodeInput").value = "";
      renderLoyaltyView();
      openStoryModal(matched);
      showToast("🎉 撕封验真通过！获得 +80 骨头积分并点亮小狗秘密手账！");
    } else {
      state.verifiedCount += 1;
      state.points += 80;
      $("antiFakeCodeInput").value = "";
      renderLoyaltyView();
      showToast(`🎉 正品暗码 ${code} 验真成功！奖励 +80 骨头积分！`);
    }
  }

  // ==================== DASHBOARD VIEW ====================
  function renderDashboardView() {
    const a = state.analytics;
    $("kpiTotalChats").textContent = a.totalChats.toLocaleString();
    $("kpiBufferRate").textContent = a.bufferRate + "%";
    $("kpiInterceptCount").textContent = a.bufferedNegativeCount;
    $("kpiRestockVotes").textContent = a.restockVotes;
    $("kpiQcAlerts").textContent = a.qcAlerts;

    window.RDDCharts.renderCategoryBars($("categoryBarChart"), a.categories);
    window.RDDCharts.renderSentimentTrend($("sentimentTrendSvgWrap"), a.bufferRate);
    window.RDDCharts.renderExecutiveBrief($("aiBriefList"), a);

    $("dashboardTicketStream").innerHTML = a.tickets
      .map(
        (t) => `
      <div class="ticket-row ${t.isNew ? "new-flash" : ""}">
        <div class="ticket-top">
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="cat-pill">${escapeHtml(t.category)}</span>
            <strong style="color:var(--ink-dark);">${escapeHtml(t.sku)}</strong>
            <span style="color:var(--ink-muted);">来自 ${escapeHtml(t.windowName)}</span>
          </div>
          <span class="sentiment-shift">${escapeHtml(t.shift)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--ink-body);">“${escapeHtml(t.rawSnippet)}”</div>
        <div style="font-size:12px;color:#1c7c4c;font-weight:700;">⚡ AI 处置：${escapeHtml(t.aiAction)} · <span style="color:var(--ink-muted);font-weight:500;">${escapeHtml(t.time)}</span></div>
      </div>
    `
      )
      .join("");
  }

  // ==================== EVENTS ====================
  function initEvents() {
    // Polka-Dot Theme Switcher
    document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const theme = btn.dataset.themePick;
        state.theme = theme;
        document.body.setAttribute("data-theme", theme);
        document.querySelectorAll("[data-theme-pick]").forEach((b) => {
          b.classList.toggle("active", b.dataset.themePick === theme);
        });
        const names = {
          pink: "🍓 经典棕粉波点（Hobo包同款）",
          butter: "🧈 元气奶黄波点",
          sky: "🩵 蓝粉快闪店波点墙",
          mono: "🖤 甜酷黑白波点"
        };
        spawnParticles(btn, ["🎀", "✨", "💗"]);
        showToast(`已切换至 RDD ${names[theme]} 主题！`);
      });
    });

    // View Tabs & Left Rail
    document.querySelectorAll(".view-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll(".rail-icon-btn[data-rail]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.rail));
    });

    $("railMeAvatar").addEventListener("click", (e) => {
      spawnParticles(e.currentTarget, ["🎀", "💗", "✨", "🐾"]);
      showToast("🎀 欢迎回来，露思的小腊肠（内测真爱粉 NO.00520）！");
    });

    $("quickVerifyBtn").addEventListener("click", () => switchView("loyalty"));
    $("headerPointsPill").addEventListener("click", () => switchView("loyalty"));
    $("jumpToDashLink").addEventListener("click", (e) => {
      e.preventDefault();
      switchView("dashboard");
    });

    $("patPuppyBtn").addEventListener("click", (e) => handlePatPuppy(e.currentTarget));
    $("headerPetAvatar").addEventListener("click", (e) => handlePatPuppy(e.currentTarget));
    const mobileBackBtn = $("mobileBackBtn");
    if (mobileBackBtn) {
      mobileBackBtn.addEventListener("click", () => {
        const wl = $("wechatLayout");
        if (wl) wl.classList.remove("mobile-chat-open");
      });
    }

    $("toggleInspectorBtn").addEventListener("click", () => {
      $("inspectorDrawer").classList.toggle("collapsed");
    });

    // Sticker Popover Toggle
    $("stickerTriggerBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("stickerPopover").classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      const pop = $("stickerPopover");
      if (pop.classList.contains("open") && !pop.contains(e.target) && e.target !== $("stickerTriggerBtn")) {
        pop.classList.remove("open");
      }
    });

    $("sessionSearchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderSessionList();
    });

    $("sendMsgBtn").addEventListener("click", () => sendUserMessage());
    $("chatInputTextarea").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendUserMessage();
      }
    });

    $("verifyCodeSubmitBtn").addEventListener("click", handleVerifyAntiFakeCode);
    document.querySelectorAll(".sample-code-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $("antiFakeCodeInput").value = pill.dataset.code;
        handleVerifyAntiFakeCode();
      });
    });

    $("btnRefreshAiBrief").addEventListener("click", (e) => {
      $("briefTimestamp").textContent = "刚刚聚合 (" + new Date().toTimeString().slice(0, 5) + ")";
      spawnParticles(e.currentTarget, ["✨", "📊", "🐾"]);
      renderDashboardView();
      showToast("✨ 已根据最新私域对话刷新《粉丝心声决策周报》");
    });

    // Modals
    const openAiModal = () => $("aiSettingsModal").classList.add("open");
    $("btnAiSettings").addEventListener("click", openAiModal);
    $("railSettingsBtn").addEventListener("click", openAiModal);
    $("closeAiModalBtn").addEventListener("click", () => $("aiSettingsModal").classList.remove("open"));

    $("selectAiMode").addEventListener("change", (e) => {
      $("apiConfigFields").style.display = e.target.value === "api" ? "block" : "none";
    });

    $("saveAiModalBtn").addEventListener("click", () => {
      const mode = $("selectAiMode").value;
      window.RDDAgent.config.mode = mode;
      window.RDDAgent.config.apiBase = $("inputApiBase").value.trim();
      window.RDDAgent.config.apiKey = $("inputApiKey").value.trim();
      window.RDDAgent.config.apiModel = $("inputApiModel").value.trim();
      $("aiModeLabel").textContent = mode === "api" && window.RDDAgent.config.apiKey ? "大模型实时驱动" : "高拟真引擎";
      $("aiSettingsModal").classList.remove("open");
      showToast("⚙️ AI Agent 引擎设置已保存生效！");
    });

    $("btnDemoGuide").addEventListener("click", () => $("demoGuideModal").classList.add("open"));
    $("closeGuideModalBtn").addEventListener("click", () => $("demoGuideModal").classList.remove("open"));
    $("closeStoryModalBtn").addEventListener("click", () => $("storyReaderModal").classList.remove("open"));

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("open");
      });
    });
  }

  initEvents();
  renderStickerPopover();
  updatePointsDisplay();
  updateUnreadBadges();
  renderSessionList();
  renderActiveChat();
})();
