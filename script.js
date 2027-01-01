(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA || {};
  var email = data.email || "agrawalnishu131@gmail.com";
  var name = data.name || "Nishu Agrawal";

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value) el.textContent = value;
  }

  setText("contactEmailLink", email);
  setText("footerCopy", "© 2027 " + name + " · " + (data.college || "PSIT College"));

  var mailHref = "mailto:" + email;
  ["aboutEmailIcon", "contactEmailLink"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.setAttribute("href", mailHref);
  });

  // Hero "Contact Me" button smoothly scrolls to #Contact and focuses the name input
  var heroContactBtn = document.getElementById("heroContactBtn");
  if (heroContactBtn) {
    heroContactBtn.addEventListener("click", function (event) {
      var contactSec = document.getElementById("Contact");
      if (!contactSec) return;
      event.preventDefault();
      contactSec.scrollIntoView({ behavior: "smooth", block: "start" });
      if (history.replaceState) {
        history.replaceState(null, "", "#Contact");
      }
      setTimeout(function () {
        var nameInput = document.getElementById("senderName");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    });
  }

  // About paragraphs
  var aboutText = document.getElementById("aboutText");
  if (aboutText && Array.isArray(data.aboutParagraphs)) {
    aboutText.innerHTML = "";
    data.aboutParagraphs.forEach(function (text) {
      var p = document.createElement("p");
      p.textContent = text;
      aboutText.appendChild(p);
    });
  }

  // Social links
  var socialList = document.getElementById("socialList");
  if (socialList && Array.isArray(data.socials)) {
    data.socials.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.label;
      socialList.appendChild(a);
    });
  }

  // Skills pills
  var skillList = document.getElementById("skillList");
  if (skillList) {
    skillList.innerHTML = "";
    if (Array.isArray(data.skills) && data.skills.length > 0) {
      data.skills.forEach(function (skill) {
        var span = document.createElement("span");
        span.className = "skill-pill";
        span.textContent = skill;
        skillList.appendChild(span);
      });
    } else {
      var note = document.createElement("p");
      note.className = "skill-placeholder";
      note.textContent = "Add your skills in data.js and they will appear here as pills.";
      skillList.appendChild(note);
    }
  }

  // Coding Profiles
  var cpGrid = document.getElementById("codingProfilesGrid");
  if (cpGrid && Array.isArray(data.codingProfiles)) {
    cpGrid.innerHTML = "";
    data.codingProfiles.forEach(function (cp) {
      var card = document.createElement("article");
      card.className = "cp-card";
      if (cp.color) {
        card.style.setProperty("--cp-color", cp.color);
      }

      var head = document.createElement("div");
      head.className = "cp-head";

      var img = document.createElement("img");
      img.className = "cp-avatar";
      img.src = data.photo || "profile.png";
      img.alt = cp.handle + " " + cp.platform + " avatar";
      img.width = 50;
      img.height = 50;
      head.appendChild(img);

      var idWrap = document.createElement("div");
      var handle = document.createElement("h3");
      handle.className = "cp-handle";
      handle.textContent = cp.handle;
      idWrap.appendChild(handle);

      if (cp.subtitle) {
        var sub = document.createElement("p");
        sub.className = "cp-sub";
        sub.textContent = cp.subtitle;
        idWrap.appendChild(sub);
      }
      head.appendChild(idWrap);
      card.appendChild(head);

      if (cp.progressLabel) {
        var prog = document.createElement("div");
        prog.className = "cp-progress-wrap";

        var labels = document.createElement("div");
        labels.className = "cp-progress-labels";
        var lSpan = document.createElement("span");
        lSpan.textContent = cp.progressLabel;
        var vSpan = document.createElement("strong");
        vSpan.textContent = cp.progressValue || "";
        labels.appendChild(lSpan);
        labels.appendChild(vSpan);
        prog.appendChild(labels);

        var track = document.createElement("div");
        track.className = "cp-progress-track";
        var bar = document.createElement("div");
        bar.className = "cp-progress-bar";
        bar.style.setProperty(
          "--target-w",
          Math.min(Math.max(cp.progressPercent || 0, 4), 100) + "%"
        );
        track.appendChild(bar);
        prog.appendChild(track);

        if (cp.progressHint) {
          var hint = document.createElement("p");
          hint.className = "cp-progress-hint";
          hint.textContent = cp.progressHint;
          prog.appendChild(hint);
        }

        card.appendChild(prog);
      }

      if (Array.isArray(cp.stats) && cp.stats.length > 0) {
        var statsGrid = document.createElement("div");
        statsGrid.className = "cp-stats";
        cp.stats.forEach(function (st) {
          var box = document.createElement("div");
          box.className = "cp-stat";
          var sl = document.createElement("p");
          sl.className = "cp-stat-label";
          sl.textContent = st.label;
          var sv = document.createElement("p");
          sv.className = "cp-stat-val";
          sv.textContent = st.value;
          box.appendChild(sl);
          box.appendChild(sv);
          statsGrid.appendChild(box);
        });
        card.appendChild(statsGrid);
      } else if (cp.note) {
        var note = document.createElement("p");
        note.className = "cp-note";
        note.textContent = cp.note;
        card.appendChild(note);
      }

      var btn = document.createElement("a");
      btn.className = "cp-btn";
      btn.href = cp.url;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.textContent = "View " + cp.platform + " Profile";
      card.appendChild(btn);

      cpGrid.appendChild(card);
    });
  }

  // Education
  var educationList = document.getElementById("educationList");
  if (educationList && Array.isArray(data.education)) {
    educationList.innerHTML = "";
    data.education.forEach(function (edu) {
      var card = document.createElement("article");
      card.className = "edu-card";

      var left = document.createElement("div");
      left.className = "edu-left";
      left.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="edu-icon" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>';

      var textWrap = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.className = "edu-name";
      h3.textContent = edu.institution;
      textWrap.appendChild(h3);

      var sub = document.createElement("p");
      sub.className = "edu-sub";
      sub.textContent = edu.subtitle;
      textWrap.appendChild(sub);

      if (edu.note) {
        var eduNote = document.createElement("p");
        eduNote.className = "edu-note";
        eduNote.textContent = edu.note;
        textWrap.appendChild(eduNote);
      }

      left.appendChild(textWrap);

      var period = document.createElement("div");
      period.className = "edu-period";
      period.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>';
      var span = document.createElement("span");
      span.textContent = edu.period;
      period.appendChild(span);

      card.appendChild(left);
      card.appendChild(period);
      educationList.appendChild(card);
    });
  }

  // Achievements & Certificates grouped by category
  var achievementsList = document.getElementById("achievementsList");
  if (achievementsList && Array.isArray(data.achievements)) {
    achievementsList.innerHTML = "";
    var groupOrder = [];
    var grouped = {};

    data.achievements.forEach(function (item) {
      var cat = item.category || "Certificates";
      if (!grouped[cat]) {
        grouped[cat] = [];
        groupOrder.push(cat);
      }
      grouped[cat].push(item);
    });

    groupOrder.forEach(function (cat) {
      var groupEl = document.createElement("div");
      var heading = document.createElement("h3");
      heading.className = "ach-group-title";
      heading.textContent = cat;
      groupEl.appendChild(heading);

      var grid = document.createElement("div");
      grid.className = "ach-grid";

      grouped[cat].forEach(function (item) {
        var card = document.createElement("article");
        card.className = "ach-card" + (item.highlight ? " is-highlight" : "");

        var top = document.createElement("div");
        top.className = "ach-top";

        var title = document.createElement("h4");
        title.className = "ach-title";
        title.textContent = item.title;
        top.appendChild(title);

        if (item.badge) {
          var badge = document.createElement("span");
          badge.className = "ach-badge";
          badge.textContent = item.badge;
          top.appendChild(badge);
        }
        card.appendChild(top);

        var meta = document.createElement("p");
        meta.className = "ach-meta";
        meta.textContent =
          (item.issuer || "") + (item.date ? " · " + item.date : "");
        card.appendChild(meta);

        if (item.description) {
          var desc = document.createElement("p");
          desc.className = "ach-desc";
          desc.textContent = item.description;
          card.appendChild(desc);
        }

        if (item.verifyUrl) {
          var verify = document.createElement("a");
          verify.className = "ach-verify";
          verify.href = item.verifyUrl;
          verify.target = "_blank";
          verify.rel = "noopener noreferrer";
          verify.textContent = "Verify Certificate";
          card.appendChild(verify);
        }

        grid.appendChild(card);
      });

      groupEl.appendChild(grid);
      achievementsList.appendChild(groupEl);
    });
  }

  // Projects search & filter
  var projects = Array.isArray(data.projects) ? data.projects : [];
  var activeFilter = "All";
  var searchQuery = "";
  var projectsContainer = document.getElementById("projectsContainer");
  var searchInput = document.getElementById("projectSearch");
  var filterButtons = document.querySelectorAll(".filter-chip");

  var projectsToolbar = document.querySelector(".projects-toolbar");

  function renderProjects() {
    if (!projectsContainer) return;
    projectsContainer.innerHTML = "";

    // Hide search & category filters when no projects exist yet
    if (projectsToolbar) {
      projectsToolbar.hidden = projects.length === 0;
    }

    var filtered = projects.filter(function (project) {
      var matchesCategory =
        activeFilter === "All" || project.category === activeFilter;
      var q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory;
      var haystack = [
        project.title,
        project.summary,
        project.category,
        (project.tags || []).join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return matchesCategory && haystack.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      var h3 = document.createElement("h3");
      var p = document.createElement("p");

      if (projects.length === 0) {
        h3.textContent = "Projects coming soon";
        p.textContent =
          "Currently working on new web and coursework projects. Check back soon or follow my progress on GitHub.";
        empty.appendChild(h3);
        empty.appendChild(p);

        var ghUrl = "https://github.com/agrawalnishu131-boop";
        if (Array.isArray(data.socials)) {
          var ghSocial = data.socials.find(function (s) {
            return s.label && s.label.toLowerCase() === "github";
          });
          if (ghSocial && ghSocial.url) ghUrl = ghSocial.url;
        }
        var ghBtn = document.createElement("a");
        ghBtn.className = "empty-cta";
        ghBtn.href = ghUrl;
        ghBtn.target = "_blank";
        ghBtn.rel = "noopener noreferrer";
        ghBtn.textContent = "Visit GitHub";
        empty.appendChild(ghBtn);
      } else {
        h3.textContent = "No matching projects";
        p.textContent = "Try clearing your search or picking another category.";
        empty.appendChild(h3);
        empty.appendChild(p);
      }

      projectsContainer.appendChild(empty);
      return;
    }

    filtered.forEach(function (project) {
      var card = document.createElement("article");
      card.className = "project-card";

      var body = document.createElement("div");
      var top = document.createElement("div");
      top.className = "project-card-top";

      var title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;
      top.appendChild(title);

      if (project.year) {
        var year = document.createElement("span");
        year.className = "project-year";
        year.textContent = project.year;
        top.appendChild(year);
      }

      body.appendChild(top);

      if (project.summary) {
        var summary = document.createElement("p");
        summary.className = "project-summary";
        summary.textContent = project.summary;
        body.appendChild(summary);
      }

      if (Array.isArray(project.tags) && project.tags.length > 0) {
        var tags = document.createElement("div");
        tags.className = "project-tags";
        project.tags.forEach(function (tag) {
          var span = document.createElement("span");
          span.className = "project-tag";
          span.textContent = tag;
          tags.appendChild(span);
        });
        body.appendChild(tags);
      }

      card.appendChild(body);

      if (project.liveUrl || project.repoUrl) {
        var links = document.createElement("div");
        links.className = "project-links";
        if (project.liveUrl) {
          var live = document.createElement("a");
          live.href = project.liveUrl;
          live.target = "_blank";
          live.rel = "noopener noreferrer";
          live.textContent = "Live Demo";
          links.appendChild(live);
        }
        if (project.repoUrl) {
          var repo = document.createElement("a");
          repo.href = project.repoUrl;
          repo.target = "_blank";
          repo.rel = "noopener noreferrer";
          repo.textContent = "Source Code";
          links.appendChild(repo);
        }
        card.appendChild(links);
      }

      projectsContainer.appendChild(card);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "All";
      filterButtons.forEach(function (b) {
        var selected = b === btn;
        b.classList.toggle("is-active", selected);
        b.setAttribute("aria-pressed", String(selected));
      });
      renderProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = searchInput.value;
      renderProjects();
    });
  }

  renderProjects();

  // Theme toggle (html.dark)
  var themeToggle = document.getElementById("themeToggle");

  function syncThemeUI() {
    var isDark = document.documentElement.classList.contains("dark");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isDark = document.documentElement.classList.toggle("dark");
      try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
      } catch (e) {}
      syncThemeUI();
    });
  }

  // Mobile menu
  var menuToggle = document.getElementById("menuToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    function closeMenu() {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    }

    menuToggle.addEventListener("click", function () {
      var willOpen = mobileMenu.hidden;
      mobileMenu.hidden = !willOpen;
      menuToggle.setAttribute("aria-expanded", String(willOpen));
      menuToggle.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Copy email buttons
  var copyFeedback = document.getElementById("copyFeedback");
  var feedbackTimer = null;

  function showCopyMessage(msg, button) {
    if (copyFeedback) {
      copyFeedback.textContent = msg;
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(function () {
        copyFeedback.textContent = "";
      }, 2500);
    }
    if (button) {
      var original =
        button.getAttribute("data-original-label") || button.textContent;
      button.setAttribute("data-original-label", original);
      button.textContent = "Copied";
      setTimeout(function () {
        button.textContent = original;
      }, 1800);
    }
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showCopyMessage("Email copied: " + email, btn);
          })
          .catch(function () {
            showCopyMessage("Email: " + email, null);
          });
      } else {
        var temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
          showCopyMessage("Email copied: " + email, btn);
        } catch (e) {
          showCopyMessage("Email: " + email, null);
        }
        document.body.removeChild(temp);
      }
    });
  });

  // Contact form
  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = document.getElementById("senderName");
      var emailInput = document.getElementById("senderEmail");
      var messageInput = document.getElementById("senderMessage");

      var senderName = nameInput ? nameInput.value.trim() : "";
      var senderEmail = emailInput ? emailInput.value.trim() : "";
      var senderMessage = messageInput ? messageInput.value.trim() : "";

      if (!senderName || !senderEmail || !senderMessage) {
        formStatus.textContent =
          "Please fill in your name, email, and message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
        formStatus.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      var subject = "Portfolio message from " + senderName;
      var body =
        "Name: " +
        senderName +
        "\nEmail: " +
        senderEmail +
        "\n\n" +
        senderMessage;

      var mailtoUrl =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      var gmailUrl =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(email) +
        "&su=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      formStatus.innerHTML = "";
      var msg = document.createElement("span");
      msg.textContent =
        "Ready to send to " + email + ". Choose how you'd like to send it:";
      formStatus.appendChild(msg);

      var actions = document.createElement("div");
      actions.className = "form-fallback-actions";

      var gmailLink = document.createElement("a");
      gmailLink.className = "form-fallback-link";
      gmailLink.href = gmailUrl;
      gmailLink.target = "_blank";
      gmailLink.rel = "noopener noreferrer";
      gmailLink.textContent = "Open in Gmail";
      actions.appendChild(gmailLink);

      var mailAppLink = document.createElement("a");
      mailAppLink.className = "form-fallback-link";
      mailAppLink.href = mailtoUrl;
      mailAppLink.textContent = "Open Email App";
      actions.appendChild(mailAppLink);

      formStatus.appendChild(actions);
    });
  }

  // Active section highlight for right ruler (always highlights exactly one section)
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );
  var rulerGroups = Array.prototype.slice.call(
    document.querySelectorAll(".ruler-group")
  );
  var navIds = rulerGroups.map(function (g) {
    return g.getAttribute("data-target");
  });
  var trackedSections = sections.filter(function (s) {
    return navIds.indexOf(s.id) !== -1;
  });

  function setActiveRuler(targetId) {
    rulerGroups.forEach(function (group) {
      var active = group.getAttribute("data-target") === targetId;
      group.classList.toggle("is-active", active);
      var link = group.querySelector(".ruler-major");
      if (link) {
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });
  }

  function updateActiveFromScroll() {
    if (trackedSections.length === 0) return;

    // If scrolled to the very bottom, activate the last section (Contact)
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24
    ) {
      setActiveRuler(trackedSections[trackedSections.length - 1].id);
      return;
    }

    var probeY = window.scrollY + window.innerHeight * 0.38;
    var activeId = trackedSections[0].id;

    for (var i = 0; i < trackedSections.length; i++) {
      var secTop = trackedSections[i].offsetTop;
      if (probeY >= secTop) {
        activeId = trackedSections[i].id;
      }
    }

    setActiveRuler(activeId);
  }

  // Magnetic wave animation matching Vardaan's hover-line.tsx
  var rulerSidebar = document.querySelector(".ruler-sidebar");
  var minorTicks = Array.prototype.slice.call(
    document.querySelectorAll(".ruler-tick-minor")
  );

  if (rulerSidebar && minorTicks.length > 0) {
    rulerSidebar.addEventListener("mouseenter", function () {
      rulerSidebar.classList.add("is-hovering");
    });

    rulerSidebar.addEventListener("mousemove", function (event) {
      var mouseY = event.clientY;
      minorTicks.forEach(function (tick) {
        var rect = tick.getBoundingClientRect();
        var center = rect.top + rect.height / 2;
        var diff = Math.abs(mouseY - center);
        var width = Math.max((1 - Math.min(diff / 150, 1)) * 176, 16);
        tick.style.width = width + "px";
      });
    });

    rulerSidebar.addEventListener("mouseleave", function () {
      rulerSidebar.classList.remove("is-hovering");
      minorTicks.forEach(function (tick) {
        tick.style.width = "16px";
      });
    });
  }

  rulerGroups.forEach(function (group) {
    var link = group.querySelector(".ruler-major");
    var targetId = group.getAttribute("data-target");

    // Make the entire ruler group clickable to jump to its section
    group.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setActiveRuler(targetId);
        return;
      }
      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.replaceState) {
          history.replaceState(null, "", "#" + targetId);
        }
        setActiveRuler(targetId);
      }
    });

    if (link) {
      link.addEventListener("click", function () {
        setActiveRuler(targetId);
      });
    }
  });

  var scrollTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        updateActiveFromScroll();
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", updateActiveFromScroll, { passive: true });
  updateActiveFromScroll();

  // Scroll-reveal animations matching Vardaan's Framer Motion transitions
  function setupReveal(selector, cls, staggerMs) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(selector));
    nodes.forEach(function (el, idx) {
      el.classList.add(cls);
      if (staggerMs) {
        el.style.transitionDelay = Math.min(idx * staggerMs, 420) + "ms";
      }
    });
    return nodes;
  }

  var revealTargets = []
    .concat(setupReveal(".section-h", "reveal", 0))
    .concat(setupReveal(".section-dot", "reveal-dot", 0))
    .concat(setupReveal(".prose-block p", "reveal", 70))
    .concat(setupReveal(".links-bar", "reveal-left", 0))
    .concat(setupReveal(".skill-pill", "reveal-scale", 45))
    .concat(setupReveal(".projects-toolbar", "reveal", 0))
    .concat(setupReveal("#projectsContainer > *", "reveal", 80))
    .concat(setupReveal(".cp-card", "reveal", 90))
    .concat(setupReveal(".edu-card", "reveal", 0))
    .concat(setupReveal(".ach-group-title", "reveal-left", 0))
    .concat(setupReveal(".ach-card", "reveal-scale", 80))
    .concat(setupReveal(".contact-left, .contact-form-card", "reveal", 90));

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-in");
    });
  }
})();
