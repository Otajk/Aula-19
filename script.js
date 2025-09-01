let ul = document.querySelector("#container");
let add = document.querySelector("#btn-adicionar");
let rem = document.querySelector("#btn-remover");
let produto = document.querySelector("#produto");
let preco = document.querySelector("#preco");

let p = document.createElement("p");


function regex(valor){
    let regex = /(\d)(?=(\d{3})+(?!\d))/g
    valor = valor.replace(/\D/g, "");
    if(regex.test(valor)){
        valor = valor.replace(regex, "$1.");
    }
    return "R$ " + valor;

}

function criar(){
    let li = document.createElement("li");
    li.classList = "item-criado";
    let texto = document.createTextNode(produto.value)
    let texto2 = document.createTextNode(regex(preco.value))
    li.appendChild(p.appendChild(texto));
    li.appendChild(p.appendChild(texto2));
    
    ul.appendChild(li);
}

function remover(){
    let li = document.querySelector("li");
    li.remove()
}
add.addEventListener("click", () => {
    if(produto.value === "" || preco.value === ""){
        if(produto.value === ""){
            document.getElementById("error1").style.display = "block";
        }
        if(preco.value === ""){
            document.getElementById("error2").style.display = "block";

        }
    }else{
        criar();
    }
    

})
rem.addEventListener("click", () => {
   remover()

})