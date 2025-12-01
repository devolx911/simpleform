// selectors 
const openPassword = document.getElementById("open-password");
const password = document.getElementById("password");


// add event
openPassword.addEventListener("click", function(){
    if(password.type === "password"){
        password.type = "text"
        openPassword.classList  = "fa-regular fa-eye";
    }
    else{
        password.type = "password"
        openPassword.classList  = "fa-regular fa-eye-slash";
    }
})


// login section logic

const formEl = document.getElementById("form");
const email = document.getElementById("email");

let emailValue;
let passwordValue;

let data = JSON.parse(localStorage.getItem("data"))


formEl.addEventListener("submit", function(e){
    e.preventDefault();
    emailValue = email.value;
    passwordValue = password.value;
    
    // Check for empty fields first
    if(emailValue === "" || passwordValue === ""){
        alert("Please enter login details");
        return; // Stop execution if fields are empty
    }

    // Ensure data is not null/empty before attempting to check credentials
    if (!data || data.length === 0) {
        alert("No registered users found. Please register first.");
        return;
    }

    // **CORRECTED LOGIN LOGIC**
    // Use Array.prototype.find() to search for an object in the 'data' array
    // that matches BOTH the entered email AND the entered password.
    const userFound = data.find((user) => {
        // 'user' is an object from the 'data' array, 
        // e.g., {dataemail: "test@example.com", datapassword: "123"}
        return user.dataemail === emailValue && user.datapassword === passwordValue;
    });

    if(userFound){
        // Credentials matched a user in the stored data
        window.location.href = "home.html";
    } 
    else {
        // No matching user was found
        alert("Incorrect login details. Please check your email and password.");
    }
});