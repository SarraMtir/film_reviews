watch=document.getElementById("watched");
like=document.getElementById("like");
watchlist=document.getElementById("watchlist");
let nbclick1=0;
let nbclick2=0;
let nbclick3=0;
let username=localStorage.getItem("username");
let submitrev=document.getElementById("submitrev");
let review=document.getElementById("review");
let reviewtext=document.getElementById("reviewtext");
let col=document.getElementById("col");
let star1=document.querySelectorAll("#star");

//watch w like w watchlist (sans incrémentation)
watch.addEventListener("click", ()=>{
    nbclick1 +=1;
    if(nbclick1%2===0){
        watch.classList.remove("bi-eye-fill");
        watch.classList.add("bi-eye");
    }
    else{
        watch.classList.remove("bi-eye");
        watch.classList.add("bi-eye-fill");
    }
    
})

like.addEventListener("click", ()=>{
    nbclick2 +=1;
    if(nbclick2%2===0){
        like.classList.remove("bi-heart-fill");
        like.classList.add("bi-heart");
    }
    else{
        like.classList.remove("bi-heart");
        like.classList.add("bi-heart-fill");
    }
    
})

watchlist.addEventListener("click", ()=>{
    nbclick3 +=1;
    if(nbclick3%2===0){
        watchlist.classList.remove("bi-clock-fill");
        watchlist.classList.add("bi-clock");
    }
    else{
        watchlist.classList.remove("bi-clock");
        watchlist.classList.add("bi-clock-fill");
    }
    
})

//add a review fi ekher lpage
submitrev.addEventListener("click", ()=>{
    rev=document.createElement("p");
    rev.textContent=review.value;
    user=document.createElement("h5");
    user.textContent=username+":";
    imguser=document.createElement("img");
    imguser.src="./images/user.jpg";
    reviewtext.appendChild(user);
    reviewtext.appendChild(rev);
    col.appendChild(imguser);
    review.value="";

})

//stars
