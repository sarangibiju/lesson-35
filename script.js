window.onload = funtion () {
 var seconds = 0;
var milliseconds = 0;
var appendMilliseconds = document.getElementById("milliseconds");
var appendSeconds = document.getElementById("seconds");
var ButtonStart = document.getElementById("button-start");
var ButtonStop = document.getElementById("button-stop");
var ButtonReset = document.getElementById("button-reset"); 
var Interval;
ButtonStart.onclick = function () {
clearInterval(Interval);
Interval = setInterval(startTimer, 10 )    
}
ButtonStop.onclick = function () {
clearInterval(Interval);
} 
ButtonReset.onclick = function () {
clearInterval(Interval);
milliseconds = "00";
seconds = "00";
appendMilliseconds.innerHTML = "milliseconds";
appendSeconds.innerHTML = "seconds";
}  
}
function startTimer() {
milliseconds++;
if (milliseconds <= 9) {
appendMilliseconds.innerHTML = "0" + milliseconds;    
}
if (milliseconds > 9) {
appendMilliseconds.innerHTML =milliseconds;    
} 
if (milliseconds > 99) {
seconds++;
appendSeconds.innerHTML = seconds; 
milliseconds = 0;
appendMilliseconds.innerHTML = "00";   
}
if(seconds > 9) {
appendSeconds.innerHTML = seconds
}
}