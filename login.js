let otp_btn = document.querySelector(".otp-send");
let otp_type = document.querySelector(".otp-type");
let check = document.querySelector(".otp-check");
let phone_input = document.querySelector(".ph_number");
let email_input = document.querySelector(".mail");
let pass_input = document.querySelector(".password");
let otp = "";
const form=document.querySelector('form');
const spin=document.querySelector('spiner');

function sendOTP(){
    let phone = phone_input.value.trim();
    let email = email_input.value.trim();
    let pass = pass_input.value.trim();

    if(phone.length !== 10 || isNaN(phone)){
        alert("At first give 10 digits phone number");
        phone_input.focus();
        return; 
    }

    if(email === "" || !email.includes("@") || !email.includes(".")){
        alert("Give an valid email!");
        email_input.focus();
        return;
    }

    if(pass.length < 8){
        alert("Password atleast 8 characters");
        pass_input.focus();
        return;
    }
    otp = Math.floor(100000 + Math.random() * 900000).toString();
    alert("Your otp is " + otp);
}

function verifyOTP(){
    if(otp === otp_type.value && otp !== ""){
        window.location.href = "home.html";
    } else {
        check.value = "Please Enter Valid OTP number!";
        setTimeout(()=>{
            check.value = "Verify & login";
        },2000);
    }
}

otp_btn.addEventListener("click", sendOTP);
check.addEventListener("click", verifyOTP);

document.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        e.preventDefault();
        if(document.activeElement === otp_type){
            verifyOTP();
        } else {
            sendOTP();
            if(otp !== ""){
                otp_type.focus();
            }
        }
    }
});