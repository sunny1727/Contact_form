$(document).ready(function(){
$("#contactForm").submit(function(event){
    event.preventDefault();
    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields!");
        return;
    }
    if(!email.match(emailPattern)){
        alert("Please enter a valid email!");
        return;
    }

    $("#messageBox").fadeIn();
    $("#contactForm")[0].reset();
});
});
