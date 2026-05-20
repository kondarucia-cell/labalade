
// =========================
// CHOIX DE L'ÉPISODE
// =========================
const choix = prompt(
`Choisis un épisode :
1- Email
2- Mot de passe
3- Enfants
4- Date naissance
5- Fiche utilisateur
6- Jour semaine
7- Moyenne
8- Meilleur élève
9- Table multiplication
10- Pair ou impair`
);

// =========================
// EP1
// =========================
if (choix === "1") {
    const email = prompt("Entrez votre email :");

    alert(verifierEmail(email)
        ? "Email valide"
        : "Email invalide");
}

// =========================
// EP2
// =========================
else if (choix === "2") {
    const mdp = prompt("Mot de passe :");

    alert(verifierMotDePasse(mdp)
        ? "Mot de passe valide"
        : "Mot de passe invalide");
}

// =========================
// EP3
// =========================
else if (choix === "3") {
    const nom = prompt("Nom ?");
    const enfants = parseInt(prompt("Nombre d'enfants ?"));

    alert(genererMessageEnfants(nom, enfants));
}

// =========================
// EP4
// =========================
else if (choix === "4") {
    const date = prompt("Date JJ/MM/AAAA :");

    alert(verifierFormatDate(date)
        ? "Date valide"
        : "Date invalide");
}

// =========================
// EP5
// =========================
else if (choix === "5") {
    const nom = prompt("Nom");
    const prenom = prompt("Prénom");
    const sexe = prompt("Sexe (M/F)");

    console.log(creerFicheUtilisateur(nom, prenom, sexe));
    alert("Regarde la console");
}

// =========================
// EP6
// =========================
else if (choix === "6") {
    const num = parseInt(prompt("Jour (1-7)"));
    alert(obtenirJour(num));
}

// =========================
// EP7
// =========================
else if (choix === "7") {
    let notes = prompt("Notes séparées par virgule (ex: 12,14,16)")
        .split(",")
        .map(n => parseFloat(n));

    alert("Moyenne : " + calculerMoyenne(notes));
}

// =========================
// EP8
// =========================
else if (choix === "8") {
    let eleves = [
        { nom: "A", moyenne: 12 },
        { nom: "B", moyenne: 15 },
        { nom: "C", moyenne: 10 }
    ];

    alert("Meilleur élève : " + meilleurEleve(eleves).nom);
}

// =========================
// EP9
// =========================
else if (choix === "9") {
    const n = parseInt(prompt("Nombre ?"));
    tableMultiplication(n);
    alert("Regarde la console");
}

// =========================
// EP10
// =========================
else if (choix === "10") {
    const n = parseInt(prompt("Nombre ?"));

    alert(estPair(n) ? "Pair" : "Impair");
}