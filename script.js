document.querySelector("h1").textContent = "Carro do Toretto";

//document: Representa a página como um todo.
//querySelector: Busca o elemento (h1)
//.textContent: altera o conteúdo do texto

document.querySelector("h1").style.fontSize = "4rem";

document.querySelector("h1").style.textAlign = "center";

//--Tamanho da imagem

document.querySelector("img").style.width = "30%";

//getElementById

document.getElementById("mensagem").style.color = "blue";

document.getElementById("mensagem").style.fontSize = "1rem";

//getElementByClassName
//Ele é usado para pegar vários elementos do HTML de uma vez só. Todos que tenham a mesma classe. Você usa quando quiser fazer algo em todos esses elementos ao mesmo tempo.” Pega vários elementos com a mesma classe.

let alertas = document.getElementsByClassName("alerta");

alertas[0].style.color = "red";
alertas[1].style.color = "green";
alertas[1].style.fontWeight = "bold";

//Exemplo 2 - Alterando título de uma class. Lembrando, que precisamos alterar por índice. 

document.getElementsByClassName("alerta")[0].textContent = "Esgotado";

document.getElementsByClassName("alerta")[1].textContent = "Preciso comprar um carro novo.";


//----- Revisando a aula ---- 

document.getElementById("comprar").style.height = "5vh";

document.getElementById("comprar").style.backgroundColor = "green";

document.getElementById("comprar").style.color = "white";

document.querySelector("h3").style.fontSize = "2rem";
