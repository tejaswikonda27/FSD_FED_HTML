function validateForm(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;

    document.getElementById("userError").innerHTML="";
    document.getElementById("passError").innerHTML="";
    document.getElementById("emailError").innerHTML="";
    document.getElementById("result").innerHTML="";

    let valid = true;

    let userPattern = /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML="Username must start with alphabet and have minimum 8 characters";
        valid=false;

        let passPattern = /^(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%&*])[A-za-z0-9@#$%&]
    }
}