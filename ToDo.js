
let taskinput = document.querySelector('#taskinput')
let addbtn = document.querySelector('#addbtn')

let API = 'https://6b26973815c95b15f60ff1c0.mockapi.io/api/v1/todo'
addbtn.addEventListener("click",function(){
    let value = taskinput.value
    console.log(value)
})

async function fetchdata(){ 
    let response =await fetch(API) 
    let data = await response.json();
    console.log(data);
    
}
fetchdata()