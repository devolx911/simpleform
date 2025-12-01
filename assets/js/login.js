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

    dataemail = data.map((x)=>x.dataemail)
    passwordValue = data.map((x)=>x.passwordValue)
    
    if(emailValue === "" || passwordValue === ""){
        alert("please enter login details")
    }
    else if(emailValue != dataemail && passwordValue != passwordValue){
        alert("incorrect login")
    }
    else{
        window.location.href = "home.html"
        
    }
    
})