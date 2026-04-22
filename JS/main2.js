

// ================= GLOBAL VARIABLES =================
var wakeuptime;
var dstime;
var sleeptime;
var noon = 12;


// ================= SHOW CURRENT TIME =================
function showCurrentTime() {


    var clock = document.getElementById("clock");


    var currentTime = new Date();


    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var seconds = currentTime.getSeconds();


    var meridian = "AM";

    if (hours >= noon) {
        meridian = "PM";
    }

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    var clockTime = hours + ":" + minutes + ":" + seconds + " " + meridian;
    clock.innerText = clockTime;

    changeImage();
}


// ================= CHANGE IMAGE =================
function changeImage() {

    var time = new Date().getHours();


    var imageHTML = document.getElementById("timeImage");

    var image = "images/img_ds_clock.png";


    if (time === wakeuptime) {
        image = "images/goodmorning.avif";
        console.log("morning");
    }
    else if (time === dstime) {
        image = "images/shcooltime.webp";
        console.log("class");
    }
    else if (time === sleeptime) {
        image = "images/bedtime.avif";
        console.log("night");
    }


    imageHTML.src = image;
}


// ================= UPDATE CLOCK =================
function updateClock() {

 
    var wakeUpTimeSelector = document.getElementById("wakeUpTimeSelector");
    wakeuptime = parseInt(wakeUpTimeSelector.value);

    var dsTimeSelector = document.getElementById("dsTimeSelector");
    dstime = parseInt(dsTimeSelector.value);


    var sleepTimeSelector = document.getElementById("sleepTimeSelector");
    sleeptime = parseInt(sleepTimeSelector.value);

}


// ================= INITIAL CALL =================
updateClock();


// ================= SAVE BUTTON =================
var saveButton = document.getElementById("saveButton");
saveButton.addEventListener("click", updateClock);


// ================= RUN EVERY SECOND =================
setInterval(showCurrentTime, 1000);