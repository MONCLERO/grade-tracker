// STUDENT DATA
let students = [];
let nextId = 1;

// Interacting with HTML elements using DOM on JS
const addBtn = document.getElementById('add-btn');
const nameInput = document.getElementById('student-name');
const gradeInput = document.getElementById('student-grade');
const studentList = document.getElementById('student-list');
const averageDisplay = document.getElementById('average-display');
const errorMsg = document.getElementById('error-msg');


function addStudent() {

    // READ what user typed
    let name = nameInput.value.trim();
    let grade = Number(gradeInput.value);

    // VALIDATE - check if input is acceptable

    // Utilized the Comparison Operator here
    if (name === "") {
        errorMsg.textContent = 'Please enter a student name.';
        return;
    }

    // Utilized the OR Logical Operator
    if (isNaN(grade) || grade < 0 || grade > 100) {
        errorMsg.textContent = 'Grade must be a number between 0 and 100.';
        return;
    }

    // Clear previous error message
    errorMsg.textContent = "";

    // CREATE (the student object and add to our array)
    let newStudent = { id: nextId, name: name, grade: grade };
    students.push(newStudent);
    nextId++;

    // CLEAR input fields
    nameInput.value = "";
    gradeInput.value = "";

    // SAVE to my LOCAL Storage
    saveToLocalStorage();

    // UPDATE
    renderStudents();
}

// RENDER ALL STUDENT INPUTS
function renderStudents() {

    // Clear the table
    studentList.innerHTML = '';

    // Calculate Average here
    let total = 0;
    students.forEach(function (student) {
        total += student.grade;
    });

    // Average Result & Using the Ternary Operator for Comparison
    let average = students.length > 0 ? total / students.length : 0;

    // Loop through every student in the array one by one
    students.forEach(function (student) {

        // Create a new table row for each student using DOM manipulation
        let row = document.createElement('tr');

        // Check if student is above average
        if (student.grade > average) {
            row.style.color = 'green';
        }

        // Fill the row with the student's data
        row.innerHTML = `
              <td>${student.name}</td>
              <td>${student.grade}</td>
              <td>
                <button onclick="deleteStudent(${student.id})">Delete</button>
              </td>
            `;

        // Place row into the table
        studentList.appendChild(row);
    });

    // Update the average
    calculateAverage();
}

// Calculate the Average
function calculateAverage() {

    // if no students, show N/A
    if (students.length === 0) {
        averageDisplay.textContent = 'N/A';
        return;
    }

    let total = 0;
    students.forEach(function (student) {
        total += student.grade;
    });

    // Display it rounded to 1 decimal place
    let average = total / students.length;
    averageDisplay.textContent = average.toFixed(1);
}

// DELETE STUDENT ID
function deleteStudent(id) {

    // Find and remove the student with ID from the array
    students = students.filter(function (student) {
        return student.id !== id;
    });

    // SAVE to my LOCAL Storage
    saveToLocalStorage();

    // Redraw the Table
    renderStudents();
}


// STRINGIFY array for Storage on Browser
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('nextId', nextId);
}

// PARSE Data from Storage
function loadFromLocalStorage() {
    let savedStudents = localStorage.getItem('students');
    let savedNextId = localStorage.getItem('nextId');

    if (savedStudents) {
        students = JSON.parse(savedStudents);
    }

    if (savedNextId) {
        nextId = Number(savedNextId);
    }

    renderStudents();
}

// LISTEN FOR BUTTON 
addBtn.addEventListener('click', addStudent);
loadFromLocalStorage(); 
