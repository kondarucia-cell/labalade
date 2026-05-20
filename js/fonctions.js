
/* =========================
   EP1 - Email validation
========================= */
function verifierEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/* =========================
   EP2 - Password validation
========================= */
function verifierMotDePasse(password) {
    const minLength = password.length >= 8;
    const majuscule = /[A-Z]/.test(password);
    const chiffre = /[0-9]/.test(password);

    return minLength && majuscule && chiffre;
}

/* =========================
   EP3 - Enfants
========================= */
function genererMessageEnfants(nom, enfants) {
    if (enfants === 0) return `${nom}, vous n’avez pas d’enfant.`;
    if (enfants === 1) return `${nom}, vous avez 1 enfant.`;
    return `${nom}, vous avez ${enfants} enfants.`;
}

/* =========================
   EP4 - Date validation
========================= */
function verifierFormatDate(date) {
    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    return regex.test(date);
}

/* =========================
   EP5 - Fiche utilisateur
========================= */
function creerFicheUtilisateur(nom, prenom, sexe) {
    return {
        nom,
        prenom,
        sexe,
        titre: sexe.toLowerCase() === "m" ? "M" : "Mme"
    };
}

/* =========================
   EP6 - Jour semaine
========================= */
function obtenirJour(numeroJour) {
    const jours = [
        "Lundi",
        "Mardi",
        "Mercredi",
        "Jeudi",
        "Vendredi",
        "Samedi",
        "Dimanche"
    ];

    if (numeroJour < 1 || numeroJour > 7 || isNaN(numeroJour)) {
        return "Numéro invalide (1 à 7)";
    }

    return jours[numeroJour - 1];
}

/* =========================
   EP7 - Moyenne
========================= */
function calculerMoyenne(notes) {
    let somme = 0;

    for (let note of notes) {
        somme += note;
    }

    return somme / notes.length;
}

/* =========================
   EP8 - Meilleur élève
========================= */
function meilleurEleve(eleves) {
    let meilleur = eleves[0];

    for (let eleve of eleves) {
        if (eleve.moyenne > meilleur.moyenne) {
            meilleur = eleve;
        }
    }

    return meilleur;
}

/* =========================
   EP9 - Table multiplication
========================= */
function tableMultiplication(nombre) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${nombre} x ${i} = ${nombre * i}`);
    }
}

/* =========================
   EP10 - Pair ou impair
========================= */
function estPair(nombre) {
    return nombre % 2 === 0;
}