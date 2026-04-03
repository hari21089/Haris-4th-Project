let form = document.getElementById("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.querySelector(".name").value.trim();
    let email = document.querySelector(".email").value.trim();
    let number = document.querySelector(".number").value.trim();
    let textarea = document.querySelector(".textarea").value.trim();

    document.querySelector(".name_error").innerHTML = "";
    document.querySelector(".email_error").innerHTML = "";
    document.querySelector(".number_error").innerHTML = "";
    document.querySelector(".address_error").innerHTML = "";

    let error = false;

    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let numberpattern = /^[0-9]{10}$/;

    switch (true) {

        case name == "":
            document.querySelector(".name_error").innerHTML = "Name is required";
            error = true;
            break;

        case email == "":
            document.querySelector(".email_error").innerHTML = "Email is required";
            error = true;
            break;

        // let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        case !email.match(emailPattern):
            document.querySelector(".email_error").innerHTML = "Enter correct email";
            error = true;
            break;

        case number == "":
            document.querySelector(".number_error").innerHTML = "Number is required";
            error = true;
            break;

        case !number.match(numberpattern):
            document.querySelector(".number_error").innerHTML = "please enter your correct number";
            error = true;
            break;

        case textarea == "":
            document.querySelector(".address_error").innerHTML = "Address is required";
            error = true;
            break;

        default:
            alert("Form submitted successfully 🎉");
            form.reset();
    }

});


