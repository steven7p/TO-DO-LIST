let tache = document.getElementById("tache");
console.log(tache.value);

let button = document.getElementById("executer")
let affichage = document.querySelector(".ajouter");
button.addEventListener("click", ()=> {
    let contenu = tache.value;
    console.log(contenu);
    const tacheA =`
        <div>
            <label for="reveil"><input class="form-input" type="checkbox" id="reveil" style="vertical-align: middle"><span>${contenu}</span></label>
        </div>
    ` ;
    affichage.insertAdjacentHTML("beforeend", tacheA);
    tache.value = " ";
});

const suprimer = document.getElementById("supprimer");
const tâcheasupprimer = document.querySelector(".ajouter");
supprimer.addEventListener("click",() =>{
    if(tâcheasupprimer.lastElementChild){
        tâcheasupprimer.lastElementChild.remove();
    }
});


const filtre = document.querySelector(".filtre");
filtre.addEventListener("click", () => {
    let inputs = document.querySelectorAll(".form-input");
    inputs.forEach(input => {
        let bloc = input.closest("div");
        if (input.checked) {
            bloc.style.display = "none";
        } else {
            bloc.style.display = "block";
        }
    });
});