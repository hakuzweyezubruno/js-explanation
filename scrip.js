javascript fundamentals 

//  Theoretical Activity 1.1.1: Description
// of JavaScript overview
// JavaScript is a dynamic programming language that's used for web development, in web
// applications, for game development, and lots more.
// A JavaScript variable is simply the name of a storage location, each variable needs a
// data type to describe the kind of data to be stored in a variable. These data types may
// be categorised as Primitive data type and Non-primitive data type. While performing
// operations on operands (values and variables) we need a special symbol called an
// operator.
// What is a Runtime Environment?
// Runtime: Runtime describes software/instructions that are executed while your program
// is running, especially those instructions that you did not write explicitly, but are necessary
// for the proper execution of your code. Low-level languages like C have very small (if any)
// runtime.
// A runtime environment is the place where a program (like JavaScript code) is
// executed.
// It provides:
// Node.js is a runtime environment that allows JavaScript to run outside the browser
// (on a server or your computer).
// Steps to Install Node.js
// 1. Download Node.js
// I. Go to the official site: https://nodejs.org
// II. You’ll see two versions:
// A. LTS (Long-Term Support): Stable version (recommended for beginners).
// B. Current: Latest features (sometimes less stable).
// Choose LTS.
// 2. Install Node.js
// I. Run the installer you downloaded.
// II. Follow the setup wizard → click Next → agree to terms → keep default settings
// → Install.
// III. It will also install npm (Node Package Manager), which lets you install libraries.
// 3. Verify Installation
// Open your terminal/command prompt and run: node -v
// This shows the Node.js version installed.
// npm -v
// This shows the npm version installed.
// JavaScript Can Change HTML Content
// One of many JavaScript HTML methods is getElementById().
// The example below "finds" an HTML element (with id="demo"), and changes the
// element content (innerHTML) to "Hello JavaScript":
// <!DOCTYPE html>
// <html>
// <body>
// <h2>What Can JavaScript Do?</h2>
// <p id="demo">JavaScript can change HTML content.</p>
// <button type="button" onclick='document.getElementById("demo").innerHTML = "Hello
// JavaScript!"'>Click Me!</button>
// </body>
// </html>
// Note: JavaScript accepts both double and single quotes:
// JavaScript Where To
// The <script> Tag
// In HTML, JavaScript code is inserted between <script> and </script> tags.
// Note: Old JavaScript examples may use a type attribute: <script
// type="text/javascript">. The type attribute is not required. JavaScript is
// the default scripting language in HTML.
// JavaScript Functions and Events
// A JavaScript function is a block of JavaScript code that can be executed when
// "called" for.
// For example, a function can be called when an event occurs, like when the user
// clicks a button.
// You will learn much more about functions and events in later chapters.
// JavaScript in <head> or <body>
// You can place any number of scripts in an HTML document.
// Scripts can be placed in the <body>, or in the <head> section of an HTML page,
// or in both.
// JavaScript in <head>
// In this example, a JavaScript function is placed in the <head> section of an
// HTML page.
// The function is invoked (called) when a button is clicked:
// Example:
// <!DOCTYPE html>
// <html>
// <head>
// <script>
// function myFunction() {
// document.getElementById("demo").innerHTML = "Paragraph changed.";
// }
// </script>
// </head>
// <body>
// <h2>Demo JavaScript in Head</h2>
// <p id="demo">A Paragraph</p>
// <button type="button" onclick="myFunction()">Try it</button>
// </body>
// </html>
// JavaScript in <body>
// In this example, a JavaScript function is placed in the <body> section of an
// HTML page.
// The function is invoked (called) when a button is clicked:
// Example
// <!DOCTYPE html>
// <html>
// <body>
// <h2>Demo JavaScript in Body</h2>
// <p id="demo">A Paragraph</p>
// <button type="button" onclick="myFunction()">Try it</button>
// <script>
// function myFunction() {
// document.getElementById("demo").innerHTML = "Paragraph changed.";
// }
// </script>
// </body>
// </html>
// Note: Placing scripts at the bottom of the <body> element improves
// the display speed, because script interpretation slows down the
// display.
// External JavaScript
// Scripts can also be placed in external files:
// External file: myScript.js
// function myFunction() {
// document.getElementById("demo").innerHTML = "Paragraph changed.";
// }
// External scripts are practical when the same code is used in many different web
// pages.
// JavaScript files have the file extension .js.
// To use an external script, put the name of the script file in the src (source) attribute
// of a <script> tag:
// Example : <script src="myScript.js"></script>
// You can place an external script reference in <head> or <body> as you like. 
// The script will behave as if it was located exactly where the <script> tag is located.
// Note: External scripts cannot contain <script> tags.
// External JavaScript Advantages
// Placing scripts in external files has some advantages:
// ● It separates HTML and code
// ● It makes HTML and JavaScript easier to read and maintain
// ● Cached JavaScript files can speed up page loads
// To add several script files to one page - use several script tags:
// Example:
// <script src="myScript1.js"></script>
// <script src="myScript2.js"></script>
// JavaScript Output
// JavaScript Display Possibilities
// JavaScript can "display" data in different ways:
// ● Writing into an HTML element, using innerHTML or innerText.
// ● Writing into the HTML output using document.write().
// ● Writing into an alert box, using window.alert().
// ● Writing into the browser console, using console.log().
// Using innerHTML
// To access an HTML element, you can use the document.getElementById(id)
// method.
// Use the id attribute to identify the HTML element.
// Then use the innerHTML property to change the HTML content of the HTML
// element:
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>My First Web Page</h1>
// <p>My First Paragraph</p>
// <p id="demo"></p>
// <script>
// document.getElementById("demo").innerHTML = "<h2>Hello World</h2>";
// </script>
// </body>
// </html>
// Note: Changing the innerHTML property of an HTML element is the
// most common way to display data in HTML
// Using innerText
// To access an HTML element, use the document.getElementById(id) method.
// Then use the innerText property to change the inner text of the HTML
// element:
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>My First Web Page</h1>
// <p>My First Paragraph</p>
// <p id="demo"></p>
// <script>
// document.getElementById("demo").innerText = "Hello World";
// </script>
// </body>
// </html>
// Note: Use innerHTML when you want to change an HTML element.
// Use innerText when you only want to change the plain text.
// Using document.write()
// For testing purposes, it is convenient to use document.write():
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>My First Web Page</h1>
// <p>My first paragraph.</p>
// <script>
// document.write(5 + 6);
// </script>
// </body>
// </html>
// Note: Using document.write() after an HTML document is loaded,
// will delete all existing HTML:
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>My First Web Page</h1>
// <p>My first paragraph.</p>
// <button type="button" onclick="document.write(5 + 6)">Try it</button>
// </body>
// </html>
// Note: The document.write() method should only be used for testing.
// Using window.alert()
// You can use an alert box to display data:
// Example
// <!DOCTYPE html>
// <html>
// <body>
// <h1>My First Web Page</h1>
// <p>My first paragraph.</p>
// <script>
// window.alert(5 + 6);
// </script>
// </body>
// </html>
// You can skip the window keyword.
// In JavaScript, the window object is the global scope object. This means that
// variables, properties, and methods by default belong to the window object. This
// also means that specifying the window keyword is optional:
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>My First Web Page</h1>
// <p>My first paragraph.</p>
// <script>
// alert(5 + 6);
// </script>
// </body>
// </html>
// Using console.log()
// For debugging purposes, you can call the console.log() method in the browser to
// display data.
// Note: You will learn more about debugging in a later chapter.
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <script>
// console.log(5 + 6);
// </script>
// </body>
// </html>
// JavaScript Print
// JavaScript does not have any print object or print methods.
// You cannot access output devices from JavaScript.
// The only exception is that you can call the window.print() method in the browser
// to print the content of the current window.
// Example:
// !DOCTYPE html>
// <html>
// <body>
// <button onclick="window.print()">Print this page</button>
// </body>
// </html>
// JavaScript Syntax
// Syntax Rules
// Syntax are the rules how programs must be constructed:
// // How to Declare variables:
// let x = 5;
// let y = 6;
// // How to Compute values:
// let z = x + y;
// // I am a Comment. I do Nothing
// JavaScript Values
// The JavaScript syntax defines two types of values:
// ● Literals (Fixed values)
// ● Variables (Variable values)
// JavaScript Literals
// The most important syntax rules for literals (fixed values) are:
// Numbers are written with or without decimals:
// Strings are text, written within double or single quotes:
// JavaScript Keywords
// JavaScript keywords are used to define actions to be performed.
// The let and const keywords create variables:
// Example:
// let x = 5;
// const fname = "John";
// Note JavaScript keywords are case-sensitive. JavaScript does
// not interpret LET or Let as the keyword let.
// JavaScript Variables
// Variables are containers for storing data values.
// Variables must be identified with unique names.
// Example:
// // Define x as a variable
// let x;
// // Assign the value 6 to x
// x = 6;
// JavaScript Identifiers
// An identifier is the name you give to a variable.
// Rules for identifiers:
// ● Must start with a letter, _, or $
// ● Can contain digits after the first character
// ● Cannot be a reserved keyword (let, const, if, etc.)
// ● Are case-sensitive
// JavaScript Operators
// JavaScript assignment operators (=) assign values to variables:
// Example:
// let x = 5;
// let y = 6;
// let sum = x + y;
// JavaScript uses arithmetic operators ( + - * / ) to compute values:
// JavaScript Expressions
// An expression is a combination of values, variables, and operators, which
// computes to a value.
// Examples:
// (5 + 6) * 10 evaluates to 110:
// JavaScript is Case Sensitive
// JavaScript identifiers are case sensitive.
// The variables lastName and lastname, are different variables:
// Example:
// let lastName = "Doe";
// let lastname = "Peterson";
// JavaScript and Camel Case
// Historically, programmers have used different ways of joining multiple words
// into one variable name:
// Hyphens:
// first-name, last-name, master-card, inter-city.
// Note: Hyphens are not allowed in JavaScript. They are reserved for
// subtractions
// Underscore:
// first_name, last_name, master_card, inter_city.
// Upper Camel Case (Pascal Case):
// FirstName, LastName, MasterCard, InterCity.
// Lower Camel Case:
// firstName, lastName, masterCard, interCity.
// JavaScript Variables
// Variables = Data Containers
// JavaScript variables are containers for data.
// JavaScript variables can be declared in 4 ways:
// Modern JavaScript Using
// I. Using let
// II. Using const
// Older JavaScript
// I. Using var (Not Recommended)
// II. Automatically (Not Recommended)
// Example using let
// let x = 5;
// let y = 6;
// let z = x + y;
// Example using const
// const x = 5;
// const y = 6;
// const z = x + y;
// From the examples you can guess:
// ● x contains (or stores) the value 5
// ● y contains (or stores) the value 6
// ● z contains (or stores) the value 11
// Note: Variables are labels for data values. Variables are containers
// for storing data.
// JavaScript Identifiers
// Variables are identified with unique names called identifiers.
// Names can be short like x, y, z.
// Names can be descriptive age, sum, carName.
// The rules for constructing names (identifiers) are:
// ● Names can contain letters, digits, underscores, and dollar signs.
// ● Names must begin with a letter, a $ sign or an underscore (_).
// ● Names are case sensitive (X is different from x).
// ● Reserved words (JavaScript keywords) cannot be used as names.
// Note: Numbers are not allowed as the first character in names. This
// way JavaScript can easily distinguish identifiers from numbers.
// JavaScript Underscore (_)
// JavaScript treats underscore as a letter.
// Identifiers containing _ are valid variable names:
// Example:
// let _lastName = "Johnson";
// let _x = 2;
// let _100 = 5;
// A convention among professional programmers is to start a name with
// underscore for "private" variables.
// JavaScript Dollar Sign $
// JavaScript also treats a dollar sign as a letter.
// Identifiers containing $ are valid variable names:
// Example:
// let $ = "Hello World";
// let $$$ = 2;
// let $myMoney = 5;
// Using the $ is not very common in JavaScript, but professional programmers
// often use it as an alias for the main function in JavaScript libraries.
// Declaring JavaScript Variables
// Creating a variable in JavaScript is called declaring a variable.
// You declare a JavaScript variable with the let keyword or the const keyword.
// Declaring a Variable Using let
// let carName;
// After the declaration, the variable has no value (technically it is undefined).
// To assign a value to the variable, use the equal sign:
// carName = "Volvo";
// Most often you will assign a value to the variable when you declare it:
// Example: Create a variable called carName and assign the value "Volvo" to it:
// let carName = "Volvo";
// Declaring a Variable Using const
// Always use const if the value should not be changed
// const carName = "Volvo";
// A Mixed Example
// const price1 = 5;
// const price2 = 6;
// let total = price1 + price2;
// The two variables price1 and price2 are declared with the const keyword.
// The values of price1 and price2 cannot be changed.
// The variable total is declared with the let keyword.
// The value of total can be changed.
// Declaring a Variable Automatically
// Undeclared variables are automatically declared when first used:
// Example (Not Recommended)
// x = 5;
// y = 6;
// z = x + y;
// Note: It's a good programming practice to declare all variables at
// the beginning of a script.
// Declaring a Variable Using var
// The var keyword was used in all JavaScript code before 2015.
// The let and const keywords were new to JavaScript in 2015.
// Using var (Not Recommended)
// var x = 5;
// var y = 6;
// var z = x + y;
// When to Use var, let, or const?
// 1. Always declare variables
// 2. Always use const if the value should not be changed
// 3. Always use const if the type should not be changed (Arrays and Objects)
// 4. Only use let if you cannot use const
// 5. Never use var if you can use let or const.
// JavaScript Data Types
// JavaScript variables can hold 8 datatypes, but for now, just think of numbers
// and strings.
// Strings are text written inside quotes.
// Numbers are written without quotes.
// If you put a number in quotes, it will be treated as a text string.
// Example:
// const pi = 3.14;
// let person = "John Doe";
// let answer = 'Yes I am!';
// One Statement, Many Variables
// You can declare many variables in one statement.
// Start the statement with let or const and separate the variables by comma:
// Example:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>JavaScript Variables</h1>
// <p>You can declare many variables in one statement.</p>
// <p id="demo"></p>
// <script>
// let person = "John Doe", carName = "Volvo", price = 200;
// document.getElementById("demo").innerHTML = carName;
// </script>
// </body>
// </html>
// A declaration can span multiple lines:
// Example: let person = "John Doe",
// carName = "Volvo",
// price = 200;
// The Assignment Operator
// In JavaScript, the equal sign (=) is an assignment operator, not an equal to
// operator.
// This is different from algebra. The following does not make sense in algebra:
// x = x + 5
// In JavaScript, however, it makes perfect sense: it assigns the value of x + 5 to
// x.
// (It calculates the value of x + 5 and puts the result into x. The value of x is
// incremented by 5.)
// Note:The equal to operator is written like == in JavaScript.
// JavaScript Arithmetic
// As with algebra, you can do arithmetic with JavaScript variables, using
// operators like = and +:
// Example: let x = 5 + 2 + 3;
// You can also add strings, but strings will be concatenated:
// let x = "John" + " " + "Doe";
// Note: If you put a number in quotes, the rest of the numbers will be
// treated as strings, and concatenated.
// Examples:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>JavaScript Variables</h1>
// <p>The result of adding "5" + 2 + 3 is:</p>
// <p id="demo"></p>
// <script>
// let x = "5" + 2 + 3;
// document.getElementById("demo").innerHTML = x;
// </script>
// </body>
// </html>
// JavaScript Let
// The let keyword was introduced in ES6 (2015)
// Variables declared with let have Block Scope
// Variables declared with let must be Declared before use
// Variables declared with let cannot be Redeclared in the same scope
// Block Scope
// Before ES6 (2015), JavaScript did not have Block Scope.
// JavaScript had Global Scope and Function Scope.
// ES6 introduced the two new JavaScript keywords: let and const.
// These two keywords provided Block Scope in JavaScript:
// Example: Variables declared inside a { } block cannot be accessed from outside
// the block:
// Global Scope
// Variables declared with the var always have Global Scope.
// Variables declared with the var keyword can NOT have block scope:
// Example: Variables declared with varinside a { } block can be accessed from
// outside the block:
// Cannot be Redeclared
// Variables defined with let can not be redeclared.
// You can not accidentally redeclare a variable declared with let.
// With let you can not do this:
// let x = "John Doe";
// let x = 0;
// Variables defined with var can be redeclared.
// With var you can do this:
// var x = "John Doe";
// var x = 0;
// Redeclaring Variables
// Redeclaring a variable using the var keyword can impose problems.
// Redeclaring a variable inside a block will also redeclare the variable outside the
// block:
// Example:
// var x = 10;
// // Here x is 10
// {
// var x = 2;
// // Here x is 2
// }
// // Here x is 2
// Redeclaring a variable using the let keyword can solve this problem.
// Redeclaring a variable inside a block will not redeclare the variable outside the
// block:
// Example:
// let x = 10; // Here x is 10
// {
// let x = 2; // Here x is 2
// }
// What is Good?
// let and const have block scope.
// let and const can not be redeclared.
// let and const must be declared before use.
// let and const does not bind to this.
// let and const are not hoisted.
// What is Not Good?
// var does not have to be declared.
// var is hoisted.
// var binds to this.
// JavaScript Const
// The const keyword was introduced in ES6 (2015)
// Variables defined with const cannot be Redeclared
// Variables defined with const cannot be Reassigned
// Variables defined with const have Block Scope
// Cannot be Reassigned
// A variable defined with the const keyword cannot be reassigned:
// Example:
// const PI = 3.141592653589793;
// PI = 3.14; // This will give an error
// PI = PI + 10; // This will also give an error
// Must be Assigned
// JavaScript const variables must be assigned a value when they are declared:
// Correct:
// const PI = 3.14159265359;
// Incorrect:
// const PI;
// PI = 3.14159265359;
// When to use JavaScript const?
// Always declare a variable with const when you know that the value should not be
// changed.
// Use const when you declare:
// ● A new Array
// ● A new Object
// ● A new Function
// ● A new RegExp
// Constant Objects and Arrays
// The keyword const is a little misleading.
// It does not define a constant value. It defines a constant reference to a value.
// Because of this you can NOT:
// ● Reassign a constant value
// ● Reassign a constant array
// ● Reassign a constant object
// ● But you CAN:Change the elements of constant array
// ● Change the properties of constant object
// Constant Arrays
// You can change the elements of a constant array:
// Example:
// // You can create a constant array:
// const cars = ["Saab", "Volvo", "BMW"];
// // You can change an element:
// cars[0] = "Toyota";
// // You can add an element:
// cars.push("Audi");
// But you can NOT reassign the array:
// Example:
// const cars = ["Saab", "Volvo", "BMW"];
// cars = ["Toyota", "Volvo", "Audi"]; // ERROR
// Constant Objects
// You can change the properties of a constant object:
// Example
// // You can create a const object:
// const car = {type:"Fiat", model:"500", color:"white"};
// // You can change a property:
// car.color = "red";
// // You can add a property:
// car.owner = "Johnson";
// But you can NOT reassign the object:
// Example
// const car = {type:"Fiat", model:"500", color:"white"};
// car = {type:"Volvo", model:"EX60", color:"red"} // ERROR
// JavaScript Operators
// Operators are for Mathematical and Logical Computations
// The Assignment Operator = assigns values
// The Addition Operator + adds values
// The Multiplication Operator * multiplies values
// The Comparison Operator > compares values
// JavaScript Assignment
// The Assignment Operator (=) assigns a value to a variable:
// Assignment Examples
// let x = 10;
// // Assign the value 5 to x
// let x = 5;
// // Assign the value 2 to y
// let y = 2;
// // Assign the value x + y to z:
// let z = x + y;
// JavaScript Addition
// The Addition Operator (+) adds numbers:
// Adding
// let x = 5;
// let y = 2;
// let z = x + y;
// JavaScript Multiplication
// The Multiplication Operator (*) multiplies numbers:
// Multiplying
// let x = 5;
// let y = 2;
// let z = x * y;
// Types of JavaScript Operators
// There are different types of JavaScript operators:
// ● Arithmetic Operators
// ● Assignment Operators
// ● Comparison Operators
// ● Logical Operators
// ● And more ...
// JavaScript Arithmetic Operators
// Arithmetic Operators are used to perform arithmetic on numbers:
// Arithmetic Operators Example
// let a = 3;
// let x = (100 + 50) * a;
// Operator Description
// + Addition
// - Subtraction
// * Multiplication
// ** Exponentiation
// / Division
// % Modulus (Division Remainder)
// ++ Increment
// –- Decrement
// Note Arithmetic operators are fully described in the JS Arithmetic
// chapter
// JavaScript String Addition
// The + can also be used to add (concatenate) strings:
// Example
// let text1 = "John";
// let text2 = "Doe";
// let text3 = text1 + " " + text2;
// The += assignment operator can also be used to add (concatenate) strings:
// Note:
// If you add a number and a string, the result will be a string!
// JavaScript Assignment Operators
// Assignment operators assign values to JavaScript variables.
// The Addition Assignment Operator (+=) adds a value to a variable.
// Assignment
// let x = 10;
// x += 5;
// Operator Example Same As
// = x = y x = y
// += x += y x = x + y
// -= x -= y x = x - y
// *= x *= y x = x * y
// /= x /= y x = x / y
// %= x %= y x = x % y
// **= x **= y x = x ** y
// Note: Assignment operators are fully described in the JS Assignment
// chapter.
// JavaScript Comparison Operators
// Comparison operators are used to compare two values.
// Comparison operators always return true or false.
// Example
// let x = 5;
// let result = x > 8;
// Operator Description Example
// == Equal to x == 5
// === equal value and equal
// type
// x === 5
// != Not equal x !== 5
// !== Not equal x !== 5
// > greater than x > 5
// < less than x < 5
// >= greater than x >= 5
// <= less than or equal x <= 5
// All the comparison operators above can also be used on strings:
// Example:
// let text1 = "A";
// let text2 = "B";
// let result = text1 < text2;
// Note that strings are compared alphabetically.
// JavaScript Logical Operators
// Operator Description
// && logical and
// || logical or
// ! logical not
// JavaScript Conditionals
// Conditional Statements
// When you write code, you often want to perform different actions for
// different conditions.
// Conditional statements run different code depending on a true or false
// condition.
// Conditional statements include:
// ● if
// ● if...else
// ● if...else if...else
// ● switch
// ● ternary (? :)
// When to use Conditionals
// ● Use if to specify a code block to be executed, if a specified condition is
// true
// ● Use else to specify a code block to be executed, if the same condition is
// false
// ● Use else if to specify a new condition to test, if the first condition is
// false
// ● Use switch to specify many alternative code blocks to be executed
// ● Use (? :) (ternary) as a shorthand for if...else
// The if Statement
// Use if to specify a code block to be executed, if a specified condition is true.
// Syntax:
// if (condition) {
// // code to execute if the condition is true
// }
// The else Statement
// Use else to specify a code block to be executed, if the same condition is false.
// Syntax:
// if (condition) {
// // code to execute if the condition is true
// } else {
// // code to execute if the condition is false
// }
// The else if Statement
// Use else if to specify a new condition to test, if the first condition is false.
// Syntax:
// if (condition1) {
// // code to execute if condition1 is true
// } else if (condition2) {
// // code to execute if the condition1 is false and condition2 is true
// } else {
// // code to execute if the condition1 is false and condition2 is false
// }
// The switch Statement
// Use switch to specify many alternative code blocks to be executed.
// Syntax:
// switch(expression) {
// case x:
// // code block
// break;
// case y:
// // code block
// break;
// default:
// // code block
// }
// Ternary Operator (? :)
// Use (? :) (ternary) as a shorthand for if...else.
// Example: condition ? expression1 : expression2
// JavaScript if
// The JavaScript if Statement
// Use the JavaScript if statement to execute a block of code when a condition is
// true.
// Syntax:
// if (condition) {
// // block of code to be executed if the condition is true
// }
// Note that if is in lowercase letters. Uppercase letters (If or IF) will
// generate a JavaScript error.
// Example:
// Make a "Good day" greeting if the hour is less than 18:00:
// if (hour < 18) {
// greeting = "Good day";
// }
// The result of greeting will be:
// Good day
// Examples:
// <!DOCTYPE html>
// <html>
// <body>
// <h1>JavaScript if</h1>
// <p id="demo"></p>
// <script>
// let age = 18;
// let text = "You can Not drive!";
// if (age >= 18) {
// text = "You can drive!";
// }
// document.getElementById("demo").innerHTML = text;
// </script>
// </body>
// </html>
// Nested if
// You can use an if statement inside another if statement:
// Example:
// let age = 16;
// let country = "USA";
// let text = "You can Not drive!";
// if (country == "USA") {
// if (age >= 16) {
// text = "You can drive!";
// }
// }
// Nested if statements can make your code more complex.
// A better solution is to use the logical AND operator:
// Example:
// let age = 16;
// let country = "USA";
// let text = "You can Not drive!";
// if (country == "USA" && age >= 16) {
// text = "You can drive!";
// }
// JavaScript else
// The else Statement
// Use the else statement to specify a block of code to be executed if a condition
// is false.
// if (condition) {
// // block of code to be executed if the condition is true
// } else {
// // block of code to be executed if the condition is false
// }
// Example:
// If the hour is less than 18, create a "Good day" greeting, otherwise "Good
// evening":
// if (hour < 18) {
// greeting = "Good day";
// } else {
// greeting = "Good evening";
// }
// The else if Statement
// Use the else if statement to specify a new condition if the first is false.
// Syntax:
// if (condition1) {
// // block of code to be executed if condition1 is true
// } else if (condition2) {
// // block of code to be executed if the condition1 is false and condition2 is true
// } else {
// // block of code to be executed if the condition1 is false and condition2 is false
// }
// Example:
// If time is less than 10:00, create a "Good morning" greeting, if not, but time is
// less than 20:00, create a "Good day" greeting, otherwise a "Good evening":
// if (time < 10) {
// greeting = "Good morning";
// } else if (time < 20) {
// greeting = "Good day";
// } else {
// greeting = "Good evening";
// }
// The Conditional (Ternary) Operator
// Example:
// If the value of age is < 18, set the value of text to "Minor", otherwise to
// "Adult":
// let text = (age < 18) ? "Minor" : "Adult";
// Example:
// let isMember = true;
// let discount = isMember ? 0.2 : 0;
// Example:
// let isMember = false;
// let discount = isMember ? 0.2 : 0;
// Description
// The conditional operator is a shorthand for writing conditional if...else
// statements.
// It is called a ternary operator because it takes three operands.
// Syntax : (condition) ? expression1 : expression2
// Parameters
// Parameter Description
// condition Required.
// The condition to be tested.
// An expression that evaluates to
// true or false.
// ? Required.
// The operator separating the condition
// from the expressions.
// expression1 Required.
// The value to return if the condition
// is true.
// : Required.
// The operator separating the
// expressions.
// expression2 Required.
// The value to return if the condition
// is false.
// Note The conditional (ternary) operator is the only JavaScript
// operator that takes three operands.
// JavaScript Switch Statement
// Switch Control Flow
// Based on a condition, switch selects one or more code blocks to be
// executed.
// switch executes the code blocks that matches an expression.
// switch is often used as a more readable alternative to many if...else
// if...else statements, especially when dealing with multiple possible values.
// Syntax:
// switch(expression) {
//  case x:
//  // code block
//  break;
//  case y:
//  // code block
//  break;
//  default:
//  // code block
// }
// Example :
// const day = "Monday";
// switch (day) {
//  case "Monday":
//  console.log("Start of the work week!");
//  break;
//  case "Friday":
//  console.log("Almost weekend!");
//  break;
//  case "Saturday":
//  case "Sunday":
//  console.log("It's the weekend!");
//  break;
//  default:
//  console.log("It's a regular weekday.");
// }
// JavaScript Booleans
// The Boolean Data Type
// In JavaScript, a Boolean is a primitive data type that can only have one of two
// values:
// true or false
// The Boolean value of an expression is the basis for all JavaScript comparisons
// and conditions.
// Key Boolean Characteristics
// ● true and false are boolean data types
// ● true and false are the only possible boolean values
// ● true and false must be written in lowercase
// ● true and false must be written without quotes
// Boolean Use Cases
// Very often, in programming, you will need a data type that can represent one of
// two values, like:
// ● yes or no
// ● on or off
// ● true or false
// Boolean values are fundamental for logical operations and control flow in
// JavaScript programming.
// Comparisons
// All JavaScript comparison operators (like ==, !=, <, >) return true or false from
// the comparison.
// Given that x = 5, the table below explains comparison:
// Description Example Returns
// Not equal to (x == 8) false
// unequal (x != 8) true
// Greater than (x>8) false
// Less than (x < 8) true
// Example:
// let x = 5;
// (x == 8); // equals false
// (x != 8); // equals true
// Conditions
// Booleans are extensively used in if statements to determine the code blocks to
// execute based on the logic.
// Example Result
// if (day == "Monday") true or false
// if (salary > 9000) true or false
// if (age < 18) true or false
// Example:
// if (hour < 18) {
// greeting = "Good day";
// } else {
// greeting = "Good evening";
// }
// Loops
// Booleans are extensively used in loops to determine conditions for looping.
// Description Example
// For loop for (i = 0; i < 5; i++)
// While loop while (i < 10)
// For in loop for (x in person)
// For of loop for (x of cars)
// Example:
// while (i < 10) {
// text += i;
// i++;
// }
// The Boolean() Function
// You can use the Boolean() function to find out if an expression (or a variable) is
// true:
// Example: Boolean(10 > 9)
// Or even easier: (10 > 9)
// JavaScript Logical Operator
// Logical Operators
// Logical operators are used to combine boolean expressions.
// Logical operators can be used to modify the results of comparisons.
// Typically, you will use a comparison operator to check a condition, and a logical
// operator to combine conditions into more complex logic.
// JavaScript Logical Operators
// Logical operators are used to determine the logic between variables or values.
// Given that x = 6 and y = 3, the table below explains the logical operators:















// // type comversion : is changing the data types manually normaly named impliciting
// console.log(Number("2px"));
// console.log(Number("2.5"));
// console.log(parseInt("2.5 "));
// console.log(parseFloat("2.5px"));
// console.log(Number("Number"));
// console.log(+"2.5");
// console.log(typeof String(2));
// console.log(Boolean(NaN));
// //falsey values : null , 0, undefined , "" , NaN
// // else values are true values
// if(-30){
//     console.log("true boolean ")
// }
// else{
//     console.log("false boolean")
// }
// // type coersion  is automatic expliciting or changing datatype
// console.log("3"+7);// onlyb "+" sign that changes from number to string else signs comvert strings to numbers
// console.log("15"-"3")

//functions argument and paramenters
// const add=(a,b)=>{
//     //a & b  (parameters)
//     // are local variable that is declaired and accesed only in a function or loop
//     return a+b
// }
// console.log(add(30,20));// 30 &20 are arguments
// objects
// console.log(obt.age);
// const key = "firstName";
// // console.log(obt[key]);
// kizito.smart = true;
// kizito.old = false;
// // console.log(obt.smart);
// // for (let ob in obt) {
// //     // console.log(typeof obt[ob]);

// //   if (typeof obt[ob] === "function") continue;
// //   console.log(obt[ob]);
// // }
// // call , apply , and binds
//   const meth = function (country) {
//     this.age = 2026 - this.birth;
//     console.log(`${this.firstName} is ${this.age} years old and he is from ${country}`)
//   }
// const kizito = {
//   firstName: "umugwaneza",
//   birth: "2000",

// };

// const ryan = {
//   firstName: "ryan",
//   birth: "2015",
// };

// const chris = {
//   firstName: "bambe",
//   birth: "2005",
// };
// const btn = document.querySelector("button");
// btn.addEventListener("click",meth.bind(ryan,"DRC"))
// meth.apply(chris, ["rwanda"]);

// console.log(chris.age)

// meth.call(kizito,"burundi");

// console.log(kizito.age)
// const timerout = setTimeout(function(){
//     console.log("i run after specified period of time")
// } , 1000)
// clearInterval(timerout)
// const timer = setInterval(function(){
//     console.log(new Date().getTime()-2026)
// } , 2000)
// clearInterval(timer)
// const para = document.querySelector("p");
// let timer =0
// setInterval(function(){
//    para.innerHTML=new Date().toLocaleString()
// },1000)
// const para = document.querySelector("p");
// let time = 5;
// let hours = Math.trunc(time/60);
// let seconds = time%60
// para.textContent=`${hours}:${seconds}`;
// const timer = setInterval(function(){
//     if(time===0){
//         alert("quiz is over")
//         clearInterval(timer)
//     };
// time--;
// let hours = Math.trunc(time/60);
// let seconds = time%60
// para.textContent=`${hours}:${seconds}`;
// },1000)
// first class (is afeature thatin js  enable a function to be treated as regular values of a variable  the ) and higth order functions  (a function that can take another function as an agument or return a function as a regulavalue )
// const str="welcame to intango";
// const makeUpper= function(){
//     return str.toUpperCase()
// } 
// const transFormed=function(fn ,str){
//  return fn(str);
// }
// const newString=transFormed(makeUpper,"welcame to intango2")
// console.log(newString)
//  let arr =[
//     { firstName:"kizito", age : 17 , issmart:true},
//     { firstName:"prince" , age : 16 , issmart:0},
//     { firstName:"bwiza" , age : 14 , issmart:true},
//  ]
//  const arr1= arr.forEach(function(x,z,arr ){
//     console.log(x);
//     console.log(z);
//     console.log(arr);
//  })
//  const newarr=arr.map(function(){
//     return arr[0].age=10; 
//  })
//  const arr4=[1,2,3,4];
//  const fil=arr4.filter(function(n){
//     return arr= [1,2,3];
//  })
//  console.log(fil)
//  console.log (newarr)

// const arr5=[]
// for (let i of arr4){
//     arr5.push(i*2)
// }/ money.forEach(function (_,i) {
//     // console .log(params)
//     // console.log(i)
// })

// console.log(arr5);
// const money = [1000,3000,-200,-100,-500];
// const deposits= money.filter(function (items) {
//     if (items>0) return items
//     console.log(items)
// })
// console.log(deposits);
// const newAmount = deposits.map(function (value){
//     return value*1.2;
// })
// console.log(newAmount);

// console.log(leastMark);
// const improveMarks=leastMark.map(function(value , i , arr){
//     console.log(arr+"improve") 
//     console.log(`"${value}improve`)
// })
// const marks=[20,30,40,60,80,90];
// console.log(marks)
// const greateMark = marks.find(function(value){
//     if(value>50) return value;
// })
// console.log(greateMark);
// const leastMark = marks.filter(function(value){
//     if(value<50) return value;
// })
// solting when we return a value creater then 0 it will sort in asseding order, if you return a vlue less than 0 allay will be soltede in descending order

// // letters.sort(function(a,b){
// //     if( a>b ) return 1;
// //     else return -1;
// // });
//  // easy form
//  letters.sort((a,b)=>b-a) 

// console.log(letters);
// const letters=[9,2,7,6];
// console.log(letters);
// "..." means spread operator
// const letters1 =[...letters]
// console.log(letters1);
// console.log(letters.slice(0,letters.length));
// letters1.splice(1,2 ,30)
// console.log(letters1);
// const no9=letters1.findIndex(function(a){
//     if(a>=9) return a
// })
// console.log(no9);
// console.log(letters1.includes(1))
// console.log
// (letters1.unique());
// const string="kizito";
// console.log(string.toUpperCase());
// console.log(string.toLowerCase());
// console.log(string.replaceAll("i","a"));
// console.log(string.indexOf("i"));
// console.log(string.slice(0,2));
// console.log(string.split());
// console.log(["1","2","3","4"].join())
// try{
//  rszextcyvubi;
// }catch (e){
//  console.log(e)
// }finally{
//     console.log("it alwayz runs ")
// }
// console.log(window);
// window.alert("welcame");
// console.log(window.confirm("welcame"));

// remember to check use of uniqueness 
// use of promises to prevent or solve call back hell problem
// document.querySelector("button").addEventListener("click",function () {
//     console.log("button was clicked");
//     // this is a call back function that 
// })
// // promise example 
// setTimeout(function () {
//     console.log("i run after 3 seconds");

// },3000)
// function timeout(sec){
// return new Promise(function (resolved,rejected) {
//     setTimeout(()=> rejected())
// })
// }
// //they might be pending promide , rejected or resolved 
// Promise.resolve("i full filled promise").then(function (prom) {
//     console.log(prom)
// });
// Promise.reject(new err ("this is rejected ")
// ).catch(function (err) {
//     console.log(err)
// })
// window.navigator.geolocation.getCurrentPosition(function (pos) {
//     console.log(pos)
//  },function (err) {
//     console.log(err)
//  });
//  function promisifyGeolocation() {
//     return new Promise(function(resolved, rejected){
//         window.navigator.geolocation.getCurrentPosition(resolved,rejected);
//     })
//  }
//  promisifyGeolocation()
//   .then(function (pro) {
//     console.log(pro)
//   })
//   .catch(function (err){
//     console.log(`the error is :${err}`)
//   })
//? Type conversion
//? is when we convert from one type to another manually
// console.log(Number("2.5"));
// console.log(parseInt(""));
// console.log(parseFloat("2.5px"));
// console.log(Number("name"));
// console.log(+"45");

// console.log(typeof String(2));

// console.log(Boolean(5));

//?Falsy values:  0 undefined null NaN ''
// if (undefined) {
//   console.log("We have a truthy value");
// } else {
//   console.log("It is a falsy value");
// }

//? Type coersion
//? is when javascript converts from one type to the other behinf the scenes for us
// console.log("2" + 3);
// console.log("3" * "5");

let a = 5;

//? functions
// function addNumbers(a, b) {
//   console.log(a);

//   //? function parameters
//   return a + b;
// }

// for (let i = 0; i <= 3; i++) {
//   console.log(i);
// }

// console.log(a);

// addNumbers(20, 30); //? function arguments

// const calculateAge = function (country) {
//   console.log(this);

//   this.age = 2026 - this.birthYear;

//   console.log(
//     `${this.firstName} is ${this.age} years old and is from ${country}`,
//   );
// };
// calculateAge("zimbabwe");

// //? objects
// const kizito = {
//   firstName: "umugwaneza",
//   birthYear: 2009,
// };

// const chris = {
//   firstName: "bambe",
//   birthYear: 2011,
// };

// const tania = {
//   firstName: "kakimazi",
//   birthYear: 2010,
// };

// // chris.calculateAge();
// //? apply call, bind
// const kizitoArr = ["rwanda"];
// calculateAge.call(kizito, "rwanda");
// console.log(kizito.age);

// calculateAge.call(chris, "DRC");
// console.log(chris.age);

// calculateAge.call(tania, "kenya");
// console.log(tania.age);

// const ryan = {
//   firstName: "shema",
//   birthYear: 2009,
// };

// const calculateAgeRyan = calculateAge.bind(ryan, "Namibia");
// console.log(calculateAgeRyan);

// calculateAgeRyan();
// const key = "firstName";

// console.log(kizito.firstName);
// console.log(kizito[key]);

// kizito.isSmart = true;
// kizito["isOld"] = false;
// delete kizito.isSmart;

// console.log(kizito);

// const btn = document.querySelector("button");
// btn.addEventListener("click", calculateAge.bind(chris, "Namibia"));

// btn.addEventListener("click", );

//? timers
const h1El = document.querySelector("h1");
// const timeout = setTimeout(function () {
//   console.log("I run after 3 seconds");
// }, 3000);
// clearTimeout(timeout);

// const timer = setInterval(function () {
//   console.log(new Date().getTime());
// }, 1000);

// clearInterval(timer);

// setInterval(() => {
//   h1El.textContent = new Date().toLocaleString();
// }, 1000);

// const minutes = Math.trunc(time / 60);
// const seconds = time % 60;
// h1El.textContent = `${minutes}:${seconds}`;

// let time = 5;

// const timer = setInterval(function () {
//   if (time === -1) {
//     alert("The quiz has ended");
//     clearInterval(timer);
//     return;
//   }

//   const minutes = Math.trunc(time / 60);
//   const seconds = time % 60;
//   h1El.textContent = `${minutes}:${seconds}`;
//   time--;
// }, 1000);

//? first class and high order functions
// setTimeout(function() {})

// const sayHello = function () {
//   console.log("Hello");
// };
// console.log(sayHello);
// sayHello();

//? anyonymous function

// const str = "HeLLo THerE I'M stUDyinG JavasRIpT";

// const makeStrLower = function (str) {
//   return str.toLowerCase();
// };
// const replaceEmptySpace = function (str) {
//   const replacedStr = str.toLowerCase().replaceAll(" ", "");
//   return replacedStr;
// };
// const transformString = function (fn, str) {
//   return fn(str);
// };
// const transformedStr = transformString(
//   makeStrLower,
//   "HeLLo THerE I'M stUDyinG JavasRIpT",
// );
// console.log(transformedStr);
// const transformedStr2 = transformString(
//   replaceEmptySpace,
//   "HeLLo THerE I'M stUDyinG JavasRIpT",
// );
// console.log(transformedStr2);

// console.log(str.toUpperCase());

// transformString();

// const arr = [
//   { firstName: "kizito", age: 17, isSmart: true },
//   { firstName: "chris", age: 15, isSmart: false },
//   { firstName: "tania", age: 16, isSmart: true },
//   { firstName: "diandra", age: 14, isSmart: false },
// ];

// const arr1 = arr.forEach(function (x, i, arr) {
//   console.log(x);
//   //   console.log(i);
//   //   console.log(arr);
// });

// console.log(arr1);

// const newArr = arr.map(function (x, i, arr) {
//   return 1;
// });
// console.log(newArr);

// const arr2 = [1, 2, 3, 4, 5];
// [1, 4, 9, 16, 25];

// for (const x of arr) {
//   console.log(x);
// }

const money = [1000, 3000, -200, 100, -300, 400];

// money.forEach(function (_, i) {
//   console.log(`${value} is at index ${i}`);
//   console.log(arr);
// });

const deposits = money.filter(function (value) {
  if (value > 0) return value;
});

// console.log(deposits);

const interestDeposits = deposits.map(function (value) {
  return value + (value * 10) / 100;
});
// console.log(interestDeposits);

// console.log(money);

const firstWithdrawal = money.find(function (value) {
  if (value < 0) return value;
});
// console.log(firstWithdrawal);

const letters = [10, 9, 8, 7];

//! descending order
// letters.sort((a, b) => b - a);

//! ascending order
// letters.sort((a, b) => a - b);

// [9, 10, 8, 7][(9, 8, 10, 7)][(9, 8, 7, 10)][(8, 9, 7, 10)][(8, 7, 9, 10)][
//   (7, 8, 9, 10)
// ];

// console.log(letters);

// console.log(letters);
const arr = [1, 3, 2, 5];
// const arr1 = [...arr];
// console.log(arr1.sort((a, b) => a - b));
// console.log(arr);

// console.log(arr.slice());

// const arr2 = [arr[0], arr[1], arr[2]]

// console.log(...[10, 20, 30]);

//? splice
// const arr3 = [1, 2, 3, 4, 5];
// arr3.splice(2, 2, 30);
// console.log(arr3);

// console.log([1, 2].indexOf(2));
// Array.prototype.unique = function (arr) {
//   console.log(this);

//   return [...new Set(this)];
// };

// const unique = [1, 2, 2, 3, 3, 2, 1, 5].unique();
// console.log(unique);

//? strings
// const firstName = "kizito";
// console.log(firstName.toUpperCase());
// console.log(firstName.toLowerCase());
// console.log(firstName.replaceAll("p", "a"));
// console.log(firstName);

// console.log(firstName.indexOf("i"));
// console.log(firstName.slice(0, 2));

// console.log(firstName.split());

// console.log([1, 2, 3].join());

// erkgjerkngrngg;

// try {
//   // codfkmnnst a = 5;
//   fvjfnvjnnjv;
// } catch (err) {
//   console.log(err);
// } finally {
//   console.log("I will always run");
// }
// krkr;
// console.log("javascript is fun");

// console.log(window);

// alert("fjfn  ");

// document.querySelector;

// console.log(window.confirm("Are you sure you want to delete"));

//? timers

//? callback hell
// setTimeout(() => {
//   console.log("I will run after 1 second");
//   setTimeout(() => {
//     console.log("I will run after 2 seconds");
//     setTimeout(() => {
//       console.log("I will run after 3 seconds");
//       setTimeout(() => {
//         console.log("I will run after 4 seconds");
//         setTimeout(() => {
//           console.log("I will run after 5 seconds");
//           setTimeout(() => {
//             console.log("I will run after 5 seconds");
//             setTimeout(() => {
//               console.log("I will run after 5 seconds");
//               setTimeout(() => {
//                 console.log("I will run after 5 seconds");
//                 setTimeout(() => {
//                   console.log("I will run after 5 seconds");
//                 }, 1000);
//               }, 1000);
//             }, 3000);
//           }, 1000);
//         }, 1000);
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);

// function hey() {}
// hey();

// document.querySelector("button").addEventListener("click", function () {
//   console.log("The button was clicked");
// });

// setTimeout(function () {
//   console.log("I run after 3 seconds");
// }, 3000);

//! Promises

//? Pending
//? fullfilled
//? rejected

//? Promisfying
// function timeout(sec) {
//   return new Promise(function (resolve, reject) {
//     setTimeout(() => resolve(), sec * 1000);
//   });
// }

// timeout(3)
//   .then(function () {
//     console.log("I run after 3 seconds");
//   })
//   .catch(function (err) {
//     console.log(`😡😡😡Error occured: ${err.message}`);
//   });

// timeout(1)
//   .then(function () {
//     console.log("I run after 1 second");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 2 seconds");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 3 seconds");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 4 seconds");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 5 seconds");
//   });

// Promise.resolve("I'm a fullfilling promise").then(function (res) {
//   console.log(res);
// });

// Promise.reject(new Error("You're commiting a huge crime")).catch(
//   function (err) {
//     console.log(`⛔⛔${err.message}`);
//   },
// );

// Promise.reject(function () {
//   console.log("I'm being rejected");
// }).catch((err) => console.log(`${err}`));

// navigator.geolocation.getCurrentPosition(
//   function (pos) {
//     console.log(pos);
//   },
//   function (err) {
//     console.log(err);
//   },
// );

// function promsifyGeolocation() {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getCurrentPosition(resolve, reject);
//   });
// }

// promsifyGeolocation()
//   .then((pos) => console.log(pos))
//   .catch((err) => console.log(`⛔⛔ ${err.message}`));

// const URL = `https://restcountries.com/v3.1/name/rwanfda`;

// fetch(URL)
//   .then((response) => {
//     console.log(response);
//     if (!response.ok) throw new Error("Failed to fetch");

//     return response.json();
//   })
//   .then((data) => console.log(data))
//   .catch((err) => console.log(`⛔ ${err}`));

const URL = `https://restcountries.com/v3.1/name/rwanda`;
async function fetchData() {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error("Failed to fetch");
    console.log(response);

    const [data] = await response.json();
    console.log(data);
  } catch (err) {
    console.log(`⛔ ${err}`);
  }
}
fetchData();

//! AJAX: Asynchornouse JavaScript And Xml

//? destructuring
// const arr5 = [1, 2, 3, 4, 5];
// const [d, b, ...rest] = arr5;
// console.log(arr5[0]);
// console.log(d, b);
// console.log(rest);

// const {
//   name: firstName,
//   age: years,
//   birthYear = 2010,
// } = { name: "jeremiah", age: 16 };
// console.log(firstName, age, birthYear);
// const URL = `https://restcountries.com/v3.1/name/tanzania`;
// fetch(URL)
//     .then((Response) => {
//         if(!Response.ok) throw new Error("samething went wong");
        
//         return Response.json()
//     })
//     .then((x) => console.log(x))
//     .catch((err) => console.log(err))
// const URL = `https://restcountries.com/v3.1/name/tantrcyvubzania`;
// async function fetchdata() {
//     try{
//     const Response = await fetch(URL);
//     console.log(Response);
//     const data= await Response.json();
//     console.log(data);
//     }catch(err){console.log("the error occured")}
// }
// fetchdata()
//! ajax :asyncolonouse javascript and xml(.json) 