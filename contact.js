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