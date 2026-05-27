const images = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
        title: "Mountain Lake"
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200",
        title: "Forest Road"
    },
    {
        id: 3,
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        title: "Beach Sunset"
    },
    {
        id: 4,
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
        title: "City Night"
    },
    {
        id: 5,
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
        title: "Green Hills"
    },
    {
        id: 6,
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
        title: "Ocean View"
    },
    {
        id: 7,
        url: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200",
        title: "Coffee Time"
    },
    {
        id: 8,
        url: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=1200",
        title: "Travel Road"
    },
    {
        id: 9,
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
        title: "Snow Mountain"
    }
];

const commands = [
    "Open Gallery",
    "Toggle Slideshow",
    "Close Modal",
    "Next Image",
    "Previous Image",
    "Dark Mode"
];

const gallery = document.querySelector("#gallery");

const modal = document.querySelector("#imageModal");
const modalImage = document.querySelector("#modalImage");
const modalTitle = document.querySelector("#modalTitle");
const closeModalBtn = document.querySelector("#closeModal");

const palette = document.querySelector("#commandPalette");
const commandInput = document.querySelector("#commandInput");
const commandList = document.querySelector("#commandList");

let currentIndex = 0;
let slideshow = null;

/* RENDER GALLERY */

function renderGallery() {

    gallery.innerHTML = "";

    images.forEach((image, index) => {

        const img = document.createElement("img");

        img.src = image.url;
        img.alt = image.title;

        img.setAttribute("tabindex", "0");
        img.setAttribute("aria-label", image.title);

        img.addEventListener("click", () => {
            openModal(index);
        });

        gallery.appendChild(img);
    });
}

/* MODAL */

function openModal(index){

    currentIndex = index;

    modalImage.src = images[index].url;
    modalTitle.textContent = images[index].title;

    modal.classList.remove("hidden");
}

function closeModal(){
    modal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);

/* NEXT IMAGE */

function nextImage(){

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    openModal(currentIndex);
}

/* PREV IMAGE */

function prevImage(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    openModal(currentIndex);
}

/* SLIDESHOW */

function toggleSlideshow(){

    if(slideshow){

        clearInterval(slideshow);
        slideshow = null;

    }else{

        slideshow = setInterval(() => {
            nextImage();
        }, 2000);
    }
}

/* KEYBOARD */

document.addEventListener("keydown", (e) => {

    // CTRL + K
    if(e.ctrlKey && e.key.toLowerCase() === "k"){

        e.preventDefault();

        palette.classList.remove("hidden");
        commandInput.focus();
    }

    // ESC
    if(e.key === "Escape"){

        closeModal();
        palette.classList.add("hidden");
    }

    // RIGHT
    if(e.key === "ArrowRight"){
        nextImage();
    }

    // LEFT
    if(e.key === "ArrowLeft"){
        prevImage();
    }

    // SPACE
    if(e.code === "Space"){

        e.preventDefault();

        toggleSlideshow();
    }

    // 1 -> 9
    const number = Number(e.key);

    if(number >= 1 && number <= 9){

        openModal(number - 1);
    }
});

/* COMMANDS */

function renderCommands(keyword = ""){

    commandList.innerHTML = "";

    const filtered = commands.filter(command =>
        command.toLowerCase().includes(keyword.toLowerCase())
    );

    filtered.forEach(command => {

        const li = document.createElement("li");

        li.textContent = command;

        li.addEventListener("click", () => {
            alert("Selected: " + command);
            palette.classList.add("hidden");
        });

        commandList.appendChild(li);
    });
}

commandInput.addEventListener("input", (e) => {
    renderCommands(e.target.value);
});

/* INIT */

renderGallery();
renderCommands();