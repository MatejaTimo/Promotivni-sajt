const hotspots = [
  { id: "hotspot1", left: 683, top: 500 },
  { id: "hotspot2", left: 683, top: 500 },
  { id: "hotspot3", left: 683, top: 500 },
  { id: "hotspot4", left: 683, top: 500 },
  { id: "hotspot5", left: 683, top: 500 }
];

hotspots.forEach(h => {
  const container = document.getElementById(h.id);
  if (!container) return;

  const dot = document.createElement("div");
  dot.classList.add("hotspot");
  dot.style.left = h.left + "px";
  dot.style.top = h.top + "px";

  container.appendChild(dot);
});

function openSidebar(id){
    document.getElementById(id).style.width = "250px";
}
function closeSidebar(id){
    document.getElementById(id).style.width = "0";
}

document.getElementById("btnKola").addEventListener("click", function(e){
    e.preventDefault();
    openSidebar("KOLA");
});
document.getElementById("btnNasa").addEventListener("click", function(e){
    e.preventDefault();
    openSidebar("NASA");
});

document.querySelectorAll(".sidebar").forEach(sidebar => {
    sidebar.addEventListener("click", function(e){
        this.style.width = "0";
    });
});


let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) { showSlides(slideIndex += n); }
function currentSlide(n) { showSlides(slideIndex = n); }

function showSlides(n) {
    let slides = document.getElementsByClassName("mySlides");
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let slide of slides) slide.style.display = "none";
    slides[slideIndex-1].style.display = "block";
}

function prelazak() {
    const linkovi = {
        "SF90": "SF90-Promocija.html",
    "849Testarrosa": "849-Promocija.html",
    "LaFerrari": "LaFerrari-Promocija.html",
    "Roma": "Roma-Promocija.html",
    "488Pista": "488Pista-Promocija.html"
    };

    for (const id in linkovi) {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener("click", () => {
                window.location.href = linkovi[id];
            });
        }
    }
}
