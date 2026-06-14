function calculeAge(annee){
    let an= new Date();
    return an.getFullYear() -annee ;
}

console.log(calculeAge(2004));




function demandeEtCalculeAge(){
    let today = new Date();
    let anneeactuelle = today.getFullYear();
let an = prompt("donnnez votre annee de naissance ");
while (an > anneeactuelle || an <=0){
    alert("Date de Naissance non Valide ");
    an = prompt("donnnez votre annee de naissance ");
}
let ag= calculeAge(an);
document.write("tu as :: "+ ag);
/*document.write écrit directement dans le flux HTML pendant le chargement de la page. Si on l'appelles après que la page est chargée, il efface tout le contenu de la page ! c'est pour ça c'est déconseillé de l'utiliser */

}

demandeEtCalculeAge();