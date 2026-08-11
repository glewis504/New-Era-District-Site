/* ============================================================
   CONTENT LOADER
   Pulls editable content from /data/*.json and renders it into
   the page. This is what lets a non-technical volunteer update
   the site through the /admin visual editor — they only ever
   touch these JSON files (via forms), never the HTML.
   ============================================================ */
(function () {
  function esc(str) {
    if (!str) return "";
    return String(str);
  }

  function fetchJSON(path) {
    return fetch(path).then(function (r) {
      if (!r.ok) throw new Error("Failed to load " + path);
      return r.json();
    });
  }

  // ---------- Site-wide settings (contact info, hero text, etc.) ----------
  function applySettings(s) {
    document.querySelectorAll("[data-set]").forEach(function (el) {
      var key = el.getAttribute("data-set");
      if (s[key] !== undefined) el.textContent = s[key];
    });
    document.querySelectorAll("[data-set-href]").forEach(function (el) {
      var key = el.getAttribute("data-set-href");
      if (s[key] !== undefined) el.setAttribute("href", s[key]);
    });
  }

  // ---------- Events ----------
  function eventCard(e) {
    return '<div class="event-card reveal in">' +
      '<div class="event-date"><div class="mon">' + esc(e.month) + '</div><div class="day">' + esc(e.day) + '</div></div>' +
      '<div class="event-body"><h4>' + esc(e.title) + '</h4><p>' + esc(e.description) + '</p></div>' +
      '</div>';
  }
  function renderEvents(events) {
    var sorted = events.slice().sort(function (a, b) {
      return new Date(a.sort_date) - new Date(b.sort_date);
    });
    document.querySelectorAll('[data-loader="events-preview"]').forEach(function (el) {
      el.innerHTML = sorted.slice(0, 3).map(eventCard).join("");
    });
    document.querySelectorAll('[data-loader="events-full"]').forEach(function (el) {
      el.innerHTML = sorted.map(eventCard).join("");
    });
  }

  // ---------- Officers ----------
  function officerRow(o) {
    return '<div class="officer-row"><div class="role">' + esc(o.role) + '</div><div><div class="who">' + esc(o.name) + '</div><div class="church">' + esc(o.church) + '</div></div></div>';
  }
  function renderOfficers(data) {
    var officersEl = document.querySelector('[data-loader="officers"]');
    if (officersEl) officersEl.innerHTML = data.officers.map(officerRow).join("");
    var boardEl = document.querySelector('[data-loader="board"]');
    if (boardEl) boardEl.innerHTML = data.board.map(officerRow).join("");
    var trusteesEl = document.querySelector('[data-loader="trustees"]');
    if (trusteesEl) trusteesEl.innerHTML = data.trustees.map(officerRow).join("");
  }

  // ---------- Churches ----------
  function churchItem(c) {
    var meta = [c.phone, c.pastor ? "Pastor: " + c.pastor : ""].filter(Boolean).join(" &middot; ");
    return '<div class="directory-item reveal in"><h4>' + esc(c.name) + '</h4><p>' + esc(c.address) + '</p><p class="muted">' + meta + '</p></div>';
  }
  function renderChurches(list) {
    document.querySelectorAll('[data-loader="churches"]').forEach(function (el) {
      el.innerHTML = list.map(churchItem).join("");
    });
    document.querySelectorAll('[data-loader="church-count"]').forEach(function (el) {
      el.textContent = list.length;
    });
  }

  // ---------- Scholarships ----------
  function scholarshipCard(s) {
    return '<div class="card reveal in" id="' + esc(s.anchor) + '">' +
      '<div class="icon">\uD83C\uDF93</div><h3>' + esc(s.title) + '</h3>' +
      '<p class="muted" style="margin-top:-8px; font-size:.85rem;">' + esc(s.sponsor) + '</p>' +
      '<p>' + esc(s.description) + '</p>' +
      '<a class="btn btn-outline-dark" href="/donate/">Contribute to This Fund</a></div>';
  }
  function renderScholarships(list) {
    document.querySelectorAll('[data-loader="scholarships"]').forEach(function (el) {
      el.innerHTML = list.map(scholarshipCard).join("");
    });
  }

  // ---------- Blog ----------
  function blogCard(p) {
    return '<div class="card reveal in"><h3>' + esc(p.title) + '</h3>' +
      '<p class="muted" style="margin-top:-8px; font-size:.85rem;">' + esc(p.author) + '</p>' +
      '<p>' + esc(p.excerpt) + '</p>' +
      '<a class="more" href="mailto:neweradistpublications@gmail.com?subject=Read%20More">Read full post &rarr;</a></div>';
  }
  function renderBlog(list) {
    var sorted = list.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    document.querySelectorAll('[data-loader="blog"]').forEach(function (el) {
      el.innerHTML = sorted.map(blogCard).join("");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Settings load on every page (footer contact info etc.)
    fetchJSON("/data/site-settings.json").then(applySettings).catch(function (e) { console.warn(e); });

    if (document.querySelector('[data-loader="events-preview"], [data-loader="events-full"]')) {
      fetchJSON("/data/events.json").then(function (d) { renderEvents(d.events); }).catch(function (e) { console.warn(e); });
    }
    if (document.querySelector('[data-loader="officers"], [data-loader="board"], [data-loader="trustees"]')) {
      fetchJSON("/data/officers.json").then(renderOfficers).catch(function (e) { console.warn(e); });
    }
    if (document.querySelector('[data-loader="churches"], [data-loader="church-count"]')) {
      fetchJSON("/data/churches.json").then(function (d) { renderChurches(d.churches); }).catch(function (e) { console.warn(e); });
    }
    if (document.querySelector('[data-loader="scholarships"]')) {
      fetchJSON("/data/scholarships.json").then(function (d) { renderScholarships(d.scholarships); }).catch(function (e) { console.warn(e); });
    }
    if (document.querySelector('[data-loader="blog"]')) {
      fetchJSON("/data/blog.json").then(function (d) { renderBlog(d.posts); }).catch(function (e) { console.warn(e); });
    }
  });
})();
