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


// signup logic
const formEl = document.getElementById("form");
const email = document.getElementById("email");
const fullname = document.getElementById("full-name");

let data = [];

formEl.addEventListener("submit", function(e){
    e.preventDefault()
    emailValue = email.value;
    passwordValue = password.value;
    repeatPasswordValue = repeatPassword.value;
    fullnameValue = fullname.value;

    if(fullnameValue === "" || emailValue === "" || passwordValue === "" || repeatPasswordValue === ""){
        alert("please fill the form")
    }
    else if(!isNaN(fullnameValue)){
        alert("fullname must be text character")
    }
    else if (passwordValue.length < 4){
        alert("password must be at least 4 character long")
    }
    else if (passwordValue !== repeatPasswordValue){
        alert("password does not match")
    }else{
        data.push({
            datafullname: fullnameValue,
            dataemail: emailValue,
            datapassword: passwordValue
        })
        localStorage.setItem("data", JSON.stringify(data));
        window.location.href = "index.html";
        
    }
})