
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

let number = Math.floor(Math.random() * 100) + 1;

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Guess a Number</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    margin-top: 100px;
                    background-color: #f4f4f4;
                }
                input, button {
                    padding: 10px;
                    font-size: 16px;
                }
            </style>
        </head>
        <body>
            <h1>Guess a Number</h1>
            <p>Guess a number between 1 and 100.</p>

            <input type="number" id="guess" min="1" max="100">
            <button onclick="checkGuess()">Submit</button>

            <h2 id="result"></h2>

            <script>
                async function checkGuess() {
                    const guess = document.getElementById("guess").value;
                    const response = await fetch("/guess?number=" + guess);
                    const result = await response.text();
                    document.getElementById("result").textContent = result;
                }
            </script>
        </body>
        </html>
    `);
});

app.get("/guess", (req, res) => {
    const guess = Number(req.query.number);

    if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        return res.send("Enter a number between 1 and 100.");
    }

    if (guess < number) {
        res.send("Too low! Try again.");
    } else if (guess > number) {
        res.send("Too high! Try again.");
    } else {
        res.send("Correct! You guessed the number.");
        number = Math.floor(Math.random() * 100) + 1;
    }
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
