let sendBtn = document.querySelector(".btn");
let nameInput = document.querySelector(".name");
let emailInput = document.querySelector(".email");

sendBtn.addEventListener("click", () => {
    let nameValue = nameInput.value.trim();
    let emailValue = emailInput.value.trim();
    let flag=0;
    for(let i=0;i<nameValue.length;i++){
        if(!isNaN(nameValue[i]) && nameValue[i]!==" "){
            flag=1;
            break;
        }
    }
    if(flag===1 ){
        alert("Name should not be digit!");
        return;
    }
    if (nameValue === "" || emailValue === "" || !emailValue.includes("@gmail.com")) {
        alert("Please enter valid name and email!");
    } else {
        sendBtn.innerText = "Thank You!";

        setTimeout(() => {
            sendBtn.innerText = "Send Messege→";
        }, 2000);
    }
});
function revealOnScroll() {
  var allSections = document.querySelectorAll(".contact_us, .get, .info, .contact_form, .footer");
  for (var i = 0; i < allSections.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = allSections[i].getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      allSections[i].classList.add("active");
    }
  }
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();