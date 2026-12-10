let current_player='X';
const buttons=document.querySelectorAll(".cell");
buttons.forEach(button =>{
    button.addEventListener("click",()=>{
        if(button.textContent===""){
            button.textContent=current_player;
            if(current_player==="X"){
                current_player="O";
            }else{
                current_player="X";
            }
        }
        if(CheckWin("X")){
            document.getElementById("message").textContent="X wins"
            return;
        }else if(CheckWin("O")){
            document.getElementById("message").textContent="O wins"
            return;
        }else if(CheckDraw()){
            document.getElementById("message").textContent="It's a Draw!"
        }
    })

})
const restart=document.querySelector("#restart");
restart.addEventListener("click",()=>{
    buttons.forEach(button=>{
        button.textContent="";
        document.getElementById("message").textContent="";
    })
})
const winPatterns=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
]

function CheckWin(player){
    return winPatterns.some(pattern =>{
        return pattern.every(index=>buttons[index].textContent===player)
    })
}
function CheckDraw(){
    return Array.from(buttons).every(btn=>btn.textContent!=="")
}

