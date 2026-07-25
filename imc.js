/**
* Calculateur d'Indice de Masse Corporelle (IMC)
*
* Ce programme calcule l'IMC d'une personne à partir de son poids (en kg)
* et de sa taille (en mètres), puis détermine sa catégorie de corpulence.
*/

/**
* Calcule l'IMC et retourne un message incluant la valeur et la catégorie.
*
* @param {number} poids - Le poids en kilogrammes (kg)
* @param {number} taille - La taille en mètres (m)
* @returns {string} Description complète du résultat de l'IMC et de la catégorie
*/
function calculerIMC(poids, taille) {
  // Validation de sécurité sur les données d'entrée
  if (poids <= 0 || taille <= 0 || typeof poids !== 'number' || typeof taille !== 'number') {
    return "Erreur : Le poids et la taille doivent être des nombres strictement positifs.";
  }

  // Calcul de l'IMC : poids / (taille * taille)
  const imc = poids / (taille * taille);
 
  // Formatage de l'IMC à 1 décimale
  const imcArrondi = imc.toFixed(1);

  // Détermination de la catégorie selon les seuils de l'OMS
  let categorie = "";

  if (imc < 18.5) {
    categorie = "maigreur";
  } else if (imc < 25) {
    categorie = "normal";
  } else if (imc < 30) {
    categorie = "surpoids";
  } else {
    categorie = "obésité";
  }

  return `Pour un poids de ${poids} kg et une taille de ${taille} m, l'IMC est de ${imcArrondi} (catégorie : ${categorie}).`;
}

// ==========================================
// TESTS DU CALCULATEUR (4 cas différents)
// ==========================================

console.log("=== TESTS DU CALCULATEUR D'IMC ===\n");

// Cas 1 : Catégorie Maigreur (IMC < 18.5)
const testMaigreur = calculerIMC(48, 1.70);
console.log("Cas 1 :", testMaigreur);

// Cas 2 : Catégorie Normal (18.5 <= IMC < 25)
const testNormal = calculerIMC(68, 1.75);
console.log("Cas 2 :", testNormal);

// Cas 3 : Catégorie Surpoids (25 <= IMC < 30)
const testSurpoids = calculerIMC(82, 1.70);
console.log("Cas 3 :", testSurpoids);

// Cas 4 : Catégorie Obésité (IMC >= 30)
const testObesite = calculerIMC(95, 1.65);
console.log("Cas 4 :", testObesite);

// Le pont JS 
const sortie = document.querySelector("#sortie")
function afficher(html){
  sortie.innerHTML += html;
}
//ut
afficher(`<p class="resultat">Votre IMC est de <stong>24.5</strong></p>`);