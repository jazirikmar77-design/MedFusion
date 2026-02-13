let score=localStorage.getItem("score")?parseInt(localStorage.getItem("score")):0;
let water=localStorage.getItem("water")?parseInt(localStorage.getItem("water")):0;

window.onload=function(){
updateScore();
updateWater();
createChart();
};

function updateScore(){
document.getElementById("score").innerText="Score: "+score;
localStorage.setItem("score",score);
updateLevel();
updateProgress();
}

function updateLevel(){
let level="Beginner";
if(score>50) level="Advanced";
if(score>150) level="Pro";
document.getElementById("level").innerText="Level: "+level;
}

function updateProgress(){
let percent=Math.min(score,200)/200*360;
document.getElementById("progressCircle").style.background=
conic-gradient(#00f2fe ${percent}deg,#333 ${percent}deg);
}

function calculateBMI(){
let w=parseFloat(weight.value);
let h=parseFloat(height.value)/100;
if(!w||!h) return;
let bmi=w/(h*h);
bmiResult.innerText="BMI: "+bmi.toFixed(2);
score+=5;
updateScore();
}

function drinkWater(){
if(water<8){water++;score+=2;}
localStorage.setItem("water",water);
updateWater();
updateScore();
}

function updateWater(){
waterText.innerText=water+" / 8 Glasses";
waterProgress.style.width=(water/8)*100+"%";
}

function calculateCalories(){
let age=parseFloat(age.value);
let w=parseFloat(weightCal.value);
let h=parseFloat(heightCal.value);
if(!age||!w||!h) return;
let cal=10*w+6.25*h-5*age+5;
calResult.innerText="Daily Calories: "+Math.round(cal);
score+=5;
updateScore();
}

function aiResponse(){
let input=aiInput.value.toLowerCase();
if(input.includes("sleep")) aiOutput.innerText="7-9 hours recommended.";
else if(input.includes("water")) aiOutput.innerText="8 glasses daily.";
else aiOutput.innerText="Balanced diet & exercise recommended.";
}

function createChart(){
const ctx=document.getElementById("barChart");
if(ctx){
new Chart(ctx,{
type:'bar',
data:{
labels:['Calories','Hydration','Sleep','Fitness'],
datasets:[{
label:'Health Score',
data:[75,80,70,85]
}]
}
});
}
}
