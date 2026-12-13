
let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");
// Game variables
let currentplayer = "X";
let gameActive = true;

const backgroundMusic = new Audio("assets/sounds/shifi.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

const xClickSound = new Audio("assets/sounds/beeps%20and%20shit/x%20sound.mp3");
const oClickSound = new Audio("assets/sounds/beeps%20and%20shit/gunish%20click.mp3");
const winSound = new Audio("assets/sounds/end/main%20end%20win.mp3");

function startBackgroundMusic() {
    if (!gameActive || !backgroundMusic.paused) {
        return;
    }

    backgroundMusic.play().catch(function(error) {
        if (error.name === "NotAllowedError") {
            document.addEventListener("pointerdown", startBackgroundMusic, { once: true });
            document.addEventListener("keydown", startBackgroundMusic, { once: true });
        } else {
            console.error("Could not play background music:", error);
        }
    });
}

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(function(error) {
        console.error(`Could not play sound ${sound.src}:`, error);
    });
}

const musicToggle = document.getElementById("music-toggle");
const musicVolume = document.getElementById("music-volume");
let lastMusicVolume = backgroundMusic.volume;

function updateMusicControls() {
    const isMuted = backgroundMusic.muted || backgroundMusic.volume === 0;
    musicToggle.textContent = isMuted ? "🔇" : "🔊";
    musicToggle.setAttribute("aria-label", isMuted ? "Unmute background music" : "Mute background music");
    musicToggle.setAttribute("aria-pressed", String(isMuted));
    musicVolume.value = backgroundMusic.volume;
}

musicToggle.addEventListener("click", function() {
    if (backgroundMusic.muted || backgroundMusic.volume === 0) {
        backgroundMusic.muted = false;
        backgroundMusic.volume = lastMusicVolume;
    } else {
        backgroundMusic.muted = true;
    }
    updateMusicControls();
});

musicVolume.addEventListener("input", function() {
    backgroundMusic.volume = Number(musicVolume.value);
    if (backgroundMusic.volume > 0) {
        lastMusicVolume = backgroundMusic.volume;
        backgroundMusic.muted = false;
    }
    updateMusicControls();
});

updateMusicControls();
startBackgroundMusic();

const winningcombinations = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]

];
//switch player
function switchPlayer(){
    if (currentplayer === "X") {
        currentplayer = "O";
    }
    else
    {
        currentplayer = "X";
    }
    statusText.textContent = `Player ${currentplayer}'s turn`;
}
// Add event listeners
/*cells.forEach (function(cell){
    cell.addEventlistener("click", funtion(){

        if (cell.textContent !== "" ||!gameActive){
            return;
        }
        // add player to the cell
        cell.textContent= currentplayer;
        checkWinner();
        //switch player
        if(gameActive)
        {switchPlayer();
        }
    })
})*/
// Add event listeners to each cell
cells.forEach(function(cell){
    cell.addEventListener("click", function() {

        // check if cell is filled or game is not active
        if (cell.textContent !== "" || !gameActive) {
            return;
        }
        // add the player to the cell
        cell.textContent = currentplayer;
        playSound(currentplayer === "X" ? xClickSound : oClickSound);

        // check for a winner
        checkWinner();

        // switch player
        if(gameActive){
            switchPlayer();
        }
    })
})
// check fora winner
function checkWinner() {
    for(let combination of winningcombinations){
        const [a,b,c]= combination;
        if (cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent)
            {
                gameActive = false;
                statusText.textContent = `Player ${currentplayer} wins!` ;
                backgroundMusic.pause();
                backgroundMusic.currentTime = 0;
                playSound(winSound);
                return;
            }
    }
}
let resetBtn = document.getElementById("reset");
resetBtn.addEventListener("click", function() {

    cells.forEach(function(cell) {
        cell.textContent = "";
    })
    gameActive= true;
    currentplayer="X";
    statusText.textContent = `Player ${currentplayer}'s turn`;
    startBackgroundMusic();
});