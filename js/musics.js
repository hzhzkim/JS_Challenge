const musics = [
    {
        music: "In My Life",
        artist: "The Beatles",
    },
    {
        music: "IF YOU",
        artist: "BIGBANG",
    },
    {
        music: "Bad Habits",
        artist: "Steve Lacy",
    },
    {
        music: "Heartless",
        artist: "Kanye West",
    },
    {
        music: "SWEET / I THOUGHT YOU WANTED TO DANCE",
        artist: "Tyler, The Creator",
    },
    {
        music: "Gold Digger",
        artist: "Kanye West",
    },
    {
        music: "Self Control",
        artist: "Frank Ocean",
    },
    {
        music: "Hey Jude",
        artist: "the Beatles",
    },
    {
        music: "Antifreeze",
        artist: "검정치마",
    },
    {
        music: "911 / Mr. Lonely",
        artist: "Tyler, The Creator",
    },
]

const images = [
    "0.jpeg",
    "1.jpeg",
    "2.jpeg",
    "3.jpeg",
    "4.jpeg",
    "5.jpeg",
    "6.jpeg",
    "7.jpeg",
    "8.jpeg",
    "9.jpeg",
]

const right = document.querySelector("div#music");
const music = document.querySelector("span#title");
const artist = document.querySelector("span#artist");
const pic = document.querySelector("span#pic");

const bgImage = document.createElement("img");
bgImage.alt = "";
pic.appendChild(bgImage);

function getMusics() {
    const rnd = Math.floor(Math.random() * musics.length);

    bgImage.src = `img/${images[rnd]}`;
    music.innerText = musics[rnd].music;
    artist.innerText = musics[rnd].artist;
}

getMusics();
setInterval(getMusics, 5000);
