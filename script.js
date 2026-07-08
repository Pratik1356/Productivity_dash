//Todo List App
const taskInput = document.querySelector("#taskInput");
const addTask = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addTask.addEventListener("click", () => {
    const task = taskInput.value.trim();
    if(task === ""){
        return;
    }
    tasks.push({
        text: task,
        completed: false
    });
    saveTasks();
    taskInput.value = "";
    displayTasks();

});

function displayTasks(){
    taskList.innerHTML = "";
    tasks.forEach((task,index)=>{
        const li = document.createElement("li");
        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-buttons">
                <button class="complete-btn">
                    <i class="ri-check-line"></i>
                </button>

                <button class="delete-btn">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>

        `;

        const completeBtn = li.querySelector(".complete-btn");
        completeBtn.addEventListener("click",()=>{
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();

        });

        const deleteBtn = li.querySelector(".delete-btn");
        deleteBtn.addEventListener("click",()=>{
            tasks.splice(index,1);
            saveTasks();
            displayTasks();

        });

        taskList.appendChild(li);

    });

}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));

}


// Daily Planner

const planTime = document.querySelector("#planTime");
const planText = document.querySelector("#planText");
const addPlan = document.querySelector("#addPlan");
const plannerList = document.querySelector("#plannerList");

let plans = JSON.parse(localStorage.getItem("plans")) || [];

displayPlans();

addPlan.addEventListener("click", () => {
    if(planTime.value === "" || planText.value.trim() === ""){
        return;
    }
    plans.push({
        time: planTime.value,
        task: planText.value
    });
    savePlans();
    displayPlans();
    planTime.value = "";
    planText.value = "";
});

function displayPlans(){
    plannerList.innerHTML = "";
    plans.sort((a,b)=>a.time.localeCompare(b.time));
    plans.forEach((plan,index)=>{
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="plan-info">
                <strong>${plan.time}</strong>
                <span>${plan.task}</span>
            </div>
            <button class="delete-plan"><i class="ri-delete-bin-line"></i></button> `;

        li.querySelector(".delete-plan").addEventListener("click",()=>{
            plans.splice(index,1);
            savePlans();
            displayPlans();
        });
        plannerList.appendChild(li);
    });
}

function savePlans(){
    localStorage.setItem("plans",JSON.stringify(plans));
}


// Motivation Quote

const quoteText = document.querySelector("#quoteText");
const quoteBtn = document.querySelector("#quoteBtn");

const quotes = [
    "Success is the sum of small efforts repeated every day.",
    "Believe in yourself and all that you are.",
    "Dream big. Start small. Act now.",
    "Your only limit is your mind.",
    "Push yourself because no one else is going to do it for you.",
    "Discipline is choosing between what you want now and what you want most.",
    "Do something today that your future self will thank you for.",
    "Great things never come from comfort zones.",
    "Stay positive, work hard, make it happen.",
    "Small progress is still progress."

];

function showQuote(){
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomIndex];

}
quoteBtn.addEventListener("click", showQuote);
showQuote();



// Pomodoro Timer

const timeDisplay = document.querySelector("#timeDisplay");

const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const resetBtn = document.querySelector("#resetBtn");

let totalSeconds = 25 * 60;

let timer;

let isRunning = false;

updateDisplay();
function updateDisplay(){
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    timeDisplay.textContent =
        `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
}

startBtn.addEventListener("click",()=>{
    if(isRunning) return;
    isRunning = true;
    timer = setInterval(()=>{
        if(totalSeconds > 0){
            totalSeconds--;
            updateDisplay();
        }else{
            clearInterval(timer);
            isRunning = false;
            alert("Pomodoro Completed! 🎉");
        }
    },1000);
});

pauseBtn.addEventListener("click",()=>{
    clearInterval(timer);
    isRunning = false;
});

resetBtn.addEventListener("click",()=>{
    clearInterval(timer);
    isRunning = false;
    totalSeconds = 25 * 60;
    updateDisplay();

});




// Weather Widget


const cityInput = document.querySelector("#cityInput");
const searchWeather = document.querySelector("#searchWeather");
const cityName = document.querySelector("#cityName");
const temperature = document.querySelector("#temperature");
const weatherType = document.querySelector("#weatherType");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

const API_KEY = "26d7eef34a08b8918fea2aa5b9b8f688";

searchWeather.addEventListener("click", () => {

    getWeather(cityInput.value);

});

async function getWeather(city){
    if(city === "") return;
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try{
        const response = await fetch(url);
        const data = await response.json();
        if(data.cod !== 200){
            alert("City Not Found");
            return;

        }
        cityName.textContent = data.name;
        temperature.textContent =
        `${Math.round(data.main.temp)}°C`;
        weatherType.textContent =
        data.weather[0].main;
        humidity.textContent =
        `${data.main.humidity}%`;
        wind.textContent =
        `${data.wind.speed} km/h`;
    }
    catch(error){
        alert("Something went wrong!");
    }
}



// Date & Time


const clock = document.querySelector("#clock");
const day = document.querySelector("#day");
const date = document.querySelector("#date");

function updateClock(){

    const now = new Date();

    const hours = String(now.getHours()).padStart(2,"0");

    const minutes = String(now.getMinutes()).padStart(2,"0");

    const seconds = String(now.getSeconds()).padStart(2,"0");

    clock.textContent =
    `${hours}:${minutes}:${seconds}`;

    const days = [

        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"

    ];

    const months = [

        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"

    ];

    day.textContent =
    days[now.getDay()];

    date.textContent =
    `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

}

updateClock();

setInterval(updateClock,1000);




// Dynamic Background


function changeBackground(){
    const hour = new Date().getHours();
    document.body.classList.remove(
        "morning",
        "afternoon",
        "evening",
        "night"
    );

    if(hour >= 6 && hour < 12){
        document.body.classList.add("morning");
    }
    else if(hour >= 12 && hour < 17){
        document.body.classList.add("afternoon");
    }
    else if(hour >= 17 && hour < 20){
        document.body.classList.add("evening");
    }
    else{
        document.body.classList.add("night");
    }
}
changeBackground();



// Daily Goals


const goalInput = document.querySelector("#goalInput");
const addGoal = document.querySelector("#addGoal");
const goalList = document.querySelector("#goalList");
const goalProgress = document.querySelector("#goalProgress");

let goals = JSON.parse(localStorage.getItem("goals")) || [];
renderGoals();

addGoal.addEventListener("click",()=>{
    const text = goalInput.value.trim();
    if(text==="") return;
    goals.push({
        text:text,
        completed:false
    });
    saveGoals();
    renderGoals();
    goalInput.value="";
});

function renderGoals(){
    goalList.innerHTML="";
    let completedCount=0;
    goals.forEach((goal,index)=>{
        if(goal.completed) completedCount++;
        const li=document.createElement("li");
        li.innerHTML=`
        <div class="goal-left ${goal.completed?"completed":""}">
            <input
                type="checkbox"
                ${goal.completed?"checked":""} >
            <span>${goal.text}</span>
        </div>
        <div class="goal-actions">
            <button class="delete-goal">
                <i class="ri-delete-bin-line"></i>
            </button>
        </div> `;
        const checkbox=li.querySelector("input");
        checkbox.addEventListener("change",()=>{
            goals[index].completed=checkbox.checked;
            saveGoals();
            renderGoals();
        });
        const deleteBtn=li.querySelector(".delete-goal");
        deleteBtn.addEventListener("click",()=>{
            goals.splice(index,1);
            saveGoals();
            renderGoals();
        });
        goalList.appendChild(li);
    });
    goalProgress.textContent=
    `${completedCount} / ${goals.length} Completed`;
    if(goals.length>0 && completedCount===goals.length){
        alert("🎉 Congratulations! All goals completed.");
    }
}

function saveGoals(){
    localStorage.setItem("goals",JSON.stringify(goals));
}

// Dynamic Background


function changeBackground(){
    const hour = new Date().getHours();
    document.body.classList.remove(
        "morning",
        "afternoon",
        "evening",
        "night"
    );

    if(hour >= 6 && hour < 12){
        document.body.classList.add("morning");
    }
    else if(hour >= 12 && hour < 17){
        document.body.classList.add("afternoon");
    }
    else if(hour >= 17 && hour < 20){
        document.body.classList.add("evening");
    }
    else{
        document.body.classList.add("night");
    }
}
changeBackground();


// Theme Switch


const themeBtn = document.querySelector("#themeBtn");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML = `<i class="ri-sun-line"></i>`;

}else{

    themeBtn.innerHTML = `<i class="ri-moon-line"></i>`;

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML = `<i class="ri-sun-line"></i>`;

        localStorage.setItem("theme","dark");

    }else{

        themeBtn.innerHTML = `<i class="ri-moon-line"></i>`;

        localStorage.setItem("theme","light");

    }

});


