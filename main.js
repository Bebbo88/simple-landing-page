let stars1 = document.getElementById('stars1');
let moon2 = document.getElementById('moon2');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river5 = document.getElementById('river5');
let boat6 = document.getElementById('boat6');
let topic = document.querySelector('.topic');
let back = document.querySelector('.img')


window.onscroll=function(){
    let value = scrollY;
    stars1.style.left = value + 'px';
     moon2.style.top = value*3 + 'px';
     mountains3.style.top=value*1.2 + 'px';
     mountains4.style.top=value + 'px';
     boat6.style.left=value*3+ 'px';
     boat6.style.top=value+ 'px';
     river5.style.top=value+ 'px';
     topic.style.fontSize=value + 'px';
     if(value>115){
        topic.style.position='fixed';
        topic.style.fontSize='115px';
        back.style.background='linear-gradient(#376281 , #10001f)'
        if(value>500){
            topic.style.display='none';
        }else{
            topic.style.display='block';
        }
     }else{
        back.style.background='linear-gradient(#200016 , #10001f)'
     }
}