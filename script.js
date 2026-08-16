let startBtn = document.querySelector(".startBtn");
let infoBox = document.querySelector(".infoBox");
let exitBtn = document.querySelector(".exitBtn");
let continueBtn = document.querySelector(".continueBtn");
let quizBox = document.querySelector(".quiz-box");
let questionText = document.querySelector(".questionText");
let allOptions = document.querySelectorAll(".options");
let nextBtn = document.querySelector(".nextBtn");
let timeline = document.querySelector(".timeline");
let currentQuestionIndicator = document.querySelector(".currentQuestionIndicator")
let currentQuestionIndex = 0;
let timeLineInterval = null;
let progressInterval = null;
let progressBar = document.querySelector(".progressBar");
let timeLineTitle = document.querySelector(".time-line-title");
let replayQuiz = document.querySelector(".replay_Quiz");
let quitQuiz = document.querySelector(".quit_Quiz");
let resultBox = document.querySelector(".result-box");
let scoreText = document.querySelector(".score_text")
const TickIcon = `<div class="icon tick"><i class ="fa-solid fa-check"></i></div>`;
const CrossIcon = `<div class="icon cross"><i class ="fa-solid fa-xmark"></i></div>`;
startBtn.addEventListener('click',()=>{
    
    infoBox.classList.add('activeInfoBox');

})
exitBtn.addEventListener('click',()=>{
    infoBox.classList.remove('activeInfoBox')
});
continueBtn.addEventListener('click',()=>{
    infoBox.classList.remove('activeInfoBox')
    quizBox.classList.add('activeQuizBox');
    showQuestion(currentQuestionIndex);
    handleTimimg(15);
    handleProgressBar();
    timeLineTitle.innerText = 'Time Left';

});
nextBtn.addEventListener('click',()=>{
    if(currentQuestionIndex < 9){
        currentQuestionIndex = currentQuestionIndex + 1;
        handleTimimg(15);
        handleProgressBar();    
        showQuestion(currentQuestionIndex);
        nextBtn.classList.remove('active');
        timeLineTitle.innerText = 'Time Left';
    }
    else{
        clearInterval(progressInterval);
        clearInterval(timeLineInterval)
        quizBox.classList.remove('activeQuizBox');
        resultBox.classList.add('activeResultBox');
        handleShowResults();

    }
  
});
quitQuiz.addEventListener('click',()=>{
    restart()
    resultBox.classList.remove('activeResultBox')
});
replayQuiz.addEventListener('click',() =>{
    restart();
    resultBox.classList.remove('activeResultBox');
    quizBox.classList.add('activeQuizBox');
    showQuestion(currentQuestionIndex);
    handleTimimg(15);
    handleProgressBar();
    timeLineTitle.innerText = 'Time Left';
})
const showQuestion=(index)=>{
    questionText.innerText = ''+questions?.[index].numb +'.'+questions?.[index].question;
    for(let i=0;i< allOptions?.length;i++){
        allOptions[i].innerText = questions?.[index].options?.[i];
        allOptions[i].classList.remove("correct");
        allOptions[i].classList.remove("incorrect");
        allOptions[i].classList.remove("disabled");
        
        if(index === 0){
            allOptions[i]?.addEventListener('click',optionsClickHandler)
        }
        
    }
    currentQuestionIndicator.innerText = index + 1;
}
const handleTimimg = (time)=>{
    clearInterval(timeLineInterval);

    timeline.innerText = time;
    let timeValue = time;
    timeLineInterval = setInterval(()=>{
        timeValue--;
        if(timeValue < 0){
            timeline.innerText = '0'+timeValue;
        }
        else{
            timeline.innerText = timeValue;
        }
        
        if(timeValue === 0){
            timeLineTitle.innerText = 'Time Off';
            clearInterval(timeLineInterval);
            nextBtn.classList.add('active');
            const correctAnswer = questions[currentQuestionIndex].answer;
            for(let i=0;i< allOptions?.length;i++){            
                allOptions[i].classList.add('disabled');
            if(allOptions[i].innerText === correctAnswer ){
                allOptions[i].classList.add('correct');
                allOptions[i].insertAdjacentHTML('beforeend',TickIcon);
            
        }
    }

        }
    },1000)
}
const handleProgressBar = ()=>{
    clearInterval(progressInterval);
    progressBar.style.width = "0%";
    let currentPercentage = 0;
    progressInterval = setInterval(()=>{
        currentPercentage+=1/15;
        progressBar.style.width = currentPercentage + "%";
        if(currentPercentage >= 100){
            clearInterval(progressInterval);
        }
    },10)

}

let userScore = 0;
const optionsClickHandler = (e)=>{
    clearInterval(progressInterval);
    clearInterval(timeLineInterval);
    nextBtn.classList.add('active');
    const userAnswer= e.target.innerText;
    const correctAnswer = questions[currentQuestionIndex].answer;
    if(userAnswer === correctAnswer){
        userScore++;
        e.target.classList.add('correct');
        e.target.insertAdjacentHTML('beforeend',TickIcon);
    }
    else{
        e.target.classList.add('incorrect');
        e.target.insertAdjacentHTML('beforeend',CrossIcon);
        // for(let i=0;i< allOptions?.length;i++){
        //     if(allOptions[i].innerText === correctAnswer){
        //         allOptions[i].classList.add('correct');
        //         allOptions[i].insertAdjacentHTML('beforeend',TickIcon);
        //     }
        // }
    }
    for(let i=0;i< allOptions?.length;i++){            
                allOptions[i].classList.add('disabled');
                if(userAnswer !== correctAnswer && allOptions[i].innerText === correctAnswer ){
                    allOptions[i].classList.add('correct');
                    allOptions[i].insertAdjacentHTML('beforeend',TickIcon);
            
        }
}
}
const restart = () =>{
    clearInterval(progressInterval);
    clearInterval(timeLineInterval);
    userScore=0;
    currentQuestionIndex=0;

}
const handleShowResults = () =>{
    scoreText.innerHTML = `
    <span>and nice 😎, You got <p>${userScore}</p> out of <p>${questions?.length}</p></span>`

}