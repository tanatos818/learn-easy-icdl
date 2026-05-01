let progress = JSON.parse(localStorage.getItem("progress")) || {};

function completeLesson(course){
progress[course] = true;
localStorage.setItem("progress", JSON.stringify(progress));
alert(course + " completed ✔");
}

function getProgress(){
let total = 7;
let done = Object.keys(progress).length;
return Math.round((done/total)*100);
}