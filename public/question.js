document.addEventListener('DOMContentLoaded', () => {
    
    // --- SECURE AUTHENTICATION ---
    const token = localStorage.getItem('authToken');
    const usernameDisplay = document.getElementById('username-display');
    const logoutBtn = document.getElementById('logout-btn');

    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    let userPayload;
    try {
        userPayload = JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
        localStorage.removeItem('authToken');
        window.location.href = 'index.html';
        return;
    }

    if (usernameDisplay) usernameDisplay.textContent = userPayload.username;
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('authToken');
            window.location.href = 'index.html';
        });
    }

    // --- QUESTION PAGE ELEMENTS ---
    const questionForm = document.getElementById('question-form');
    const questionTextElement = document.getElementById('daily-question-text');
    const questionAnswerInput = document.getElementById('question-answer');
    const pastAnswersContainer = document.getElementById('past-answers-container');

    // --- FUNCTION TO FETCH A NEW QUESTION FROM THE AI ---
    async function fetchNewDailyQuestion() {
        try {
            const response = await fetch('http://localhost:3000/get-daily-question');
            if (!response.ok) throw new Error('Failed to fetch question');
            const data = await response.json();
            questionTextElement.textContent = data.question;
        } catch (error) {
            console.error('Error fetching daily question:', error);
            questionTextElement.textContent = "What's one thing you are grateful for today?"; // Fallback question
        }
    }

    // --- FUNCTION TO FETCH & DISPLAY PAST ANSWERS FROM DATABASE ---
    async function fetchAndRenderPastAnswers() {
        try {
            const response = await fetch('http://localhost:3000/daily-question', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Failed to fetch past answers');
            
            const answers = await response.json();
            
            pastAnswersContainer.innerHTML = ''; 
            if (answers.length === 0) {
                pastAnswersContainer.innerHTML = '<p>You have no saved answers yet.</p>';
            } else {
                answers.forEach(answer => {
                    const answerElement = document.createElement('div');
                    answerElement.className = 'journal-entry'; // Using same style as journal entries

                    const question = document.createElement('h4');
                    question.textContent = answer.QuestionText;

                    const answerText = document.createElement('p');
                    answerText.textContent = answer.AnswerText;

                    const date = document.createElement('small');
                    const formattedDate = new Date(answer.AnsweredAt).toLocaleString();
                    date.textContent = `Answered on: ${formattedDate}`;

                    answerElement.appendChild(question);
                    answerElement.appendChild(answerText);
                    answerElement.appendChild(date);
                    pastAnswersContainer.appendChild(answerElement);
                });
            }
        } catch (error) {
            console.error('Error:', error);
            showToast('Could not load your past answers.');
        }
    }

    // --- HANDLE FORM SUBMISSION TO SAVE A NEW ANSWER ---
    if (questionForm) {
        questionForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const questionText = questionTextElement.textContent;
            const answerText = questionAnswerInput.value;

            if (!answerText.trim()) {
                showToast('Please provide an answer.');
                return;
            }

            try {
                const response = await fetch('http://localhost:3000/daily-question', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ questionText, answerText })
                });

                if (!response.ok) throw new Error('Server failed to save the answer.');
                
                showToast('Your answer has been saved!');
                questionAnswerInput.value = '';
                
                // Refresh the list of past answers
                fetchAndRenderPastAnswers();

            } catch (error) {
                console.error('Error submitting answer:', error);
                showToast('Failed to save your answer.');
            }
        });
    }

    // Reusable Toast Notification
    let toastTimeout;
    function showToast(message) {
        const toast = document.getElementById('toast-notification');
        if (!toast) return;
        clearTimeout(toastTimeout);
        toast.textContent = message;
        toast.classList.add('show');
        toastTimeout = setTimeout(() => { toast.classList.remove('show'); }, 3000);
    }

    // --- INITIALIZE THE PAGE ---
    fetchNewDailyQuestion();
    fetchAndRenderPastAnswers();
});