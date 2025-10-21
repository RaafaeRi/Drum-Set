

let listButtons = document.querySelectorAll(".drum")

for (let i = 0; i < listButtons.length; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", handleClick);
}

document.addEventListener("keydown", handleKey);


function handleClick() {
    
    let lett = this.innerHTML;
    buttonAnimation(lett);
    if (lett == 'w') {
        let audii = new Audio('./sounds/tom-1.mp3');
        audii.play();
    }
    if (lett == 'a') {
        let audii = new Audio('./sounds/tom-2.mp3');
        audii.play();
    }
    if (lett == 's') {
        let audii = new Audio('./sounds/tom-3.mp3');
        audii.play();
    }
    if (lett == 'd') {
        let audii = new Audio('./sounds/tom-4.mp3');
        audii.play();
    }
    if (lett == 'j') {
        let audii = new Audio('./sounds/crash.mp3');
        audii.play();
    }
    if (lett == 'k') {
        let audii = new Audio('./sounds/kick-bass.mp3');
        audii.play();
    }
    if (lett == 'l') {
        let audii = new Audio('./sounds/snare.mp3');
        audii.play();
    }
    

}


function handleKey(event) {
    
    let lett = event.key;
    buttonAnimation(lett);

    if (lett == 'w') {
        let audii = new Audio('./sounds/tom-1.mp3');
        audii.play();
    }
    if (lett == 'a') {
        let audii = new Audio('./sounds/tom-2.mp3');
        audii.play();
    }
    if (lett == 's') {
        let audii = new Audio('./sounds/tom-3.mp3');
        audii.play();
    }
    if (lett == 'd') {
        let audii = new Audio('./sounds/tom-4.mp3');
        audii.play();
    }
    if (lett == 'j') {
        let audii = new Audio('./sounds/crash.mp3');
        audii.play();
    }
    if (lett == 'k') {
        let audii = new Audio('./sounds/kick-bass.mp3');
        audii.play();
    }
    if (lett == 'l') {
        let audii = new Audio('./sounds/snare.mp3');
        audii.play();
    }
    

}

function buttonAnimation(key) {
    let activeButton = document.querySelector("." + key);

    activeButton.classList.add("pressed");

    setTimeout(function() {
        activeButton.classList.remove("pressed");
    }, 100)
}