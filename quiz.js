// 1. Function declaration
function checkAnswer() {

    // 2. Correct answer
    const correctAnswer = "4";

    // 3. Get user's selected answer
    const selectedOption = document.querySelector('input[name="quiz"]:checked');

    // If no option is selected
    if (!selectedOption) {
        document.getElementById("feedback").textContent = "Please select an answer!";
        return;
    }

    const userAnswer = selectedOption.value;

    // 4. Compare userAnswer with correctAnswer
    if (userAnswer === correctAnswer) {
        document.getElementById("feedback").textContent = "Correct! Well done.";
    } else {
        document.getElementById("feedback").textContent = "That's incorrect. Try again!";
    }
}

// 5. Add event listener to the button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
