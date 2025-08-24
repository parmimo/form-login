let captchaText = document.querySelector("#captchatext");
let restBtn = document.querySelector("#rest")
let loginBtn = document.querySelector("#login")
let usernameInput =document.querySelector("#username")
let passwordInput = document.querySelector("#password")
let  captchaInput = document.querySelector("#captcha")
let message = document.querySelector("#message")

let captcha = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#";

let randomCaptcha = null;

function generateCaptcha() {
    randomCaptcha =
    captcha.charAt(Math.round(Math.random() * captcha.length))+   
    captcha.charAt(Math.round(Math.random() * captcha.length))+  
     captcha.charAt(Math.round(Math.random() * captcha.length))+ 
      captcha.charAt(Math.round(Math.random() * captcha.length));

      captchaText.innerHTML = randomCaptcha;
}
function clear() {
    generateCaptcha();
    usernameInput.value = ""
    passwordInput.value = ""
    captchaInput.value = ""

}
function setError(messageText, type) {
    message.innerHTML = messageText;
    if (type === "error") {
        message.classList.add("error");
    }else if (type === "confirm") {
        message.classList.add("confirm");

    }

}

restBtn.addEventListener("click", function(e) {
    e.preventDefault();
    generateCaptcha();
});

loginBtn.addEventListener ("click", function(e){
    e.preventDefault();

    let usernameValue = usernameInput.value;
    let passwordValue = passwordInput.value;
    let captchaValue = captchaInput.value;

if (captchaValue === randomCaptcha) {
   if (usernameValue === "parmidamo" && passwordValue === "parmi1234") {
    setError(`خوش امدی ${usernameValue}` , "confirm")
    location.href = "https://vadana48.ec.iau.ir/p/4033/my/"
   }else {
    setError("نام کاربری یا رمز عبور اشتباه است" , "error");
    generateCaptcha();
    clear();
   }
}else{
    setError (" رمز امنیتی اشتباه است" , "error");
    generateCaptcha();
    clear();
}

});


generateCaptcha();