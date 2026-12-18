let films=["little women", "la la land", "whiplash", "avengers", "the dead poets society", "enola holmes", "legally blonde", "spiderman", "cruella"];
let images=["littlewomen", "lalaland", "whiplash", "avengersendgame", "deadpoetssociety", "enolaholmes", "legallyblonde", "spidermanbnd","cruella"];
let inputfilm=document.getElementById("inputfilm");
let search=document.getElementById("search");
let erreur=document.getElementById("erreur");

let zoneimages=document.getElementById("zoneimages")

inputfilm.addEventListener("input", ()=>{
    let nb=0;

    while(zoneimages.firstChild!==null){
        zoneimages.removeChild(zoneimages.lastChild);
    }

    for(let i=0;i<films.length;i++){

        
        if(inputfilm.value.toUpperCase()===films[i].substring(0,inputfilm.value.length).toUpperCase()){
            nb=1;
            erreur.textContent="";
            img=document.createElement("img");
            img.src="./images/"+ images[i]+".jpg";
            zoneimages.appendChild(img);
            nb=1;
            img.addEventListener("click", ()=>{
                window.location.href=images[i]+".html";
            })
        }
        if(nb===0 && inputfilm.value!==""){
            erreur.textContent="No movie found";
        }

        

        
    }
    
})
