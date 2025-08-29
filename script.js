let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-b");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX,plyerO
const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetGame =()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide")

}
boxes.forEach((box) => {
  box.addEventListener("click", () => {

    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    chechkwinner();
  });
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.classList.remove("win");
    }
}
const showWinner = (winner) => {
  msg.innerText = `congratulations 🎉 ,  winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};
const Tie=()=>{
    msg.innerText='Oops match is tie'
    msgContainer.classList.remove("hide");
  disableBoxes();
}
const chechkwinner = () => {
    let winnerFound=false;
  for (let pattern of winpatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;
    
    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
       winnerFound=true;
        showWinner(pos1);
        return;
      }
       
    }
    let allFilled = [...boxes].every(box => box.innerText !== "");
  if (!winnerFound && allFilled) {
    Tie();
   msgContainer.classList.remove("hide");
  }
};
}

newGamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);