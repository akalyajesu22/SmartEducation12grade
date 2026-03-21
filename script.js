let db = {};

fetch('data.json')
.then(res => res.json())
.then(data => db = data);

// LOGIN
function login(){
    let user = username.value;
    let pass = password.value;

    let found = db.users.find(u => u.username === user && u.password === pass);

    if(found){
        loginPage.style.display='none';
        dashboard.style.display='block';
    } else {
        loginMsg.innerText='Incorrect username/password';
    }
}

// NAVIGATION
function openCourse(c){
    dashboard.style.display='none';
    document.getElementById(c).style.display='block';
}

function openCareer(){
    dashboard.style.display='none';
    career.style.display='block';
}

function openFeedback(){
    dashboard.style.display='none';
    feedback.style.display='block';
}

function goBack(){
    dashboard.style.display='block';
    ['math','science','english','career','feedback'].forEach(i=>{
        document.getElementById(i).style.display='none';
    });
}

// QUIZ
function submitQuiz(course){
    let answers = db[course];
    let score = 0;

    for(let key in answers){
        let input = document.getElementById(key);
        let val = input.value.toLowerCase();

        if(val === answers[key]){
            input.style.background='lightgreen';
            score++;
        } else {
            input.style.background='salmon';
        }
    }

    alert("Score: "+score+"/5");
}

// FEEDBACK
function submitFeedback(){
    alert("Thank you!");
}