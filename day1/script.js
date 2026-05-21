
let body = document.body;
let div = document.querySelector('div');
let btn = document.querySelector('button');


body.style.display = 'flex';
body.style.flexDirection = 'column';
body.style.alignItems = 'center';
body.style.justifyContent = 'center';
body.style.transition = '0.5s ease';



btn.style.padding = '10px 20px';
btn.style.fontSize = '16px';
btn.style.borderRadius = '5px'; 
btn.style.border = 'none';


let count = 0;
btn.addEventListener('click', () => {  
  if (count == 0) {
  body.style.backgroundColor = 'black';
  btn.style.color = 'white';
  btn.style.backgroundColor = 'black';
  div.style.color = 'white';

    count++;
  } else {
    body.style.backgroundColor = 'white';
    btn.style.color = 'black';
    btn.style.backgroundColor = 'white';
    div.style.color = 'black';
    count = 0;
  }
});
