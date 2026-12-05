//utiliser le mode stricte pour signaler les var nons définies avec Let,Cont ou Var
//vu dans le slide 51
"use strict"

//déclaration d'un tableau "Students" d'objets "Etudiant" (slide 40)
const Students = [
    {
        id : 1000,
        nom : 'JOHN',
        prénom : 'DOE',
        moyenne : 14,
        num : 5
    },
    {
        id : 2000,
        nom : 'BOB',
        prénom : 'CARLTON',
        moyenne : 7,
        num : 1
    },
    {
        id : 3000,
        nom : 'RAYANE',
        prénom : 'SMITH',
        moyenne : 13,
        num : 3
    }
];

//fonction A qui s'execute au click du boutton "Délibération" (slide 45)
function A(){
    //utilisation d'une boucle for...of pour parcourir le tableau (slide 44)
    for (const Etudiant of Students){
        /*utiliser if...else pour afficher la deliberation de l'etudiant selon sa moyenne (slide 42)
         appel de la fonction B avec la moyenne comme parametre
         */
        if (B(Etudiant.moyenne) == true)
            //Affichage de l'id de l'étudiant + ADMIS ; sortie console (slide 33)
            console.log(Etudiant.id +" : ADMIS");
        else
            //Affichage de l'id de l'étudiant + AJOURNE ; sortie console (slide 33)
            console.log(Etudiant.id +" : AJOURNE");
    }
}

//function B qui retourne la délibération de l'étudiant par booléen
function B(moyenne){
    //utiliser if...else pour déliberer en comparant la moyenne de l'étudiant avec 10 (slide 42)
     if (moyenne >=10)
         return true;
    else
        return false;
}


