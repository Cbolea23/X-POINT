gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const startBtn = document.getElementById('start-experience');

startBtn.addEventListener('click', () => {
    document.body.classList.remove('locked');
    document.body.style.position = 'relative';
    document.body.style.overflow = 'visible';

    const tl = gsap.timeline();

    tl.to(window, {
        duration: 2,
        scrollTo: { y: "#highlights", offsetY: 0 },
        ease: "power4.inOut"
    })
    .to(".glass-card", {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    }, "-=1.5");
});

const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

const mouse = { x: null, y: null, radius: 150 }
window.addEventListener('mousemove', (event) => {
    mouse.x = event.x; mouse.y = event.y;
});

class Particle {
    constructor(x, y, dX, dY, size, color) {
        this.x = x; this.y = y; this.dX = dX; this.dY = dY;
        this.size = size; this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color; ctx.fill();
    }
    update() {
        if (this.x > canvas.width || this.x < 0) this.dX = -this.dX;
        if (this.y > canvas.height || this.y < 0) this.dY = -this.dY;
        let dx = mouse.x - this.x; let dy = mouse.y - this.y;
        let dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - 10) this.x += 10;
            if (mouse.x > this.x && this.x > 10) this.x -= 10;
            if (mouse.y < this.y && this.y < canvas.height - 10) this.y += 10;
            if (mouse.y > this.y && this.y > 10) this.y -= 10;
        }
        this.x += this.dX; this.y += this.dY;
        this.draw();
    }
}

function init() {
    particlesArray = [];
    let num = (canvas.height * canvas.width) / 9000;
    for (let i = 0; i < num; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * (innerWidth - size * 2) + size);
        let y = (Math.random() * (innerHeight - size * 2) + size);
        let dX = (Math.random() * 1) - 0.5;
        let dY = (Math.random() * 1) - 0.5;
        let color = Math.random() > 0.8 ? '#693EFF' : '#ffffff'; 
        particlesArray.push(new Particle(x, y, dX, dY, size, color));
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,innerWidth, innerHeight);
    for (let i = 0; i < particlesArray.length; i++) particlesArray[i].update();
    connect();
}

function connect() {
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let d = ((particlesArray[a].x - particlesArray[b].x)**2) + ((particlesArray[a].y - particlesArray[b].y)**2);
            if (d < (canvas.width/7) * (canvas.height/7)) {
                ctx.strokeStyle = 'rgba(105, 62, 255,' + (1 - (d/20000)) * 0.5 + ')'; 
                ctx.lineWidth = 1; ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}
init(); animate();

document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const pos = el.getBoundingClientRect();
        const x = e.pageX - pos.left - pos.width / 2;
        const y = e.pageY - pos.top - pos.height / 2;
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
    });
    el.addEventListener('mouseout', () => el.style.transform = 'translate(0,0)');
});

document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.transform = `perspective(1000px) rotateX(${-((y - rect.height/2)/15)}deg) rotateY(${((x - rect.width/2)/15)}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

const tlIntro = gsap.timeline();
tlIntro.to('.display-1', { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" })
       .to('.lead', { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" }, "-=1.2")
       .to('.btn-xpoint', { y: 0, opacity: 1, duration: 1, ease: "back.out(1.7)" }, "-=1.2");
