document.addEventListener('DOMContentLoaded', () => {
    // --- Tab Switching Logic ---
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;

            // Remove active class from all buttons and content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to the clicked button and its content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // --- Show Answer Logic ---
    const showAnswerButtons = document.querySelectorAll('.show-answer-btn');

    showAnswerButtons.forEach(button => {
        button.addEventListener('click', () => {
            const answerElement = button.nextElementSibling;
            
            if (answerElement.style.display === 'none') {
                answerElement.style.display = 'block';
                button.textContent = 'Hide Answer';
            } else {
                answerElement.style.display = 'none';
                button.textContent = 'Show Answer';
            }
        });
    });

    // --- Completion Logic (Placeholder) ---
    const completeButton = document.querySelector('.final-complete-btn');
    if (completeButton) {
        completeButton.addEventListener('click', () => {
            alert('Congratulations! Lesson marked as complete. XP gained!');
            // In a real app: Send data to the server, unlock next level/lesson, and redirect.
            // window.location.href = 'lessons.html'; 
        });
    }
});