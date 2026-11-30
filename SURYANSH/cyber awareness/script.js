/* =====================================================
   CYBER THREAT AWARENESS PORTAL
   JavaScript File
===================================================== */


/* ================= THREAT INFORMATION ================= */

function showThreat(title, text) {

    document.getElementById("modalTitle").innerText = title;

    document.getElementById("modalText").innerText = text;

    document.getElementById("modal").style.display = "flex";
}


function closeModal() {

    document.getElementById("modal").style.display = "none";

}


/* Close modal when clicking outside */

window.addEventListener("click", function(event) {

    const modal = document.getElementById("modal");

    if (event.target === modal) {

        closeModal();

    }

});


/* ================= PASSWORD CHECKER ================= */

const passwordInput =
document.getElementById("passwordInput");


passwordInput.addEventListener(
    "input",
    checkPasswordStrength
);


function checkPasswordStrength() {

    const password =
    passwordInput.value;

    const strengthFill =
    document.getElementById("strengthFill");

    const strengthText =
    document.getElementById("strengthText");


    let score = 0;


    /* Length */

    if (password.length >= 8) {

        score++;

    }


    /* Uppercase */

    if (/[A-Z]/.test(password)) {

        score++;

    }


    /* Lowercase */

    if (/[a-z]/.test(password)) {

        score++;

    }


    /* Number */

    if (/[0-9]/.test(password)) {

        score++;

    }


    /* Special character */

    if (/[^A-Za-z0-9]/.test(password)) {

        score++;

    }


    let percentage =
    score * 20;


    strengthFill.style.width =
    percentage + "%";


    if (password === "") {

        strengthText.innerText =
        "Strength: —";

    }

    else if (score <= 2) {

        strengthText.innerText =
        "Strength: Weak";

    }

    else if (score <= 4) {

        strengthText.innerText =
        "Strength: Medium";

    }

    else {

        strengthText.innerText =
        "Strength: Strong";

    }

}


/* Show / Hide Password */

function togglePassword() {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

    }

    else {

        passwordInput.type = "password";

    }

}


/* ================= SECURITY CHECKLIST ================= */

const checkboxes =
document.querySelectorAll(".check");


checkboxes.forEach(function(box) {

    box.addEventListener(
        "change",
        updateProgress
    );

});


function updateProgress() {

    let completed = 0;


    checkboxes.forEach(function(box) {

        if (box.checked) {

            completed++;

        }

    });


    let percentage =
    Math.round(
        (completed / checkboxes.length) * 100
    );


    document.getElementById(
        "progressText"
    ).innerText =
    percentage + "%";


    document.getElementById(
        "progressFill"
    ).style.width =
    percentage + "%";


    /* Save progress */

    localStorage.setItem(
        "checklistProgress",
        percentage
    );

}


/* ================= QUIZ ================= */

const questions = [

    {
        question:
        "Which is a common sign of a phishing message?",

        options: [
            "A suspicious link asking for sensitive information",
            "A normal offline document",
            "A calculator application",
            "A saved photo"
        ],

        answer: 0
    },


    {
        question:
        "What should you do with an unexpected suspicious attachment?",

        options: [
            "Open it immediately",
            "Forward it to everyone",
            "Do not open it and verify the sender",
            "Rename it and open it"
        ],

        answer: 2
    },


    {
        question:
        "Which is a good password practice?",

        options: [
            "Use the same password everywhere",
            "Use a strong and unique password",
            "Share the password with friends",
            "Use only your name"
        ],

        answer: 1
    },


    {
        question:
        "What does ransomware generally do?",

        options: [
            "Improves internet speed",
            "Encrypts or locks data and demands payment",
            "Creates a backup automatically",
            "Updates your browser"
        ],

        answer: 1
    },


    {
        question:
        "What is social engineering?",

        options: [
            "Manipulating people to reveal confidential information",
            "Building a website",
            "Installing a printer",
            "Writing HTML"
        ],

        answer: 0
    },


    {
        question:
        "What should you never share with an unknown person?",

        options: [
            "Public news",
            "OTP or password",
            "A wallpaper",
            "A public website"
        ],

        answer: 1
    },


    {
        question:
        "Which feature adds an extra layer of account security?",

        options: [
            "Two-factor authentication",
            "Dark mode",
            "Wallpaper",
            "Screen brightness"
        ],

        answer: 0
    },


    {
        question:
        "Why should software be updated regularly?",

        options: [
            "To make the screen bigger",
            "To receive security fixes and improvements",
            "To remove all files",
            "To change your username"
        ],

        answer: 1
    }

];


/* ================= START QUIZ ================= */

function startQuiz() {

    const container =
    document.getElementById(
        "quizContainer"
    );


    const result =
    document.getElementById(
        "quizResult"
    );


    result.innerHTML = "";


    document.getElementById(
        "submitButton"
    ).style.display =
    "inline-block";


    document.getElementById(
        "restartButton"
    ).style.display =
    "none";


    let html = "";


    questions.forEach(
        function(question, index) {

            html += `

                <div class="question">

                    <h3>
                        ${index + 1}.
                        ${question.question}
                    </h3>

            `;


            question.options.forEach(
                function(option, optionIndex) {

                    html += `

                        <label class="option">

                            <input
                                type="radio"
                                name="question${index}"
                                value="${optionIndex}"
                            >

                            ${option}

                        </label>

                    `;

                }
            );


            html += `</div>`;

        }
    );


    container.innerHTML = html;

}


/* ================= SUBMIT QUIZ ================= */

function submitQuiz() {

    let score = 0;

    let attempted = 0;


    questions.forEach(
        function(question, index) {

            const selected =
            document.querySelector(
                `input[name="question${index}"]:checked`
            );


            if (selected) {

                attempted++;


                if (
                    Number(selected.value)
                    === question.answer
                ) {

                    score++;

                }

            }

        }
    );


    const total =
    questions.length;


    const percentage =
    Math.round(
        (score / total) * 100
    );


    let message;


    if (percentage >= 80) {

        message =
        "Excellent! Your cybersecurity awareness is strong.";

    }

    else if (percentage >= 50) {

        message =
        "Good attempt! Revise the security tips.";

    }

    else {

        message =
        "Keep learning! Review the threat modules.";

    }


    document.getElementById(
        "quizResult"
    ).innerHTML = `

        Score: ${score}/${total}

        (${percentage}%)

        <br>

        <small>

            ${message}

            <br>

            Attempted:
            ${attempted}/${total}

        </small>

    `;


    /* Save score */

    localStorage.setItem(
        "lastQuizScore",
        `${score}/${total}`
    );


    document.getElementById(
        "submitButton"
    ).style.display =
    "none";


    document.getElementById(
        "restartButton"
    ).style.display =
    "inline-block";

}


/* ================= LOAD SAVED DATA ================= */

window.addEventListener(
    "load",
    function() {

        const savedProgress =
        localStorage.getItem(
            "checklistProgress"
        );


        if (savedProgress) {

            document.getElementById(
                "progressText"
            ).innerText =
            savedProgress + "%";


            document.getElementById(
                "progressFill"
            ).style.width =
            savedProgress + "%";

        }

    }
);


/* Start quiz when page opens */

startQuiz();