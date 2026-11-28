const result = document.getElementById("result")
const score = document.getElementById("score")

result.addEventListener("click", function() {
    let points=0;

    const answer1 = document.querySelector('input[name="q1"]:checked');
    if(answer1 && answer1.value === 'B'){
        points++;
    }
    const answer2 = document.querySelector('input[name="q2"]:checked');
    if(answer2 && answer2.value === 'C'){
        points++;
    }
    const answer3 = document.querySelector('input[name="q3"]:checked');
    if(answer3 && answer3.value === 'B'){
        points++;
    }
    const answer4 = document.querySelector('input[name="q4"]:checked');
    if(answer4 && answer4.value === 'A'){
        points++;
    }
    const answer5 = document.querySelector('input[name="q5"]:checked');
    if(answer5 && answer5.value === 'D'){
        points++;
    }

    score.textContent = "Your Score: " + points + "/5";
})

const reset = document.getElementById("reset")

reset.addEventListener('click', function(){
    score.textContent = "Your Score: ";
})