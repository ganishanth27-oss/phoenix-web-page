function login(){

    let user =
    document.getElementById("username").value;

    let pass =
    document.getElementById("password").value;

    if(user==="admin" && pass==="admin123"){

        window.location.href="dashboard.html";

    }
    else{

        document.getElementById("msg").innerHTML =
        "Invalid Username or Password";

    }
}

function logout(){

    window.location.href="index.html";

}