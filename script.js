const form = document.querySelector('form');
const myName = document.querySelector('#myName');
const divBox1 = document.querySelector('#divBox1');
const divBox2 = document.querySelector('#divBox2');
const divBox3 = document.querySelector('#divBox3');
const textarea = document.querySelector('textarea');
const btnFile = document.querySelector('#btnFile');
const myImg = document.querySelector('#myImg');
const fileName = document.querySelector('#fileName');
const theme = document.querySelector('#theme i');
const body = document.querySelector('body');

theme.addEventListener('click',(e)=>{
    if(e.target.classList.contains('ri-sun-fill')){
        e.target.classList.remove('ri-sun-fill');
        e.target.classList.add('ri-moon-fill');
        body.classList.add('dark');
    } 
    else{
        e.target.classList.remove('ri-moon-fill');
        e.target.classList.add('ri-sun-fill');
        body.classList.remove('dark');
    }
})


btnFile.addEventListener('click',(e)=>{
    e.preventDefault();
    myImg.click();

    myImg.addEventListener('change',()=>{
        fileName.textContent = myImg.files[0]?.name || '';
        fileName.textContent.length === 0 ? divBox3.classList.remove('imgError') : divBox3.classList.add('imgError');
    })

})


form.addEventListener('submit',elem =>{
    elem.preventDefault();
    console.log(textarea.value);
    (myName.value.length < 3) ? divBox1.classList.remove("nameError") : divBox1.classList.add('nameError');
    (textarea.value.length === 0) ? divBox2.classList.remove('textError') : divBox2.classList.add('textError')
    
    fileName.textContent.length === 0 ? divBox3.classList.remove('imgError') : divBox3.classList.add('imgError');
})