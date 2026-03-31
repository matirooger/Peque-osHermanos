 
const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        sections.forEach(sec => {
            const top = sec.getBoundingClientRect().top;
            if(top < window.innerHeight - 100){
                sec.classList.add("visible");
            }
    });
});

// Efectos del nav
const nav = document.querySelector("nav");

// Elimina o agrega clase al elemento.
window.addEventListener("scroll", () => {
    if(window.scrollY > 200){
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});