// In-memory users
let users = [
    { username: "admin", password: "Admin@123", isAdmin: true }
];
const MASTER_ADMIN_PASSWORD = "Master@123";
let currentUser = null;

function showMain() {
    hideAll();
    document.getElementById("mainMenu").classList.remove("hidden");
}

function hideAll() {
    document.getElementById("mainMenu").classList.add("hidden");
    document.getElementById("registerDiv").classList.add("hidden");
    document.getElementById("loginDiv").classList.add("hidden");
    document.getElementById("adminDiv").classList.add("hidden");
    document.getElementById("adminMenuDiv").classList.add("hidden");
    document.getElementById("regMsg").innerText = "";
    document.getElementById("loginMsg").innerText = "";
    document.getElementById("adminMsg").innerText = "";
    document.getElementById("adminOutput").innerText = "";
}

function showRegister() {
    hideAll();
    document.getElementById("registerDiv").classList.remove("hidden");
}

function showLogin() {
    hideAll();
    document.getElementById("loginDiv").classList.remove("hidden");
}

function showAdminCreation() {
    hideAll();
    document.getElementById("adminDiv").classList.remove("hidden");
}

// Password strength check
function isStrongPassword(password) {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);
    return password.length >= 8 && hasUpper && hasLower && hasDigit && hasSpecial;
}

function registerUser(makeAdmin) {
    if (makeAdmin) {
        const master = document.getElementById("adminMaster").value;
        if (master !== MASTER_ADMIN_PASSWORD) {
            document.getElementById("adminMsg").innerText = "Incorrect master password!";
            return;
        }
    }

    const username = makeAdmin ? document.getElementById("adminUsername").value : document.getElementById("regUsername").value;
    const password = makeAdmin ? document.getElementById("adminPassword").value : document.getElementById("regPassword").value;

    if (!isStrongPassword(password)) {
        if (makeAdmin) document.getElementById("adminMsg").innerText = "Weak password!";
        else document.getElementById("regMsg").innerText = "Weak password!";
        return;
    }

    users.push({ username, password, isAdmin: makeAdmin });
    if (makeAdmin) document.getElementById("adminMsg").innerText = "Admin created!";
    else document.getElementById("regMsg").innerText = "User registered!";
}

function loginUser() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    const user = users.find(u => u.username === username);

    if (!user) {
        document.getElementById("loginMsg").innerText = "Username not found!";
        return;
    }

    if (user.password !== password) {
        document.getElementById("loginMsg").innerText = "Wrong password!";
        return;
    }

    currentUser = user;
    document.getElementById("loginMsg").innerText = `Welcome, ${user.username}!`;

    if (user.isAdmin) {
        hideAll();
        document.getElementById("adminMenuDiv").classList.remove("hidden");
    }
}

// Admin menu functions
function viewUsers() {
    let output = "Users:\n";
    users.forEach(u => {
        output += `${u.username} | ${u.isAdmin ? "Admin" : "User"}\n`;
    });
    document.getElementById("adminOutput").innerText = output;
}

function deleteUser() {
    const username = prompt("Enter username to delete:");
    const index = users.findIndex(u => u.username === username);
    if (index === -1) alert("User not found!");
    else {
        users.splice(index, 1);
        alert("User deleted!");
    }
}

function changeUserPassword() {
    const username = prompt("Enter username to change password:");
    const user = users.find(u => u.username === username);
    if (!user) { alert("User not found!"); return; }
    const newPass = prompt("Enter new password:");
    if (!isStrongPassword(newPass)) { alert("Weak password!"); return; }
    user.password = newPass;
    alert("Password updated!");
}

function logout() {
    currentUser = null;
    showMain();
}

// Initialize
showMain();
