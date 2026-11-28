const questions=[
 {q:"Which language is used to structure web pages?",a:["CSS","HTML","Python","SQL"],correct:1},
 {q:"Which CSS property changes text color?",a:["font-style","background","color","text-size"],correct:2},
 {q:"Which keyword declares a variable in modern JavaScript?",a:["let","define","dim","make"],correct:0},
 {q:"Which method adds an item to the end of an array?",a:["shift()","push()","pop()","join()"],correct:1},
 {q:"What does CSS stand for?",a:["Computer Style Syntax","Creative Styling System","Cascading Style Sheets","Colorful Style Setup"],correct:2}
];
let current=0,score=0,selected=false;
const questionEl=document.getElementById('question'),answersEl=document.getElementById('answers'),feedbackEl=document.getElementById('feedback'),nextBtn=document.getElementById('next-btn'),countEl=document.getElementById('question-count'),scoreEl=document.getElementById('score-label'),bar=document.getElementById('progress-bar');
function showQuestion(){selected=false;feedbackEl.textContent='';nextBtn.disabled=true;countEl.textContent=`Question ${current+1} of ${questions.length}`;scoreEl.textContent=`Score: ${score}`;bar.style.width=`${(current+1)/questions.length*100}%`;questionEl.textContent=questions[current].q;answersEl.innerHTML='';questions[current].a.forEach((answer,i)=>{const btn=document.createElement('button');btn.className='answer';btn.textContent=answer;btn.onclick=()=>chooseAnswer(i,btn);answersEl.appendChild(btn);});nextBtn.textContent=current===questions.length-1?'See Results →':'Next Question →';}
function chooseAnswer(index,button){if(selected)return;selected=true;const correct=questions[current].correct;[...answersEl.children].forEach((b,i)=>{b.disabled=true;if(i===correct)b.classList.add('correct');});if(index===correct){score++;feedbackEl.textContent='Correct! Great job 🎉';}else{button.classList.add('wrong');feedbackEl.textContent='Not quite—green shows the correct answer.';}scoreEl.textContent=`Score: ${score}`;nextBtn.disabled=false;}
nextBtn.onclick=()=>{if(current<questions.length-1){current++;showQuestion();}else showResult();};
function showResult(){document.getElementById('quiz').hidden=true;document.getElementById('result').hidden=false;document.getElementById('final-score').textContent=`${score} / ${questions.length}`;document.getElementById('result-message').textContent=score===questions.length?'Perfect score! You know your web basics!':score>=3?'Nice work! Keep practicing to improve.':'Keep learning and try again—you can do it!';}
document.getElementById('restart-btn').onclick=()=>{current=0;score=0;document.getElementById('quiz').hidden=false;document.getElementById('result').hidden=true;showQuestion();};
showQuestion();
