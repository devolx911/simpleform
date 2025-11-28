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