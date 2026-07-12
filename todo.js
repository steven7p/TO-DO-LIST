let tache = document.getElementById("tache");
console.log(tache.value);
let total = document.getElementById("total");
let numbertotal = Number(total.textContent);

let score = document.getElementById("score");
let numberscore = Number(score.textContent);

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
    tache.value = "";
    numbertotal++;
    total.textContent = numbertotal;
});

const supprimer = document.getElementById("supprimer");
supprimer.addEventListener("click", ()=>{
    if (affichage.lastElementChild){
        const checkbox = affichage.lastElementChild.querySelector("form-input");

        if (checkbox && checkbox.checked){
            numberscore--;
            score.textContent = numberscore;
        }

        affichage.lastElementChild.remove();
        numbertotal--;
        total.textContent = numbertotal; 
    }
})

const filtre = document.querySelector(".filtre");
filtre.addEventListener("click", () => {
    let inputs = document.querySelectorAll(".form-input");
    inputs.forEach(input => {
        let bloc = input.closest("div");
        bloc.style.display = input.checked ? "none" : "block";
    });
});


affichage.addEventListener("change", (e)=>{
    if(e.target.classList.contains("form-input")){
        if(e.target.checked){
            numberscore++;
        }else{
            numberscore--;
        }
        score.textContent = numberscore;
    }
});


