let username=sessionStorage.getItem("username");
let bio=sessionStorage.getItem("bio");

let insertuser= document.getElementById("insertuser");
let insertbio= document.getElementById("insertbio");
let created=document.getElementById("creationdate");
let creationdate= new Date();
let day =creationdate.getDate();
let year=creationdate.getFullYear();
let month=creationdate.getMonth()+1;



//user info (username + bio+ date de création)
insertuser.textContent = username;
insertbio.textContent = bio;
let date= "account created on "+ day +"/"+ month +"/"+ year;
created.textContent= date;




//fav movies (tselectihom)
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







