function darkMode(){

document.body.classList.toggle("dark");


let btn=document.getElementById("darkBtn");


if(document.body.classList.contains("dark")){

btn.innerHTML="☀️";

localStorage.setItem("theme","dark");

}

else{

btn.innerHTML="🌙";

localStorage.setItem("theme","light");

}


}



function rtlMode(){


if(document.documentElement.dir==="rtl"){

document.documentElement.dir="ltr";

document.getElementById("rtlBtn").innerHTML="LTR";

}

else{

document.documentElement.dir="rtl";

document.getElementById("rtlBtn").innerHTML="RTL";

}

}



window.onload=function(){


if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

document.getElementById("darkBtn").innerHTML="☀️";

}


}