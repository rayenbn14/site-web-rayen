/* Quizz : bases de données et Business Intelligence */

// Les bonnes réponses, dans l'ordre des questions
var reponses = ["b", "a", "c", "b", "a", "b", "c", "b", "a", "c", "a", "c"];
var lettres = ["a", "b", "c"];

// Retourne la lettre cochée à la question n, ou "" si rien n'est coché
function reponseCochee(n) {
    for (var j = 0; j < lettres.length; j++) {
        if (document.getElementById("q" + n + lettres[j]).checked) {
            return lettres[j];
        }
    }
    return "";
}

// Appelée quand on clique sur "Valider mes réponses"
function corriger() {
    var score = 0;
    var vides = 0;

    // 1) on compte les questions sans réponse
    for (var i = 1; i <= reponses.length; i++) {
        if (reponseCochee(i) === "") {
            vides++;
        }
    }
    if (vides > 0) {
        if (confirm("Il reste " + vides + " question(s) sans réponse. Corriger quand même ?") === false) {
            return;
        }
    }

    // 2) on corrige : fond vert si c'est juste, rouge sinon
    for (var n = 1; n <= reponses.length; n++) {
        var bloc = document.getElementById("bloc" + n);
        if (reponseCochee(n) === reponses[n - 1]) {
            score++;
            bloc.style.backgroundColor = "#e3f2e5";
        } else {
            bloc.style.backgroundColor = "#fbe5e2";
        }
    }

    // 3) on affiche le score et un petit commentaire
    document.getElementById("resultat").value = score + " / " + reponses.length;

    var message;
    if (score >= 10) {
        message = "Excellent !";
    } else if (score >= 6) {
        message = "Pas mal, encore un petit effort.";
    } else {
        message = "À revoir, regardez la correction.";
    }
    document.getElementById("appreciation").value = message;

    // 4) on montre la liste des bonnes réponses
    document.getElementById("correction").style.display = "block";
}

// Le bouton reset décoche déjà les réponses, ici on enlève les couleurs
function effacer() {
    for (var n = 1; n <= reponses.length; n++) {
        document.getElementById("bloc" + n).style.backgroundColor = "";
    }
    document.getElementById("correction").style.display = "none";
}

document.getElementById("btnValider").addEventListener("click", corriger);
document.getElementById("btnEffacer").addEventListener("click", effacer);
