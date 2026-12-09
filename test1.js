
function showMessage() {
    alert("Welcome to School Management System!");
}

function addStudent() {

    let name = document.getElementById("studentName").value;
    let roll = document.getElementById("studentRoll").value;
    let course = document.getElementById("studentCourse").value;

    if (name === "" || roll === "" || course === "") {
        alert("Please fill all fields!");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = roll;
    row.insertCell(2).innerHTML = course;

    let actionCell = row.insertCell(3);

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";

    deleteButton.onclick = function() {
        row.remove();
    };

    actionCell.appendChild(deleteButton);

    document.getElementById("studentName").value = "";
    document.getElementById("studentRoll").value = "";
    document.getElementById("studentCourse").value = "";

    alert("Student Added Successfully!");
}
