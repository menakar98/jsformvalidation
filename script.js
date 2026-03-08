
function validateForm()
{

var name=document.getElementById("name").value
var email=document.getElementById("email").value
var password=document.getElementById("password").value

var nameError=document.getElementById("nameError")
var emailError=document.getElementById("emailError")
var passError=document.getElementById("passError")

var submitBtn=document.getElementById("submitBtn")

var valid=true


// Name validation
if(name=="")
{
nameError.innerHTML="Name cannot be empty"
valid=false
}
else
{
nameError.innerHTML=""
}


// Email validation
if(email.indexOf("@")==-1 || email.indexOf(".")==-1)
{
emailError.innerHTML="Enter valid email"
valid=false
}
else
{
emailError.innerHTML=""
}


// Password validation
if(password.length<6)
{
passError.innerHTML="Password must be at least 6 characters"
valid=false
}
else
{
passError.innerHTML=""
}


// Enable or Disable button
if(valid==true)
{
submitBtn.disabled=false
}
else
{
submitBtn.disabled=true
}

}

