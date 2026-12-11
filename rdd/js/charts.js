// RDD Polka-Dot Sweet-Cool Editorial SVG Charts & AI Briefing Generator

window.RDDCharts = (function () {
  function renderCategoryBars(container, categories) {
    if (!container) return;
    const maxVal = Math.max(...categories.map((c) => c.count), 1);

    container.innerHTML = categories
      .map((cat) => {
        const pct = Math.max(10, Math.round((cat.count / maxVal) * 100));
        return `
        <div style="margin-bottom:13px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-bottom:5px;gap:8px;">
            <span style="font-weight:800;color:#3b2621;">${cat.label}</span>
            <span style="font-weight:800;color:${cat.color};white-space:nowrap;">${cat.count} 票 <span style="font-weight:600;color:#8f7871;font-size:11px;">· ${cat.action}</span></span>
          </div>
          <div style="height:13px;background:#faf4f0;border:1.5px solid #3b2621;border-radius:999px;overflow:hidden;padding:1.5px;">
            <div style="width:${pct}%;height:100%;background:${cat.color};border-radius:999px;transition:width 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);"></div>
          </div>
        </div>
      `;
      })
      .join("");
  }

  function renderSentimentTrend(container, bufferRate) {
    if (!container) return;
    const days = ["11/29", "11/30", "12/01", "12/02", "12/03", "12/04", "今日"];
    const warmRates = [84, 86, 85, 88, 89.5, 90.8, Number(bufferRate)];
    const spilloverRisk = [38, 34, 35, 25, 20, 15, Math.max(5, Math.round(100 - bufferRate))];

    const w = 480;
    const h = 195;
    const padL = 36;
    const padR = 18;
    const padT = 20;
    const padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const toPoint = (val, idx) => {
      const x = padL + (idx / (days.length - 1)) * plotW;
      const y = padT + plotH - (val / 100) * plotH;
      return [x.toFixed(1), y.toFixed(1)];
    };

    const warmPts = warmRates.map(toPoint);
    const riskPts = spilloverRisk.map(toPoint);

    const warmPath = "M " + warmPts.map((p) => p.join(",")).join(" L ");
    const warmArea = `${warmPath} L ${warmPts[warmPts.length - 1][0]},${padT + plotH} L ${warmPts[0][0]},${padT + plotH} Z`;
    const riskPath = "M " + riskPts.map((p) => p.join(",")).join(" L ");

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="195" style="overflow:visible;">
        <defs>
          <linearGradient id="warmGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ef6c8b" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#ffe799" stop-opacity="0.04"/>
          </linearGradient>
        </defs>
        ${[0, 50, 100]
          .map((v) => {
            const y = padT + plotH - (v / 100) * plotH;
            return `
              <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#ead8d3" stroke-dasharray="4 4"/>
              <text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="#8f7871">${v}%</text>
            `;
          })
          .join("")}

        <path d="${warmArea}" fill="url(#warmGrad)"/>
        <path d="${warmPath}" fill="none" stroke="#ef6c8b" stroke-width="3.2" stroke-linecap="round"/>
        <path d="${riskPath}" fill="none" stroke="#54352d" stroke-width="2.2" stroke-dasharray="5 5" stroke-linecap="round"/>

        ${warmPts
          .map(
            (p, i) => `
          <circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#ffe799" stroke="#3b2621" stroke-width="2"/>
          ${i === warmPts.length - 1 ? `<text x="${p[0] - 10}" y="${p[1] - 10}" font-size="11" font-weight="900" fill="#d9486b">${warmRates[i]}%</text>` : ""}
        `
          )
          .join("")}

        ${riskPts
          .map(
            (p, i) => `
          <circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="#54352d"/>
          ${i === riskPts.length - 1 ? `<text x="${p[0] - 8}" y="${p[1] - 9}" font-size="10.5" font-weight="800" fill="#54352d">${spilloverRisk[i]}%</text>` : ""}
        `
          )
          .join("")}

        ${days
          .map((d, i) => {
            const x = padL + (i / (days.length - 1)) * plotW;
            return `<text x="${x}" y="${h - 8}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d5650">${d}</text>`;
          })
          .join("")}
      </svg>
      <div style="display:flex;gap:18px;font-size:11.5px;font-weight:700;color:#4a3530;margin-top:4px;">
        <span><strong style="color:#ef6c8b;">● 粉金实线：</strong>小狗顺毛后情绪转暖率（持续走高）</span>
        <span><strong style="color:#54352d;">--- 深棕虚线：</strong>公域社媒吐槽外溢风险（显著回落）</span>
      </div>
    `;
  }

  function renderExecutiveBrief(container, analytics) {
    if (!container) return;
    container.innerHTML = `
      <div class="ai-brief-item">
        <strong>🎀 1. 断货与反黄牛优先级 TOP 1：</strong>「有线耳机盲盒」与「经典棕粉波点包」累计收获 <b>${analytics.restockVotes}</b> 次求加印呼声，超七成怨气指向闲鱼黄牛溢价。建议下批次直接启用 <b>rdd family 骨头积分白名单优先购</b>，把货留给高频互动真粉。
      </div>
      <div class="ai-brief-item" style="border-left-color:#f2994a;">
        <strong>📦 2. 包装仪式感与尺码共创：</strong>近期捕获 <b>${analytics.qcAlerts}</b> 条细节预警，主要是粉丝舍不得波点礼盒被快递压瘪，以及希望「波点卫衣扩充 L/XL 码、托特包增加内胆拉链袋」。均为低成本高口碑快改项。
      </div>
      <div class="ai-brief-item" style="border-left-color:#58a57c;">
        <strong>🐾 3. 腊肠犬 IP 情绪护城河：</strong>Doe 与点点聊天窗承接了全站近八成吐槽，情绪转暖率高达 <b>${analytics.bufferRate}%</b>（拦截潜在公域避雷帖约 <b>${analytics.bufferedNegativeCount}</b> 篇），「撕电子波点封条解锁小狗手账」有效带动正版验真率。
      </div>
    `;
  }

  return {
    renderCategoryBars,
    renderSentimentTrend,
    renderExecutiveBrief
  };
})();
