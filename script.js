
// Get HTML elements
const studentForm = document.getElementById("studentForm");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const mobileInput = document.getElementById("mobile");

const studentList = document.getElementById("studentlist");
const searchInput = document.getElementById("search");
const totalStudents = document.getElementById("totalStudents");


// Store student records
let students = JSON.parse(localStorage.getItem("students")) || [];


// Display students
function displayStudents(data = students) {

    studentList.innerHTML = "";

    // Check if records are empty
    if (data.length === 0) {

        studentList.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-secondary py-4">
                    No student records found.
                </td>
            </tr>
        `;

        totalStudents.innerText = students.length;
        return;
    }

    // Loop through student records
    data.forEach(function(student) {

        const row = document.createElement("tr");

        const rollCell = document.createElement("td");
        rollCell.textContent = student.roll;

        const nameCell = document.createElement("td");

        const avatar = document.createElement("span");
        avatar.className = "student-avatar";
        avatar.textContent = student.name.charAt(0).toUpperCase();

        nameCell.appendChild(avatar);
        nameCell.appendChild(
            document.createTextNode(student.name)
        );

        const mobileCell = document.createElement("td");
        mobileCell.textContent = student.mobile;

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.innerHTML = '<i class="bi bi-trash"></i>';

        deleteButton.title = "Delete student";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.roll);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(rollCell);
        row.appendChild(nameCell);
        row.appendChild(mobileCell);
        row.appendChild(actionCell);

        studentList.appendChild(row);

    });

    // Update total count
    totalStudents.innerText = students.length;

}


// Add new student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const name = nameInput.value.trim();
    const roll = rollInput.value.trim();
    const mobile = mobileInput.value.trim();

    // Check empty fields
    if (name === "" || roll === "" || mobile === "") {

        alert("Please fill in all the fields.");
        return;

    }

    // Validate mobile number
    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");
        return;

    }

    // Check duplicate roll number
    const duplicate = students.some(function(student) {
        return student.roll.toLowerCase() === roll.toLowerCase();
    });

    if (duplicate) {

        alert("This roll number already exists!");
        return;

    }

    // Create student object
    const newStudent = {

        name: name,
        roll: roll,
        mobile: mobile

    };

    // Add student to array
    students.push(newStudent);

    // Save data in local storage
    saveStudents();

    // Display updated records
    displayStudents();

    // Reset form
    studentForm.reset();

    alert("Student added successfully!");

});


// Delete student
function deleteStudent(roll) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students = students.filter(function(student) {
            return student.roll !== roll;
        });

        saveStudents();

        displayStudents(searchInput.value.trim());

    }

}


// Save student records
function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// Search students
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.roll.toLowerCase().includes(searchValue) ||
            student.mobile.includes(searchValue)
        );

    });

    displayStudents(filteredStudents);

});


// Display saved records when page loads
displayStudents();
