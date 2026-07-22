/* ==========================================================================
   Clínica Freitas & Wolf — main.js
   HTML/CSS/JS puro · IIFE · cada init protegido por safe()
   O conteúdo crítico já está no HTML; aqui apenas enriquecemos.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- helper: nunca deixa um erro quebrar o resto ---------- */
  function safe(fn, name) {
    try { fn(); }
    catch (e) { if (window.console) console.warn("[F&W] " + (name || "init") + " falhou:", e); }
  }

  var hasGSAP = typeof window.gsap !== "undefined";
  var hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";
  if (hasST) { safe(function () { gsap.registerPlugin(ScrollTrigger); }, "registerPlugin"); }

  /* ====================== SPLASH (rede de segurança JS) ====================== */
  function initSplash() {
    var splash = document.getElementById("splash");
    if (!splash) return;
    var hide = function () { splash.classList.add("is-hidden"); };
    // esconde por volta de 2,6s; o CSS tem um fallback próprio em 3,2s
    window.setTimeout(hide, 2600);
    // se a página já estava carregada, garante o hide mesmo assim
    window.addEventListener("load", function () { window.setTimeout(hide, 2600); });
  }

  /* ====================== NAV / BURGER ====================== */
  function initNav() {
    var nav = document.getElementById("nav");
    var burger = document.getElementById("burger");
    var links = document.getElementById("navLinks");
    if (!nav) return;

    var onScroll = function () {
      if (window.scrollY > 40) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (burger && links) {
      var close = function () {
        nav.classList.remove("menu-open");
        document.body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Abrir menu");
      };
      var toggle = function () {
        var open = nav.classList.toggle("menu-open");
        document.body.classList.toggle("menu-open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      };
      burger.addEventListener("click", toggle);
      // fecha ao clicar num link
      var as = links.querySelectorAll("a");
      for (var i = 0; i < as.length; i++) as[i].addEventListener("click", close);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") close();
      });
    }
  }

  /* ====================== REVEAL (IntersectionObserver + timeout) ====================== */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    var showAll = function () {
      for (var i = 0; i < els.length; i++) els[i].classList.add("in");
    };

    if (!("IntersectionObserver" in window)) { showAll(); return; }

    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        if (en.isIntersecting) {
          var el = en.target;
          // leve cascata dentro de um mesmo grid pai
          var parent = el.parentNode;
          var delay = 0;
          if (parent && parent.__revealIndex == null) parent.__revealIndex = 0;
          if (parent) { delay = (parent.__revealIndex % 6) * 55; parent.__revealIndex++; }
          (function (node, d) {
            window.setTimeout(function () { node.classList.add("in"); }, d);
          })(el, delay);
          io.unobserve(el);
        }
      }
    }, { rootMargin: "0px 0px 14% 0px", threshold: 0.05 });

    for (var i = 0; i < els.length; i++) io.observe(els[i]);

    // timeout de segurança: se algo não disparar, revela tudo
    window.setTimeout(showAll, 3200);
  }

  /* ====================== CONTADOR ANIMADO ====================== */
  function initCounters() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;

    var animate = function (el) {
      if (el.__counted) return; el.__counted = true;
      var raw = el.getAttribute("data-count");
      var isDecimal = raw.indexOf(",") !== -1;
      var target = parseFloat(raw.replace(",", "."));
      var suffix = el.getAttribute("data-suffix") || "";
      var dur = 1200, start = null;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = (isDecimal ? val.toFixed(1).replace(".", ",") : Math.round(val)) + suffix;
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = raw + suffix;
      };
      window.requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < nums.length; i++) animate(nums[i]);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { animate(entries[i].target); io.unobserve(entries[i].target); }
      }
    }, { threshold: 0.4 });
    for (var j = 0; j < nums.length; j++) io.observe(nums[j]);
  }

  /* ====================== PARALLAX SUAVE (galeria) ====================== */
  function initParallax() {
    var imgs = document.querySelectorAll("[data-parallax]");
    if (!imgs.length) return;

    if (hasST) {
      for (var i = 0; i < imgs.length; i++) {
        gsap.to(imgs[i], {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: imgs[i].parentNode, start: "top bottom", end: "bottom top", scrub: true }
        });
      }
      return;
    }

    // fallback leve sem GSAP
    var onScroll = function () {
      var vh = window.innerHeight;
      for (var i = 0; i < imgs.length; i++) {
        var r = imgs[i].getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        var prog = (r.top + r.height / 2 - vh / 2) / vh;
        imgs[i].style.transform = "translateY(" + (prog * -18) + "px)";
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ====================== GSAP: micro-enriquecimento ====================== */
  function initGSAP() {
    if (!hasST) return;
    // pequeno lift extra em títulos de seção (não substitui o reveal em CSS)
    var heads = document.querySelectorAll(".section-head h2");
    for (var i = 0; i < heads.length; i++) {
      gsap.from(heads[i], {
        y: 16, autoAlpha: 0, duration: 0.5, ease: "power2.out",
        scrollTrigger: { trigger: heads[i], start: "top 85%" }
      });
    }
  }

  /* ====================== FAB WHATSAPP (~5s) ====================== */
  function initFab() {
    var fab = document.getElementById("fab");
    if (!fab) return;
    window.setTimeout(function () { fab.classList.add("is-in"); }, 5000);
    // o rótulo some sozinho depois de aparecer
    window.setTimeout(function () { fab.classList.add("label-hidden"); }, 9000);
  }

  /* ====================== MANIFEST (enriquecimento opcional) ====================== */
  function initManifest() {
    var M = window.__FREITASWOLF__;
    if (!M) return;

    // Marca lateral
    var side = document.getElementById("sideLabel");
    if (side && M.brand && M.brand.sideLabel) side.textContent = M.brand.sideLabel;

    // Dentistas: se o manifest tiver dados, atualiza o texto já presente no HTML
    if (M.dentistas && M.dentistas.length) {
      var cards = document.querySelectorAll("#docsGrid .doc-card");
      for (var i = 0; i < cards.length && i < M.dentistas.length; i++) {
        var d = M.dentistas[i], c = cards[i];
        var h = c.querySelector("h3"); if (h && d.nome) h.textContent = d.nome;
        var role = c.querySelector(".doc-role"); if (role && d.titulo) role.textContent = d.titulo;
        var cro = c.querySelector(".doc-cro"); if (cro && d.cro) cro.textContent = d.cro;
        var p = c.querySelector("p"); if (p && d.bio) p.textContent = d.bio;
        var img = c.querySelector("img");
        if (img && d.image) { img.setAttribute("src", d.image); if (d.alt) img.setAttribute("alt", d.alt); }
      }
    }

    // Rodapé: nomes + CRO + responsável técnico
    var foot = document.getElementById("footDoctors");
    if (foot && M.dentistas && M.dentistas.length) {
      var html = "";
      for (var k = 0; k < M.dentistas.length; k++) {
        var dd = M.dentistas[k];
        html += (dd.nome || "") + " — " + (dd.titulo || "Cirurgião-dentista") + " · " + (dd.cro || "") + "<br />";
      }
      if (M.brand && M.brand.responsavelTecnico) html += M.brand.responsavelTecnico;
      foot.innerHTML = html;
    }
  }

  /* ====================== BOOT ====================== */
  function boot() {
    safe(initSplash, "splash");
    safe(initNav, "nav");
    safe(initManifest, "manifest");
    safe(initReveal, "reveal");
    safe(initCounters, "counters");
    safe(initParallax, "parallax");
    safe(initGSAP, "gsap");
    safe(initFab, "fab");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
