const images = [
    "https://placehold.co/600x300?text=1",
    "https://placehold.co/600x300?text=2",
    "https://placehold.co/600x300?text=3",
    "https://placehold.co/600x300?text=4",
    "https://placehold.co/600x300?text=5"
];

let current = 0;
let autoPlay = null;

const mainImage = document.querySelector("#mainImage");

function showImage(index){

    current = index;

    if(current < 0){
        current = images.length - 1;
    }

    if(current >= images.length){
        current = 0;
    }

    mainImage.src = images[current];
}

document.addEventListener("keydown", function(e){

    // arrows
    if(e.key === "ArrowRight"){
        showImage(current + 1);
    }

    if(e.key === "ArrowLeft"){
        showImage(current - 1);
    }

    // number keys
    if(Number(e.key) >= 1 && Number(e.key) <= images.length){

        showImage(Number(e.key) - 1);
    }

    // space
    if(e.code === "Space"){

        e.preventDefault();

        if(autoPlay){

            clearInterval(autoPlay);
            autoPlay = null;
        }
        else{

            autoPlay = setInterval(() => {

                showImage(current + 1);

            }, 1000);
        }
    }

    // ctrl + k
    if(e.ctrlKey && e.key === "k"){

        e.preventDefault();

        document.querySelector("#commandPalette")
        .classList.remove("hidden");

        document.querySelector("#commandInput")
        .focus();
    }

    // escape
    if(e.key === "Escape"){

        document.querySelector("#commandPalette")
        .classList.add("hidden");
    }
});

document.querySelector("#commandInput")
.addEventListener("input", function(){

    const keyword = this.value.toLowerCase();

    document.querySelectorAll("#commandList li")
    .forEach(li => {

        if(li.textContent.toLowerCase().includes(keyword)){
            li.style.display = "block";
        }
        else{
            li.style.display = "none";
        }
    });
});