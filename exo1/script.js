//utiliser le mode stricte pour signaler les var nons définies avec Let,Cont ou Var (slide 51)
"use strict";

//Déclaraction des variables et constantes (slide 37) avec "const" (slide 51)
let nom = "John";
let prénom = "Doe";
let age = 30;
let note = 15;
const pi = 3.14;

//Fonction F1 qui s'execute au click du boutton "Nom"  (slide 45)
function F1(){
    //affichage de la valeur de la variable "nom" ; sortie: console comme demandé (slide 33)
    console.log(nom);
}
//Fonction F2 qui s'execute au click du boutton "Prénom" (slide 45)
function F2(){
    //affichage de la valeur de la variable "prénom" ; sortie: console comme demandé (slide 33)
    console.log(prénom);
}
//Fonction F3 qui s'execute au click du boutton "Nom & Prénom" (slide 45)
function F3(){
    //affichage de la valeur de la variable "nom" ; sortie: console comme demandé (slide 33)
    console.log(nom + "-" + prénom);
}
//Fonction F4 qui s'execute au click du boutton "Age"  (slide 45)
function F4(){
    //affichage de la valeur de la variable "nom" ; sortie: console comme demandé (slide 33)
    console.log(age);
}
//Fonction F5 qui s'execute au click du boutton "Note" (slide 45)
function F5(){
    //affichage de la valeur de la variable "nom" ; sortie: console comme demandé (slide 33)
    console.log(note);
}
//Fonction F6 qui s'execute au click du boutton "Pi" (slide 45)
function F6(){
    //affichage de la valeur de la connstante "pi" ; sortie: console comme demandé (slide 33)
    console.log(pi);
}
