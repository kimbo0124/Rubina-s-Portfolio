//to go back to the top button

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {

    if (window.scrollY > 300){
        backToTop.classList.add("show");

    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior:"smooth"
    });
});

//smooth scroll event
document.querySelectorAll('a[href^="#"]').forEach(link =>{
    link.addEventListener("click", function(e){
        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            e.preventDefault();
            target.scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

//for reveaaling seections on scrolling 
const sections = document.querySelectorAll(
    ".about, .practice, .public-service, .contact"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
})

document.getElementById("year").textContent =
new Date().getFullYear();