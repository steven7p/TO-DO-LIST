let score = document.getElementById("score");
const input = document.querySelectorAll(".form-input");
let scorenumber = Number(score.textContent);
console.log(scorenumber);
score.textContent = scorenumber;
let total = document.getElementById("total");
let totalnumber = Number(total.textContent);

input.forEach(input => {
    input.addEventListener("change",(event) =>{
        if(event.target.checked){
        scorenumber += 1;
        }else{
            scorenumber -= 1;
        }
        console.log(scorenumber);
        score.textContent = scorenumber;
    })
});

let ajout = document.getElementById("ajout");
const dernieretache = document.getElementById("liste")
let tache = "tache de plus"
console.log(ajout)
ajout.addEventListener("click", () =>{
    const autretâche = `
        <div>
            <label for="reveil"><input class="form-input" type="checkbox" id="reveil">${tache}</label>
        </div>`;
    dernieretache.insertAdjacentHTML("beforeend", autretâche);
    totalnumber += 1;
    total.textContent = totalnumber; 
});

const suprimer = document.getElementById("supprimer");
const tâcheasupprimer = document.getElementById("liste")

supprimer.addEventListener("click",() =>{
    if(tâcheasupprimer.lastElementChild){
        tâcheasupprimer.lastElementChild.remove();
    }
    totalnumber -= 1;
    total.textContent = totalnumber; 
});

const filtre = document.getElementById("filtre");
filtre.addEventListener("click",() =>{
    input.forEach(input => {
        if(input.checked){
            input.parentElement.style.display = "block"
        }else{
            input.parentElement.style.display = "none"
        }
    })
})