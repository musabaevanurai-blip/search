// const API = 'JUc9FcGSAg_u5Uxb-eequdC0Q4dFOqkn-01gpMAcyhY'
// const photos = []

// const searchPhotos = () => {
//     fetch('https://api.unsplash.com/search/photos?query=antali&client_id=KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU') 
//     .then(data => data.json())
//     .then(data => {
//         photos.push(data.results)
//         RenderPhotos()
//     })
//     console.log(photos)
// }

// const RenderPhotos = () => {
//     photos[0]?.map((img) => {
//         let image = document.createElement('img')
//         image. src = img.urls.full
//         image.style.width='300px' 
//         document.body.append(image)
//     })
// }

// const searchPhotos = () => {
//     let text = document.getElementById('text').value;

//     fetch(`https://api.unsplash.com/search/photos?query=${text}&client_id=KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU`)
//     .then(data => data.json())
//     .then(data => {

//         const photoBlock = document.querySelector('.photo_block');
//         photoBlock.innerHTML = '';

//         data.results.forEach((img) => {
//             let image = document.createElement('img');

//             image.src = img.urls.small;
//             image.classList.add('photo');

//             photoBlock.append(image);
//         });

//     });
// }

const API_KEY = "KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU";

const input = document.getElementById('text');
const photoBlock = document.querySelector('.photo_block');
const themeBtn = document.getElementById('themeBtn');

/* SEARCH */
function searchPhotos(){
    let text = input.value.trim();
    if(!text) return;

    fetch(`https://api.unsplash.com/search/photos?query=${text}&client_id=${API_KEY}`)
    .then(res => res.json())
    .then(data => {

        photoBlock.innerHTML = "";

        data.results.forEach(img => {
            let image = document.createElement('img');
            image.src = img.urls.small;
            image.classList.add('photo');
            photoBlock.appendChild(image);
        });

    });
}

/* ENTER */
input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        searchPhotos();
    }
});

/* DARK MODE TOGGLE */
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});

/* LOAD SAVED THEME */
window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️";
    }
});