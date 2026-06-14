/*avant Propos*/


console.log("Bonjour ");

/*exo1*/
/*q1*/

function minimum(a,b){
   if( a<b){
    return a;
   }else{
    return b;
   }

}


function maximum (a,b){
   if( a<b){
    return b;
   }else{
    return a;
   }

}

console.log("min(75,93) = "+minimum(75,93));
console.log("min(54,35) = "+minimum(54,35));
console.log("max(75,93) = "+maximum(75,93));

/*q2*/

function afficherNombre(){

  for(let i=1; i<=100;i++){
      console.log(i);
      if(i%3===0 ){
        console.log("divisible par 3");
      }
       if(i%5===0){
        console.log("divisible par 5");
      }
      if(i===93){
        console.log("Seine-Saint-Denis ! ");
      }


  }

}

afficherNombre();


/*q3*/
function puissance(x,n){
     let res=1;
    for(let i =1; i<=n; i++){
            res=res*x;
    }

return res;

}

let resultat = puissance(3,3);

console.log(" les resultat est  puissance(3,3) ==="+ resultat);


/*q4*/
function puissancerec(x,n){
        if(n===0){
            return 1;
        }else {
            return x*puissancerec(x,n-1);
        }

}
let resultat2 = puissancerec(3,3);

console.log(" les resultat est  puissancerec(3,3) ==="+ resultat2);



/*exo2*/
/*q1*/

function creerMultiplicateur(n){
       return function multiplier(x){
            return x*n;
        }
}


let multipli4 = creerMultiplicateur(4);
console.log("Test CreerMultiplicateur(4)(3) "+ multipli4(3));
console.log("Test creerMultiplicateur(93)(22)"+creerMultiplicateur(93)(22));



function creerSequence(init,step){
    let valeurCourante = init;
    return function succ(){
           let temp = valeurCourante;
            valeurCourante = valeurCourante + step;
            return temp;
     }
}

let seq43 = creerSequence(4,3);
let seq21 = creerSequence(2,1);

console.log("Test : creerSequence(4,3) appel 1 : "+seq43());
console.log("Test : creerSequence(2,1) appel 1 : "+seq21());
console.log("Test : creerSequence(4,3) appel 2 : "+seq43());
console.log("Test : creerSequence(4,3) appel 3 : "+seq43());
console.log("Test : creerSequence(2,1) appel 2 : "+seq21());


/*q3*/

function fibonacci(u0, u1){
    let un=u1+u0;
        return function succ(){
           let  temp=un;
            u0=u1;
            u1=un;
            un=un+u0;
            return temp;

        }
}


let fibolapins = fibonacci(1,1);
console.log("fibolapins appel 1 : "+fibolapins());
console.log("fibolapins appel 2 : "+fibolapins());
console.log("fibolapins appel 3 : "+fibolapins());
console.log("fibolapins appel 4 : "+fibolapins());



/*q4*/ 

function creerMultiplicateur2(n,x){// le x est simplement undefined dans le cas ou on a un seul argument uniquement 
    if(arguments.length===2){
        return n*x;
    }else{
        return function multiplier(x){
            return x*n;
        }
    }
}

let multipli5 = creerMultiplicateur2(5);
console.log("creerMultiplicateur2(5)(2) = " + multipli5(2));
console.log("creerMultiplicateur2(3,4) = " + creerMultiplicateur2(3,4));


/*q5*/

function formatter(numero_initial){
    let val= numero_initial;
    return function succ(chene){
            let num =val;
            val= val+1;
            return num + ": "+ chene  ;
        }
}


let f = formatter(10);
console.log(f('il fait beau'));  
console.log(f('il fait chaud')); 
console.log(f('il fait chaud')); 


/*q6*/
function logger(FonctionFormatge, FonctionEcriture){
        return function log(Message){
            return FonctionEcriture(FonctionFormatge(Message)); 

        }


}

let nb = 1;
let monlogger = logger(
    (chaine) => "message " + nb++ + " : " + chaine,
    console.log
);
monlogger('coucou'); // affiche 'message 1 : coucou'
monlogger('ça va ?'); // affiche 'message 2 : ça va ?'


/*exo3*/

/*q1*/

function range(a,b){
    let tab=[];
     if(a<=b){
        for(let i=a; i<=b;i++){
        tab.push(i);
        }
     }else{
        for(let i=b; i<=a;i++){
        tab.push(i);
        }
    

     }

     return tab;
}

console.log(range(2, 6));
console.log(range(6, 2));


/*q2*/ 
function range(a,b){
    let tab=[];
        for(let i=minimum(a,b); i<=maximum(a,b);i++){
        tab.push(i);
        }
     return tab;
}

console.log(range(2, 6));
console.log(range(6, 2));


// function somme (tab){
//     let som=0;
//     for(let i=0; i < tab.length; i++){
//         som=som+tab[i];

//     } 
//     return som;
// }

// let table= [1,2,2];
// console.log(somme(table));



/************************************************************ */
// function somme (tab){
//     let som=0;
//     for(let val of tab){
//         som=som+val;

//     } 
//     return som;
// }

// let table= [1,2,2];
// console.log(somme(table));



/********************************************************** */

function somme (tab){
    let som=0;
    tab.forEach((element) => {som=som+element;
        
    });
    return som;
}

let table= [2,2,2];
console.log(somme(table));


function moyenne(tab){
    return somme(tab)/tab.length;

}

console.log(moyenne(table));


function selectionne(t, pattern){
    let tab=[];
    t.forEach((element) => {
        if (element.includes(pattern)){

            tab.push(element.toUpperCase());
        }
        

    })
    return tab; 



}


console.log(selectionne(["ile-de-france", "galilee", "universite"], "ile"));


/*exo4*/
/*Q1*/
function semaine(){
    let today = new Date();
    let jour = today.getDay(); // retourne un nombre : 0=dimanche, 1=lundi, ..., 6=samedi
    switch(jour){
        case 1: 
            return "dure lundi";
            break;
        case 6:
        case 0:
            return "Youhou, c’est le week-end !";
            break;
        case 5: 
            return "Youhou, Bientôt le week-end le week-end !";
            break;
        default : 
             return "au boulot ! ";
             break;

    }

}

console.log(semaine());

/*Q2*/

function statsTableau(tab){
    let objet = {
        nbelem : tab.length,
        somelem : somme(tab),
        moyelem : moyenne(tab)


    }
    return objet;

}

let tableau = [12, 11, 15, 9, 10, 15];
console.log(statsTableau(tableau));
// Object { nombre: 6, moyenne: 12, somme: 72 }

/*exo5*/ 
/*Q5*/

class eleve {
    constructor(numero,nom,prenom, ddn,courriel){
        this.numero= numero;
        this.nom=nom;
        this.prenom=prenom;
        this.ddn= ddn;
        this.courriel=courriel;
        this.notes= [];

    }

    age  () {
            let today = new Date();
            return today.getFullYear() - this.ddn.getFullYear();
   
    }

    affiche(){
        console.log("nom "+this.nom.toUpperCase()+"  prenom : "+this.prenom+ "  age : "+ this.age());
        console.log(this.ddn.getDate()+"/"+(this.ddn.getMonth()+1)+"/"+this.ddn.getFullYear());

    }

    ajoutNote(matiere, note){
        let ob={
            matiere: matiere,
            note:  note
        }

        this.notes.push(ob);



    }

    moyenne() {
        let som=0;
        this.notes.forEach((element)=>{
                som=som+element.note;
        });

       let  moy= som/this.notes.length;
       return moy;
    }
     
    static annivMois(tab, numMois){
        let tbl= [];
        tab.forEach((element)=>{
                if(element.ddn.getMonth() == numMois){
                    tbl.push(element);
                }
                


        });
        return tbl;

    }

}

let el= new eleve(1234, 'Mouad', ' JSP', new Date(2004,12,12), "lou@gmail.com");
el.affiche();
el.ajoutNote("Maths", 15);
el.ajoutNote("Info", 18);
console.log(el.notes);
console.log(el.moyenne());

/* test proposé par Claude*/
let e1 = new eleve(1, "Ali", "Said", new Date(2003, 11, 5), "ali@mail.com");    // décembre
let e2 = new eleve(2, "Sara", "Ben", new Date(2002, 0, 15), "sara@mail.com");   // janvier
let e3 = new eleve(3, "Lina", "Haj", new Date(2004, 11, 20), "lina@mail.com");  // décembre

let mesEleves = [e1, e2, e3];

console.log(eleve.annivMois(mesEleves, 11)); // doit retourner e1 et e3
console.log(eleve.annivMois(mesEleves, 0));  // doit retourner e2


/*exo6*/
/*calculeAge.js*/
