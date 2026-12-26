let player = "X";
let board=["","","","","","","","",""];
let statusText=document.getElementById("status");
let gameOver = false;

function play(cell,index){
    if (gameOver) return;
    if(board[index]!=="")return;
    board[index]=player;
    cell.textContent=player;
    if(player==="O"){
        cell.classList.add("o");
    }
    if (
        checkLine(0,1,2) ||
        checkLine(3,4,5) ||
        checkLine(6,7,8) ||
        checkLine(0,3,6) ||
        checkLine(1,4,7) ||
        checkLine(2,5,8) ||
        checkLine(0,4,8) ||
        checkLine(2,4,6) 
    ) {
        statusText.textContent = player + "wins!";
        gameOver = true;
        return;
    }
    if (!board.includes("")){
        statusText.textContent="Draw!";
        gameOver = true;
        return;
    }

    if(player==="X"){
        player="O";
    }else{
        player="X";
    }
    statusText.textContent="Turn:"+player;
}

function checkLine(a,b,c){
    if(board[a]===player &&
        board[b]===player &&
        board[c]===player) {
            document.getElementById("c"+ a).classList.add("win");
            document.getElementById("c"+ b).classList.add("win");
            document.getElementById("c"+ c).classList.add("win");
            return true;
        }
        return false;
}

function restartGame(){
    window.location.reload();
}