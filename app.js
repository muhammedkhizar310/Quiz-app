document.addEventListener('DOMContentLoaded', () => {

    const welcomeScreen = document.getElementById('welcome-screen');
    const quizContainer = document.getElementById('quiz-container');
    const resultsScreen = document.getElementById('results-screen');
    const startQuizBtn = document.getElementById('start-quiz');
    const retryQuizBtn = document.getElementById('retry-quiz');
    const codeDisplay = document.getElementById('code-display');
    const options = document.querySelectorAll('.option');
    const feedback = document.getElementById('feedback');
    const questionNumber = document.getElementById('question-number');
    const scoreElement = document.getElementById('score');
    const finalScore = document.getElementById('final-score');
    const timerBar = document.getElementById('timer-bar');
    const timerText = document.getElementById('timer-text');
    const performanceChart = document.getElementById('performance-chart');

    const app = document.getElementById('app');
    for (let i = 0; i < 4; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        app.appendChild(bubble);
    }

    let currentQuestion = 0;
    let score = 0;
    let timer = null;
    let timeLeft = 30;
    let userAnswers = [];

    const questions = [
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Welcome to my website</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
    <header>
        <h1>My Website</h2>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <section id="home">
            <h2>Welcome!</h2>
            <p>This is my personal website.</p>
        </section>
    </main>
    <footer>
        <p>&copy; 2025 My Website. All rights reserved.</p>
    </footer>
</body>
</html>`,
            options: [
                "The <meta> tags are in the wrong order",
                "The <h1> tag is closed with </h2>",
                "There's a missing </main> closing tag",
                "The <nav> element should be outside <header>"
            ],
            answer: 1,
            explanation: "The heading element is opened with <h1> but incorrectly closed with </h2>. The correct closing tag should be </h1>."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Image Gallery</title>
    <meta charset="UTF-8">
</head>
<body>
    <h1>Beautiful Landscapes</h1>
    <div id="gallery">
        <img src="landscape1.jpg" alt="Mountain view">
        <img src="landscape2.jpg" alt="Ocean sunset">
        <img src="landscape3.jpg" alt="Forest trail" />
        <img src="landscape4.jpg" alt="Desert panorama">
    </div>
</body>
</html>`,
            options: [
                "Missing closing </html> tag",
                "The <meta> tag needs a closing tag",
                "One <img> tag has a self-closing slash which is inconsistent",
                "Missing viewport meta tag"
            ],
            answer: 2,
            explanation: "In HTML5, self-closing tags like <img> don't need the trailing slash. While it's not strictly an error, it's inconsistent with the other img tags in this code which don't use the self-closing syntax."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Contact Form</title>
</head>
<body>
    <h1>Contact Us</h1>
    <form action="/submit" method="post">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required>

        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>

        <label>Message:</label>
        <textarea name="message" rows="5" cols="30" required></textarea>

        <button type="submit">Send Message</button>
    </form>
</body>
</html>`,
            options: [
                "The <textarea> is missing an id attribute",
                "The <form> tag is missing the required enctype attribute",
                "The <label> for the textarea is missing a 'for' attribute",
                "The <button> should be <input type=\"submit\"> instead"
            ],
            answer: 2,
            explanation: "The <label> for the textarea is missing the 'for' attribute which should match the id of the associated form element for proper accessibility. It should include for=\"message\" and the textarea should have a matching id=\"message\"."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Navigation Menu</title>
</head>
<body>
    <nav>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a>
                <ul>
                    <li><a href="#web-design">Web Design</a></li>
                    <li><a href="#marketing">Marketing</a></li>
                <ul>
            </li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </nav>
</body>
</html>`,
            options: [
                "The nested <ul> is missing a closing </ul> tag",
                "The <nav> element should not contain <ul> directly",
                "The nested <ul> should be inside another <li>",
                "The <a> tags are missing the required rel attribute"
            ],
            answer: 0,
            explanation: "The nested <ul> tag in the Services submenu is not properly closed. It opens with <ul> but is incorrectly closed with <ul> again instead of </ul>."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Article Page</title>
</head>
<body>
    <article>
        <h1>Understanding HTML Semantics</h1>
        <p>Published on: <time datetime="2025-02-15">February 15, 2025</time></p>

        <h2>Introduction</h1>
        <p>HTML semantic elements give meaning to your page structure.</p>

        <h2>Why Use Semantic Elements?</h2>
        <p>Semantic elements make the HTML more comprehensible.</p>
    </article>
</body>
</html>`,
            options: [
                "The <article> tag should contain an <aside> element",
                "The <time> tag is used incorrectly",
                "The h2 'Introduction' heading is closed with </h1>",
                "The <article> tag requires a cite attribute"
            ],
            answer: 2,
            explanation: "The second heading opens with <h2> but is incorrectly closed with </h1>. The correct closing tag should be </h2> to match the opening tag."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Product Page</title>
</head>
<body>
    <main>
        <section>
            <h1>Product Details</h1>
            <div>
                <img src="product.jpg" alt="Product Image">
                <div>
                    <h2>Premium Headphones</h2>
                    <p>High-quality audio experience.</p>
                    <p>Price: <strong>$199.99</span></p>
                    <button onclick="addToCart()">Add to Cart</button>
                </div>
            </div>
        </section>
    </main>
</body>
</html>`,
            options: [
                "The <button> is missing a required type attribute",
                "The price is inside a <strong> tag but closed with </span>",
                "The <img> tag is missing required height and width attributes",
                "The onclick attribute should not be used directly on elements"
            ],
            answer: 1,
            explanation: "The <strong> tag for the price is incorrectly closed with </span> instead of </strong>. Tag opening and closing must match."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Video Player</title>
</head>
<body>
    <h1>Featured Video</h1>
    <video width="640" height="360" controls>
        <source src="video.mp4" type="video/mp4">
        <source src="video.webm" type="video/webm">
        <source src="video.ogg" type="video/ogg">
        Your browser does not support the video tag.
    </video>
    <form>
        <input type="range" min="0" max="100" value="50" step="1" name="volume">
        <label for="volume">Volume</label>
    </form>
</body>
</html>`,
            options: [
                "The <source> tags should have closing tags",
                "The <video> element is missing the required preload attribute",
                "The label should come before the input it's labeling",
                "The <form> tag needs an action attribute"
            ],
            answer: 2,
            explanation: "For proper accessibility and usability, the <label> should come before the input it's labeling, or the input should be nested inside the label. Additionally, the 'for' attribute of the label should match the 'id' (not the 'name') of the input."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Data Table</title>
</head>
<body>
    <h1>Monthly Sales</h1>
    <table border="1">
        <tr>
            <td>Month</td>
            <td>Sales</td>
            <td>Status</td>
        </tr>
        <tr>
            <td>January</td>
            <td>$10,000</td>
            <td>Good</td>
        </tr>
        <tr>
            <td>February</td>
            <td>$12,500</td>
            <td>Better</td>
        </tr>
        <tr>
            <td>March</td>
            <td>$15,000</td>
            <td>Best</td>
        </tr>
    </table>
</body>
</html>`,
            options: [
                "The table is missing <thead> and <tbody> sections",
                "The header row should use <th> instead of <td> elements",
                "The border attribute on the table is deprecated",
                "The table is missing a required <caption> element"
            ],
            answer: 1,
            explanation: "The header row of the table should use <th> (table header) elements instead of <td> (table data) elements to properly denote the headers of each column. This helps with accessibility and proper semantics."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>User Profile</title>
</head>
<body>
    <h1>User Profile</h1>
    <div>
        <img src="avatar.png" alt="User avatar" style="width: 100px; height: 100px;">
        <h2>John Doe</h2>
        <ul>
            <li><b>Email:</b> john@example.com</li>
            <li><b>Location:</b> New York</li>
            <li><b>Role:</b> Developer</b></li>
        </ul>
    </div>
</body>
</html>`,
            options: [
                "The <img> tag should not have inline styles",
                "The <div> should be a <section> or <article> instead",
                "The <b> tag for 'Role' has an extra closing </b> tag",
                "The <ul> should be an <ol> for profile information"
            ],
            answer: 2,
            explanation: "In the last list item, there's an extra closing </b> tag after 'Developer'. The <b> tag is opened once but closed twice, which creates an HTML syntax error."
        },
        {
            code: `<!DOCTYPE html>
<html>
<head>
    <title>Blog Post</title>
</head>
<body>
    <article>
        <header>
            <h1>The Future of Web Development</h1>
            <p>Posted by: Admin | <time datetime="2025-03-20">March 20, 2025</time></p>
        </header>
        <p>Web development continues to evolve rapidly...</p>
        <blockquote cite="https://example.com/source">
            "The only constant in web development is change."
        </quote>
        <p>As we look toward the future...</p>
        <footer>
            <p>Tags: HTML, CSS, JavaScript</p>
        </footer>
    </article>
</body>
</html>`,
            options: [
                "The <time> element is missing the required format attribute",
                "The <blockquote> is closed with </quote> instead of </blockquote>",
                "The <footer> should not be inside the <article>",
                "The cite attribute in <blockquote> is invalid"
            ],
            answer: 1,
            explanation: "The <blockquote> tag is incorrectly closed with </quote> instead of </blockquote>. Opening and closing tags must match exactly."
        }
    ];

    function initQuiz() {
        currentQuestion = 0;
        score = 0;
        userAnswers = [];
        welcomeScreen.classList.add('hidden');
        quizContainer.style.display = 'flex';
        setTimeout(() => {
            quizContainer.classList.add('visible');
        }, 50);
        loadQuestion();
    }

    function loadQuestion() {
        clearTimeout(timer);
        timeLeft = 30;
        timerBar.style.width = '100%';
        timerText.textContent = timeLeft;

        const question = questions[currentQuestion];
        questionNumber.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
        scoreElement.textContent = `Score: ${score}`;

        codeDisplay.textContent = question.code;

        options.forEach((option, index) => {
            option.textContent = question.options[index];
            option.classList.remove('correct', 'incorrect');
            option.disabled = false;
        });

        feedback.classList.remove('visible');
        feedback.style.display = 'none';

        startTimer();
    }

    function startTimer() {
        timerBar.style.width = '100%';
        timer = setInterval(() => {
            timeLeft--;
            timerText.textContent = timeLeft;
            timerBar.style.width = `${(timeLeft / 30) * 100}%`;

            if (timeLeft <= 0) {
                clearInterval(timer);
                handleTimeout();
            }
        }, 1000);
    }

    function handleTimeout() {
        userAnswers.push({
            questionIndex: currentQuestion,
            userAnswer: -1,
            correct: false
        });

        showFeedback(false, "Time's up! You didn't select an answer in time.");
    }

    function showFeedback(correct, message) {
        options.forEach(option => {
            option.disabled = true;
        });

        const correctOption = options[questions[currentQuestion].answer];
        correctOption.classList.add('correct');

        feedback.innerHTML = message;
        feedback.style.display = 'block';
        setTimeout(() => {
            feedback.classList.add('visible');
        }, 50);

        clearInterval(timer);

        setTimeout(() => {
            moveToNextQuestion();
        }, 3000);
    }

    function handleOptionClick(optionIndex) {
        clearInterval(timer);

        const correct = optionIndex === questions[currentQuestion].answer;
        const selectedOption = options[optionIndex];

        userAnswers.push({
            questionIndex: currentQuestion,
            userAnswer: optionIndex,
            correct: correct
        });

        if (correct) {
            score++;
            selectedOption.classList.add('correct');
            showFeedback(true, "Correct! Well done!");
        } else {
            selectedOption.classList.add('incorrect');
            const explanation = questions[currentQuestion].explanation;
            showFeedback(false, `Incorrect. ${explanation}`);
        }
    }

    function moveToNextQuestion() {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            endQuiz();
        }
    }

    function endQuiz() {
        quizContainer.classList.remove('visible');
        setTimeout(() => {
            quizContainer.style.display = 'none';
            resultsScreen.style.display = 'flex';
            setTimeout(() => {
                resultsScreen.classList.add('visible');
                createPerformanceChart();
            }, 50);
        }, 500);

        finalScore.textContent = `${score}/${questions.length}`;
    }

    function createPerformanceChart() {
        const chartContainer = performanceChart;
        chartContainer.innerHTML = '';

        const canvas = document.createElement('canvas');
        canvas.width = chartContainer.clientWidth;
        canvas.height = chartContainer.clientHeight;
        chartContainer.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        const barWidth = canvas.width / (questions.length * 2);
        const barSpacing = barWidth;
        const maxBarHeight = canvas.height * 0.8;

        ctx.fillStyle = '#1d1d1f';
        ctx.font = '16px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Performance', canvas.width / 2, 30);

        userAnswers.forEach((answer, index) => {
            const x = (barSpacing + barWidth) * index + barSpacing;
            const barHeight = maxBarHeight * 0.8;

            ctx.fillStyle = answer.correct ? '#34c759' : '#ff3b30';
            ctx.fillRect(x, canvas.height - barHeight - 40, barWidth, barHeight);

            ctx.fillStyle = '#1d1d1f';
            ctx.font = '14px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`Q${index + 1}`, x + barWidth / 2, canvas.height - 10);
        });

        const legendY = 60;

        ctx.fillStyle = '#34c759';
        ctx.fillRect(canvas.width - 120, legendY, 15, 15);
        ctx.fillStyle = '#1d1d1f';
        ctx.textAlign = 'left';
        ctx.fillText('Correct', canvas.width - 100, legendY + 12);

        ctx.fillStyle = '#ff3b30';
        ctx.fillRect(canvas.width - 120, legendY + 25, 15, 15);
        ctx.fillStyle = '#1d1d1f';
        ctx.fillText('Incorrect', canvas.width - 100, legendY + 37);
    }

    startQuizBtn.addEventListener('click', initQuiz);
    retryQuizBtn.addEventListener('click', () => {
        resultsScreen.classList.remove('visible');
        setTimeout(() => {
            resultsScreen.style.display = 'none';
            initQuiz();
        }, 500);
    });

    options.forEach((option, index) => {
        option.addEventListener('click', () => handleOptionClick(index));
    });

    welcomeScreen.style.display = 'flex';
    quizContainer.style.display = 'none';
    resultsScreen.style.display = 'none';
});