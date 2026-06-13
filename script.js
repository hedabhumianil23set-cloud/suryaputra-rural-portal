let counters = document.querySelectorAll(".counter");


counters.forEach(counter=>{


let target = +counter.innerText;

let count = 0;


let update = setInterval(()=>{


count += Math.ceil(target/100);


counter.innerText=count;


if(count>=target){

counter.innerText=target+"+";

clearInterval(update);

}


},20);


});