let prénom = "vincent gruel"


console.log(prénom)

let int = "18"

let nombre3 = 5;


if(prénom == "Vincent gruel"){
    console.log("le nombre n'est pas egal a 3")
}
else{
    console.log("on ne connait pas la valeur du nombre")
}

console.log(int)

let nombre = 3*4

let nombre2 =3

console.log (nombre +nombre2)

let porte_ouverte = false

if (porte_ouverte == true){
    console.log("la porte est ouverte")
}
else{
    console.log("la porte est fermé")
}

prompt("quel est votre nom ?")

let code = 1234
let code_saisi= prompt("entrer un code pour continuer sur cette page")



if (code== code_saisi){
    console.log("coffre ouvert")
}
else{
    console.log("coffre fermé")
}

function helloWorld()
{
    console.log("Hello World !")
}

helloWorld()



function affichePrenom(prenom){
    console.log("Je m'appelle " + prenom)
}



//let (prénom) ="Bonjour vincent gruel"

function addition(a,b,c){
    return a+b-c
}

let result = addition(5,3,3)

console.log(result)

function bpucle(){
    let prenom = prompt("Quel est votre prénom ? ")
    for(let i = 1;i<5;i++){
     console.log(prenom)
    }
    
}

bpucle()

function addition(a,b,c,d){
return a*b+c-d
}

 result = addition(5,7,6,4)
console.log(result)

const bouton = document.getElementById("btn-dark");

bouton.addEventListener("click",function(){
console.log("clic!");
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
bouton.textContent = "Light mode";
}else{
    bouton.textContent = "Dark mode";
}

});

const onglets= document.querySelectorAll(".tab");
const contenuOnglets = document.querySelectorAll(".contenu");

onglets.forEach(function(onglet){
    onglet.addEventListener("click",function(){
        
    onglets.forEach(o=>o.classList.remove("active"));
    contenuOnglets.forEach(c=>c.classList.remove("active"));

    onglet.classList.add("active");
    document.getElementById(onglet.dataset.tab).classList.add("active");
    });
});