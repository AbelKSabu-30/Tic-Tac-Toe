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
        CheckWin();
    })

})
const restart=document.querySelector("#restart");
restart.addEventListener("click",()=>{
    buttons.forEach(button=>{
        button.textContent="";
        document.getElementById("message").textContent="";
    })
})
function CheckWin(){
    const row1=document.querySelectorAll(".cell[data-row='0']");
    let text=Array.from(row1).map(button=>button.textContent);
    const Xwin=text.every(txt=>txt==="X")
    const Owin=text.every(txt=>txt==="O")
    if(Xwin || Owin){
        document.getElementById("message").textContent=text[0]+" wins"
    }
}
