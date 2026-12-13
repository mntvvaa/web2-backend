
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Serve static files from the project folder
app.use(express.static(__dirname));

// GET route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// POST route
app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Validate input
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h1>Invalid Input</h1>
            <p>Please enter valid positive numbers.</p>
            <a href="/">Go Back</a>
        `);
    }

    // Calculate BMI
    const bmi = weight / (height * height);

    // Determine category
    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3498db';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        color = '#27ae60';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#f1c40f';
    } else {
        category = 'Obese';
        color = '#e74c3c';
    }

    // Display result
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">

                <h1>Your BMI Result</h1>

                <div class="result" style="border-color: ${color}">
                    <p>Your Body Mass Index is:</p>

                    <h2 style="color: ${color}">
                        ${bmi.toFixed(2)}
                    </h2>

                    <p class="category" style="color: ${color}">
                        ${category}
                    </p>
                </div>

                <a href="/" class="back-button">
                    Calculate Again
                </a>

            </div>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
