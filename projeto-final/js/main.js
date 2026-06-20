import { nota_fabrica } from "./classes.js";

//FUNZONE
let board = [];
function noteDown() {
  board.push(nota_fabrica.newNota(board.length, 0, 0));
  let last = board[board.length - 1].getNota();
  return `<div class="nota" id="N${last.id}">
    <div class="addP">
      <button class="botaoP" id="${last.id}"><img src="css/plus.svg" /></button>
    </div>
  </div>`;
}

function writeDown() {
  if (board.length < 15) {
    $("#board").append(noteDown());
  } else {
    console.log("error: limite de notas atingido");
  }
}

//CÓDIGO MESTRE

$(document).ready(function () {
  $("#add").click(function () {
    writeDown();
  });
  //TODO limite de parágrafos por nota
  //TODO DOM notas com tamanho dinâmico
  //TODO remoção de notas e parágrafos
  //TODO ferramenta de seleção
  $("#board").on("click", ".botaoP", function (e) {
    const id = this.id;
    const $nota = $(this).closest(".nota");
    let i = `<input class="p" type="text" placeholder="anotação" id="P${id}"></input>`;
    $nota.append(i);
  });
});

//DEBUG
console.log('"--DEBUG--"');
let test = nota_fabrica.newNota(1, '"teste"', '"testa"', '"teto"');
console.log(test.getNota());
