// selectors 
const openPasswordRepeatIcon = document.getElementById("open-password-repeat");
const repeatPassword = document.getElementById("repeat-password");

const openPassword = document.getElementById("open-password");
const password = document.getElementById("password");


// add event 
openPasswordRepeatIcon.addEventListener("click", function(){
    if(repeatPassword.type === "password"){
        repeatPassword.type = "text"
        openPasswordRepeatIcon.classList  = "fa-regular fa-eye";
    }
    else{
        repeatPassword.type = "password"
        openPasswordRepeatIcon.classList  = "fa-regular fa-eye-slash";
    }
})

openPassword.addEventListener("click", function(){
    if(repeatPassword.type === "password"){
        password.type = "text"
        openPassword.classList  = "fa-regular fa-eye";
    }
    else{
        password.type = "password"
        openPassword.classList  = "fa-regular fa-eye-slash";
    }
})