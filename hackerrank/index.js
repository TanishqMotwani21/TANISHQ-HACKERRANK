// 9db4b3862a14506fad90f020
const btn = document.querySelector("#btn");
const inputType = document.querySelector("#input");
const outputType = document.querySelector("#output")
const amount = document.querySelector("#amt")
const h2 = document.querySelector("#result");
btn.addEventListener("click",()=>{
    convertCurr(inputType.value,outputType.value,amount.value);
})

async function convertCurr(input,output,amount) {
    let prom1 = await fetch("https://v6.exchangerate-api.com/v6/9db4b3862a14506fad90f020/pair/"+input+"/"+output+"/"+amount);

    const value = await prom1.json();
    console.log(value);

    h2.textContent = value.conversion_result   ; 
}