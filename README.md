# Assignment 1 – BMI Calculator

**Name:** Aruzhan Manatova  
**Group:** SE-2513  
**Course:** Web Technologies 2 (Back End)

## 1. Introduction

In this assignment, I created a BMI Calculator using Node.js and Express.js. The application allows users to enter their weight and height and calculate their Body Mass Index (BMI).

The main goal was to practice working with an Express server, routes, and HTML forms.

## 2. Project Setup

First, I created a new Node.js project and installed Express using npm.

Commands:

```bash
npm init -y
npm install express
```

I also created three main files: `server.js`, `index.html`, and `style.css`.

**Screenshot: Project Structure**


<img width="308" height="362" alt="Снимок экрана — 2026-12-13 в 20 42 18" src="https://github.com/user-attachments/assets/bd9c4273-509a-4ef6-aa81-00c82ee0480c" />

**Screenshot: Project Setup**

<img width="1470" height="956" alt="Снимок экрана — 2026-12-13 в 20 45 11" src="https://github.com/user-attachments/assets/122663fe-fc76-4479-9632-1f7cbbfe676b" />

## 3. Express Server

In `server.js`, I created an Express application that runs on port 3000.

I added the `express.urlencoded()` middleware to receive data from the HTML form. I also configured the server to load the CSS file.

**Screenshot: Server Code**

<img width="1470" height="956" alt="Снимок экрана — 2026-12-13 в 20 46 48" src="https://github.com/user-attachments/assets/d9a997f5-841d-4958-8b8d-c9cdb2eac582" />
<img width="757" height="244" alt="Снимок экрана — 2026-12-13 в 20 47 36" src="https://github.com/user-attachments/assets/6f0fd0e5-91dd-4385-a712-369f0e2b06b2" />

## 4. HTML Form

I created a simple form with two input fields:

- Weight in kilograms.
- Height in meters.

When the user clicks the Calculate BMI button, the form sends the information to the server using the POST method.

**Screenshot: Main Page**

<img width="1457" height="812" alt="Снимок экрана — 2026-12-13 в 19 17 26" src="https://github.com/user-attachments/assets/7bbc3504-f64c-4974-a924-d8498851efa8" />


## 5. BMI Calculation

The server receives the entered values and calculates BMI using this formula:

BMI = Weight / (Height × Height)

I also added input validation. The application checks that the weight and height are valid positive numbers.

The project uses two routes:

- `GET /` – opens the main page.
- `POST /calculate-bmi` – calculates BMI and displays the result.

**Screenshot: BMI Calculation Code**

<img width="949" height="311" alt="Снимок экрана — 2026-12-13 в 21 00 33" src="https://github.com/user-attachments/assets/dd5635bf-2bbb-45fc-aa19-f29e441a6800" />


## 6. BMI Categories

After calculating BMI, the application shows one of four categories:

- Underweight – below 18.5
- Normal Weight – from 18.5 to below 25
- Overweight – from 25 to below 30
- Obese – 30 and above

I added different colors for each category to make the results easier to understand.

**Underweight**

<img width="718" height="734" alt="Снимок экрана — 2026-12-13 в 21 04 37" src="https://github.com/user-attachments/assets/00f3a59e-24b5-46ad-a7b0-a80849fcf782" />


**Normal Weight**

<img width="1450" height="830" alt="Снимок экрана — 2026-12-13 в 19 18 01" src="https://github.com/user-attachments/assets/795bfe33-3deb-46de-a1fb-55cea0b6f61e" />


**Overweight**

<img width="1466" height="824" alt="Снимок экрана — 2026-12-13 в 19 18 31" src="https://github.com/user-attachments/assets/92ef888c-65d3-4103-9114-ca7b27ba5b7f" />


**Obese**

<img width="1466" height="828" alt="Снимок экрана — 2026-12-13 в 19 19 02" src="https://github.com/user-attachments/assets/3da6390f-8c75-4fba-bfcd-dbe941bdd16e" />

## 7. CSS Styling

I used CSS to improve the appearance of the BMI Calculator. I added a gradient background, a white calculator container, styled input fields, and a button.

I also used different colors for BMI categories:
- Blue for Underweight.
- Green for Normal Weight.
- Yellow for Overweight.
- Red for Obese.

The design is simple, clean, and easy to use.

**Screenshot: CSS Styling**

<img width="1470" height="956" alt="Снимок экрана — 2026-12-13 в 21 10 44" src="https://github.com/user-attachments/assets/18a9b39d-f2b4-461e-9703-56b772037614" />

<img width="1470" height="956" alt="Снимок экрана — 2026-12-13 в 21 11 50" src="https://github.com/user-attachments/assets/8085f64c-e5d2-4521-9ddd-4f4231bb5b4b" />


## 8. Conclusion

During this assignment, I learned how to create a simple web application using Node.js and Express.js.

I practiced creating an Express server, working with GET and POST routes, receiving data from HTML forms, and calculating BMI on the server side.

I also learned how to validate user input and use CSS to improve the website design.

This assignment helped me understand the basics of backend development and how the frontend communicates with the server.
