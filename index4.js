let click = 0;
let xp = 0;
let money = 600;
let car = 0;

let secondClick = document.getElementById("second-click")
let gameClick = document.getElementById("game-clicks")
let gameXp = document.getElementById("game-xp")
let gameMoney = document.getElementById("game-money")
let list = document.getElementById("list")
let secondList = document.getElementById("secondlist")
let thirdList = document.getElementById("thirdlist")
let fourthList = document.getElementById("fourthlist")
let fifthList = document.getElementById("fifthlist")
let firstButton = document.getElementById("firstbutton")
function clickGenerate(){
     click=click+1;
     gameClick.innerText=click
     secondClick.innerText=click
}
function convertClicks(){
    if(click>5){
    money+=click/3;
    gameMoney.innerText=money.toFixed(1)
    click = 0;
    gameClick.innerText=click;
    secondClick.innerText=click;
    if(money>10){
    xp=xp+10;
    gameXp.innerText=xp
    

}
    }
    else{
         gameClick.innerText="you dont have enough clicks"
         setTimeout(()=>{
        gameClick.innerText=click.toFixed(1);
    },3000)
    }

}

function buyCar(){
    if(money>100){
        money=money-100;
        xp=xp+15;
        car=car+1;
        gameMoney.innerText=money.toFixed(1);
        gameXp.innerText=xp
        list.innerText="Audi RS5"
         gameMoney.innerText="-100"
         gameMoney.style.color="red"
         money = Math.max(0, money);
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
        gameMoney.style.color="black";
    },1000)
    }else{
        gameMoney.innerText="you dont have enough money"
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
        
    },3000)
    
}
if(car>1){
     setTimeout(()=>{
        firstButton.innerText="100 CM"
    },1000)
        firstButton.innerText="You already bought this car"
        money=money+100;
     gameMoney.innerText=money;
     gameMoney.style.color="black"
     
        
    }
    if(car=>1){
        xp=xp-15;
    }
}
function buyFirstCar(){
    if(money>150){
        money=money-150;
        xp=xp+20;
        gameMoney.innerText=money.toFixed(1);
        gameXp.innerText=xp
        secondList.innerText="BMW M6"
         gameMoney.innerText="-150"
         gameMoney.style.color="red"
         money = Math.max(0, money);
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
        gameMoney.style.color="black";
    },1000)
    }else{
        gameMoney.innerText="you dont have enough money"
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
    },3000)
}
if(car>1){
     setTimeout(()=>{
        firstButton.innerText="150 CM"
    },1000)
        firstButton.innerText="You already bought this car"
        money=money+150;
     gameMoney.innerText=money;
     gameMoney.style.color="black"
     
        
    }
    if(car=>1){
        xp=xp-20;
    }
}

function buySecondCar(){
 if(money>200){
        money=money-200;
        xp=xp+15;
        gameMoney.innerText=money.toFixed(1);
        gameXp.innerText=xp
        thirdList.innerText = "Mercedes CLS63"
         gameMoney.innerText="-200"
         gameMoney.style.color="red"
         money = Math.max(0, money);
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
        gameMoney.style.color="black";
    },1000)
    }else{
        gameMoney.innerText="you dont have enough money"
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
    },3000)
}
}

function buyThirdCar(){
 if(money=>50){
        money=money-50;
        xp=xp+5;
        gameMoney.innerText=money.toFixed(1);
        gameXp.innerText=xp
        fourthList.innerText="Volkswagen Golf 4"
         gameMoney.innerText="-50"
         gameMoney.style.color="red"
        money = Math.max(0, money);
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
        gameMoney.style.color="black";
    },1000)
    }else{
        gameMoney.innerText="you dont have enough money"
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
    },3000)
}
}
function buyFourthCar(){
 if(money=>300){
        money=money-300;
        xp=xp+25;
        gameMoney.innerText=money.toFixed(1);
        gameXp.innerText=xp
        fifthList.innerText="Porsche 911"
         gameMoney.innerText="-300"
         gameMoney.style.color="red"
         money = Math.max(0, money);
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
        gameMoney.style.color="black";
    },1000)
    }else{
        gameMoney.innerText="you dont have enough money"
        setTimeout(()=>{
        gameMoney.innerText=money.toFixed(1);
    },3000)
}
}
