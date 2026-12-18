let joueur = {nom:"Reyna",pv:100,attaqueMax:20};
let ennemi = {nom:"Brimstone",pv:100,attaqueMax:15};

let tour = 1;

while(joueur.pv>0 && ennemi.pv>0){
    console.log("---Tour"+tour+"---");

    let degats = Math.floor(Math.random()*joueur.attaqueMax)+1;
    ennemi.pv=ennemi.pv-degats;
    console.log(joueur.nom+"inflige"+ degats+"degats."+ennemi.nom+":"+ennemi.pv+"PV");

    if(ennemi.pv<=0){
        break;
    }

    degats=Math.floor(Math.random()*ennemi.attaqueMax)+1;
    joueur.pv=joueur.pv-degats;
    console.log(ennemi.nom+"inflige"+ degats+"degats."+joueur.nom+":"+joueur.pv+"PV");

    if(joueur.pv<=0){
        break;
    }

    tour++;
}

if(joueur.pv>0){
    console.log(joueur.nom+"a gagné le combat !");
}else{
    console.log(ennemi.nom+"a gagné le combat !");
}