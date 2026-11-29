import { instance } from "./api.js";
import { state } from "../data/store.js"

const submit = document.getElementById("submit");
const loading = document.querySelector(".loading");
const icon_ajouter = document.querySelector("#submit span");
const message = document.querySelector(".message");
const listeMovies = document.querySelector(".listeMovies");
const chercher = document.querySelector("#chercher");

export async function getAll(name,genre,language) {
    try {
        const response = await instance.get('/series',{
            params : {
                name : name == undefined ? ""  : name,
                genre : genre == undefined ? ""  : genre,
                language : language == undefined ? "" : language ,
            }
        });

        

        
        gestionErreur(response);
        if(response.data.length == 0){
            listeMovies.textContent = "aucune serie trouvée"
        }
        
        return response
    } catch (error) {
        console.log(error);
    }
}

export async function getById(id) {
    try {
        const response = await instance.get(`/series/${id}`);
        gestionErreur(response);
        return response.data
    } catch (error) {
        console.log(error);
    }
}


export async function create(movie) {
    try {
        
        submit.setAttribute("disabled","");
        submit.classList.add("disabled:opacity-75");

        const response = await instance.post('/series', movie);

        gestionErreur(response);
        

        loading.classList.toggle("hidden");
        icon_ajouter.classList.toggle("hidden");

        return response.data
    } catch (error) {
        console.log(error);
    }finally{
        submit.removeAttribute("disabled","");
    }
}

export async function update(id, updatedMovie) {
    try {
        const response = await instance.patch(`/series/${id}`, updatedMovie);
        return response
    } catch (error) {
        console.log(error);
    }

}


export async function remove(id) {
    try {
        const response = await instance.delete(`/series/${id}`);
        gestionErreur(response);
        return response
    } catch (error) {
        console.log(error);
    }
}


function gestionErreur(response){
    if(response.status == 400 ){
            throw new Error("L'un des champs n'est pas valide!");
    }
    if(response.status == 404 ){
        throw new Error("not found!");
    }
    if(response.status == 409 ){
        throw new Error("ce film est deja existe!");
    }
        
    if(response.status == 500 ){
        throw new Error("Erreur générique du serveur!");
    }
} 