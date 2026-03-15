const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const volume = document.getElementById("volume");
const playlistUI = document.getElementById("playlist");
const disc = document.getElementById("disc");
const visualizer = document.getElementById("visualizer");

const songs = [
    { name:"song1.mp3", title:"Dream Beat", artist:"DJ Rahul" },
    { name:"song2.mp3", title:"Gulabi", artist:"Electro" },
    { name:"song3.mp3", title:"Shararat", artist:"DJ Rahul" }
];

let songIndex = 0;

/* Load Song */
function loadSong(song){
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.name;
}
loadSong(songs[songIndex]);

/* Play */
function playSong(){
    audio.play();
    playBtn.innerText="⏸";
    disc.style.animationPlayState="running";
    visualizer.classList.add("active");
}

/* Pause */
function pauseSong(){
    audio.pause();
    playBtn.innerText="▶";
    disc.style.animationPlayState="paused";
    visualizer.classList.remove("active");
}

/* Toggle */
playBtn.addEventListener("click",()=>{
    audio.paused ? playSong() : pauseSong();
});

/* Next */
function nextSong(){
    songIndex=(songIndex+1)%songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

/* Prev */
function prevSong(){
    songIndex=(songIndex-1+songs.length)%songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

nextBtn.addEventListener("click",nextSong);
prevBtn.addEventListener("click",prevSong);

/* Progress Update */
audio.addEventListener("timeupdate",()=>{
    if(audio.duration){
        const progressPercent=(audio.currentTime/audio.duration)*100;
        progress.style.width=progressPercent+"%";
    }
});

/* Seek */
progressContainer.addEventListener("click",(e)=>{
    const width=progressContainer.clientWidth;
    const clickX=e.offsetX;
    if(audio.duration){
        audio.currentTime=(clickX/width)*audio.duration;
    }
});

/* Volume */
volume.addEventListener("input",()=>{
    audio.volume=volume.value;
});

/* Playlist */
songs.forEach((song,index)=>{
    const li=document.createElement("li");
    li.innerText=song.title+" - "+song.artist;
    li.addEventListener("click",()=>{
        songIndex=index;
        loadSong(song);
        playSong();
    });
    playlistUI.appendChild(li);
});

/* Stop visualizer when song ends */
audio.addEventListener("ended",()=>{
    pauseSong();
});