document.addEventListener('DOMContentLoaded', () => {




    /* =========================================================================
       2. Mobile Navigation Menu
       ========================================================================= */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('#nav-menu ul li a');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        mobileToggle.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileToggle.classList.remove('active');
        });
    });

    // Scrolled header background styling & Back-to-top button visibility
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    window.addEventListener('scroll', () => {
        // Header blur background
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Floating Back-to-top button show/hide
        if (backToTopBtn) {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    // Smooth scroll to top on button click
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* =========================================================================
       3. Typing Effect (Hero Section)
       ========================================================================= */
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = ["Computer Science Student", "Web Developer", "Problem Solver", "Tech Enthusiast"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex = (textArrayIndex + 1) % textArray.length;
            setTimeout(type, typingSpeed + 100);
        }
    }

    if (textArray.length) setTimeout(type, newTextDelay + 250);


    /* =========================================================================
       4. HTML5 Canvas Particles (Gravity / Connection Network)
       ========================================================================= */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    const maxParticles = 80;
    let mouse = {
        x: null,
        y: null,
        radius: 120
    };

    // Track mouse
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
    window.addEventListener('resize', resizeCanvas);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle constructor
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            // Dynamic color selection matching styles
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
            ctx.fill();
        }

        update() {
            // Boundary collision
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Move
            this.x += this.directionX;
            this.y += this.directionY;

            // Draw
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = Math.min((canvas.width * canvas.height) / 15000, maxParticles);
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            let color = 'rgba(59, 130, 246, 0.5)';

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    function connectParticles() {
        let opacityValue = 1;
        const lineColor = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim();
        const mouseLineColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-secondary').trim();

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dist = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                           + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                
                // Connection between particles
                if (dist < (canvas.width / 9) * (canvas.height / 9)) {
                    opacityValue = 1 - (dist / 12000);
                    ctx.strokeStyle = lineColor.replace('rgba', 'rgba').replace(')', `, ${opacityValue})`);
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }

            // Connection with mouse
            if (mouse.x !== null && mouse.y !== null) {
                let mouseDist = ((particlesArray[a].x - mouse.x) * (particlesArray[a].x - mouse.x))
                                + ((particlesArray[a].y - mouse.y) * (particlesArray[a].y - mouse.y));
                if (mouseDist < mouse.radius * mouse.radius) {
                    opacityValue = 1 - (mouseDist / (mouse.radius * mouse.radius));
                    ctx.strokeStyle = mouseLineColor.startsWith('#') ? mouseLineColor + '33' : mouseLineColor; // transparent accent
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();


    /* =========================================================================
       5. Interactive Terminal Console Logic
       ========================================================================= */
    const terminalBody = document.getElementById('terminal-body');
    const terminalInput = document.getElementById('terminal-input');
    const shortcutChips = document.querySelectorAll('.shortcut-chip');

    let commandHistory = [];
    let historyIndex = -1;

    // Focus terminal input when clicking terminal
    document.querySelector('.terminal').addEventListener('click', () => {
        terminalInput.focus();
    });

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = terminalInput.value.trim();
            terminalInput.value = '';
            if (cmd) {
                commandHistory.push(cmd);
                historyIndex = commandHistory.length;
                processCommand(cmd);
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                terminalInput.value = '';
            }
        }
    });

    shortcutChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            processCommand(cmd);
        });
    });

    function appendLine(content, type = '') {
        const inputWrapper = terminalBody.querySelector('.t-input-wrapper');
        const line = document.createElement('div');
        line.className = 'terminal-line';

        if (type === 'prompt') {
            line.innerHTML = `<span class="t-prompt">toman@portfolio:~$</span> <span class="t-cmd">${escapeHTML(content)}</span>`;
        } else if (type === 'output') {
            line.innerHTML = `<div class="t-output">${content}</div>`;
        } else if (type === 'error') {
            line.innerHTML = `<div class="t-output t-error">${escapeHTML(content)}</div>`;
        } else if (type === 'success') {
            line.innerHTML = `<div class="t-output t-success">${escapeHTML(content)}</div>`;
        } else {
            line.innerHTML = content;
        }

        // Insert before the prompt line
        terminalBody.insertBefore(line, inputWrapper);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    function processCommand(cmd) {
        // Echo command
        appendLine(cmd, 'prompt');

        const normalizedCmd = cmd.toLowerCase().trim();

        if (normalizedCmd === 'help') {
            const output = `
Available commands:
  <span class="highlight">about</span>       - Brief introduction about Toman
  <span class="highlight">skills</span>      - Display current technical skill level
  <span class="highlight">projects</span>    - List some highlights of recent projects
  <span class="highlight">contact</span>     - Show contact links and methods

  <span class="highlight">clear</span>         - Close the terminal console
  <span class="highlight">sudo [cmd]</span>  - Restricted system authorization
            `;
            appendLine(output, 'output');
        } 
        else if (normalizedCmd === 'about') {
            const output = `
Nama       : Toman Sihombing
Status     : Computer Science Student
Role       : Web Developer
Hobi       : Coding, System Tweaking, exploring web design trends.
Bio        : Crafting interactive digital workspaces. Focuses on Vanilla UI designs and backend systems.
            `;
            appendLine(output, 'output');
        } 
        else if (normalizedCmd === 'skills') {
            const output = `
[HTML/CSS/JS]  [■■■■■■■■■□] 90%  - Advanced layouts & responsive DOM control
[React/Next]   [■■■■■■■■□□] 80%  - Single page interfaces & API connectivity
[Node/Express] [■■■■■■■□□□] 75%  - REST APIs & database migrations
[Python]       [■■■■■■■□□□] 70%  - Automation, scraping & scripting
[Docker/Dev]   [■■■■■■□□□□] 60%  - Deployment containers & git setups
            `;
            appendLine(output, 'output');
        } 
        else if (normalizedCmd === 'projects') {
            const output = `
1. <span class="highlight">KasPintar</span> - Sistem informasi uang kas kelas modern. (SvelteKit/Express/SQLite)
2. <span class="highlight">TokoOnline API Gateway</span> - Microservice authorization layer. (NodeJS/Postgres)
3. <span class="highlight">PyContainer Health Audit</span> - Running Docker scanner CLI widget. (Python/Docker)
4. <span class="highlight">Algorithmic Maze Solver</span> - Pathfinding simulation canvas app. (Vanilla JS)
            `;
            appendLine(output, 'output');
        } 
        else if (normalizedCmd === 'contact') {
            const output = `
Email     : <a href="mailto:tomannn221@gmail.com">tomannn221@gmail.com</a>
Location  : Indonesia
GitHub    : <a href="https://github.com/Tomannn-star" target="_blank">github.com/Tomannn-star</a>
LinkedIn  : <a href="https://www.linkedin.com/in/toman-sihombing" target="_blank">linkedin.com/in/toman-sihombing</a>
WhatsApp  : <a href="https://wa.me/6282287201378" target="_blank">wa.me/6282287201378</a>
Instagram : <a href="https://instagram.com/_manshb" target="_blank">instagram.com/_manshb</a>
TikTok    : <a href="https://tiktok.com/@_onlyneedu" target="_blank">tiktok.com/@_onlyneedu</a>
YouTube   : <a href="https://youtube.com/@tomansihombing-z2g" target="_blank">youtube.com/@tomansihombing-z2g</a>
            `;
            appendLine(output, 'output');
        } 

        else if (normalizedCmd === 'clear') {
            // Keep only prompt, delete other kids
            const prompt = terminalBody.querySelector('.t-input-wrapper');
            terminalBody.innerHTML = '';
            terminalBody.appendChild(prompt);
            terminalInput.focus();
        } 
        else if (normalizedCmd.startsWith('sudo ')) {
            appendLine("WARNING: Attempting root authorization override...", 'error');
            setTimeout(() => {
                appendLine("Access Denied: Toman Sihombing holds primary security tokens.", 'error');
            }, 300);
        }
        else if (normalizedCmd === 'sudo') {
            appendLine("usage: sudo [command]", 'error');
        }
        else {
            appendLine(`command not found: "${cmd}". Type 'help' to see all commands.`, 'error');
        }
    }


    /* =========================================================================
       6. Project Category Filter
       ========================================================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active classes
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    // Trigger reflow for animation entry
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transition = 'opacity 0.4s ease';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });


    /* =========================================================================
       7. Scroll Reveal & Skill Progress Bar Trigger
       ========================================================================= */
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };

    // Scroll reveal observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Skill progress bars observer
    const skillsSection = document.getElementById('skills');
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const pct = bar.getAttribute('data-percent');
                    bar.style.width = pct;
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }


    /* =========================================================================
       8. Contact Form Placeholder Simulation
       ========================================================================= */
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulating API loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin" style="animation: blink 0.8s infinite;"><circle cx="12" cy="12" r="10"></circle></svg>';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
                successMsg.style.display = 'block';
                contactForm.reset();
                
                // Hide success message after 4 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 4000);
            }, 1200);
        });
    }

});

// Fade-out loading screen on page load completion
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('fade-out');
        }
    }, 1000); // 1-second delay for premium visual pacing
});
