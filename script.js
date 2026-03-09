/**
 * CYBERCORE - INTERFACE NEURAL
 * Core Interaction Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. EFEITO DE PARTÍCULAS DE FUNDO
    createParticles();

    // 2. INTERATIVIDADE NOS BOTÕES COM SONS (Simulados visualmente)
    setupButtonInteractions();

    // 3. EFEITO DE CURSOR PERSONALIZADO (GLOW)
    setupCustomCursor();
});

/**
 * Cria partículas neon flutuantes no fundo
 */
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;
    const colors = ['#00f3ff', '#ff00ff', '#b026ff'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        
        // Estilização básica da partícula
        particle.style.position = 'absolute';
        
        // Tamanho aleatório entre 2px e 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.borderRadius = '50%';
        
        // Cor aleatória
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        
        // Posição inicial aleatória
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        // Opacidade aleatória
        particle.style.opacity = Math.random() * 0.5 + 0.1;

        // Animação de flutuação
        const duration = Math.random() * 10 + 10; // 10s a 20s
        const direction = Math.random() > 0.5 ? 1 : -1;
        
        particle.animate([
            { transform: `translate(0, 0)` },
            { transform: `translate(${direction * 100}px, ${direction * -100}px)` }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });

        container.appendChild(particle);
    }
}

/**
 * Adiciona efeitos visuais extras ('glitch mini') ao focar/clicar botões
 */
function setupButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousedown', function() {
            // Efeito de pulso rápido ao clicar
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });

        btn.addEventListener('mouseenter', function() {
            // "Hack" simples para adicionar um efeito visual como se estivesse processando algo
            const originalText = this.innerText;
            if(this.dataset.processing) return; // Evita loop
            
            this.dataset.processing = "true";
            
            // Simula um boot rápido
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
            let iterations = 0;
            const maxIterations = 5;
            
            const interval = setInterval(() => {
                this.innerText = originalText.split('').map((char, index) => {
                    if(char === ' ') return ' ';
                    if(index < iterations) return originalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                }).join('');
                
                iterations += 1;
                
                if(iterations >= originalText.length || iterations >= maxIterations) {
                    clearInterval(interval);
                    this.innerText = originalText;
                    delete this.dataset.processing;
                }
            }, 30);
        });
    });
}

/**
 * Cursor Neon Glowing (Simulado via elemento que segue o mouse)
 */
function setupCustomCursor() {
    // Apenas se não for dispositivo touch (baseado em largura como proxy simples)
    if(window.innerWidth <= 768) return;

    const cursorGlow = document.createElement('div');
    cursorGlow.style.position = 'fixed';
    cursorGlow.style.width = '300px';
    cursorGlow.style.height = '300px';
    cursorGlow.style.borderRadius = '50%';
    cursorGlow.style.background = 'radial-gradient(circle, rgba(0,243,255,0.08) 0%, rgba(0,0,0,0) 70%)';
    cursorGlow.style.pointerEvents = 'none';
    cursorGlow.style.transform = 'translate(-50%, -50%)';
    cursorGlow.style.zIndex = '9999';
    cursorGlow.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mouseout', () => {
        cursorGlow.style.opacity = '0';
    });

    document.addEventListener('mouseover', () => {
        cursorGlow.style.opacity = '1';
    });
}

/**
 * Efeito de Scroll Suave para links internos
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
