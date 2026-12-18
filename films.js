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
let star=document.querySelectorAll(".star");
let nbclick4=0; 
let rating=0;
let nbwatched=Number(localStorage.getItem("nbwatched"))|| 0;
let nbliked= Number(localStorage.getItem("nbliked"))|| 0;


//watch w like w watchlist (sans incrémentation)
watch.addEventListener("click", ()=>{
    nbclick1 +=1;
    if(nbclick1%2===0){
        watch.classList.remove("bi-eye-fill");
        watch.classList.add("bi-eye");
        nbwatched = nbwatched-1;
        localStorage.setItem("nbwatched", Number(nbwatched));
        console.log(nbwatched);
    }
    else{
        watch.classList.remove("bi-eye");
        watch.classList.add("bi-eye-fill");
        nbwatched += 1;
        localStorage.setItem("nbwatched", Number(nbwatched));
    }
    
})

like.addEventListener("click", ()=>{
    nbclick2 +=1;
    if(nbclick2%2===0){
        like.classList.remove("bi-heart-fill");
        like.classList.add("bi-heart");
        nbliked= nbliked-1;
        localStorage.setItem("nbliked", nbliked);
    }
    else{
        like.classList.remove("bi-heart");
        like.classList.add("bi-heart-fill");
        nbliked +=1;
        localStorage.setItem("nbliked", nbliked);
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

//stars animation

for(let i=0;i<star.length;i++){
    star[i].addEventListener("click", ()=>{
        nbclick4=1;
        console.log(i);
        rating=i+1;
        for(let j=0;j<=i;j++){
            star[j].classList.remove("bi-star");
            star[j].classList.add("bi-star-fill");
            

        }
        

    })
}


for(let i=0;i<star.length;i++){
    star[i].addEventListener("mouseover", ()=>{

        for(let j=0;j<=i;j++){
            star[j].classList.remove("bi-star");
            star[j].classList.add("bi-star-fill");

        }
        for(j=i+1;j<star.length;j++){
            star[j].classList.remove("bi-star-fill");
            star[j].classList.add("bi-star");

        }

    })
}
for(let i=0;i<star.length;i++){
    star[i].addEventListener("mouseout", ()=>{
        if(nbclick4===0){
            for(let j=0;j<=i;j++){
                star[j].classList.remove("bi-star-fill");
                star[j].classList.add("bi-star");

            }
        }

    })
}

//add a review fi ekher lpage
submitrev.addEventListener("click", ()=>{
    rev=document.createElement("p");
    rev.textContent=review.value;
    user=document.createElement("h5");
    user.textContent=username+": "+ rating+ " stars";
    imguser=document.createElement("img");
    imguser.src="./images/user.jpg";
    reviewtext.appendChild(user);
    reviewtext.appendChild(rev);
    col.appendChild(imguser);
    review.value="";

})


