var x = 5;


if(x>2){
    console.log("x value is greater then two")
}else{
    console.log("x value is less then two")
}


var input = document.getElementById('input_id');
var button = document.getElementById('btn_id');
var text = document.getElementById('text_id');


// button.onclick = function(){
//     text.innerHTML = input.value;
// }

var input1 = document.querySelector('#input_id2');
var input2 = document.querySelector('#input_id3');
var btn = document.querySelector('#btn_id2');
var ans = document.querySelector('#answer')


btn.addEventListener('click',function(){
    ans.innerHTML = parseInt(input1.value)+parseInt(input2.value)
});

button.onclick = function(){
    if(input.value>10){
        text.innerHTML = "Input value is greter than 10";
    }
    else if(input.value<10){
        text.innerHTML = "Input value is less than 10";
    }else{
        text.innerHTML = "Input value is equal to 10";
    }
}