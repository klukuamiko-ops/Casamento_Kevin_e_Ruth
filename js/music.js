const musicButton = document.getElementById("musicButton");

const weddingMusic = document.getElementById("weddingMusic");


let musicPlaying = false;



musicButton.addEventListener("click",()=>{


    if(musicPlaying){


        weddingMusic.pause();

        musicButton.classList.remove("playing");


    }else{


        weddingMusic.play();

        musicButton.classList.add("playing");


    }


    musicPlaying = !musicPlaying;


});