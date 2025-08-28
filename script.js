  // Quiz data
        const quizData = {
            general: {
                easy: [
                    {
                        question: "What is the capital of France?",
                        options: ["London", "Berlin", "Paris", "Madrid"],
                        correct: 2
                    },
                    {
                        question: "How many days are there in a leap year?",
                        options: ["365", "366", "364", "367"],
                        correct: 1
                    },
                    {
                        question: "What is the largest planet in our solar system?",
                        options: ["Earth", "Jupiter", "Saturn", "Mars"],
                        correct: 1
                    },
                    {
                        question: "Which animal is known as the 'King of the Jungle'?",
                        options: ["Tiger", "Elephant", "Lion", "Leopard"],
                        correct: 2
                    },
                    {
                        question: "What color do you get when you mix red and blue?",
                        options: ["Green", "Purple", "Orange", "Yellow"],
                        correct: 1
                    },
                    {
                        question: "How many continents are there?",
                        options: ["5", "6", "7", "8"],
                        correct: 2
                    },
                    {
                        question: "What is the fastest land animal?",
                        options: ["Lion", "Horse", "Cheetah", "Gazelle"],
                        correct: 2
                    },
                    {
                        question: "Which planet is closest to the Sun?",
                        options: ["Venus", "Mercury", "Earth", "Mars"],
                        correct: 1
                    },
                    {
                        question: "What is the largest ocean on Earth?",
                        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                        correct: 3
                    },
                    {
                        question: "How many sides does a triangle have?",
                        options: ["2", "3", "4", "5"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "Which element has the chemical symbol 'O'?",
                        options: ["Gold", "Oxygen", "Silver", "Iron"],
                        correct: 1
                    },
                    {
                        question: "In which year did World War II end?",
                        options: ["1944", "1945", "1946", "1947"],
                        correct: 1
                    },
                    {
                        question: "What is the smallest country in the world?",
                        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                        correct: 1
                    },
                    {
                        question: "Which playwright wrote 'Romeo and Juliet'?",
                        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                        correct: 1
                    },
                    {
                        question: "What is the hardest natural substance on Earth?",
                        options: ["Gold", "Iron", "Diamond", "Silver"],
                        correct: 2
                    }
                ],
                hard: [
                    {
                        question: "What is the capital of Bhutan?",
                        options: ["Thimphu", "Paro", "Punakha", "Jakar"],
                        correct: 0
                    },
                    {
                        question: "Which philosopher wrote 'Critique of Pure Reason'?",
                        options: ["Immanuel Kant", "Friedrich Nietzsche", "Plato", "Aristotle"],
                        correct: 0
                    }
                ]
            },
            science: {
                easy: [
                    {
                        question: "What gas do plants absorb from the atmosphere?",
                        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                        correct: 1
                    },
                    {
                        question: "How many bones are in the adult human body?",
                        options: ["206", "208", "210", "204"],
                        correct: 0
                    },
                    {
                        question: "What is the chemical formula for water?",
                        options: ["CO2", "H2O", "NaCl", "O2"],
                        correct: 1
                    },
                    {
                        question: "Which organ pumps blood through the human body?",
                        options: ["Liver", "Lungs", "Heart", "Kidney"],
                        correct: 2
                    },
                    {
                        question: "What force keeps us on the ground?",
                        options: ["Magnetism", "Gravity", "Friction", "Inertia"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "What is the speed of light in vacuum?",
                        options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
                        correct: 0
                    },
                    {
                        question: "Which scientist proposed the theory of relativity?",
                        options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Marie Curie"],
                        correct: 1
                    }
                ],
                hard: [
                    {
                        question: "What is the Planck constant approximately?",
                        options: ["6.626 × 10^-34 J⋅s", "3.14 × 10^-34 J⋅s", "9.81 × 10^-34 J⋅s", "1.602 × 10^-34 J⋅s"],
                        correct: 0
                    }
                ]
            }
            // Add more categories as needed
        };

        // Game state
        let currentCategory = '';
        let currentDifficulty = 'easy';
        let currentQuestions = [];
        let currentQuestionIndex = 0;
        let score = 0;
        let selectedAnswer = null;
        let timer = 30;
        let timerInterval = null;
        let totalQuestions = 10;

        // Initialize the app
        function initializeApp() {
            setupEventListeners();
            showScreen('homeScreen');
        }

        // Setup event listeners
        function setupEventListeners() {
            // Category selection
            document.querySelectorAll('.category-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    const category = e.currentTarget.dataset.category;
                    startQuiz(category);
                });
            });

            // Difficulty selection
            document.querySelectorAll('.difficulty-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    currentDifficulty = e.target.dataset.difficulty;
                });
            });
        }

        // Show specific screen
        function showScreen(screenId) {
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.remove('active');
            });
            document.getElementById(screenId).classList.add('active');
        }

        // Start quiz
        function startQuiz(category) {
            currentCategory = category;
            
            // Get questions for the category and difficulty
            const categoryData = quizData[category] || quizData.general;
            const difficultyQuestions = categoryData[currentDifficulty] || categoryData.easy;
            
            // If we don't have enough questions, supplement with easy questions
            currentQuestions = [...difficultyQuestions];
            if (currentQuestions.length < totalQuestions) {
                const easyQuestions = categoryData.easy || [];
                const needed = totalQuestions - currentQuestions.length;
                for (let i = 0; i < needed && i < easyQuestions.length; i++) {
                    if (!currentQuestions.includes(easyQuestions[i])) {
                        currentQuestions.push(easyQuestions[i]);
                    }
                }
            }
            
            // Shuffle questions and take only what we need
            currentQuestions = shuffleArray(currentQuestions).slice(0, totalQuestions);
            
            currentQuestionIndex = 0;
            score = 0;
            selectedAnswer = null;
            
            showScreen('quizScreen');
            displayQuestion();
            startTimer();
        }

        // Shuffle array
        function shuffleArray(array) {
            const shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        }

        // Display current question
        function displayQuestion() {
            if (currentQuestionIndex >= currentQuestions.length) {
                endQuiz();
                return;
            }

            const question = currentQuestions[currentQuestionIndex];
            
            // Update UI elements
            document.getElementById('questionNumber').textContent = 
                `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
            document.getElementById('question').textContent = question.question;
            document.getElementById('currentScore').textContent = score;
            
            // Update progress bar
            const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            
            // Create option buttons
            const optionsContainer = document.getElementById('options');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                optionDiv.addEventListener('click', () => selectAnswer(index));
                optionsContainer.appendChild(optionDiv);
            });
            
            // Reset next button
            const nextBtn = document.getElementById('nextBtn');
            nextBtn.disabled = true;
            nextBtn.textContent = 'Next Question ➡️';
            
            selectedAnswer = null;
            resetTimer();
        }

        // Select answer
        function selectAnswer(answerIndex) {
            if (selectedAnswer !== null) return; // Answer already selected
            
            selectedAnswer = answerIndex;
            const question = currentQuestions[currentQuestionIndex];
            const options = document.querySelectorAll('.option');
            
            // Stop timer
            clearInterval(timerInterval);
            
            // Show correct/incorrect answers
            options.forEach((option, index) => {
                if (index === question.correct) {
                    option.classList.add('correct');
                } else if (index === selectedAnswer) {
                    option.classList.add('incorrect');
                }
            });
            
            // Update score if correct
            if (selectedAnswer === question.correct) {
                score += 10;
                document.getElementById('currentScore').textContent = score;
            }
            
            // Enable next button
            const nextBtn = document.getElementById('nextBtn');
            nextBtn.disabled = false;
            
            if (currentQuestionIndex === currentQuestions.length - 1) {
                nextBtn.textContent = 'See Results 🎉';
            }
        }

        // Next question
        function nextQuestion() {
            currentQuestionIndex++;
            displayQuestion();
            startTimer();
        }

        // Start timer
        function startTimer() {
            timer = 30;
            updateTimerDisplay();
            
            timerInterval = setInterval(() => {
                timer--;
                updateTimerDisplay();
                
                if (timer <= 10) {
                    document.getElementById('timer').classList.add('warning');
                }
                
                if (timer <= 0) {
                    // Time's up - auto select wrong answer or skip
                    if (selectedAnswer === null) {
                        timeUp();
                    }
                }
            }, 1000);
        }

        // Update timer display
        function updateTimerDisplay() {
            document.getElementById('timer').textContent = timer + 's';
        }

        // Reset timer
        function resetTimer() {
            clearInterval(timerInterval);
            document.getElementById('timer').classList.remove('warning');
            timer = 30;
            updateTimerDisplay();
        }

        // Time's up
        function timeUp() {
            if (selectedAnswer !== null) return;
            
            const question = currentQuestions[currentQuestionIndex];
            const options = document.querySelectorAll('.option');
            
            // Show correct answer
            options[question.correct].classList.add('correct');
            
            // Enable next button
            const nextBtn = document.getElementById('nextBtn');
            nextBtn.disabled = false;
            
            if (currentQuestionIndex === currentQuestions.length - 1) {
                nextBtn.textContent = 'See Results 🎉';
            }
            
            selectedAnswer = -1; // Mark as time's up
        }

        // End quiz and show results
        function endQuiz() {
            clearInterval(timerInterval);
            
            const totalQuestions = currentQuestions.length;
            const correctAnswers = score / 10;
            const wrongAnswers = totalQuestions - correctAnswers;
            const percentage = Math.round((correctAnswers / totalQuestions) * 100);
            
            // Update results display
            document.getElementById('finalScore').textContent = `${correctAnswers}/${totalQuestions}`;
            document.getElementById('correctAnswers').textContent = correctAnswers;
            document.getElementById('wrongAnswers').textContent = wrongAnswers;
            document.getElementById('finalPercentage').textContent = percentage + '%';
            
            // Set performance message
            const performanceMsg = document.getElementById('performanceMessage');
            if (percentage >= 90) {
                performanceMsg.textContent = 'Excellent! 🎉';
                performanceMsg.className = 'performance-message excellent';
            } else if (percentage >= 70) {
                performanceMsg.textContent = 'Good job! 👍';
                performanceMsg.className = 'performance-message good';
            } else if (percentage >= 50) {
                performanceMsg.textContent = 'Not bad! 👌';
                performanceMsg.className = 'performance-message average';
            } else {
                performanceMsg.textContent = 'Keep practicing! 💪';
                performanceMsg.className = 'performance-message poor';
            }
            
            // Update score circle
            const scoreCircle = document.querySelector('.score-circle');
            const degreesFilled = (correctAnswers / totalQuestions) * 360;
            scoreCircle.style.background = `conic-gradient(#667eea 0deg, #764ba2 ${degreesFilled}deg, #e9ecef ${degreesFilled}deg)`;
            
            showScreen('resultsScreen');
        }

        // Quit quiz
        function quitQuiz() {
            if (confirm('Are you sure you want to quit the quiz? Your progress will be lost.')) {
                clearInterval(timerInterval);
                goHome();
            }
        }

        // Restart quiz
        function restartQuiz() {
            startQuiz(currentCategory);
        }

        // Go to home screen
        function goHome() {
            clearInterval(timerInterval);
            showScreen('homeScreen');
        }

        // Add more quiz data for different categories
        const additionalQuizData = {
            history: {
                easy: [
                    {
                        question: "Who was the first President of the United States?",
                        options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
                        correct: 1
                    },
                    {
                        question: "In which year did the Berlin Wall fall?",
                        options: ["1987", "1988", "1989", "1990"],
                        correct: 2
                    },
                    {
                        question: "Which ancient wonder of the world was located in Egypt?",
                        options: ["Hanging Gardens", "Great Pyramid of Giza", "Colossus of Rhodes", "Lighthouse of Alexandria"],
                        correct: 1
                    },
                    {
                        question: "Who painted the ceiling of the Sistine Chapel?",
                        options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
                        correct: 2
                    },
                    {
                        question: "Which empire was ruled by Julius Caesar?",
                        options: ["Greek Empire", "Roman Empire", "Byzantine Empire", "Persian Empire"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "The Hundred Years' War was fought between which two countries?",
                        options: ["England and Spain", "France and Germany", "England and France", "Spain and Italy"],
                        correct: 2
                    },
                    {
                        question: "Who was known as the 'Iron Lady'?",
                        options: ["Margaret Thatcher", "Queen Elizabeth I", "Golda Meir", "Indira Gandhi"],
                        correct: 0
                    }
                ]
            },
            geography: {
                easy: [
                    {
                        question: "Which is the longest river in the world?",
                        options: ["Amazon River", "Nile River", "Mississippi River", "Yangtze River"],
                        correct: 1
                    },
                    {
                        question: "What is the capital of Australia?",
                        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
                        correct: 2
                    },
                    {
                        question: "Which mountain range contains Mount Everest?",
                        options: ["Andes", "Rocky Mountains", "Alps", "Himalayas"],
                        correct: 3
                    },
                    {
                        question: "What is the smallest continent?",
                        options: ["Europe", "Antarctica", "Australia", "South America"],
                        correct: 2
                    },
                    {
                        question: "Which desert is the largest in the world?",
                        options: ["Sahara", "Gobi", "Antarctic", "Arabian"],
                        correct: 2
                    }
                ]
            },
            sports: {
                easy: [
                    {
                        question: "How many players are on a basketball team on the court at one time?",
                        options: ["4", "5", "6", "7"],
                        correct: 1
                    },
                    {
                        question: "In which sport would you perform a slam dunk?",
                        options: ["Tennis", "Football", "Basketball", "Volleyball"],
                        correct: 2
                    },
                    {
                        question: "How often are the Summer Olympic Games held?",
                        options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
                        correct: 2
                    },
                    {
                        question: "What is the maximum score possible in ten-pin bowling?",
                        options: ["200", "250", "300", "350"],
                        correct: 2
                    },
                    {
                        question: "In football (soccer), how many players are on each team?",
                        options: ["9", "10", "11", "12"],
                        correct: 2
                    }
                ]
            },
            technology: {
                easy: [
                    {
                        question: "What does 'WWW' stand for?",
                        options: ["World Wide Web", "World Wide Wire", "World Web Wide", "Wide World Web"],
                        correct: 0
                    },
                    {
                        question: "Which company created the iPhone?",
                        options: ["Samsung", "Google", "Apple", "Microsoft"],
                        correct: 2
                    },
                    {
                        question: "What does 'CPU' stand for?",
                        options: ["Central Processing Unit", "Computer Personal Unit", "Central Personal Unit", "Computer Processing Unit"],
                        correct: 0
                    },
                    {
                        question: "Which social media platform uses hashtags?",
                        options: ["Facebook", "Twitter", "Instagram", "All of the above"],
                        correct: 3
                    },
                    {
                        question: "What does 'USB' stand for?",
                        options: ["Universal Serial Bus", "Universal System Bus", "United Serial Bus", "United System Bus"],
                        correct: 0
                    }
                ],
                medium: [
                    {
                        question: "Who founded Microsoft?",
                        options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"],
                        correct: 1
                    },
                    {
                        question: "What programming language is known for its use in web development?",
                        options: ["Python", "C++", "JavaScript", "Java"],
                        correct: 2
                    }
                ]
            }
        };

        // Merge additional quiz data
        Object.keys(additionalQuizData).forEach(category => {
            if (quizData[category]) {
                Object.keys(additionalQuizData[category]).forEach(difficulty => {
                    if (quizData[category][difficulty]) {
                        quizData[category][difficulty] = quizData[category][difficulty].concat(additionalQuizData[category][difficulty]);
                    } else {
                        quizData[category][difficulty] = additionalQuizData[category][difficulty];
                    }
                });
            } else {
                quizData[category] = additionalQuizData[category];
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            const activeScreen = document.querySelector('.screen.active');
            
            if (activeScreen && activeScreen.id === 'quizScreen') {
                // Number keys 1-4 for selecting answers
                if (e.key >= '1' && e.key <= '4') {
                    const optionIndex = parseInt(e.key) - 1;
                    const options = document.querySelectorAll('.option');
                    if (options[optionIndex] && selectedAnswer === null) {
                        selectAnswer(optionIndex);
                    }
                }
                
                // Space or Enter for next question
                if ((e.key === ' ' || e.key === 'Enter') && selectedAnswer !== null) {
                    e.preventDefault();
                    const nextBtn = document.getElementById('nextBtn');
                    if (!nextBtn.disabled) {
                        nextQuestion();
                    }
                }
                
                // Escape to quit quiz
                if (e.key === 'Escape') {
                    quitQuiz();
                }
            }
        });

        // Initialize app when page loads
        document.addEventListener('DOMContentLoaded', initializeApp);

        // Prevent context menu on right click for better UX
        document.addEventListener('contextmenu', e => e.preventDefault());

        // Add some visual feedback for interactions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn') || e.target.classList.contains('option')) {
                // Add ripple effect
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255,255,255,0.3)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.pointerEvents = 'none';
                
                const rect = e.target.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                
                e.target.style.position = 'relative';
                e.target.style.overflow = 'hidden';
                e.target.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            }
        });

        // Add ripple animation CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);