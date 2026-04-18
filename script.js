

let ecran = document.querySelector(".ecran"); /*sélectionne l'écran de la calculatrice */
let boutons = document.querySelectorAll("button"); /*sélectionne tout les boutons sous forme de liste*/ 
let expression = "";
boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => { /*l'action se declenche lorsque le bouton est cliqué*/
        let valeur = bouton.textContent; /*récupère le texte du bouton cliqué et le stocke dans let valeur*/
        if (valeur === "AC") { /*si le bouton cliqué est AC alors on réinitialise l'expression et l'écran*/
            expression = "";
            ecran.value = "";
        }
       
        else if (valeur === "=") { /*si le bouton cliqué est = alors on évalue l'expression mathématique et affiche le résultat dans l'écran*/
            try {
                expression = expression.replace("x", "*"); /*remplace le x par * pour que eval puisse faire le calcul */
                ecran.value = eval(expression); /*eval évalue l'expression mathématique et affiche le résultat dans l'écran et c'est lui qui fait le calcul */
                expression = ecran.value; /*pour pouvoir continuer à faire des calculs à partir du résultat affiché dans l'écran */
            }
            catch {
            ecran.value = "Erreur"; /*si l'expression est invalide, affiche "Erreur" dans l'écran et réinitialise l'expression*/
            expression = "";
        }
    }
    else if ( valeur === "%"){
        expression = (parseFloat(expression) / 100).toString();/*transformé en string pour pouvoir l'afficher dans l'écran et parseFloat transforme en nombre ,toString retransforme en texte /100 calcule le pourcentage */
        ecran.value = expression;
    }
         else {
            expression = expression + valeur; /*ajoute la valeur du bouton cliqué à l'expression mathématique en cours de construction*/
            ecran.value = expression;
        }
        
    
    });
});
