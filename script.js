// ===============================
// SMART INTERACTIVE DASHBOARD
// ===============================

// ======================================
// LIVE DIGITAL CLOCK
// ======================================

const clock = document.getElementById("clock");

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;

}

// Update immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);

// ======================================
// COUNTER
// ======================================

const counter = document.getElementById("counter");

const increaseBtn = document.getElementById("increase");

const decreaseBtn = document.getElementById("decrease");

const resetBtn = document.getElementById("reset");

let count = 0;

// Display Counter

function updateCounter(){

    counter.textContent = count;

}

// Increase

increaseBtn.addEventListener("click",function(){

    count++;

    updateCounter();

});

// Decrease

decreaseBtn.addEventListener("click",function(){

    count--;

    updateCounter();

});

// Reset

resetBtn.addEventListener("click",function(){

    count = 0;

    updateCounter();

});

// Initial Counter Display

updateCounter();

// ======================================
// RANDOM QUOTE GENERATOR
// ======================================

const quotes = [

    "Success doesn't come from what you do occasionally, it comes from what you do consistently.",

    "Dream big. Work hard. Stay focused.",

    "The best way to predict the future is to create it.",

    "Every expert was once a beginner.",

    "Your only limit is your mind.",

    "Stay positive, work hard, make it happen.",

    "Small steps every day lead to big results.",

    "Learning never exhausts the mind.",

    "Push yourself because no one else is going to do it for you.",

    "Believe in yourself and all that you are."

];

const quote = document.getElementById("quote");

const quoteBtn = document.getElementById("quoteBtn");

quoteBtn.addEventListener("click", function () {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[randomIndex];

});


// ======================================
// CHARACTER COUNTER
// ======================================

const textInput = document.getElementById("textInput");

const charCount = document.getElementById("charCount");

textInput.addEventListener("input", function () {

    charCount.textContent = textInput.value.length;

});


// ======================================
// PASSWORD SHOW / HIDE
// ======================================

const password = document.getElementById("password");

const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        showPassword.textContent = "Hide Password";

    }

    else {

        password.type = "password";

        showPassword.textContent = "Show Password";

    }

});

// ======================================
// DARK MODE
// ======================================

const themeBtn = document.getElementById("themeBtn");

let darkMode = false;

themeBtn.addEventListener("click", function () {

    if (!darkMode) {

        document.body.style.background = "#1a1a1a";

        document.body.style.color = "white";

        const cards = document.querySelectorAll(".card");

        cards.forEach(function (card) {

            card.style.background = "#2d2d2d";

            card.style.color = "white";

        });

        themeBtn.textContent = "Disable Dark Mode";

        darkMode = true;

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";

        document.body.style.color = "#222";

        const cards = document.querySelectorAll(".card");

        cards.forEach(function (card) {

            card.style.background = "white";

            card.style.color = "#222";

        });

        themeBtn.textContent = "Enable Dark Mode";

        darkMode = false;

    }

});


// ======================================
// LIKE BUTTON
// ======================================

const likeBtn = document.getElementById("likeBtn");

const likeCount = document.getElementById("likeCount");

let likes = 0;

likeBtn.addEventListener("click",function(){

    likes++;

    likeCount.textContent=likes;

    likeBtn.classList.add("like-animation");

    setTimeout(function(){

        likeBtn.classList.remove("like-animation");

    },300);

});


// ======================================
// THEME COLOR CHANGER
// ======================================

const colors = document.querySelectorAll(".color");

colors.forEach(function (button) {

    button.addEventListener("click", function () {

        if (button.classList.contains("red")) {

            document.body.style.background =
                "linear-gradient(135deg,#ff512f,#dd2476)";

        }

        if (button.classList.contains("blue")) {

            document.body.style.background =
                "linear-gradient(135deg,#2193b0,#6dd5ed)";

        }

        if (button.classList.contains("green")) {

            document.body.style.background =
                "linear-gradient(135deg,#56ab2f,#a8e063)";

        }

        if (button.classList.contains("purple")) {

            document.body.style.background =
                "linear-gradient(135deg,#8e2de2,#4a00e0)";

        }

    });

});


// ======================================
// PROGRESS BAR
// ======================================

const progressBar = document.getElementById("progressBar");

const progressBtn = document.getElementById("progressBtn");

let progress = 0;

progressBtn.addEventListener("click", function () {

    progress += 10;

    if (progress > 100) {

        progress = 0;

    }

    progressBar.style.width = progress + "%";

    document.getElementById("progressValue").textContent = progress + "%";

});


// ======================================
// TODO LIST
// ======================================

const taskInput=document.getElementById("taskInput");

const addTask=document.getElementById("addTask");

const taskList=document.getElementById("taskList");

const taskMessage=document.getElementById("taskMessage");

function addNewTask(){

    const task=taskInput.value.trim();

    if(task===""){

        taskMessage.textContent="Please enter a task.";

        return;

    }

    taskMessage.textContent="";

    const li=document.createElement("li");

    li.className="task-item";

    const span=document.createElement("span");

    span.textContent=task;

    span.style.cursor="pointer";

    span.addEventListener("click",function(){

        span.style.textDecoration="line-through";

        span.style.opacity=".6";

    });

    const deleteBtn=document.createElement("button");

    deleteBtn.textContent="Delete";

    deleteBtn.className="delete";

    deleteBtn.addEventListener("click",function(){

        li.remove();

    });

    li.appendChild(span);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value="";

}

addTask.addEventListener("click",addNewTask);

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addNewTask();

    }

});