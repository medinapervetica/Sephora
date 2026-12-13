let currentSlide = 0;

let images =[
  "images/makeup8.jpg.jpeg",
  "images/makeup9.jpg.jpeg",
  "images/makeup10.jpg.jpeg"

];

function showSlide() {
  let sliderImage = document.getElementById("sliderImage")

  if (sliderImage) {
    sliderImage.src = images [currentSlide];
  
  }
}
function nextSlide(){
  currentSlide++;
  if (currentSlide >= images.length) {
    currentSlide=0;
  }
  showSlide();
}
function previousSlide() {
  currentSlide--;
  if (currentSlide < 0){
    currentSlide = images.length - 1;
  }
  showSlide();
}

function togglePassword(){
  let password = document.getElementById("password");

  if(password){

    if (password.type === "password") {
      password.type = "text";
    }else{
      password.type = "password";
    }
  }
}

function toggleRegisterPassword(){
  let password = document.getElementById("password");

  let comfirmPassword = document.getElementById("confirmPasswords");

  if (password && confirmPassword) {
    if (password.type === "password"){
      password.type = "text";
      confirmPassword.type = "text";
    }
    else{
      password.type = "password";
      confirmPassword.type = "password";
    }
  }
}

let registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit" , function (event){
    event.preventDefault();

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      alert("Password do not match!");
    }else {
      alert("Your account has been created successfully!");

      registerForm.requestFullscreen();
    }
  });
}

let loinForm = document.getElementById("loginForm");

if (loginForm){
  loginForm.addEventListene("Sublit" , function(event){
    event.preventDefault();

    alert("Login form submitted succsessfully");

    loginForm.reset();
  });
}


