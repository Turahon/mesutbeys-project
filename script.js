const addButton = document.getElementById("addButton");
const userInfoInput = document.getElementById("userInfoInput");
const userInfoList = document.getElementById("userInfoList");
const designation = document.getElementById("designation");

const placeholders = [
    "Enter user's name",
    "Enter user's age",
    "Enter user's email",
    "Enter user's phone number"
];

let step = 0;
let tempUser = {};
const users = [];

const itemsPerPage = 4;
let currentPage = 1;

addButton.addEventListener("click", () => {
    const value = userInfoInput.value.trim();
    if (!value) {
        showIncorrectText("Please fill the field");
        return;
    }

    if (step === 0) tempUser.name = value;
    if (step === 1) tempUser.age = value;
    if (step === 2) tempUser.email = value;
    if (step === 3) tempUser.phone = value;

    step++;
    userInfoInput.value = "";

    if (step < placeholders.length) {
        userInfoInput.placeholder = placeholders[step];
    } else {
        users.unshift({ ...tempUser, completed: false });
        tempUser = {};
        step = 0;
        userInfoInput.placeholder = placeholders[0];
        renderUsers();
        renderDesignation();
    }
});

function renderUsers() {
    userInfoList.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    users.slice(start, end).forEach((user, index) => {
        const li = document.createElement("li");
        li.className = "userInfo-item";

        if (user.completed) li.classList.add("completed");

        const text = document.createElement("div");
        text.className = "userInfo-text";
        text.innerHTML = `
            <div><b>Name:</b> ${user.name}</div>
            <div><b>Age:</b> ${user.age}</div>
            <div><b>Email:</b> ${user.email}</div>
            <div><b>Phone:</b> ${user.phone}</div>
        `;

        const actions = document.createElement("div");
        actions.className = "userInfo-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "completeButton";
        completeBtn.textContent = "✔";
        completeBtn.onclick = () => toggleComplete(start + index);

        const editBtn = document.createElement("button");
        editBtn.className = "editButton";
        editBtn.textContent = "edit";
        editBtn.onclick = () => editUser(start + index);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "deleteButton";
        deleteBtn.textContent = "delete";
        deleteBtn.onclick = () => deleteUser(start + index);

        actions.append(completeBtn, editBtn, deleteBtn);
        li.append(text, actions);
        userInfoList.appendChild(li);
    });
}

function toggleComplete(index) {
    users[index].completed = !users[index].completed;
    renderUsers();
}

function editUser(index) {
    const user = users[index];
    step = 0;
    tempUser = { ...user };
    userInfoInput.value = user.name;
    userInfoInput.placeholder = placeholders[0];
    users.splice(index, 1);
    renderUsers();
}

function deleteUser(index) {
    users.splice(index, 1);
    renderUsers();
    renderDesignation();
}

function renderDesignation() {
    designation.innerHTML = "";
    const totalPages = Math.ceil(users.length / itemsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.className = "designationButton";
        btn.textContent = i;
        btn.disabled = i === currentPage;

        btn.onclick = () => {
            currentPage = i;
            renderUsers();
            renderDesignation();
        };

        designation.appendChild(btn);
    }
}

function showIncorrectText(text) {
    const el = document.querySelector(".incorrectText");
    el.textContent = text;
    el.style.display = "block";

    setTimeout(() => {
        el.style.display = "none";
    }, 3000);
}
