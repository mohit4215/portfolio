/**
 * MOHIT AGARWAL — CINEMATIC EDITORIAL DOSSIER PORTFOLIO
 * High-Precision Interaction Controller & Web Audio Micro-Haptics
 */

function initEditorialPortfolio() {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ==========================================
    // 0. SOUND DESIGN & MICRO-HAPTICS ENGINE (Pure Web Audio API)
    // ==========================================
    const SoundEngine = (() => {
        let audioCtx = null;
        let isSoundEnabled = false;
        let lastHoverTime = 0;

        try {
            const saved = localStorage.getItem('portfolio_sound_enabled');
            if (saved === 'true') {
                isSoundEnabled = true;
            }
        } catch (_) {}

        function getContext() {
            if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                audioCtx = new AudioContextClass();
            }
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            return audioCtx;
        }

        function vibrate(pattern) {
            if (!isSoundEnabled) return;
            if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                try { navigator.vibrate(pattern); } catch (_) {}
            }
        }

        function playHover() {
            if (!isSoundEnabled) return;
            const nowMs = performance.now();
            if (nowMs - lastHoverTime < 60) return;
            lastHoverTime = nowMs;

            const ctx = getContext();
            if (!ctx || ctx.state !== 'running') return;

            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(1100, now);
            osc.frequency.exponentialRampToValueAtTime(750, now + 0.015);

            gain.gain.setValueAtTime(0.02, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.018);
        }

        function playClick() {
            if (!isSoundEnabled) return;
            vibrate(8);

            const ctx = getContext();
            if (!ctx || ctx.state !== 'running') return;

            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.025);

            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.03);
        }

        function playSlide() {
            if (!isSoundEnabled) return;
            vibrate(10);

            const ctx = getContext();
            if (!ctx || ctx.state !== 'running') return;

            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(420, now);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.04);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1800, now);

            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.05);
        }

        function playPop() {
            if (!isSoundEnabled) return;
            vibrate([8, 16]);

            const ctx = getContext();
            if (!ctx || ctx.state !== 'running') return;

            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, now);
            osc.frequency.exponentialRampToValueAtTime(1320, now + 0.04);

            gain.gain.setValueAtTime(0.09, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.05);
        }

        function playModalOpen() {
            if (!isSoundEnabled) return;
            vibrate([10, 25, 10]);

            const ctx = getContext();
            if (!ctx || ctx.state !== 'running') return;

            const now = ctx.currentTime;
            const chord = [523.25, 659.25, 783.99];

            chord.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const startTime = now + idx * 0.025;
                const duration = 0.2;

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, startTime);

                gain.gain.setValueAtTime(0.001, startTime);
                gain.gain.linearRampToValueAtTime(0.06 / (idx + 1), startTime + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(startTime);
                osc.stop(startTime + duration);
            });
        }

        function playModalClose() {
            if (!isSoundEnabled) return;
            vibrate(10);

            const ctx = getContext();
            if (!ctx || ctx.state !== 'running') return;

            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(659.25, now);
            osc.frequency.exponentialRampToValueAtTime(392.00, now + 0.1);

            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.11);
        }

        function playActivationChime() {
            const ctx = getContext();
            if (!ctx) return;
            const notes = [659.25, 830.61, 987.77];
            const now = ctx.currentTime;

            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const startTime = now + idx * 0.06;
                const duration = 0.25;

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, startTime);

                gain.gain.setValueAtTime(0.001, startTime);
                gain.gain.linearRampToValueAtTime(0.08, startTime + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(startTime);
                osc.stop(startTime + duration);
            });
            vibrate([15, 30, 15]);
        }

        function toggle() {
            isSoundEnabled = !isSoundEnabled;
            try {
                localStorage.setItem('portfolio_sound_enabled', String(isSoundEnabled));
            } catch (_) {}

            if (isSoundEnabled) {
                playActivationChime();
            } else {
                vibrate(8);
            }
            return isSoundEnabled;
        }

        function isEnabled() {
            return isSoundEnabled;
        }

        return {
            getContext,
            toggle,
            isEnabled,
            playHover,
            playClick,
            playSlide,
            playPop,
            playModalOpen,
            playModalClose,
            vibrate
        };
    })();

    // 0B. SOUND TOGGLE UI
    const soundToggle = document.getElementById('sound-toggle');
    const soundLabel = document.getElementById('sound-label');

    function updateSoundUI(active) {
        if (!soundToggle) return;
        if (active) {
            soundToggle.classList.add('is-active');
            soundToggle.setAttribute('aria-pressed', 'true');
            soundToggle.setAttribute('title', 'Sound feedback enabled. Click to mute.');
            if (soundLabel) soundLabel.textContent = 'SOUND ON';
        } else {
            soundToggle.classList.remove('is-active');
            soundToggle.setAttribute('aria-pressed', 'false');
            soundToggle.setAttribute('title', 'Sound feedback muted. Click to enable.');
            if (soundLabel) soundLabel.textContent = 'SOUND OFF';
        }
    }

    if (soundToggle) {
        updateSoundUI(SoundEngine.isEnabled());
        soundToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const newState = SoundEngine.toggle();
            updateSoundUI(newState);
        });
    }

    // ==========================================
    // 1. PRELOADER DISMISSAL
    // ==========================================
    let isPreloaderDismissed = false;
    function dismissPreloader() {
        if (isPreloaderDismissed) return;
        isPreloaderDismissed = true;
        document.body.classList.remove('is-loading');
        const introLoader = document.getElementById('intro-loader');
        if (introLoader) {
            introLoader.classList.add('is-hidden');
            setTimeout(() => {
                introLoader.style.display = 'none';
            }, 1000);
        }
    }

    // Extended duration for cinematic calligraphic stroke drawing
    const minDisplayTime = prefersReducedMotion ? 400 : 3600;
    const preloaderStart = performance.now();

    function scheduleDismissal() {
        const elapsed = performance.now() - preloaderStart;
        const wait = Math.max(0, minDisplayTime - elapsed);
        setTimeout(dismissPreloader, wait);
    }

    if (document.readyState === 'complete') {
        scheduleDismissal();
    } else {
        window.addEventListener('load', scheduleDismissal);
        setTimeout(dismissPreloader, 4200);
    }

    // Allow instant skip on click or keypress
    const introLoaderEl = document.getElementById('intro-loader');
    if (introLoaderEl) {
        introLoaderEl.addEventListener('click', dismissPreloader);
    }
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
            dismissPreloader();
        }
    });

    // ==========================================
    // 2. SCROLL PROGRESS & DYNAMIC WASHER
    // ==========================================
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const siteNav = document.getElementById('site-nav');
    const heroScrollCue = document.getElementById('hero-scroll-cue');
    const timelineStage = document.getElementById('timeline-stage');
    const timelineRailFill = document.getElementById('timeline-rail-fill');
    const timelineTraveler = document.getElementById('timeline-traveler');
    let lastScrollY = window.pageYOffset || 0;

    let scrollTicking = false;
    const updateScrollMetrics = () => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = totalHeight > 0 ? Math.min(100, Math.max(0, (scrollY / totalHeight) * 100)) : 0;

        // Top progress bar
        if (scrollProgressBar) {
            scrollProgressBar.style.width = `${pct}%`;
        }

        // Header scrolled class
        if (siteNav) {
            siteNav.classList.toggle('scrolled', scrollY > 60);
        }

        // Scroll-driven Timeline Vehicle (Plane / Bus / Car)
        if (timelineStage && timelineRailFill && timelineTraveler) {
            const rect = timelineStage.getBoundingClientRect();
            const winH = window.innerHeight || 800;
            const rawProgress = rect.height > 0 ? ((winH * 0.52) - rect.top) / rect.height : 0;
            const progress = Math.min(1, Math.max(0, rawProgress));
            const clampedPct = (4 + progress * 92).toFixed(2);

            timelineRailFill.style.height = `${clampedPct}%`;
            timelineTraveler.style.top = `${clampedPct}%`;

            if (scrollY < lastScrollY - 2) {
                timelineTraveler.classList.add('is-scrolling-up');
            } else if (scrollY > lastScrollY + 2) {
                timelineTraveler.classList.remove('is-scrolling-up');
            }
        }
        lastScrollY = scrollY;

        // Scroll cue flip
        if (heroScrollCue) {
            if (pct > 88) {
                heroScrollCue.classList.add('flip');
                const label = document.getElementById('cue-label');
                if (label) label.textContent = 'TOP';
                heroScrollCue.setAttribute('href', '#top');
            } else {
                heroScrollCue.classList.remove('flip');
                const label = document.getElementById('cue-label');
                if (label) label.textContent = 'SCROLL';
                heroScrollCue.setAttribute('href', '#roles');
            }
        }

        scrollTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollMetrics);
            scrollTicking = true;
        }
    }, { passive: true });
    updateScrollMetrics();

    // ==========================================
    // 3. INTERACTIVE HERO ARCHITECTURE CONSOLE & SPOTLIGHT CARDS
    // ==========================================
    const archScreen = document.getElementById('arch-console-screen');
    const archTabs = document.querySelectorAll('.arch-tab-btn');

    const archModes = {
        mlops: `
            <div class="arch-pipeline-flow">
                <div class="pipeline-node">
                    <span class="node-tag">INGEST</span>
                    <span class="node-name">PyTorch + OpenCV</span>
                    <span class="node-meta">15,420+ assets</span>
                </div>
                <span class="pipeline-arrow" aria-hidden="true">→</span>
                <div class="pipeline-node node-accent">
                    <span class="node-tag">EMBED</span>
                    <span class="node-name">FastEmbed 512d</span>
                    <span class="node-meta">Batch workers</span>
                </div>
                <span class="pipeline-arrow" aria-hidden="true">→</span>
                <div class="pipeline-node">
                    <span class="node-tag">RETRIEVE</span>
                    <span class="node-name">Qdrant Vector DB</span>
                    <span class="node-meta">&lt; 38ms p95</span>
                </div>
            </div>
            <div class="arch-metrics-strip">
                <div class="arch-metric">
                    <span class="am-label">INFERENCE P95</span>
                    <span class="am-val text-cyan">&lt; 38ms</span>
                </div>
                <div class="arch-metric">
                    <span class="am-label">CONTAINERIZED</span>
                    <span class="am-val">Docker · K8s</span>
                </div>
                <div class="arch-metric">
                    <span class="am-label">LEADERSHIP</span>
                    <span class="am-val text-gold">SoS Lead · Omnikon</span>
                </div>
            </div>
        `,
        fullstack: `
            <div class="arch-pipeline-flow">
                <div class="pipeline-node">
                    <span class="node-tag">FRONTEND</span>
                    <span class="node-name">Next.js 14 SSR</span>
                    <span class="node-meta">TypeScript · Tailwind</span>
                </div>
                <span class="pipeline-arrow" aria-hidden="true">→</span>
                <div class="pipeline-node node-accent">
                    <span class="node-tag">CMS / API</span>
                    <span class="node-name">Payload + FastAPI</span>
                    <span class="node-meta">WebSockets &amp; Auth</span>
                </div>
                <span class="pipeline-arrow" aria-hidden="true">→</span>
                <div class="pipeline-node">
                    <span class="node-tag">STORAGE</span>
                    <span class="node-name">PostgreSQL</span>
                    <span class="node-meta">AKGEC &amp; Conclave</span>
                </div>
            </div>
            <div class="arch-metrics-strip">
                <div class="arch-metric">
                    <span class="am-label">PORTAL LATENCY</span>
                    <span class="am-val text-cyan">&lt; 45ms</span>
                </div>
                <div class="arch-metric">
                    <span class="am-label">EVENT SCALE</span>
                    <span class="am-val">2,500+ Attendees</span>
                </div>
                <div class="arch-metric">
                    <span class="am-label">NATIONAL RANK</span>
                    <span class="am-val text-gold">SIH Internal Qualifier</span>
                </div>
            </div>
        `,
        beyond: `
            <div class="arch-pipeline-flow">
                <div class="pipeline-node">
                    <span class="node-tag">MUSIC</span>
                    <span class="node-name">Solo Flute Artist</span>
                    <span class="node-meta">IIT Delhi Rendezvous</span>
                </div>
                <span class="pipeline-arrow" aria-hidden="true">·</span>
                <div class="pipeline-node node-accent">
                    <span class="node-tag">ATHLETICS</span>
                    <span class="node-name">Powerlifting</span>
                    <span class="node-meta">Open Bronze Medalist</span>
                </div>
                <span class="pipeline-arrow" aria-hidden="true">·</span>
                <div class="pipeline-node">
                    <span class="node-tag">IMPACT</span>
                    <span class="node-name">RHA &amp; Slum Swaraj</span>
                    <span class="node-meta">Teaching &amp; Outreach</span>
                </div>
            </div>
            <div class="arch-metrics-strip">
                <div class="arch-metric">
                    <span class="am-label">ACADEMICS</span>
                    <span class="am-val text-cyan">8.48 CGPA</span>
                </div>
                <div class="arch-metric">
                    <span class="am-label">CREATOR</span>
                    <span class="am-val">@madhavhumohitkrluga</span>
                </div>
                <div class="arch-metric">
                    <span class="am-label">MENTORSHIP</span>
                    <span class="am-val text-gold">30+ SIH Teams</span>
                </div>
            </div>
        `
    };

    if (archScreen && archTabs.length) {
        archTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const mode = tab.getAttribute('data-arch-mode');
                if (!mode || !archModes[mode]) return;
                SoundEngine.playClick();
                archTabs.forEach((t) => {
                    t.classList.remove('is-active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('is-active');
                tab.setAttribute('aria-selected', 'true');
                archScreen.innerHTML = archModes[mode];
            });
        });
    }

    // Mouse-tracking spotlight glow on capability cards
    const spotlightCards = document.querySelectorAll('.spotlight-card');
    spotlightCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    // ==========================================
    // 4. FULL-SCREEN PARCHMENT MENU
    // ==========================================
    const menuOverlay = document.getElementById('menu-overlay');
    const menuBtn = document.getElementById('nav-menu-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const menuBackdrop = document.getElementById('menu-backdrop');
    const menuLinks = document.querySelectorAll('.menu-link');

    function openMenu() {
        if (!menuOverlay) return;
        SoundEngine.playSlide();
        menuOverlay.classList.add('is-open');
        menuOverlay.removeAttribute('inert');
        menuBtn?.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        if (!menuOverlay || !menuOverlay.classList.contains('is-open')) return;
        SoundEngine.playClick();
        menuOverlay.classList.remove('is-open');
        menuOverlay.setAttribute('inert', '');
        menuBtn?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (menuBtn) menuBtn.addEventListener('click', openMenu);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
    if (menuBackdrop) menuBackdrop.addEventListener('click', closeMenu);

    menuLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            closeMenu();
        });
    });

    // ==========================================
    // 5. PROJECT & EXPERIENCE CATEGORY FILTERS
    // ==========================================
    const projectFilterBtns = document.querySelectorAll('#project-filter-bar .filter-pill');
    const projectSlides = document.querySelectorAll('#projects .proj-card');

    projectFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            SoundEngine.playClick();

            projectFilterBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            projectSlides.forEach((slide) => {
                const cats = (slide.getAttribute('data-category') || '').split(' ');
                const match = filter === 'all' || cats.includes(filter);
                slide.classList.toggle('is-filtered-out', !match);
            });
        });
    });

    const expFilterBtns = document.querySelectorAll('#exp-filter-bar .filter-pill');
    const expRows = document.querySelectorAll('#experience .exp-dark-card');

    // Timeline vehicle mode switcher (Plane / Bus / Car)
    const vehicleBtns = document.querySelectorAll('#vehicle-switcher .vehicle-btn');
    vehicleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-vehicle');
            if (!mode || !timelineTraveler) return;
            SoundEngine.playClick();
            vehicleBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            timelineTraveler.setAttribute('data-vehicle', mode);
        });
    });

    expFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-exp-filter');
            SoundEngine.playClick();

            expFilterBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            expRows.forEach((row) => {
                const cat = row.getAttribute('data-exp-cat') || '';
                const match = filter === 'all' || cat === filter;
                row.classList.toggle('is-filtered-out', !match);
            });
        });
    });

    // ==========================================
    // 6. ACHIEVEMENTS CAROUSEL SLIDER
    // ==========================================
    const achieveTrack = document.getElementById('achieve-track');
    const achieveViewport = document.getElementById('achieve-viewport');
    const achievePrevBtn = document.getElementById('achieve-prev-btn');
    const achieveNextBtn = document.getElementById('achieve-next-btn');
    const achieveFill = document.getElementById('achieve-progress-fill');
    const achieveCounter = document.getElementById('achieve-counter');
    const achieveCards = document.querySelectorAll('.achieve-card');

    let currentAchieveIdx = 0;
    const totalAchieve = achieveCards.length || 8;

    function updateAchieveSlider(index) {
        currentAchieveIdx = Math.max(0, Math.min(totalAchieve - 1, index));
        const cardWidth = 360 + 28; // width + gap
        if (achieveViewport) {
            achieveViewport.scrollTo({
                left: currentAchieveIdx * cardWidth,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        }
        if (achieveFill) {
            achieveFill.style.width = `${((currentAchieveIdx + 1) / totalAchieve) * 100}%`;
        }
        if (achieveCounter) {
            achieveCounter.textContent = `${currentAchieveIdx + 1} / ${totalAchieve}`;
        }
    }

    if (achievePrevBtn) {
        achievePrevBtn.addEventListener('click', () => {
            SoundEngine.playClick();
            updateAchieveSlider(currentAchieveIdx - 1);
        });
    }
    if (achieveNextBtn) {
        achieveNextBtn.addEventListener('click', () => {
            SoundEngine.playClick();
            updateAchieveSlider(currentAchieveIdx + 1);
        });
    }

    // ==========================================
    // 7. ARCHIVAL GALLERY FILTERS & LIGHTBOX
    // ==========================================
    const galleryFilterBtns = document.querySelectorAll('#gallery-filter-bar .filter-pill');
    const galleryCards = document.querySelectorAll('.gallery-card');
    const galleryLightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
    const lightboxNextBtn = document.getElementById('lightbox-next-btn');
    const lightboxCounter = document.getElementById('lightbox-counter');

    let activeGalleryIdx = 0;

    function getVisibleGalleryCards() {
        return Array.from(galleryCards).filter((c) => !c.classList.contains('is-filtered-out'));
    }

    galleryFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-gallery-filter');
            SoundEngine.playClick();

            galleryFilterBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            galleryCards.forEach((card) => {
                const cat = card.getAttribute('data-gallery-cat') || '';
                const match = filter === 'all' || cat === filter;
                card.classList.toggle('is-filtered-out', !match);
            });
        });
    });

    function openGallery(idx) {
        const visible = getVisibleGalleryCards();
        if (!galleryLightbox || !visible[idx]) return;
        activeGalleryIdx = idx;
        const card = visible[idx];
        const fullSrc = card.getAttribute('data-img');
        const cap = card.getAttribute('data-caption') || 'Verification Evidence';

        if (lightboxImg) lightboxImg.src = fullSrc;
        if (lightboxCaption) lightboxCaption.textContent = cap;
        if (lightboxCounter) lightboxCounter.textContent = `${activeGalleryIdx + 1} / ${visible.length}`;

        SoundEngine.playModalOpen();
        galleryLightbox.classList.add('is-open');
        galleryLightbox.removeAttribute('inert');
        document.body.style.overflow = 'hidden';
    }

    function closeGallery() {
        if (!galleryLightbox || !galleryLightbox.classList.contains('is-open')) return;
        SoundEngine.playModalClose();
        galleryLightbox.classList.remove('is-open');
        galleryLightbox.setAttribute('inert', '');
        document.body.style.overflow = '';
    }

    galleryCards.forEach((card) => {
        card.addEventListener('click', () => {
            const visible = getVisibleGalleryCards();
            const vIdx = visible.indexOf(card);
            openGallery(vIdx >= 0 ? vIdx : 0);
        });
    });

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeGallery);
    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', () => {
            SoundEngine.playClick();
            const visible = getVisibleGalleryCards();
            if (!visible.length) return;
            const nextIdx = (activeGalleryIdx - 1 + visible.length) % visible.length;
            openGallery(nextIdx);
        });
    }
    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', () => {
            SoundEngine.playClick();
            const visible = getVisibleGalleryCards();
            if (!visible.length) return;
            const nextIdx = (activeGalleryIdx + 1) % visible.length;
            openGallery(nextIdx);
        });
    }

    // ==========================================
    // 8. SHOWREEL MODAL
    // ==========================================
    const showreelBtn = document.getElementById('hero-showreel-btn');
    const showreelModal = document.getElementById('showreel-modal');
    const showreelCloseBtn = document.getElementById('showreel-close-btn');

    if (showreelBtn && showreelModal) {
        showreelBtn.addEventListener('click', () => {
            SoundEngine.playModalOpen();
            showreelModal.classList.add('is-open');
            showreelModal.removeAttribute('inert');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeShowreel() {
        if (!showreelModal || !showreelModal.classList.contains('is-open')) return;
        SoundEngine.playModalClose();
        showreelModal.classList.remove('is-open');
        showreelModal.setAttribute('inert', '');
        document.body.style.overflow = '';
    }

    if (showreelCloseBtn) showreelCloseBtn.addEventListener('click', closeShowreel);

    // ==========================================
    // 9. CASE STUDY LIGHTBOX MODAL
    // ==========================================
    const projectModal = document.getElementById('project-modal');
    const projectModalClose = document.getElementById('project-modal-close-btn');
    const projectCaseBtns = document.querySelectorAll('.project-case-btn');
    const projectTitleEl = document.getElementById('project-modal-title');
    const projectContextEl = document.getElementById('project-modal-context');
    const projectDescEl = document.getElementById('project-modal-desc');
    const projectPillsEl = document.getElementById('project-modal-pills');
    const projectContactLink = document.getElementById('project-modal-contact-link');

    const projectData = {
        'akg-portal': {
            title: 'AKG University Web Portal',
            context: 'Official University Web Platform · AKGEC',
            desc: 'Engineered a modern, full-stack university web portal utilizing Next.js and Payload CMS for scalable and efficient content management. Designed for high concurrency and structured role-based administrative publishing.',
            pills: ['Next.js 14', 'Payload CMS', 'TypeScript', 'Tailwind CSS', 'Production Architecture']
        },
        'waste-routing': {
            title: 'Predictive Waste-Routing Engine',
            context: 'WasteChakra 2026 · IIT Delhi Round 2 Qualifier',
            desc: 'Conceptualized and designed an intelligent route-prediction and capacity-allocation engine for WasteChakra 2026 at IIT Delhi. Leveraged OpenCV bin telemetry and heuristics to minimize municipal carbon footprints.',
            pills: ['Python', 'MLOps', 'OpenCV', 'Fleet Optimization', 'Heuristics']
        },
        'study-partner': {
            title: 'StudyPartner EdTech Ecosystem',
            context: 'Collaborative Learning Platform · AKTU',
            desc: 'Engineered an LLM-assisted collaborative learning hub tailored for AKTU students. Features WebSocket-powered synchronized focus rooms, real-time voice discussions, and syllabus Q&A with Gemini API.',
            pills: ['FastAPI', 'WebSockets', 'PostgreSQL', 'Gemini API', 'Mini Project']
        },
        'sutram': {
            title: 'Sutram — Algorithmic Innovation',
            context: 'Smart India Hackathon (SIH) · Internal Qualifier',
            desc: 'Successfully qualified the Internal Smart India Hackathon (SIH) with the proposed solution named "Sutram", developing a targeted algorithmic approach to solve national Problem Statement 168.',
            pills: ['Problem Statement 168', 'Algorithmic Formulation', 'SIH Qualifier', 'System Modeling']
        },
        'startup-conclave': {
            title: 'Startup Conclave Official Platform',
            context: 'Official Campus Event Presence · AKGEC',
            desc: 'Designed and deployed a dynamic, highly responsive event website for the upcoming AKGEC Startup Conclave, facilitating agenda discovery, keynote listings, and attendee ticketing.',
            pills: ['React', 'Next.js', 'Tailwind CSS', 'High Concurrency', 'Production']
        },
        'campus-vision': {
            title: 'Enterprise Vision & RAG Infrastructure',
            context: 'Production Multimodal Inference Pipeline',
            desc: 'Production multimodal inference and vector retrieval architecture processing over 15k+ high-resolution assets with FastEmbed embeddings, sub-50ms Qdrant lookups, and Dockerized microservice workers.',
            pills: ['Python', 'PyTorch', 'Qdrant', 'Docker', 'FastEmbed']
        }
    };

    function openProjectModal(key) {
        if (!projectModal) return;
        const data = projectData[key] || projectData['akg-portal'];

        if (projectTitleEl) projectTitleEl.textContent = data.title;
        if (projectContextEl) projectContextEl.textContent = data.context;
        if (projectDescEl) projectDescEl.textContent = data.desc;
        if (projectContactLink) {
            projectContactLink.href = `mailto:mohitagarwal4215@gmail.com?subject=Inquiry regarding ${encodeURIComponent(data.title)}`;
        }

        if (projectPillsEl) {
            projectPillsEl.innerHTML = '';
            data.pills.forEach((p) => {
                const span = document.createElement('span');
                span.textContent = p;
                projectPillsEl.appendChild(span);
            });
        }

        SoundEngine.playModalOpen();
        projectModal.classList.add('is-open');
        projectModal.removeAttribute('inert');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        if (!projectModal || !projectModal.classList.contains('is-open')) return;
        SoundEngine.playModalClose();
        projectModal.classList.remove('is-open');
        projectModal.setAttribute('inert', '');
        document.body.style.overflow = '';
    }

    projectCaseBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-project');
            openProjectModal(key);
        });
    });

    if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);

    // ==========================================
    // 10. GLASS TOAST NOTIFICATION SYSTEM
    // ==========================================
    const toastContainer = document.getElementById('toast-container');

    function showToast(title, description, duration = 3500) {
        if (!toastContainer) return;
        SoundEngine.playPop();

        const toast = document.createElement('div');
        toast.className = 'glass-toast';
        toast.setAttribute('role', 'alert');
        toast.innerHTML = `
            <div class="toast-icon-wrap" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                ${description ? `<div class="toast-desc">${description}</div>` : ''}
            </div>
            <button type="button" class="toast-close-btn" aria-label="Dismiss toast">✕</button>
            <div class="toast-progress" style="animation-duration: ${duration}ms;"></div>
        `;

        toastContainer.appendChild(toast);

        window.requestAnimationFrame(() => {
            toast.classList.add('is-visible');
        });

        let dismissTimeout = null;
        const dismissToast = () => {
            if (dismissTimeout) clearTimeout(dismissTimeout);
            toast.classList.remove('is-visible');
            toast.classList.add('is-hiding');
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 260);
        };

        const closeBtn = toast.querySelector('.toast-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                SoundEngine.playClick();
                dismissToast();
            });
        }

        dismissTimeout = setTimeout(dismissToast, duration);
    }

    // ==========================================
    // 11. ONE-CLICK EMAIL CLIPBOARD COPY
    // ==========================================
    async function copyEmailAddress(triggerBtn) {
        const email = 'mohitagarwal4215@gmail.com';
        let copied = false;

        if (navigator.clipboard) {
            try {
                await navigator.clipboard.writeText(email);
                copied = true;
            } catch (_) {}
        }

        if (!copied) {
            try {
                const textArea = document.createElement('textarea');
                textArea.value = email;
                textArea.setAttribute('readonly', '');
                textArea.style.position = 'fixed';
                textArea.style.left = '-9999px';
                document.body.appendChild(textArea);
                textArea.select();
                copied = document.execCommand('copy');
                document.body.removeChild(textArea);
            } catch (_) {}
        }

        showToast('Email Copied to Clipboard!', `${email} is ready to paste.`);

        if (triggerBtn) {
            const labelSpan = triggerBtn.querySelector('#hero-copy-email-text, #contact-copy-email-text, span');
            if (labelSpan) {
                const originalText = labelSpan.textContent;
                labelSpan.textContent = 'COPIED!';
                setTimeout(() => {
                    labelSpan.textContent = originalText;
                }, 2200);
            }
        }
    }

    const heroCopyBtn = document.getElementById('hero-copy-email-btn');
    if (heroCopyBtn) {
        heroCopyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            copyEmailAddress(heroCopyBtn);
        });
    }

    const contactCopyBtn = document.getElementById('contact-copy-email-btn');
    if (contactCopyBtn) {
        contactCopyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            copyEmailAddress(contactCopyBtn);
        });
    }

    // ==========================================
    // 12. RECRUITER FAST-TRACK MODAL
    // ==========================================
    const recruiterModal = document.getElementById('recruiter-modal');
    const recruiterCloseBtn = document.getElementById('recruiter-modal-close');
    const recruiterCopyBtn = document.getElementById('recruiter-copy-email-btn');
    const heroRecruiterBtn = document.getElementById('hero-recruiter-btn');

    function openRecruiterModal() {
        if (!recruiterModal) return;
        SoundEngine.playModalOpen();
        recruiterModal.classList.add('is-open');
        recruiterModal.removeAttribute('inert');
        document.body.style.overflow = 'hidden';
    }

    function closeRecruiterModal() {
        if (!recruiterModal || !recruiterModal.classList.contains('is-open')) return;
        SoundEngine.playModalClose();
        recruiterModal.classList.remove('is-open');
        recruiterModal.setAttribute('inert', '');
        document.body.style.overflow = '';
    }

    if (heroRecruiterBtn) heroRecruiterBtn.addEventListener('click', openRecruiterModal);
    if (recruiterCloseBtn) recruiterCloseBtn.addEventListener('click', closeRecruiterModal);
    if (recruiterCopyBtn) {
        recruiterCopyBtn.addEventListener('click', () => copyEmailAddress(recruiterCopyBtn));
    }

    // ==========================================
    // 13. COMMAND PALETTE (⌘K / Ctrl+K)
    // ==========================================
    const cmdModal = document.getElementById('cmd-palette-modal');
    const cmdBackdrop = document.getElementById('cmd-palette-backdrop');
    const cmdInput = document.getElementById('cmd-palette-search-input');
    const cmdResults = document.getElementById('cmd-palette-results');
    const cmdCloseBtn = document.getElementById('cmd-palette-close');
    const cmdOpenBtn = document.getElementById('cmd-palette-btn');

    const COMMANDS = [
        { id: 'nav-home', group: 'Navigation', title: 'Home / Hero', desc: 'Jump to top intro statement', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', action: 'jump', target: '#top', badge: 'Jump ↵' },
        { id: 'nav-roles', group: 'Navigation', title: 'Capabilities & Roles', desc: 'MLOps, Full-Stack, AI RAG, Vision', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', action: 'jump', target: '#roles', badge: 'Jump ↵' },
        { id: 'nav-projects', group: 'Navigation', title: 'Featured Works', desc: 'AKG Portal, Waste-Routing, StudyPartner, Sutram', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', action: 'jump', target: '#projects', badge: 'Jump ↵' },
        { id: 'nav-exp', group: 'Navigation', title: 'Experience Timeline', desc: 'Omnikon, SoS HR Lead, SIH Coordinator', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', action: 'jump', target: '#experience', badge: 'Jump ↵' },
        { id: 'nav-achieve', group: 'Navigation', title: 'Achievements & Milestones', desc: 'TechXtract Winner, WasteChakra R2, 8.48 CGPA', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z', action: 'jump', target: '#achievements', badge: 'Jump ↵' },
        { id: 'nav-gallery', group: 'Navigation', title: 'Archival Gallery', desc: 'DTU, IIT Delhi, Certifications evidence', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', action: 'jump', target: '#gallery', badge: 'Jump ↵' },
        { id: 'nav-contact', group: 'Navigation', title: 'Contact Section', desc: 'Send message, social links & email', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', action: 'jump', target: '#contact', badge: 'Jump ↵' },
        
        { id: 'act-email', group: 'Quick Actions', title: 'Copy Email Address', desc: 'mohitagarwal4215@gmail.com', icon: 'M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z', action: 'copy-email', badge: 'Copy ↵' },
        { id: 'act-resume', group: 'Quick Actions', title: 'Download Resume / CV (PDF)', desc: 'Official Mohit_Agarwal_Resume.pdf', icon: 'M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', action: 'download-resume', badge: 'Download ↵' },
        { id: 'act-sound', group: 'Quick Actions', title: 'Toggle Interaction Sound FX', desc: 'Pure Web Audio tactile feedback', icon: 'M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14M11 5L6 9H2v6h4l5 4V5z', action: 'toggle-sound', badge: 'Toggle ↵' },
        { id: 'act-github', group: 'Quick Actions', title: 'Open GitHub Profile', desc: 'https://github.com/mohit4215', icon: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14', action: 'link', target: 'https://github.com/mohit4215', badge: 'Open ↗' },
        { id: 'act-linkedin', group: 'Quick Actions', title: 'Open LinkedIn Profile', desc: 'https://www.linkedin.com/in/mohit-agarwal-48b59a259/', icon: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14', action: 'link', target: 'https://www.linkedin.com/in/mohit-agarwal-48b59a259/', badge: 'Open ↗' },

        { id: 'act-recruiter', group: 'Recruiter Fast-Track', title: 'Recruiter Snapshot (Bio & CGPA)', desc: 'CGPA 8.48 · MLOps & Full-Stack · Graduating 2026', icon: 'M13 10V3L4 14h7v7l9-11h-7z', action: 'recruiter', badge: 'View ↵' }
    ];

    let filteredCommands = [...COMMANDS];
    let selectedCommandIndex = 0;

    function renderCommandResults() {
        if (!cmdResults) return;
        if (filteredCommands.length === 0) {
            cmdResults.innerHTML = `
                <div style="padding: 2.5rem 1rem; text-align: center; color: var(--fg-muted); font-size: 0.88rem;">
                    <span>No commands found matching "${cmdInput ? cmdInput.value : ''}"</span>
                </div>
            `;
            return;
        }

        let html = '';
        let lastGroup = null;

        filteredCommands.forEach((cmd, idx) => {
            if (cmd.group !== lastGroup) {
                lastGroup = cmd.group;
                html += `<div class="cmd-group-title">${cmd.group}</div>`;
            }
            const isSelected = idx === selectedCommandIndex;
            html += `
                <div class="cmd-item ${isSelected ? 'is-selected' : ''}" data-idx="${idx}" role="option" aria-selected="${isSelected}">
                    <div class="cmd-item-left">
                        <div class="cmd-item-icon-box" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="${cmd.icon}"/>
                            </svg>
                        </div>
                        <div class="cmd-item-text">
                            <span class="cmd-item-title">${cmd.title}</span>
                            <span class="cmd-item-desc">${cmd.desc}</span>
                        </div>
                    </div>
                    <span class="cmd-item-action-badge">${cmd.badge}</span>
                </div>
            `;
        });

        cmdResults.innerHTML = html;

        const selectedEl = cmdResults.querySelector('.cmd-item.is-selected');
        if (selectedEl) selectedEl.scrollIntoView({ block: 'nearest' });

        const itemEls = cmdResults.querySelectorAll('.cmd-item');
        itemEls.forEach((el) => {
            const idx = parseInt(el.getAttribute('data-idx'), 10);
            el.addEventListener('mouseenter', () => {
                if (selectedCommandIndex !== idx) {
                    selectedCommandIndex = idx;
                    itemEls.forEach((item, i) => item.classList.toggle('is-selected', i === idx));
                    SoundEngine.playHover();
                }
            });
            el.addEventListener('click', () => {
                executeCommand(filteredCommands[idx]);
            });
        });
    }

    function executeCommand(cmd) {
        if (!cmd) return;
        SoundEngine.playClick();
        closeCmdPalette();

        setTimeout(() => {
            switch (cmd.action) {
                case 'jump': {
                    const target = document.querySelector(cmd.target);
                    if (target) {
                        SoundEngine.playSlide();
                        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                    }
                    break;
                }
                case 'copy-email': {
                    copyEmailAddress();
                    break;
                }
                case 'download-resume': {
                    const a = document.createElement('a');
                    a.href = 'resume.pdf';
                    a.download = 'Mohit_Agarwal_Resume.pdf';
                    a.target = '_blank';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    showToast('Downloading Resume', 'Mohit_Agarwal_Resume.pdf is downloading.');
                    break;
                }
                case 'toggle-sound': {
                    const state = SoundEngine.toggle();
                    updateSoundUI(state);
                    showToast(state ? 'Sound Effects Enabled' : 'Sound Effects Muted', state ? 'Pure Web Audio tactile feedback is active.' : 'Audio micro-haptics disabled.');
                    break;
                }
                case 'link': {
                    window.open(cmd.target, '_blank', 'noopener,noreferrer');
                    break;
                }
                case 'recruiter': {
                    openRecruiterModal();
                    break;
                }
            }
        }, 120);
    }

    function filterCommands(query) {
        const q = (query || '').toLowerCase().trim();
        if (!q) {
            filteredCommands = [...COMMANDS];
        } else {
            filteredCommands = COMMANDS.filter(cmd =>
                cmd.title.toLowerCase().includes(q) ||
                cmd.desc.toLowerCase().includes(q) ||
                cmd.group.toLowerCase().includes(q) ||
                (cmd.target && cmd.target.toLowerCase().includes(q))
            );
        }
        selectedCommandIndex = 0;
        renderCommandResults();
    }

    function openCmdPalette() {
        if (!cmdModal) return;
        SoundEngine.playModalOpen();
        cmdModal.removeAttribute('inert');
        cmdModal.classList.add('is-open');
        document.body.style.overflow = 'hidden';

        if (cmdInput) {
            cmdInput.value = '';
            filterCommands('');
            setTimeout(() => cmdInput.focus(), 50);
        }
    }

    function closeCmdPalette() {
        if (!cmdModal || !cmdModal.classList.contains('is-open')) return;
        SoundEngine.playModalClose();
        cmdModal.classList.remove('is-open');
        cmdModal.setAttribute('inert', '');
        document.body.style.overflow = '';
    }

    if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmdPalette);
    if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', closeCmdPalette);
    if (cmdBackdrop) cmdBackdrop.addEventListener('click', closeCmdPalette);

    if (cmdInput) {
        cmdInput.addEventListener('input', (e) => filterCommands(e.target.value));
    }

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
        const isCmdK = (isMac && e.metaKey && e.key.toLowerCase() === 'k') || (!isMac && e.ctrlKey && e.key.toLowerCase() === 'k');
        const isSlash = e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);

        if (isCmdK || isSlash) {
            e.preventDefault();
            if (cmdModal && cmdModal.classList.contains('is-open')) {
                closeCmdPalette();
            } else {
                openCmdPalette();
            }
            return;
        }

        if (e.key === 'Escape') {
            closeCmdPalette();
            closeRecruiterModal();
            closeProjectModal();
            closeGallery();
            closeShowreel();
            closeMenu();
            return;
        }

        if (cmdModal && cmdModal.classList.contains('is-open')) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (filteredCommands.length > 0) {
                    selectedCommandIndex = (selectedCommandIndex + 1) % filteredCommands.length;
                    renderCommandResults();
                    SoundEngine.playHover();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (filteredCommands.length > 0) {
                    selectedCommandIndex = (selectedCommandIndex - 1 + filteredCommands.length) % filteredCommands.length;
                    renderCommandResults();
                    SoundEngine.playHover();
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredCommands.length > 0 && filteredCommands[selectedCommandIndex]) {
                    executeCommand(filteredCommands[selectedCommandIndex]);
                }
            }
        }

        if (galleryLightbox && galleryLightbox.classList.contains('is-open')) {
            const visible = getVisibleGalleryCards();
            if (!visible.length) return;
            if (e.key === 'ArrowLeft') {
                const nextIdx = (activeGalleryIdx - 1 + visible.length) % visible.length;
                openGallery(nextIdx);
            } else if (e.key === 'ArrowRight') {
                const nextIdx = (activeGalleryIdx + 1) % visible.length;
                openGallery(nextIdx);
            }
        }
    });

    // ==========================================
    // 14. CONTACT FORM TRANSMISSION
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const btnSubmit = document.getElementById('contact-submit-btn');
    const btnText = document.getElementById('contact-submit-text');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            SoundEngine.playClick();

            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const messageInput = document.getElementById('contact-msg');

            const nameVal = nameInput ? nameInput.value.trim() : '';
            const emailVal = emailInput ? emailInput.value.trim() : '';
            const messageVal = messageInput ? messageInput.value.trim() : '';

            if (!nameVal || !emailVal || !messageVal) {
                if (formFeedback) {
                    formFeedback.innerHTML = `<span style="color:#f87171;">Please fill out all fields before sending.</span>`;
                }
                return;
            }

            const originalText = btnText ? btnText.textContent : 'TRANSMIT MESSAGE';
            if (btnText) btnText.textContent = 'TRANSMITTING...';
            if (btnSubmit) btnSubmit.disabled = true;

            try {
                const response = await fetch("https://formsubmit.co/ajax/mohitagarwal4215@gmail.com", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: nameVal,
                        email: emailVal,
                        message: messageVal,
                        _subject: `New Portfolio Inquiry from ${nameVal}`,
                        _template: 'table'
                    })
                });

                const data = await response.json().catch(() => ({}));

                if (response.ok || (data.message && data.message.includes("Activation"))) {
                    if (formFeedback) {
                        formFeedback.innerHTML = `<span style="color:#34d399; font-weight:600;">Message transmitted! I will respond promptly.</span>`;
                    }
                    contactForm.reset();
                    showToast('Message Sent', 'Your inquiry has been transmitted to Mohit.');
                } else {
                    throw new Error('Transmission error');
                }
            } catch (err) {
                const mailtoUrl = `mailto:mohitagarwal4215@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(nameVal)}&body=${encodeURIComponent(messageVal)}`;
                if (formFeedback) {
                    formFeedback.innerHTML = `<span>Direct fallback: <a href="${mailtoUrl}" style="color:var(--accent-gold); text-decoration:underline;">Click here to send via mail client →</a></span>`;
                }
            } finally {
                if (btnSubmit) btnSubmit.disabled = false;
                if (btnText) btnText.textContent = originalText;
            }
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEditorialPortfolio);
} else {
    initEditorialPortfolio();
}
