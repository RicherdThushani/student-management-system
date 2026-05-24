let editId = null;

// -------------------- PAGE LOAD --------------------
window.onload = function () {
    loadStudents();
};


// -------------------- LOAD STUDENTS --------------------
function loadStudents() {

    fetch("http://localhost:8080/students")
        .then(res => res.json())
        .then(data => {
            displayStudents(data);
        })
        .catch(err => console.log(err));
}


// -------------------- ADD / UPDATE STUDENT --------------------
function addStudent() {

    let student = {
        name: document.getElementById("name").value,
        studentId: document.getElementById("StudentId").value,
        course: document.getElementById("Course").value,
        email: document.getElementById("email").value
    };

    // 🔵 UPDATE
    if (editId !== null) {

        fetch(`http://localhost:8080/students/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        })
        .then(res => res.json())
        .then(() => {

            alert("Student updated!");

            editId = null;

            clearForm();

            loadStudents();
        })
        .catch(err => console.log(err));

    }

    // 🟢 ADD
    else {

        fetch("http://localhost:8080/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        })
        .then(res => res.json())
        .then(() => {

            alert("Student added!");

            clearForm();

            loadStudents();
        })
        .catch(err => console.log(err));
    }
}


// -------------------- DISPLAY STUDENTS --------------------
function displayStudents(list) {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    list.forEach(student => {

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.studentId}</td>
                <td>${student.course}</td>
                <td>${student.email}</td>
                <td>
                    <button onclick="editStudent(${student.id})">
                        Edit
                    </button>

                    <button onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("count").innerText = list.length;
}


// -------------------- EDIT STUDENT --------------------
function editStudent(id) {

    fetch(`http://localhost:8080/students/${id}`)
        .then(res => res.json())
        .then(student => {

            document.getElementById("name").value = student.name;
            document.getElementById("StudentId").value = student.studentId;
            document.getElementById("Course").value = student.course;
            document.getElementById("email").value = student.email;

            editId = id;
        })
        .catch(err => console.log(err));
}


// -------------------- DELETE STUDENT --------------------
function deleteStudent(id) {

    fetch(`http://localhost:8080/students/${id}`, {
        method: "DELETE"
    })
    .then(() => {

        loadStudents();
    })
    .catch(err => console.log(err));
}


// -------------------- SEARCH STUDENT --------------------
function searchStudent() {

    let value = document.getElementById("search").value.toLowerCase();

    fetch("http://localhost:8080/students")
        .then(res => res.json())
        .then(data => {

            let filtered = data.filter(student =>
                student.name.toLowerCase().includes(value)
            );

            displayStudents(filtered);
        })
        .catch(err => console.log(err));
}


// -------------------- EXPORT CSV --------------------
function exportCSV() {

    fetch("http://localhost:8080/students")
        .then(res => res.json())
        .then(students => {

            let csvContent = "ID,Name,StudentID,Course,Email\n";

            students.forEach(student => {

                csvContent +=
                    `${student.id},${student.name},${student.studentId},${student.course},${student.email}\n`;
            });

            let blob = new Blob([csvContent], {
                type: "text/csv"
            });

            let url = window.URL.createObjectURL(blob);

            let a = document.createElement("a");

            a.href = url;
            a.download = "students.csv";

            a.click();
        })
        .catch(err => console.log(err));
}


// -------------------- CLEAR FORM --------------------
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("StudentId").value = "";
    document.getElementById("Course").value = "";
    document.getElementById("email").value = "";
}


// -------------------- TOGGLE THEME --------------------
function toggleTheme() {

    document.body.classList.toggle("dark");
}