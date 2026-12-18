let username=document.getElementById("username");
let email=document.getElementById("email");
let bio=document.getElementById("bio");
let pass1=document.getElementById("pass1");
let pass2=document.getElementById("pass2");
let creation=document.getElementById("creation");
let redirect=document.getElementById("redirect");

function verif_email(){
    if (email.value.indexOf("@")===-1){
        email.style.borderColor="red";
        email.value="";
        return false;
    }
    if (email.value.indexOf(".")===-1){
        email.style.borderColor="red";
        email.value="";
        return false;
    }
    else{
        return true;
    }
}

function verif_pass(){
    if (pass2.value===pass1.value){
        pass2.style.borderColor="green";
        return true;
    }
    else{
        pass2.style.borderColor="red";
        return false
    }


}
function verif_user(){
    if(username.value===""){
        username.style.borderColor="red";
        alert("You have to enter a username");
        return false;
    }
    else{
        return true;
    }

}
pass2.addEventListener("input", verif_pass);
creation.addEventListener("click", ()=>{
     verif_email();
     verif_user();
     if(verif_email() && verif_user() && verif_pass()){
        sessionStorage.setItem("username",username.value);
        sessionStorage.setItem("bio",bio.value);
        window.location.href="profile.html";
     }


});






