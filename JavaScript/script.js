function openSidebar(id){
    document.getElementById(id).style.width = "250px";
}

function closeSidebar(id){
    document.getElementById(id).style.width = "0";
}

document.getElementById("btnKola").addEventListener("click",function(e){
    e.preventDefault();
    openSidebar("KOLA");
})
document.getElementById("btnNasa").addEventListener("click",function(e){
    e.preventDefault();
    openSidebar("NASA");
})
document.getElementById("btnIgra").addEventListener("click",function(e){
    e.preventDefault();
    openSidebar("IGRA");
})


document.querySelectorAll(".sidebar").forEach(sidebar=> {sidebar.addEventListener("click",function(e){
    this.style.width = "0";
});
});



const auto = document.getElementById('auto');
const original = auto.src;
const areas = document.querySelectorAll('area');


function promena(slika){
    auto.style.transition = "opacity 0.5s ease-in-out";
    auto.style.opacity = 0;
    setTimeout(() => {
        const nova = new Image();
        nova.src = slika;
        nova.onload = () => {
            auto.src = slika;
            auto.style.opacity = 1;
        };
    }, 500);
}

areas.forEach(area => {
    area.addEventListener('click', e => {
        e.preventDefault();
        const nova = area.dataset.img;
        if(auto.src.includes(original.split('/').pop())){
            auto.style.objectFit = 'contain';
            promena(nova);
        } else {
            auto.style.objectFit = 'cover';
            promena(original);
        }
    });
});


gsap.registerPlugin(ScrollTrigger);

gsap.to("#trVideo", {
    volume: 0,
    scrollTrigger: {
        trigger: "#trVideo",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

gsap.utils.toArray(".tekst1").forEach(el => {
    gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
});

gsap.to(".auto-tekst", {
    opacity: 1,
    x: 0,
    scrollTrigger: {
        trigger: ".auto-blok",
        start: "top 70%",
        end: "bottom 30%",
        scrub: true
    }
});

gsap.fromTo("#auto", 
    {opacity: 0, scale: 0.95}, 
    {opacity: 1, scale: 1, duration: 1.2, ease: "power2.out", scrollTrigger: {
        trigger: "#auto",
        start: "top 80%",
        toggleActions: "play reverse play reverse"
    }}
);

gsap.from(".section-title", {
    scrollTrigger: {
        trigger: ".hero-image",
        start: "top 80%",
        toggleActions: "play none none none",
    },
    opacity: 0,
    y: 120,
    duration: 1.6,
    ease: "power4.out"
});

gsap.from(".hero-image img", {
    scrollTrigger: {
        trigger: ".hero-image",
        start: "top 90%",
        toggleActions: "play none none none",
    },
    scale: 1.15,
    duration: 2,
    ease: "power2.out"
});

const mapAreas = document.querySelectorAll("area");
const hotspotContainer = document.getElementById("hotspots");

window.addEventListener("load", () => {
    mapAreas.forEach(area => {
        const coords = area.coords.split(",").map(Number);
        const [x1, y1, x2, y2] = coords;
        const centerX = (x1 + x2) / 2;
        const centerY = (y1 + y2) / 2;
        const dot = document.createElement("div");
        dot.classList.add("hotspot");
        dot.style.left = centerX + "px";
        dot.style.top = centerY + "px";
        hotspotContainer.appendChild(dot);
    });
});

window.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const heroVoznja = document.querySelector(".hero-voznja");
    const heroImg = heroVoznja.querySelector("img");
    const heroTitle = heroVoznja.querySelector(".section-title");

    gsap.set(heroImg, {opacity: 0, scale: 1.1});
    gsap.set(heroTitle, {opacity: 0, y: 50});

    ScrollTrigger.create({
        trigger: heroVoznja,
        start: "top 80%",
        end: "bottom top",
        toggleActions: "play reverse play reverse",
        onEnter: () => {
            gsap.to(heroImg, {opacity: 1, scale: 1, duration: 1.5, ease: "power2.out"});
            gsap.to(heroTitle, {opacity: 1, y: 0, duration: 1.2, ease: "power4.out"});
        },
        onLeaveBack: () => {
            gsap.set(heroImg, {opacity: 0, scale: 1.1});
            gsap.set(heroTitle, {opacity: 0, y: 50});
        }
    });
});



