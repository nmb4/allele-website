
        /* ═══════════════════════════════════════════
           PARTICLE FIELD — Bioluminescent dots
           ═══════════════════════════════════════════ */

        const canvas = document.getElementById('particle-field');
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        const PARTICLE_COUNT = 60;

        const palette = [
            { r: 232, g: 150, b: 92 },   // orange
            { r: 238, g: 175, b: 97 },   // orange-bright
            { r: 232, g: 130, b: 180 },  // pink
            { r: 180, g: 130, b: 220 },  // purple
        ];

        

/* ═══════════════════════════════════════════
   VISIBILITY API — Pause animations when hidden
   ═══════════════════════════════════════════ */

let isVisible = true;
document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
});
function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 1.8 + 0.4;
                this.baseOpacity = Math.random() * 0.5 + 0.15;
                this.pulseSpeed = (Math.random() * 0.015 + 0.003);
                this.pulsePhase = Math.random() * Math.PI * 2;
                this.driftX = (Math.random() - 0.5) * 0.15;
                this.driftY = -(Math.random() * 0.1 + 0.02);
                const c = palette[Math.floor(Math.random() * palette.length)];
                this.color = c;
            }

            update(time) {
                const pulse = Math.sin(time * this.pulseSpeed + this.pulsePhase);
                this.opacity = this.baseOpacity * (0.7 + 0.3 * Math.sin(time * this.pulseSpeed));

                this.x += this.driftX;
                this.y += this.driftY;

                if (this.x < -10) this.x = width + 10;
                if (this.x > width + 10) this.x = -10;
                if (this.y < -10) {
                    this.y = height + 10;
                    this.x = Math.random() * width;
                }
            }

            draw() {
                const { r, g, b } = this.color;
                const scrollY = window.scrollY;
                const parallaxY = scrollY * (this.size * 0.04);
                let drawY = (this.y - parallaxY) % height;
                if (drawY < 0) drawY += height;

                ctx.beginPath();
                ctx.arc(this.x, drawY, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
                ctx.fill();

                if (this.size > 1.2) {
                    ctx.beginPath();
                    ctx.arc(this.x, drawY, this.size * 2.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity * 0.25})`;
                    ctx.fill();
                }
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push(new Particle());
            }
        }

        function animateParticles(time) {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.update(time);
                p.draw();
            });

            if (isVisible) requestAnimationFrame(animateParticles);
        }

        /* ═══════════════════════════════════════════
           DNA STRAND — Philosophy section visual
           ═══════════════════════════════════════════ */

        function initStrand() {
            const strandCanvas = document.getElementById('strand-canvas');
            if (!strandCanvas) return;

            const sCtx = strandCanvas.getContext('2d');
            const dpr = window.devicePixelRatio || 1;
            const rect = strandCanvas.getBoundingClientRect();

            strandCanvas.width = rect.width * dpr;
            strandCanvas.height = rect.height * dpr;
            sCtx.scale(dpr, dpr);

            const w = rect.width;
            const h = rect.height;

            const colors = [
                { r: 232, g: 150, b: 92 },   // orange
                { r: 238, g: 175, b: 97 },   // orange-bright
                { r: 232, g: 130, b: 180 },  // pink
                { r: 180, g: 130, b: 220 },  // purple
            ];

            function drawStrand(time) {
                sCtx.clearRect(0, 0, w, h);

                const centerX = w / 2;
                const amplitude = w * 0.28;
                const segments = 28;
                const segHeight = h / segments;
                const speed = time * 0.0006;

                // Draw connecting rungs first (behind strands)
                for (let i = 0; i < segments; i++) {
                    const y = i * segHeight + segHeight / 2;
                    const phase = (i / segments) * Math.PI * 4 + speed;

                    const x1 = centerX + Math.sin(phase) * amplitude;
                    const x2 = centerX + Math.sin(phase + Math.PI) * amplitude;

                    // Only draw rungs at intervals
                    if (i % 3 === 0) {
                        const rungOpacity = 0.06 + 0.04 * Math.sin(phase * 0.5);
                        const colorIdx = i % colors.length;
                        const c = colors[colorIdx];

                        sCtx.beginPath();
                        sCtx.moveTo(x1, y);
                        sCtx.lineTo(x2, y);
                        sCtx.strokeStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${rungOpacity})`;
                        sCtx.lineWidth = 1;
                        sCtx.stroke();
                    }
                }

                // Draw strand 1 (front helix)
                sCtx.beginPath();
                for (let i = 0; i <= segments; i++) {
                    const y = i * segHeight;
                    const phase = (i / segments) * Math.PI * 4 + speed;
                    const x = centerX + Math.sin(phase) * amplitude;

                    if (i === 0) sCtx.moveTo(x, y);
                    else sCtx.lineTo(x, y);
                }
                const grad1 = sCtx.createLinearGradient(0, 0, 0, h);
                grad1.addColorStop(0, 'rgba(232, 150, 92, 0.5)');
                grad1.addColorStop(0.35, 'rgba(238, 175, 97, 0.45)');
                grad1.addColorStop(0.65, 'rgba(232, 130, 180, 0.5)');
                grad1.addColorStop(1, 'rgba(180, 130, 220, 0.45)');
                sCtx.strokeStyle = grad1;
                sCtx.lineWidth = 2;
                sCtx.stroke();

                // Draw strand 2 (back helix, phase-shifted)
                sCtx.beginPath();
                for (let i = 0; i <= segments; i++) {
                    const y = i * segHeight;
                    const phase = (i / segments) * Math.PI * 4 + speed + Math.PI;
                    const x = centerX + Math.sin(phase) * amplitude;

                    if (i === 0) sCtx.moveTo(x, y);
                    else sCtx.lineTo(x, y);
                }
                const grad2 = sCtx.createLinearGradient(0, 0, 0, h);
                grad2.addColorStop(0, 'rgba(180, 130, 220, 0.35)');
                grad2.addColorStop(0.35, 'rgba(232, 130, 180, 0.3)');
                grad2.addColorStop(0.65, 'rgba(238, 175, 97, 0.35)');
                grad2.addColorStop(1, 'rgba(232, 150, 92, 0.3)');
                sCtx.strokeStyle = grad2;
                sCtx.lineWidth = 1.5;
                sCtx.stroke();

                // Draw nucleotide dots at intersections
                for (let i = 0; i <= segments; i++) {
                    const y = i * segHeight;
                    const phase = (i / segments) * Math.PI * 4 + speed;
                    const x1 = centerX + Math.sin(phase) * amplitude;
                    const x2 = centerX + Math.sin(phase + Math.PI) * amplitude;

                    // Depth: when strands cross, draw dots
                    const depth = Math.sin(phase);
                    if (Math.abs(depth) < 0.3 && i % 2 === 0) {
                        const colorIdx = i % colors.length;
                        const c = colors[colorIdx];
                        const dotSize = 2.5 + Math.abs(depth) * 2;

                        sCtx.beginPath();
                        sCtx.arc(x1, y, dotSize, 0, Math.PI * 2);
                        sCtx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, 0.6)`;
                        sCtx.fill();

                        // Glow
                        sCtx.beginPath();
                        sCtx.arc(x1, y, dotSize * 3, 0, Math.PI * 2);
                        sCtx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, 0.08)`;
                        sCtx.fill();
                    }
                }

                requestAnimationFrame(drawStrand);
            }

            requestAnimationFrame(drawStrand);
        }

        /* ═══════════════════════════════════════════
           SCROLL REVEAL — Intersection Observer
           ═══════════════════════════════════════════ */

        function initScrollReveal() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px'
            });

            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        }

        /* ═══════════════════════════════════════════
           GENERATION COUNTER — Ticking animation
           ═══════════════════════════════════════════ */

        function initCounter() {
            const counter = document.getElementById('gen-counter');
            if (!counter) return;
            let val = 847;
            setInterval(() => {
                val += Math.floor(Math.random() * 3);
                counter.textContent = val.toLocaleString();
            }, 3000);
        }

        /* ═══════════════════════════════════════════
           INIT
           ═══════════════════════════════════════════ */

        function init() {
            resize();
            initParticles();
            if (isVisible) requestAnimationFrame(animateParticles);
            initScrollReveal();
            initCounter();
            initStrand();
        }

        window.addEventListener('resize', () => {
            resize();
            // Re-init strand on resize
            initStrand();
        });

        init();
