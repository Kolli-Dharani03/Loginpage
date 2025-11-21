function login(){
    var usernameValue=document.getElementById("username").value;
    var passwordValue=document.getElementById("password").value;

    var messageDiv=document.getElementById("message");

    messageDiv.classList.remove("success","error");

    if(usernameValue==="admin" && passwordValue==="admin123"){
        messageDiv.innerText="Login Successful";
        messageDiv.classList.add("success");
}else{
    messageDiv.innerText="Invalid username or password";
    messageDiv.classList.add("error");
}
}


