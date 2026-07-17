let btns = document.querySelectorAll(".mini-cards");
let kickAudio = new Audio("Sounds/kick.mp3");
let snareAudio = new Audio("Sounds/snare.mp3");
let hitHatAudio = new Audio("Sounds/hithat.mp3");
btns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let clickedBtnId = this.id;
    if (clickedBtnId === "kick") {
      kickAudio.currentTime = 0;
      kickAudio.play();
    } else if (clickedBtnId === "hit-hat") {
      hitHatAudio.currentTime = 0;
      hitHatAudio.play();
    } else if (clickedBtnId === "snare") {
      snareAudio.currentTime = 0;
      snareAudio.play();
    }
  });
});
window.addEventListener("keydown", function (event) {
  let keyDabi = event.key.toLowerCase();
  if (keyDabi === "k") {
    kickAudio.currentTime = 0;
    kickAudio.play();
  } else if (keyDabi === "h") {
    hitHatAudio.currentTime = 0;
    hitHatAudio.play();
  } else if (keyDabi === "s") {
    snareAudio.currentTime = 0;
    snareAudio.play();
  }
});
