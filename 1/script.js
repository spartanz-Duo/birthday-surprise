// ==========================================
// INTRO SCREEN
// ==========================================

const intro = document.getElementById("intro");

setTimeout(() => {

    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
    }, 1800);

}, 2000);


// ==========================================
// ELEMENTS
// ==========================================

const lockScreen = document.getElementById("lockScreen");
const loadingScreen = document.getElementById("loadingScreen");
const unlockScreen = document.getElementById("unlockScreen");
const finalScene = document.getElementById("finalScene");

const dots = document.querySelectorAll(".dots span");
const keys = document.querySelectorAll(".key");

const lockIcon = document.querySelector(".lockIcon");
const status = document.getElementById("status");

const hazardSound = document.getElementById("hazardSound");


// ==========================================
// PASSWORD
// ==========================================

const correctPassword = "010101";

let enteredPassword = "";


// ==========================================
// UPDATE DOTS
// ==========================================

function updateDots(){

    dots.forEach((dot,index)=>{

        if(index < enteredPassword.length){

            dot.textContent = "●";

        }else{

            dot.textContent = "○";

        }

    });

}


// ==========================================
// BUTTON INPUT
// ==========================================

keys.forEach(button=>{

    button.addEventListener("click",()=>{

        const value = button.textContent;

        // Backspace

        if(value === "⌫"){

            enteredPassword = enteredPassword.slice(0,-1);

            updateDots();

            return;
        }

        // Submit

        if(value === "✓"){

            checkPassword();

            return;
        }

        // Numbers

        if(enteredPassword.length < 6){

            enteredPassword += value;

            updateDots();

        }

    });

});


// ==========================================
// KEYBOARD SUPPORT
// ==========================================

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    // Numbers

    if(/^[0-9]$/.test(key)){

        if(enteredPassword.length < 6){

            enteredPassword += key;

            updateDots();

        }

        return;
    }

    // Backspace

    if(key === "Backspace"){

        enteredPassword = enteredPassword.slice(0,-1);

        updateDots();

        return;
    }

    // Enter

    if(key === "Enter"){

        checkPassword();

        return;
    }

    // Escape

    if(key === "Escape"){

        enteredPassword = "";

        updateDots();

        status.innerHTML = "";

    }

});


// ==========================================
// CHECK PASSWORD
// ==========================================

function checkPassword(){

    if(enteredPassword === correctPassword){

        lockIcon.innerHTML = "🔓";

        status.style.color = "#00ff88";

        status.innerHTML = "Access Granted ❤️";

        setTimeout(()=>{

            showLoadingScreen();

        },1200);

    }

    else{

        status.style.color = "#ffffff";

        status.innerHTML = "Wrong Passcode ❌";

        wrongAnimation();

    }

}


// ==========================================
// WRONG PASSWORD EFFECT
// ==========================================

function wrongAnimation(){

    const keypad = document.querySelector(".keypad");

    // Sound

    if(hazardSound){

        hazardSound.currentTime = 0;

        hazardSound.play().catch(()=>{});

    }

    // Shake

    keypad.classList.add("shake");

    lockIcon.classList.add("shake");

    lockScreen.classList.add("danger");

    lockIcon.innerHTML = "🚫";

    setTimeout(()=>{

        keypad.classList.remove("shake");

        lockIcon.classList.remove("shake");

        lockScreen.classList.remove("danger");

        lockIcon.innerHTML = "🔒";

        enteredPassword = "";

        updateDots();

    },1200);

}


// ==========================================
// HIDE ALL SCENES
// ==========================================

function hideAllScenes(){

    lockScreen.classList.remove("active");

    loadingScreen.classList.remove("active");

    unlockScreen.classList.remove("active");

    finalScene.classList.remove("active");

}


// ==========================================
// SHOW LOADING
// ==========================================

function showLoadingScreen(){

    hideAllScenes();

    loadingScreen.classList.add("active");

    startLoading();

}


// ==========================================
// LOADING ANIMATION
// ==========================================

function startLoading(){

    const progressBar =
    document.querySelector(".progress-fill");

    const counter =
    document.querySelector(".progress-counter");

    let progress = 0;

    const interval = setInterval(()=>{

        progress++;

        progressBar.style.width =
        progress + "%";

        counter.textContent =
        progress + "%";

        if(progress >= 100){

            clearInterval(interval);

            setTimeout(()=>{

                showUnlockScreen();

            },700);

        }

    },35);

}


// ==========================================
// SHOW UNLOCK
// ==========================================

function showUnlockScreen(){

    hideAllScenes();

    unlockScreen.classList.add("active");

    setTimeout(()=>{

        showFinalScene();

    },2500);

}


// ==========================================
// FINAL PANDA REVEAL
// ==========================================

function showFinalScene(){

    hideAllScenes();

    finalScene.classList.add("active");

}


// ==========================================
// MUSIC BUTTON
// ==========================================

const musicBtn =
document.querySelector(".musicBtn");

if(musicBtn){

    musicBtn.addEventListener("click",()=>{

        alert(
        "Add your birthday music file 🎵"
        );

    });

}


// ==========================================
// INITIALIZE
// ==========================================

updateDots();