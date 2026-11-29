import {update, remove} from "../services/serieService.js";
import{édition} from "./form.js";
import {state} from "../data/store.js";
const listeMovies = document.querySelector(".listeMovies");
const nomSerie = document.getElementById("nomSerie");
const genreSerie = document.getElementById("genreSerie");
const descSerie = document.getElementById("descSerie");
const langueSerie = document.getElementById("langueSerie");
const message = document.querySelector(".message");




export function cards (element){
    
        const article = document.createElement("article");
        listeMovies.append(article);

        
        article.classList.add("border-1","border-[#393939]","rounded-2xl","w-full");

        const img = document.createElement("img");
        article.append(img);
        img.classList.add("w-full","rounded-t-2xl","max-h-80");
        img.setAttribute("src", element.image == undefined ? "./assets/image.png" : element.image.original)
        img.setAttribute("alt", `photo du film ${element.name}`);

        const div = document.createElement("div");
        article.append(div);
        div.classList.add('p-5');

        const h4 = document.createElement("h4");
        div.append(h4);
        h4.classList.add("my-2");
        h4.textContent = `${element.name} - ${element.language}`;

        const divGenres = document.createElement("div");
        div.append(divGenres);
        divGenres.classList.add("my-2");

        element.genres.forEach(element => {
            const span = document.createElement("span");
            divGenres.append(span);
            span.classList.add("bg-[#292929]","rounded-xl","p-1");
            span.textContent = element;
        });

        const p = document.createElement("p");
        div.append(p);
        p.classList.add("text-[#BABABA]","mb-3");
        p.innerHTML = `${element.summary.slice(0,120)} ...`;

        const btns = document.createElement("div");
        div.append(btns);
        btns.classList.add("grid","grid-cols-3","gap-4","justify-items-stretch")

        const detail = document.createElement("a");
        btns.append(detail);
        detail.textContent = "voir detail";
        detail.classList.add("bg-[#ffff]","text-black","py-1","px-2","rounded-xl","flex" , "justify-center");
        detail.setAttribute("href",`./detail.html?id=`+element.id); 

        const supprimerBtn = document.createElement("button");
        btns.append(supprimerBtn);
        supprimerBtn.textContent = "supprimer";
        supprimerBtn.classList.add("bg-[#ffff]","text-black","py-1","px-2","rounded-xl","flex" , "justify-center");

        const modifier = document.createElement("button");
        btns.append(modifier);
        modifier.textContent = "modifier";
        modifier.classList.add("bg-[#ffff]","text-black","py-1","px-2","rounded-xl","flex" , "justify-center");


        supprimerBtn.addEventListener("click", async ()=>{
            const confirmation = confirm("etes vous sure de supprimer ce film");
            if(!confirmation){
                return
            }
            const response = await remove(element.id);
            if(response.status != 204 ){
                message.textContent = response.statusText;
                
                
            }
           message.textContent = "Série supprimée";
            state.movies = state.movies.filter((movie)=> movie.id != element.id)            
            article.remove();
            
        })


        modifier.addEventListener("click",()=>{
            state.editId = element.id;
            édition(state.editId);
        })
}

