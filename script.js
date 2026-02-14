console.log("Welcome to Pushpa's Spotify");
let songIndex=0;

let audioElement=new Audio('music/Claim To Fame - The Grey Room _ Clark Sims.mp3');
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');
let masterSongName=document.getElementById('masterSongName');
let songItem=Array.from(document.getElementsByClassName('songItem'));
let songs=[
    {songName: "Claim To Fame", filePath: "music/Claim To Fame - The Grey Room _ Clark Sims.mp3",coverpath:"coverpages/cover1.jpg"},
    {songName: "Shadowstep - The Mini Vandals", filePath: "music/Shadowstep - The Mini Vandals.mp3",coverpath:"coverpages/cover2.jpg"},
    {songName: "Save me - Patrick Patrikios", filePath: "music/Save me - Patrick Patrikios.mp3",coverpath:"coverpages/cover3.jpg"},
    {songName: "Down The Rabbit Hole", filePath: "music/Down The Rabbit Hole - The Grey Room _ Density & Time.mp3",coverpath:"coverpages/cover10.jpg"},
    {songName: "Futile - The Grey Room", filePath: "music/Futile - The Grey Room _ Golden Palms.mp3",coverpath:"coverpages/cover5.jpg"},
    {songName: "June time - Patrick Patrikios", filePath: "music/June time - Patrick Patrikios.mp3",coverpath:"coverpages/cover6.jpg"},
    {songName: "On The Flip - The Grey Room", filePath: "music/On The Flip - The Grey Room _ Density & Time.mp3",coverpath:"coverpages/cover7.jpg"},
    {songName: "Swimming In A Fish Bowl", filePath: "music/Swimming In A Fish Bowl - Mark Karan, Scott Guberman, Angeline Saris, Jeremy Hoenig.mp3",coverpath:"coverpages/cover8.jpg"}
]
songItem.forEach((element,i)=>{
    
    element.getElementsByTagName('img')[0].src=songs[i].coverpath;
    element.getElementsByClassName('songName')[0].innerText=songs[i].songName;
})


masterPlay.addEventListener('click', () => {

    if (audioElement.paused) {

        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;

        makeAllPlays();
        document.getElementById(songIndex).classList.remove('fa-circle-play');
        document.getElementById(songIndex).classList.add('fa-circle-pause');

    } else {

        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;

        makeAllPlays(); // reset all small icons to play
    }
});


audioElement.addEventListener('timeupdate',()=>{


progress=parseInt((audioElement.currentTime/audioElement.duration)*100);

myProgressBar.value=progress;
})
myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime=myProgressBar.value*audioElement.duration/100;
})
const makeAllPlays=()=>{
   
   Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.classList.add('fa-circle-play'); 
    element.classList.remove('fa-circle-pause');
   })
}
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {

    element.addEventListener('click', (e) => {

        let index = parseInt(e.target.id);

        // If same song is already playing → pause it
        if (songIndex === index && !audioElement.paused) {

            audioElement.pause();
            e.target.classList.remove('fa-circle-pause');
            e.target.classList.add('fa-circle-play');
            masterPlay.classList.remove('fa-circle-pause');
            masterPlay.classList.add('fa-circle-play');
            gif.style.opacity = 0;

        } else {

            makeAllPlays();

            songIndex = index;
            audioElement.src = songs[songIndex].filePath;
            audioElement.currentTime = 0;
            audioElement.play();

            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');
            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');
            masterSongName.innerText = songs[songIndex].songName;
            gif.style.opacity = 1;
        }
    });
});

document.getElementById("next").addEventListener('click',()=>{
    
    songIndex = (songIndex + 1) % songs.length;

    audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime=0;
        audioElement.play();
          gif.style.opacity=1;
        masterSongName.innerText=songs[songIndex].songName;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        makeAllPlays();
        document.getElementById(songIndex).classList.remove('fa-circle-play');
        document.getElementById(songIndex).classList.add('fa-circle-pause');

})
document.getElementById("previous").addEventListener('click',()=>{
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText=songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        gif.style.opacity=1;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        makeAllPlays();
        document.getElementById(songIndex).classList.remove('fa-circle-play');
        document.getElementById(songIndex).classList.add('fa-circle-pause');

})
audioElement.addEventListener('ended',()=>{
    document.getElementById("next").click();
});
