const vid          = document.getElementById("myVideo");

const playBtn      = document.getElementById("playBtn");

const muteBtn      = document.getElementById("muteBtn");

const durationEl   = document.getElementById("duration");

const rewindBtn = document.getElementById("rewindBtn");

const forwardBtn = document.getElementById("forwardBtn");

const volBar = document.getElementById("volBar");

const speedSelect  = document.getElementById("speedSelect");

const currentTime  = document.getElementById("currentTime");

const progressBar = document.getElementById("progressBar");


const videoSources = [
    {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
    {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
    {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
    {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},
     {src: "test.mp4", type: "video/mp4"},
    {src: "Hans Zimmer - Interstellar (Soft Sounds).mp4", type: "video/mp4"},
    {src: "Alien Earth (Season 1) - Ultimate Soundtrack Suite.mp4", type: "video/mp4"},
    {src: "io.mp4", type: "video/mp4"},
    {src: "Past lives.mp4", type: "video/mp4"},
    {src: "White Noise.mp4", type: "video/mp4"},
    {src:"DONT STOP - Slowed.mp3",type:"audio/mp3"},

];

// I need first to put buttons each with video source once clicked calls a function
// that replace the video source with the one sent from the button 

//1- creating the buttons 

window.addEventListener("load",function(){
 
  const selector = document.getElementById("selector"); 
 
    for(let item of videoSources)
    {
       let button = this.document.createElement("button");
       button.innerText = item.src.split(".")[0];
       button.addEventListener("click",()=>PlayVideo(item));
       selector.appendChild(button);
    }

});

// replace the source in the video tag 
function PlayVideo(sourceobj)
{
  let video = document.getElementById("myVideo");
  let source = document.getElementById("source");
  let image = document.getElementById("audioImage");
  source.src = sourceobj.src;
  source.type = sourceobj.type;
  video.load();
  video.play();
  playBtn.textContent = "⏸ Pause";   
  if(source.type.split("/")[1] == "mp3")
  {
    
    image.style.display = "block";
    video.style.display = "none";
  }
  else{
    image.style.display = "none";
    video.style.display = "block";}
}


vid.addEventListener("loadedmetadata", function() {
    durationEl.textContent = formatTime(vid.duration);
});

function formatTime(seconds){

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    const paddedseconds = secs < 10 ? "0" + secs : secs;
    
    return minutes + ":" + paddedseconds;
}

playBtn.addEventListener("click", function() {

  if (vid.paused) 
  {
    vid.play();
    playBtn.textContent = "⏸ Pause";   
  } 

    else 
    {
        vid.pause();
        playBtn.textContent = "▶ Play";
    }

});


muteBtn.addEventListener("click", function() 

{
  
    if (vid.muted) 
  {
    vid.muted = false;          
    muteBtn.textContent = "🔊 Mute";
  } 

else 
  {
    vid.muted = true;        
    muteBtn.textContent = "🔇 Unmute";
  }
});

rewindBtn.addEventListener("click", function() {
    vid.currentTime = Math.max(0, vid.currentTime - 5);
});

forwardBtn.addEventListener("click", function() {
    vid.currentTime = Math.min(vid.duration, vid.currentTime + 5);
});



 volBar.addEventListener("input", function() {
  vid.volume = volBar.value;
  vid.muted = false;
  muteBtn.textContent = "🔊 Mute";
});

speedSelect.addEventListener("change", function() {

  vid.playbackRate = parseFloat(speedSelect.value);
 
});

vid.addEventListener("timeupdate", function() {

  currentTime.textContent = formatTime(vid.currentTime);
 
  if (vid.duration) 
  {

    const percent = (vid.currentTime / vid.duration) * 100;

    progressBar.value = percent;

  }

});

progressBar.addEventListener("input",function(){

    const newTime = (progressBar.value / 100) * vid.duration;
    vid.currentTime = newTime;

})


vid.addEventListener("ended",function(){
    playBtn.textContent = "▶ Play";
});