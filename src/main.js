import {update, getAll , create , getById} from "./services/serieService.js";
import {cards} from "./ui/cards.js";
import {createObjetMovie } from "./ui/form.js";
import {state} from "./data/store.js";


const listeMovies = document.querySelector(".listeMovies");
const nomSerie = document.getElementById("nomSerie");
const genreSerie = document.getElementById("genreSerie");
const descSerie = document.getElementById("descSerie");
const erreurGenreSerie = document.getElementById("erreurGenreSerie");
const erreurDescSerie = document.getElementById("erreurDescSerie");
const erreurNomSerie = document.getElementById("erreurNomSerie");
const chercher = document.getElementById("chercher");
const filtrerGenre = document.querySelector("#filtrerGenre");
const filtrerLangue = document.querySelector("#filtrerLangue");
const reset = document.getElementById("reset-button");
const formfiltrerRechercher = document.getElementById("filtrerRechercher");
const annulerModif = document.getElementById("annulerModif");
const submit = document.getElementById("submit");
const submit_icon = document.querySelector("svg");
const submit_span = document.querySelector(".submit>span");
const modif = document.getElementById("Modif");
const total_series = document.querySelector(".total_series");
const loading = document.querySelector(".loading");
const icon_ajouter = document.querySelector("#submit span");
const message = document.querySelector(".message");
const ajouterMovie = document.querySelector("#ajouterMovie");




async function loadSeries(){
    const response =  await getAll();
    const series = await response.data;

    state.movies = series;
    listergenres();
    listerlangues();
    total_series.textContent = series.length;

    listeMovies.textContent = "";
    
    series.forEach(element => {
        cards(element);        
    }); 

     
}
if(localStorage.getItem("series")){
    displaySeries(JSON.parse(localStorage.getItem("series")));
}else{
    loadSeries();
}


function displaySeries(series){ 
    
    if(series.length == 0){
        listeMovies.textContent = "aucune serie trouvée";
        return
    }

    listeMovies.textContent = "";
    series.forEach(element => {
        cards(element);
    });
}


submit.addEventListener("click", (e)=>{
        e.preventDefault();
        loading.classList.toggle("hidden");
        icon_ajouter.classList.toggle("hidden");

        const newMovie = createObjetMovie();

        

        if(!newMovie){
            console.log("undefined");
            loading.classList.toggle("hidden");
            icon_ajouter.classList.toggle("hidden");
            return
        }
        create(newMovie);

        state.movies.push(newMovie);

        cards(newMovie);
        
    })


annulerModif.addEventListener("click",(e)=>{
    e.preventDefault();

    modeAjout();
})

modif.addEventListener("click",(e)=>{
    e.preventDefault();
    const updatedMovie = createObjetMovie();
    const response = update(state.editId, updatedMovie);

    if(response.status == 400 ){
        message.textContent = "Cette série n'existe plus";
        modeAjout();
        return;
 }

    for(let serie of state.movies){
        if(serie.id == state.editId){
            for(let [key , value] of Object.entries(serie)){
                for(let [clé , valeur] of Object.entries(updatedMovie)){
                    if(key == clé){
                        serie[key] = valeur;
                    }
                }
            }
        }
    }
    
    modeAjout();  
    
    displaySeries(state.movies);
})

function modeAjout(){
    ajouterMovie.reset();
    state.editId = null;
    submit.classList.toggle("hidden");
    annulerModif.classList.toggle("hidden");
    modif.classList.toggle("hidden");
}

function chercherSerie(data){
    
}

function filtrerMovie(data){
    if(filtrer.value == ""){
        return data;
    }
    const moviesfiltré = [];
    data.forEach((movie)=>{
          const t = movie.genres.filter((e)=>e == filtrer.value) ;
          if(t.length>0){
            moviesfiltré.push(movie);
          }
    } );
    return moviesfiltré;
}


function listergenres(){
    state.movies.forEach((serie)=>{
        serie.genres.map((genre)=>{
            
            const genreExist = state.genres.find((e)=>e == genre);
            if(genreExist == undefined){
                state.genres.push(genre);
                
            }
            
        })

    })

    state.genres.forEach(genre=>{
        const option = document.createElement("option");
        filtrerGenre.append(option);
        option.value = genre;
        option.textContent = genre;
    })
    
}

function listerlangues(){
    state.movies.forEach((serie)=>{

       const langueExist = state.langues.find((e)=>e == serie.language);

        if(langueExist == undefined){
            state.langues.push(serie.language);
            
        }
       
        

    })
  
    

    state.langues.forEach(langue=>{
        const option = document.createElement("option");
        filtrerLangue.append(option);
        option.value = langue;
        option.textContent = langue;
    })
    
}




// chercher.addEventListener("input",()=>{
//         let dataChercher = state.movies;
//         if(filtrer.value){
//             dataChercher = filtrerMovie(dataChercher)
//         }
//         dataChercher = chercherMovie(dataChercher)
//         displaySeries(dataChercher);
// })

filtrerGenre.addEventListener("change", async ()=>{
        const response = await getAll("",filtrerGenre.value , filtrerLangue.value);
        const series = await response.data;

        localStorage.setItem("series",JSON.stringify(series));

        displaySeries(series);
        // console.log("ee");
        
})

filtrerLangue.addEventListener("change", async ()=>{
        const response = await getAll("",filtrerGenre.value , filtrerLangue.value);
        const series = await response.data;

        localStorage.setItem("series",JSON.stringify(series));
        // console.log(localStorage.getItem("series"));

        displaySeries(series);
        
})

reset.addEventListener("click",()=>{
    formfiltrerRechercher.reset(); 
    localStorage.removeItem("series");  
    loadSeries()
})