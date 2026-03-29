let board=[];
let solution=[];

let seconds=0;

let puzzles=[

{
puzzle:
"530070000600195000098000060800060003400803001700020006060000280000419005000080079",

solution:
"534678912672195348198342567859761423426853791713924856961537284287419635345286179"
},

{
puzzle:
"000260701680070090190004500820100040004602900050003028009300074040050036703018000",

solution:
"435269781682571493197834562826195347374682915951743628519326874248957136763418259"
}

];

function createBoard(){

let sudoku=document.getElementById("board");

for(let i=0;i<9;i++){

board[i]=[];

for(let j=0;j<9;j++){

let cell=document.createElement("input");

cell.maxLength="1";

sudoku.appendChild(cell);

board[i][j]=cell;

}

}

}

createBoard();

function newGame(){

let game=puzzles[Math.floor(Math.random()*puzzles.length)];

let k=0;

for(let i=0;i<9;i++){

solution[i]=[];

for(let j=0;j<9;j++){

let val=game.puzzle[k];

let sol=game.solution[k];

solution[i][j]=sol;

if(val==0){

board[i][j].value="";

board[i][j].classList.remove("fixed");

}else{

board[i][j].value=val;

board[i][j].classList.add("fixed");

}

k++;

}

}

seconds=0;

document.getElementById("status").innerText="";

}

function checkSolution(){

let correct=true;

for(let i=0;i<9;i++){

for(let j=0;j<9;j++){

if(board[i][j].value!=solution[i][j]){

board[i][j].style.background="#7f1d1d";

correct=false;

}else{

board[i][j].style.background="#020617";

}

}

}

if(correct){

document.getElementById("status").innerText="Solved 🎉";

}

}

function giveHint(){

for(let i=0;i<9;i++){

for(let j=0;j<9;j++){

if(board[i][j].value==""){

board[i][j].value=solution[i][j];

board[i][j].style.color="#22c55e";

return;

}

}

}

}

function solveSudoku(){

for(let i=0;i<9;i++){

for(let j=0;j<9;j++){

board[i][j].value=solution[i][j];

}

}

document.getElementById("status").innerText="Solved by solver";

}

setInterval(()=>{

seconds++;

document.getElementById("timer").innerText="Time: "+seconds+"s";

},1000);