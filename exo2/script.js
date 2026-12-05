//utiliser le mode stricte pour signaler les var nons définies avec Let,Cont ou Var
//vu dans le slide 51
"use strict"

//déclaration d'un tableau "Etudiants" (slide 38)
const Etudiants = ['Etudiant1','Etudiant2','Etudiant3'];

// déclaration de l'objet "Etudiant" (slide 39)
const Etudiant ={
    nom : 'JOHN',
    prénom : 'DOE',
    age : 30
};

//déclaration d'un tableau "TabEtudiants" d'objets "Etudiant" (slide 40)
const TabEtudiants = [
    {
        nom : 'nom1',
        prénom : 'prénom1',
        age : 21
    },
    {
        nom : 'nom2',
        prénom : 'prénom2',
        age : 22
    },
    {
        nom : 'nom3',
        prénom : 'prénom3',
        age : 23
    }
];

//fonction F1 qui s'execute au click du boutton "Tableau Etudiants" (slide 45)
function F1(){
    //utilisation d'une boucle while pour parcourir le tableau (slide 44)
    let i=0;
    while (i<Etudiants.length){
        //Affichage de l'élement i de Etudiants sortie console (slide 33)
        console.log(Etudiants[i]);
        //incrémenter i
        i++;
    }
}

//fonction F2 qui s'execute au click du boutton "Objet Etudiant" (slide 45)
function F2(){
    //affichage de l'objet "Etudiant"
    console.log(Etudiant);
}

//fonction F3 qui s'execute au click du boutton "Tableau d'objets Etudiants" (slide 45)
function F3(){
    //utilisation d'une boucle for...of pour parcourir le tableau (slide 44)
    for (const E of TabEtudiants){
        //Affichage de l'élement i de Etudiants sortie console (slide 33)
        console.log(E.nom + "-" + E.prénom + "-" + E.age);
        
   
    }
}

