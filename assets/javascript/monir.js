document.getElementById("login-form").addEventListener("submit",function(e) {
e.preventDefault();
const user=this.username.value;
const pass=this.password.value;


if(user==="admin"&&pass==="1234"){
window.location.href="main.html";}
else{alert("incorect username or pasword!");}
});
