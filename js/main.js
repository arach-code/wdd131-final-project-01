const year = document.querySelector("#year");

if(year){
    year.textContent = new Date().getFullYear();
}

const menuBtn = document.querySelector("#menuBtn");
const nav = document.querySelector("#nav");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
}

const modeBtn = document.querySelector("#mode");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

if(modeBtn){
    modeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            localStorage.setItem("theme","dark");
        } else {
            localStorage.setItem("theme","light");
        }
    });
}

const attractions = [
{
    name:"Murchison Falls",
    image:"images/murchison.jpg"
},
{
    name:"Bwindi Forest",
    image:"images/bwindi.jpg"
},
{
    name:"Source of the Nile",
    image:"images/nile.jpg"
}
];

const cards = document.querySelector("#cards");

if(cards){

    attractions.forEach(place => {

        cards.innerHTML += `
        <section class="card">
            <h3>${place.name}</h3>
            <img src="${place.image}"
                 alt="${place.name}"
                 loading="lazy">
        </section>
        `;
    });
}

const form = document.querySelector("#contactForm");

if(form){

    form.addEventListener("submit", (e)=>{

        e.preventDefault();

        const name =
        document.querySelector("#name").value;

        document.querySelector("#output").textContent =
        `Thank you ${name}, your message has been received!`;
    });
}