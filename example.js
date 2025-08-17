// 🎯 HTML + JavaScript Examples - Step by Step

console.log("JavaScript loaded! Ready to make HTML elements functional.");

// ================================================================
// EXAMPLE 1: SIMPLE BUTTON
// ================================================================

// STEP 1: Select the HTML element using its ID
const simpleButton = document.getElementById('simple-btn');
const simpleOutput = document.getElementById('simple-output');

// STEP 2: Add an event listener to make it functional
simpleButton.addEventListener('click', function() {
    // This function runs when the button is clicked
    simpleOutput.innerHTML = "🎉 Button was clicked! JavaScript is working!";
    simpleOutput.style.color = "green";
});

// ================================================================
// EXAMPLE 2: TEXT INPUT + BUTTON
// ================================================================

// STEP 1: Select the HTML elements
const nameInput = document.getElementById('name-input');
const greetButton = document.getElementById('greet-btn');
const greetOutput = document.getElementById('greet-output');

// STEP 2: Add functionality to the button
greetButton.addEventListener('click', function() {
    // Get the value from the input field
    const userName = nameInput.value;
    
    // Check if the user entered something
    if (userName.trim() === '') {
        greetOutput.innerHTML = "⚠️ Please enter your name first!";
        greetOutput.style.color = "red";
    } else {
        greetOutput.innerHTML = `👋 Hello, ${userName}! Nice to meet you!`;
        greetOutput.style.color = "blue";
    }
});

// BONUS: Add functionality when user presses Enter in the input field
nameInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        greetButton.click(); // Simulate clicking the button
    }
});

// ================================================================
// EXAMPLE 3: MULTIPLE BUTTONS (CALCULATOR)
// ================================================================

// STEP 1: Select all the elements
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const addButton = document.getElementById('add-btn');
const subtractButton = document.getElementById('subtract-btn');
const multiplyButton = document.getElementById('multiply-btn');
const divideButton = document.getElementById('divide-btn');
const calcOutput = document.getElementById('calc-output');

// STEP 2: Create a helper function to get numbers and perform calculations
function performCalculation(operation) {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    
    // Check if both inputs have valid numbers
    if (isNaN(num1) || isNaN(num2)) {
        calcOutput.innerHTML = "⚠️ Please enter valid numbers in both fields!";
        calcOutput.style.color = "red";
        return;
    }
    
    let result;
    let symbol;
    
    // Perform the calculation based on the operation
    switch(operation) {
        case 'add':
            result = num1 + num2;
            symbol = '+';
            break;
        case 'subtract':
            result = num1 - num2;
            symbol = '-';
            break;
        case 'multiply':
            result = num1 * num2;
            symbol = '×';
            break;
        case 'divide':
            if (num2 === 0) {
                calcOutput.innerHTML = "⚠️ Cannot divide by zero!";
                calcOutput.style.color = "red";
                return;
            }
            result = num1 / num2;
            symbol = '÷';
            break;
    }
    
    // Display the result
    calcOutput.innerHTML = `🧮 ${num1} ${symbol} ${num2} = ${result}`;
    calcOutput.style.color = "green";
}

// STEP 3: Add event listeners to each button
addButton.addEventListener('click', () => performCalculation('add'));
subtractButton.addEventListener('click', () => performCalculation('subtract'));
multiplyButton.addEventListener('click', () => performCalculation('multiply'));
divideButton.addEventListener('click', () => performCalculation('divide'));

// ================================================================
// EXAMPLE 4: FORM WITH MULTIPLE INPUTS
// ================================================================

// STEP 1: Select all form elements
const userNameInput = document.getElementById('user-name');
const userEmailInput = document.getElementById('user-email');
const userAgeSelect = document.getElementById('user-age');
const submitFormButton = document.getElementById('submit-form');
const clearFormButton = document.getElementById('clear-form');
const formOutput = document.getElementById('form-output');

// STEP 2: Add functionality to submit button
submitFormButton.addEventListener('click', function() {
    // Get all the values
    const name = userNameInput.value.trim();
    const email = userEmailInput.value.trim();
    const ageRange = userAgeSelect.value;
    
    // Validate the inputs
    if (name === '' || email === '' || ageRange === '') {
        formOutput.innerHTML = "⚠️ Please fill out all fields!";
        formOutput.style.color = "red";
        return;
    }
    
    // Simple email validation
    if (!email.includes('@')) {
        formOutput.innerHTML = "⚠️ Please enter a valid email address!";
        formOutput.style.color = "red";
        return;
    }
    
    // Display the submitted information
    formOutput.innerHTML = `
        ✅ <strong>Form Submitted Successfully!</strong><br>
        📛 Name: ${name}<br>
        📧 Email: ${email}<br>
        🎂 Age Range: ${ageRange}
    `;
    formOutput.style.color = "green";
});

// STEP 3: Add functionality to clear button
clearFormButton.addEventListener('click', function() {
    // Clear all input fields
    userNameInput.value = '';
    userEmailInput.value = '';
    userAgeSelect.value = '';
    
    // Clear the output
    formOutput.innerHTML = "🧹 Form cleared! Fill out the form and submit...";
    formOutput.style.color = "black";
});

// ================================================================
// BONUS: ADVANCED CONCEPTS
// ================================================================

// You can also add event listeners to multiple elements at once
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.transition = 'transform 0.5s';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});



console.log("🎉 All examples are ready! Try interacting with the elements.");
