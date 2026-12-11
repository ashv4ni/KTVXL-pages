(function () {
  "use strict";
  const M = window.KMA_STREAK_MODEL;
  let serial = 0;
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = String(text);
    return node;
  }
  const W = "M60 134C28 134 8 114 8 90C8 74 10 60 14 48C20 56 26 60 32 60C30 40 38 22 56 8C58 22 66 32 72 36C74 28 80 20 88 16C88 32 94 44 94 54C100 54 104 52 108 48C112 62 112 76 112 90C112 114 92 134 60 134Z";
  const ns = "http://www.w3.org/2000/svg";
  function svgNode(tag, attributes = {}) {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }
  const animated = new Set();
  let visibilityObserver, removalObserver;
  function watchMotion(node) {
    if (!("IntersectionObserver" in window)) return node;
    if (!visibilityObserver) {
      visibilityObserver = new IntersectionObserver(entries => {
        for (const entry of entries) entry.target.dataset.motionPaused = String(!entry.isIntersecting);
      });
      removalObserver = new MutationObserver(records => {
        if (!records.some(record => record.removedNodes.length)) return;
        for (const element of animated) if (!element.isConnected) {
          visibilityObserver.unobserve(element);
          animated.delete(element);
        }
      });
      removalObserver.observe(document.documentElement, { childList: true, subtree: true });
    }
    animated.add(node);
    visibilityObserver.observe(node);
    return node;
  }
  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("streak-motion-paused", document.hidden);
  });
  function advancedFlame(tier, className, hero) {
    const level = tier.key === "supreme" ? 7 : 6, supreme = level === 7;
    const prefix = `sf${level}-${++serial}-`;
    const svg = svgNode("svg", { viewBox: "0 0 120 140", class: `streak-flame sf${level} ${hero ? "sf-hero" : "sf-static"} ${className}`, "aria-hidden": "true" });
    const defs = svgNode("defs");
    const gradient = (suffix, stops) => {
      const g = svgNode("linearGradient", { id: prefix + suffix, x1: "0", y1: "0", x2: "0", y2: "1" });
      for (const [offset, color] of stops) g.append(svgNode("stop", { offset, "stop-color": color }));
      defs.append(g);
      return `url(#${prefix + suffix})`;
    };
    const outer = gradient("outer", supreme ? [[0,"#1A1060"],[.55,"#2F5BFF"],[1,"#4DB8FF"]] : [[0,"#4C1D95"],[.3,"#8B2FE0"],[.62,"#E040D0"],[1,"#FF7A59"]]);
    const middle = gradient("middle", supreme ? [[0,"#2F7BFF"],[1,"#5CE1FF"]] : [[0,"#FFB020"],[1,"#FFE9A0"]]);
    const inner = supreme ? gradient("inner", [[0,"#BFF3FF"],[1,"#E8FCFF"]]) : "#FFF8D6";
    svg.append(defs);
    if (hero && !supreme) {
      const glow = svgNode("radialGradient", { id: prefix + "glow" });
      glow.append(svgNode("stop", { offset: "0", "stop-color": "#C050FF", "stop-opacity": ".6" }), svgNode("stop", { offset: "1", "stop-color": "#C050FF", "stop-opacity": "0" }));
      defs.append(glow);
      svg.append(svgNode("circle", { class: "glow", cx:60, cy:86, r:66, fill:`url(#${prefix}glow)` }));
    }
    const body = svgNode("g", { class: hero ? "sway" : "" });
    const ring = (scale, fill, width) => svgNode("path", {
      d: W, fill,
      ...(scale === 1 ? {} : { transform: `translate(60 100) scale(${scale}) translate(-60 -100)` }),
      ...(supreme ? { stroke:"#fff", "stroke-opacity":.6, "stroke-width":width, "stroke-linejoin":"round" } : {}),
      "data-flame-ring": scale,
    });
    body.append(ring(1,outer,1.6));
    if (!supreme) {
      const flick = svgNode("g", { class: hero ? "flick" : "" });
      flick.append(ring(.66,middle),ring(.36,inner));
      body.append(flick);
    } else {
      for (const [scale,fill,delay] of [[.72,middle,.18],[.44,inner,.54]]) {
        const layer = svgNode("g", { class: hero ? "lz" : "", style:`animation-delay:${delay}s` });
        layer.append(ring(scale,fill,1.3));
        body.append(layer);
      }
      const drop = svgNode("g", { class:hero ? "dp" : "" });
      drop.append(svgNode("path", { d:"M60 84C67 94 76 100 76 110a16 16 0 01-32 0C44 100 53 94 60 84Z", fill:"#fff" }), svgNode("ellipse", { cx:53,cy:100,rx:3.5,ry:6,fill:"#BFF3FF",opacity:.9,transform:"rotate(20 53 100)" }));
      body.append(drop);
    }
    const effects = supreme && hero ? body : svg;
    svg.append(body);
    if (hero) {
      if (supreme) {
        ["M4 70L13 62L8 52L18 44","M116 72L107 63L112 54L102 46","M40 4L48 12L43 20"].forEach((d,i) => effects.append(svgNode("path", { class:"arc",d,fill:"none",stroke:"#E8FCFF","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round",style:`animation-delay:${[0,.2,.35][i]}s` })));
      }
      const embers = supreme ? [[36,48,2.2,0,"#BFF3FF"],[62,14,1.8,.8,"#fff"],[92,32,2.2,1.5,"#5CE1FF"],[20,90,2,2,"#E8FCFF"]] : [[50,22,2.4,0,"#FFD84D"],[72,14,2,.5,"#FFF3B0"],[38,44,2,1.1,"#FFB020"],[84,38,2.6,1.6,"#FFD84D"],[60,8,1.8,2.1,"#fff"],[26,72,2,.8,"#FFB020"],[96,66,2.2,1.9,"#FFF3B0"]];
      for (const [cx,cy,r,delay,fill] of embers) effects.append(svgNode("circle", { class:"ember",cx,cy,r,fill,style:`animation-delay:${delay}s` }));
      if (!supreme) for (const [x,y,delay] of [[104,26,0],[12,54,.7],[96,102,1.3]]) {
        // Place the star in a group so its CSS scale preserves its translation.
        const star = svgNode("g", { transform:`translate(${x} ${y})` });
        star.append(svgNode("path", { class:"twinkle", d:"M0 -7L1.8 -1.8L7 0L1.8 1.8L0 7L-1.8 1.8L-7 0L-1.8 -1.8Z",fill:"#FFE9A0",style:`animation-delay:${delay}s` }));
        svg.append(star);
      }
      watchMotion(svg);
    }
    return svg;
  }
  function flame(tier, className = "", options = {}) {
    if (tier.key === "crown" || tier.key === "supreme") return advancedFlame(tier, className, !!options.hero);
    const id = 'sf-' + tier.key + '-' + ++serial;
    const svg = svgNode('svg', {viewBox:'0 0 120 140', class:'streak-flame sf-static ' + className, 'aria-hidden':'true'});
    const defs = svgNode('defs'), gradient = svgNode('linearGradient', {id,x1:0,y1:0,x2:0,y2:1});
    gradient.append(svgNode('stop',{offset:0,'stop-color':tier.from}),svgNode('stop',{offset:1,'stop-color':tier.to}));
    defs.append(gradient);svg.append(defs);
    for (const [scale, fill] of [[1,`url(#${id})`],[.66,tier.to],[.36,tier.core]]) {
      svg.append(svgNode('path',{d:W,fill,'data-flame-ring':scale,
        ...(scale===1?{}:{transform:`translate(60 100) scale(${scale}) translate(-60 -100)`})}));
    }
    return svg;
  }
  function streakLabel(days) {
    const level = M.getTier(days), tier = M.tierForDays(days);
    return `Chuỗi ${days} ngày, ${level === 7 ? "Cấp tối đa" : "Cấp " + level}, ${tier.name}`;
  }
  function number(days, { animate = false } = {}) {
    const level = M.getTier(days);
    const node = el("span", level >= 6 ? `streak-number num-t${level}` : "", days);
    if (level >= 6 && animate) { node.classList.add("num-motion"); watchMotion(node); }
    return node;
  }
  function badge(days, { animate = false } = {}) {
    if (!Number.isSafeInteger(days) || days < 1) return null;
    const node = el("span", "streak-mini");
    node.dataset.tier = M.tierForDays(days).key;
    node.setAttribute("aria-label", streakLabel(days));
    node.title = streakLabel(days);
    node.append(flame(M.tierForDays(days)),number(days,{animate}),el("span","streak-mini-unit","ngày"));
    return node;
  }
  function decorateAvatar(node, days, { podium = false } = {}) {
    const tier = M.tierForDays(days), level = M.getTier(days);
    node.classList.add("streak-avatar");
    node.dataset.streakTier = String(level);
    if (podium) node.classList.add("streak-avatar-podium");
    if (tier.ring) node.style.setProperty("--streak-ring",tier.ring);
    const face = el("span", "streak-avatar-face");
    face.append(...node.childNodes);
    node.append(face);
    if (level >= 6) watchMotion(node);
    return node;
  }
  function render(logs, options = {}) {
    const data = M.build(logs, options.now),
      root = el("section", "study-streak");
    root.setAttribute("aria-label", "Chuỗi học của bạn");
    const { tier } = data;
    root.dataset.tier = tier.key;
    root.style.setProperty("--streak-accent", tier.to);
    root.style.setProperty("--streak-heat", tier.from);
    const hero = el("div", "streak-hero"),
      art = el("div", "streak-emblem");
    hero.setAttribute("aria-label", streakLabel(data.streak));
    art.append(flame(tier, "", { hero: true }));
    const copy = el("div", "streak-hero-copy");
    const badge = el(
      "span",
      "streak-rank",
      (data.streak ? (M.getTier(data.streak) === 7 ? "Cấp tối đa · " : `Cấp ${M.getTier(data.streak)} · `) : "") + tier.name,
    );
    copy.append(badge);
    const count = el("p", "streak-count");
    const countNumber = el("strong");
    if (M.getTier(data.streak) >= 6) countNumber.append(number(data.streak, { animate: true }));
    else countNumber.textContent = data.streak;
    count.append(
      countNumber,
      el("span", "", "ngày liên tiếp"),
    );
    copy.append(
      count,
      el(
        "p",
        "streak-status",
        data.todayDone
          ? "Đã giữ lửa hôm nay"
          : data.streak
            ? "Học thêm hôm nay để giữ chuỗi nhé"
            : "Bắt đầu một buổi học để thắp lửa",
      ),
    );
    hero.append(art, copy);
    root.append(hero);
    const progress = el("div", "streak-progress-card");
    const label = el("div", "streak-progress-label");
    label.append(
      el(
        "strong",
        "",
        data.next
          ? `Còn ${data.next.days - data.streak} ngày tới ${data.next.name.toLocaleLowerCase("vi")}`
          : "Cấp cao nhất · lửa không thể lên thêm",
      ),
      el("span", "", data.next ? `${data.streak} / ${data.next.days}` : `${data.streak} ngày`),
    );
    const track = el("div", "streak-progress");
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", "Tiến độ tới mốc chuỗi tiếp theo");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", String(data.next?.days || tier.days));
    track.setAttribute(
      "aria-valuenow",
      String(Math.min(data.streak, data.next?.days || tier.days)),
    );
    const fill = el("span");
    fill.style.width = `${Math.round(data.progress * 100)}%`;
    track.append(fill);
    if (M.getTier(data.streak) >= 6) watchMotion(track);
    progress.append(label, track);
    root.append(progress);
    const ranks = el("div", "streak-ranks");
    for (const rank of M.tiers) {
      const item = el("div", "streak-tier");
      item.dataset.tier = rank.key;
      item.dataset.reached = String(data.streak >= rank.days);
      item.dataset.active = String(rank.key === tier.key);
      item.style.setProperty("--rank-color", rank.to);
      item.title = `${rank.name} · ${rank.days} ngày`;
      item.setAttribute("aria-label", item.title + (rank.key === tier.key ? " · Hiện tại" : ""));
      item.append(
        flame(rank),
        el("strong", "", rank.days),
        el("span", "", "ngày"),
      );
      if (rank.key === tier.key) {
        const tag = el("span", "streak-tier-current", "Hiện tại");
        item.append(tag);
        if (M.getTier(data.streak) >= 6) watchMotion(item);
      }
      ranks.append(item);
    }
    root.append(ranks);
    requestAnimationFrame(() => {
      if (!ranks.isConnected || ranks.scrollWidth <= ranks.clientWidth) return;
      const current = ranks.querySelector('[data-active="true"]');
      if (current) ranks.scrollLeft = current.offsetLeft - ranks.firstElementChild.offsetLeft - (ranks.clientWidth-current.offsetWidth)/2;
    });
    const stats = el("div", "streak-month-stats");
    for (const [value, caption] of [
      [data.activeDays, "Ngày đã học"],
      [data.best, "Chuỗi tốt nhất tháng"],
      [formatMinutes(data.minutes), "Thời gian tháng này"],
    ]) {
      const item = el("div");
      item.append(el("strong", "", value), el("span", "", caption));
      stats.append(item);
    }
    const calendar = el("div", "streak-calendar"),
      heading = el("div", "streak-calendar-heading");
    heading.append(
      el(
        "h3",
        "",
        "Nhịp học tháng " +
          Number(data.month.slice(5)) +
          "/" +
          data.month.slice(0, 4),
      ),
      el("span", "", "Giờ Việt Nam"),
    );
    const grid = el("div", "streak-calendar-grid");
    for (const label of ["T2", "T3", "T4", "T5", "T6", "T7", "CN"])
      grid.append(el("span", "streak-weekday", label));
    for (let i = 0; i < data.offset; i++) {
      const blank = el("span", "streak-day-blank");
      blank.setAttribute("aria-hidden", "true");
      grid.append(blank);
    }
    const detail = el("div", "streak-day-detail");
    detail.setAttribute("aria-live", "polite");
    const showDay = (day) => {
      grid
        .querySelectorAll(".streak-day")
        .forEach((cell) =>
          cell.setAttribute(
            "aria-pressed",
            String(cell.dataset.date === day.key),
          ),
        );
      detail.replaceChildren(
        el(
          "strong",
          "streak-detail-date",
          day.key.split("-").reverse().join("/") +
            " · " +
            formatMinutes(day.minutes),
        ),
      );
      for (const subject of day.subjects) {
        const row = el("div", "streak-detail-row"),
          dot = el("i", "streak-subject-dot");
        dot.style.background = subject.color;
        row.append(
          dot,
          el("span", "", subject.name),
          el("strong", "", formatMinutes(subject.minutes)),
        );
        detail.append(row);
      }
      if (!day.minutes)
        detail.append(
          el(
            "p",
            "",
            day.future ? "Chưa tới ngày học." : "Chưa ghi nhận thời gian học.",
          ),
        );
      for (const exam of day.exams) {
        const row = el("div", "streak-exam-detail");
        const color = M.subjects.find((s) => s.key === exam.subjectKey).color;
        row.style.setProperty("--subject-color", color);
        row.append(
          el("strong", "", "◇ Thi " + exam.name),
          el("span", "", exam.timeStr + " · " + exam.duration),
        );
        detail.append(row);
      }
    };
    for (const day of data.days) {
      const cell = el("button", "streak-day", day.day);
      cell.type = "button";
      cell.dataset.date = day.key;
      cell.dataset.level = day.level;
      cell.dataset.future = String(day.future);
      cell.setAttribute("aria-pressed", "false");
      const dominant = [...day.subjects].sort(
        (a, b) => b.minutes - a.minutes,
      )[0];
      if (dominant) {
        cell.style.setProperty("--subject-color", dominant.color);
        const bars = el("span", "streak-day-subjects");
        bars.setAttribute("aria-hidden", "true");
        for (const subject of day.subjects) {
          const bar = el("i");
          bar.style.background = subject.color;
          bar.style.flexGrow = subject.minutes;
          bars.append(bar);
        }
        cell.append(bars);
      }
      if (day.exams.length) {
        cell.dataset.exam = "true";
        const marker = el("span", "streak-exam-marker", "◇");
        marker.setAttribute("aria-hidden", "true");
        cell.append(marker);
      }
      const label =
        day.key.split("-").reverse().join("/") +
        " · " +
        (day.future
          ? "Chưa tới ngày"
          : day.minutes
            ? formatMinutes(day.minutes) + " đã học"
            : "Chưa ghi nhận thời gian học") +
        (day.subjects.length
          ? " · " +
            day.subjects
              .map((s) => s.name + ": " + formatMinutes(s.minutes))
              .join(", ")
          : "") +
        (day.exams.length
          ? " · Thi: " +
            day.exams.map((e) => e.name + " (" + e.timeStr + ")").join(", ")
          : "");
      cell.setAttribute("aria-label", label);
      cell.title = label;
      if (day.today) {
        cell.dataset.today = "true";
        cell.setAttribute("aria-current", "date");
      }
      cell.addEventListener("click", () => showDay(day));
      grid.append(cell);
    }
    const legend = el("div", "streak-legend");
    for (const subject of M.subjects) {
      const chip = el("span", "streak-subject-key"),
        dot = el("i", "streak-subject-dot");
      dot.style.background = subject.color;
      chip.append(
        dot,
        el(
          "span",
          "",
          subject.key === "other"
            ? "Tự học"
            : window.KMA_STUDY_SCHEDULE.exams.find(
                (e) => e.subjectKey === subject.key,
              )?.shortName || subject.name,
        ),
      );
      legend.append(chip);
    }
    calendar.append(
      heading,
      grid,
      legend,
      el(
        "p",
        "streak-calendar-hint",
        "Đậm hơn = học nhiều hơn · Dải màu chia thời gian theo môn · ◇ Ngày thi",
      ),
      detail,
    );
    showDay(
      data.days.find((d) => d.key === options.selectedDay) ||
        data.days.find((d) => d.today),
    );
    root.append(stats, calendar);
    root.append(
      el(
        "p",
        "streak-rule",
        "Mỗi ngày có từ 1 phút trong lịch sử học được tính vào chuỗi. Nếu hôm nay chưa học, chuỗi của hôm qua vẫn được giữ tới hết ngày. Số ngày chuỗi hiện trên BXH; bản đồ học từng ngày chỉ hiển thị trong tài khoản.",
      ),
    );
    if (options.demo)
      root.append(el("p", "streak-demo-label", "BẢN THỬ · DỮ LIỆU MẪU"));
    return root;
  }
  function formatMinutes(minutes) {
    const hours = Math.floor(minutes / 60),
      rest = minutes % 60;
    return hours
      ? `${hours}h${rest ? " " + rest + "p" : ""}`
      : `${minutes} phút`;
  }
  window.KMA_STREAK = Object.freeze({ render, flame, label: streakLabel, number, badge, decorateAvatar, watchMotion });
})();
