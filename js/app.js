let current = 0;

let answers = [];



const home =
document.getElementById("home");

const quiz =
document.getElementById("quiz");

const result =
document.getElementById("result");



const startBtn =
document.getElementById("startBtn");
console.log("app.js読み込みOK");

console.log(startBtn);


const yesBtn =
document.getElementById("yesBtn");


const noBtn =
document.getElementById("noBtn");


const retryBtn =
document.getElementById("retryBtn");


const shareBtn =
document.getElementById("shareBtn");


const saveBtn =
document.getElementById("saveBtn");





// ページ切替

function showPage(page){

document.querySelectorAll(".page")
.forEach(p=>{

p.classList.remove("active");

});


page.classList.add("active");

}





// 開始

if(startBtn){

startBtn.onclick=()=>{

current=0;

answers=[];

showPage(quiz);

showQuestion();

};

}






// 質問表示

function showQuestion(){


const q =
questions[current];


document.getElementById(
"questionNumber"
).textContent =

`Q${current+1}`;



document.getElementById(
"question"
).textContent =

q.text;



document.getElementById(
"count"
).textContent =

`${current+1} / ${questions.length}`;



document.getElementById(
"barInner"
).style.width =

`${((current+1)/questions.length)*100}%`;


}





// YES

yesBtn.onclick=()=>{

answer("yes");

};




// NO

noBtn.onclick=()=>{

answer("no");

};





function answer(value){


answers.push({

question:
questions[current],

answer:value

});



current++;



if(current < questions.length){

showQuestion();

}

else{


showResult();


}


}






// 結果計算

function calculateType(){


let score={

A:0,
S:0,
L:0,
I:0,
G:0,
C:0,
B:0,
V:0

};



answers.forEach(a=>{


if(a.answer==="yes"){

score[
a.question.type
]++;

}


});



let type1 =
score.A >= score.S
?
"A"
:
"S";


let type2 =
score.L >= score.I
?
"L"
:
"I";


let type3 =
score.G >= score.C
?
"G"
:
"C";


let type4 =
score.B >= score.V
?
"B"
:
"V";



return type1+type2+type3+type4;


}







// 結果表示

function showResult(){


const code =
calculateType();



const data =
types[code];



showPage(result);



document.getElementById(
"resultCode"
).textContent =
code;



document.getElementById(
"resultName"
).textContent =
data.name;



document.getElementById(
"resultDescription"
).textContent =
data.description;



document.getElementById(
"typeImage"
).src =
data.image;



const ul =
document.getElementById(
"strength"
);


ul.innerHTML="";



data.strength.forEach(s=>{


const li =
document.createElement("li");


li.textContent=s;


ul.appendChild(li);


});



document.getElementById(
"recommend"
).textContent =
data.recommend;




// グラフ

data.power.forEach((p,i)=>{


document.getElementById(
`power${i+1}`
).style.width =
p+"%";


});



}






// もう一度

retryBtn.onclick=()=>{

showPage(home);

};







// 共有

if(saveBtn){

saveBtn.onclick=()=>{

html2canvas(
document.querySelector(".result")
)
.then(canvas=>{

const a=document.createElement("a");

a.href=canvas.toDataURL();

a.download="NAZO-TYPE-result.png";

a.click();

});

};

}




// 画像保存

if(saveBtn){

saveBtn.onclick=()=>{


html2canvas(
document.querySelector(".result")
)

.then(canvas=>{


const a =
document.createElement("a");


a.href =
canvas.toDataURL();


a.download =
"NAZO-TYPE-result.png";


a.click();


});


};

}
