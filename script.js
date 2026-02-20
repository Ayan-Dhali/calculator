let num=document.querySelectorAll(".num-btns");
let show=document.querySelector(".show")
let evl=document.querySelector(".equals");
num.forEach(button=>{
    button.addEventListener("click",()=>{
        show.value+=button.innerText;
    });
});
 
let opt=document.querySelectorAll(".opt-btns");
opt.forEach(button=>{
    evl.addEventListener("click",()=>{
        show.value=eval(show.value)
    });
    button.addEventListener("click",()=>{
        if(button.innerText==="AC"){
            show.value="";
        }else if(button.innerText==="C"){
            show.value=show.value.slice(0,-1);
        }else{
            show.value+=button.innerText;
        }
    });
});