function saisirNombre(message){
    let nb= Number(prompt(message));
    while(nb<0){
        alert("entrez un nombre positif ou nul");
        nb= Number(prompt(message));
    }

    return nb;


}
saisirNombre("Entrez Votre Nombre ");


function calculeMoyenne(){

    let nbnb = saisirNombre("Donnez le nombre de nombre ");
    let i=0; 
    let tab =[];
    while(i<nbnb){
            let nb = saisirNombre("Donnez le nombre n°  "+ i);
            tab.push(nb);
document.write("<p>Entier " + i + " = " + nb + "</p>");            i++;
    }
    let som=0;
    tab.forEach((element)=>{
         som=som+element;
    });
    let moy= som/tab.length;
document.write("<b>Moyenne = " + moy + "</b>");
}

calculeMoyenne();