let username=localStorage.getItem("username");
let bio=localStorage.getItem("bio");
let insertuser= document.getElementById("insertuser");
let insertbio= document.getElementById("insertbio");
let created=document.getElementById("creationdate");
let creationdate= new Date();
let day =creationdate.getDate();
let year=creationdate.getFullYear();
let month=creationdate.getMonth()+1;


console.log("js loaded");
console.log(username);
console.log(bio);
insertuser.textContent = username;
insertbio.textContent = bio;
let date= "account created on "+ day +"/"+ month +"/"+ year;
created.textContent= date;

btn=document.querySelectorAll(".add");
replace=document.querySelectorAll(".replace");
for(let j=0;j<btn.length;j++){
    btn[j].addEventListener("click", ()=>{
        img=document.querySelectorAll(".photosfav img");
        console.log(img.length);
        for(let i=0;i<img.length;i++){
            img[i].onclick= ()=>{
            
                replace[j].src=img[i].src;

            };
        }
        
    })
}
    
    






