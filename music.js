const player = document.getElementById("player");
const record = document.getElementById("record");
const title = document.getElementById("song-title");

document.getElementById("play1").onclick = function () {

   player.src = "assets/song.mp3";
title.textContent = "♫ Happy Birthday";
player.play();

};

document.getElementById("play2").onclick = function () {

    player.src = "assets/songmp3.mp3";
    title.textContent = "♫ Special Memory";
    player.play();

};

player.onplay = function () {

    record.classList.add("spin");

};

player.onpause = function () {

    record.classList.remove("spin");

};

player.onended = function () {

    record.classList.remove("spin");

};