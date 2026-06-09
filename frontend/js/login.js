async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("msg");

    msg.innerHTML = "";
    msg.style.color = "red";

    // Validation
    if(email === "" || password === ""){
        msg.innerHTML = "Please fill all fields";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        msg.innerHTML = "Enter valid email address";
        return;
    }

    try{

        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if(response.ok){

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            alert("Login Successful");

            window.location.href = "index.html";

        }else{

            msg.innerHTML = data.message;

        }

    }catch(error){

        msg.innerHTML = "Server Error";

    }

}