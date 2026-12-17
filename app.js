const omega=document.getElementById("omega");
const capasitence=document.getElementById("capasitence");
const inductence=document.getElementById("inductence");
const voltage=document.getElementById("voltage");
const resistence=document.getElementById("resistence");
const reactence=document.getElementById("reactence");
const current=document.getElementById("current");
const mode=document.getElementById("mode");
const check=document.getElementById("check");
const checking=document.getElementById("checking");
const series=document.getElementById("series");
const parallal=document.getElementById("parallal");
const res=document.getElementById("res");
const reac=document.getElementById("reac");
const ans=document.getElementById("ans");
const answer=document.getElementById("answer");
const ok1=document.getElementById("ok1");
const ok2=document.getElementById("ok2");
const ok3=document.getElementById("ok3");
const ok4=document.getElementById("ok4");
const ok5=document.getElementById("ok5");
const ok6=document.getElementById("ok6");
const ok7=document.getElementById("ok7");
const ok8=document.getElementById("ok8");
const clear=document.getElementById("clear");
const calculate=document.getElementById("calculate");
const remove=document.getElementById("remove");
const reset=document.getElementById("reset");
const voltagetheta=document.getElementById("voltagetheta");

let start=0;
setTimeout(()=>{
if(start==0){
        Series();
}
else if(start==1){
        Parallal();
}
},100);
//series//
function Series(){
    answer.innerHTML="";
    ans.innerHTML="";
    let Resistence=[];
    let Reactence=[];
    let AnsResistence=0;
    let AnsReactence=0;
    let AnswerStore=[];
    let i=0;
    ok7.onclick= function(){
        if(res.value!=""){
        Resistence.push(Number(res.value));
        }
        AnsResistence=AnsResistence+Resistence[Resistence.length-1];
    }
    ok8.onclick= function(){
        if(reac.value!=""){
        Reactence.push(Number(reac.value));
        }
        AnsReactence=AnsReactence+Reactence[Reactence.length-1];
    }
    calculate.onclick= function(){
        if(AnsReactence>=0){
        answer.innerHTML=`${AnsResistence} + j ${AnsReactence}`;
        AnswerStore.push(`${AnsResistence} + j ${AnsReactence}`);
        }
        else if(AnsReactence<0){
        AnsReactence=Math.abs(AnsReactence);
        answer.innerHTML=`${AnsResistence} - j ${AnsReactence}`;
        AnswerStore.push(`${AnsResistence} - j ${AnsReactence}`);
        }
        ans.innerHTML=AnswerStore[i-1];
        i++;
        }
    remove.onclick= function(){
        AnsResistence=AnsResistence-Resistence[Resistence.length-1];
        AnsReactence=AnsReactence-Reactence[Reactence.length-1];
        Resistence.pop(Resistence.length-1);
        Reactence.pop(Reactence.length-1);
        }
    reset.onclick= function(){
        Resistence=[];
        Reactence=[];
        AnsReactence=0;
        AnsResistence=0;
        answer.innerHTML="";
        }
        clear.onclick= function(){
        AnswerStore=[];
        i=0;
        ans.innerHTML="";
        }
}
//parallal//
function Parallal(){
    answer.innerHTML="";
    ans.innerHTML="";
    let Resistence=[];
    let Reactence=[];
    let AnsResistence=0;
    let AnsReactence=0;
    let AnswerStore=[];
    let i=0;
    let theta=0;
    let real=0;
    let Theta=0;
    let Real=0;
    let multireal=0;
    let multitheta=0;
    let addreal=0;
    let addtheta=0;
    let newreal=0;
    let newtheta=0;
    ok7.onclick= function(){
        if(res.value!=""){
        Resistence.push(Number(res.value));
        }
    }
    ok8.onclick= function(){
        if(reac.value!=""){
        Reactence.push(Number(reac.value));
        }
    }
    calculate.onclick= function(){
        if(Reactence.length==2 && Resistence.length==2){
            real=Math.sqrt(Reactence[0]*Reactence[0]+Resistence[0]*Resistence[0]);
            theta=Math.atan2(Reactence[0],Resistence[0]);
            Real=Math.sqrt(Reactence[1]*Reactence[1]+Resistence[1]*Resistence[1]);
            Theta=Math.atan2(Reactence[1],Resistence[1]);
            multireal=real*Real;
            multitheta=theta+Theta;
            addreal=Resistence[0]+Resistence[1];
            addtheta=Reactence[0]+Reactence[1];
            newreal=Math.sqrt(addreal*addreal+addtheta*addtheta);
            newtheta=theta=Math.atan2(addtheta,addreal);
            const ansreal=(multireal/newreal)*(Math.cos(multitheta-newtheta));
            const anstheta=(multireal/newreal)*(Math.sin(multitheta-newtheta));
        if(anstheta>=0){
        answer.innerHTML=`${ansreal.toFixed(2)} + j ${anstheta.toFixed(2)}`;
         AnswerStore.push(`${ansreal.toFixed(2)} + j ${anstheta.toFixed(2)}`);
        }
        else if(anstheta<0){
        answer.innerHTML=`${ansreal.toFixed(2)} - j ${Math.abs(anstheta).toFixed(2)}`;
        AnswerStore.push(`${ansreal.toFixed(2)} - j ${Math.abs(anstheta).toFixed(2)}`);
        }
        ans.innerHTML=AnswerStore[i-1];
        i++;
        }
        }
        remove.onclick= function(){
        remove.textContent="Tap Reset";
        }
        reset.onclick= function(){
        remove.textContent="Remove";
        Resistence=[];
        Reactence=[];
        AnsReactence=0;
        AnsResistence=0;
        answer.innerHTML="";
        }
        clear.onclick= function(){
        AnswerStore=[];
        i=0;
        ans.innerHTML="";
        }
}
let Omega=0;
//omega input//
ok1.onclick= function(){
    Omega=Number(omega.value);
}
//capasitor convertion//
ok2.onclick= function(){
    Capasitence=(-1/(Number(capasitence.value)*Omega));
    capasitence.value=Capasitence.toFixed(2);
}
//inductor convertion//
ok3.onclick= function(){
    let Inductence=0;
    Inductence=Number(inductence.value)*Omega;
    inductence.value=Inductence.toFixed(2);
}
//voltage input//
let theta=0;
let real=0;
let Vtheta=0;
let Vreal=0;
let Ctheta=0;
let Creal=0;
let CurrentR=0;
let CurrentA=0;
ok4.onclick= function(){
    Vreal=Number(voltage.value);
    Vtheta=(Number(voltagetheta.value))*3.141592654/180;
    theta=Math.atan2(Reactence1,Resistence1);
    real=Math.sqrt(Reactence1*Reactence1+Resistence1*Resistence1);
    Creal=Vreal/real;
    Ctheta=Vtheta-theta;
    CurrentR=(Creal*Math.cos(Ctheta)).toFixed(2);
    CurrentA=(Creal*Math.sin(Ctheta)).toFixed(2);
    if(CurrentA>=0){
    current.innerHTML=`${CurrentR} + j ${CurrentA}`;
    }
    else if(CurrentA<0){
        CurrentA=Math.abs(CurrentA);
        current.innerHTML=`${CurrentR} - j ${CurrentA}`;
    }
}
//resistence input//
let Resistence1=0;
ok5.onclick= function(){
    Resistence1=Number(resistence.value);
}
//voltage input//
let Reactence1=0;
ok6.onclick= function(){
    Reactence1=Number(reactence.value);
}

setInterval(()=>{
    if(checking.checked===false){
    series.style.textDecoration="underline";
    series.style.color="rgb(255, 255, 178)";
    series.style.transform="translateY(-3px)";
    series.style.transform="scale(1.5)";
    parallal.style.textDecoration="none";
    parallal.style.color="yellow";
    parallal.style.transform="translateY(0px)";
    parallal.style.transform="scale(1)";
    parallal.style.transition=".3s";
    series.style.transition=".3s";
    start=1;
}
else if(checking.checked===true){
    parallal.style.textDecoration="underline";
    parallal.style.color="rgb(255, 255, 178)";
    parallal.style.transform="translateY(-3px)";
    parallal.style.transform="scale(1.5)";
    series.style.textDecoration="none";
    series.style.color="yellow";
    series.style.transform="translateY(0px)";
    series.style.transform="scale(1)";
    start=0;
}
},300);
//activate//

mode.onclick= function(){
    if(start==0){
        Series();
    }
    else if(start==1){
        Parallal();
    }
}
