const form = document.querySelector('.form')

function verify(userHeight, userWeight){
    if(Number.isNaN(userHeight) && Number.isNaN(userWeight)){
        setResult("Altura e peso inválidos!", 0);
        return false;
    }
    if(Number.isNaN(userHeight)){
        setResult("Altura inválida!", 0);
        return false;
    }
    if(Number.isNaN(userWeight)){
        setResult("Peso inválido!", 0);
        return false;
    }

    return true;
}


const calcularIMC = (height, weight) =>  weight / (height ** 2);


function setResult (msg, imc){
    document.getElementById('imc').innerHTML = `<p>${imc}</p>`;
    document.getElementById('msg').innerHTML = `<p>${msg}</p>`;
}

form.addEventListener("click", (event) =>{
    event.preventDefault();

    const inputHeight = document.getElementById('altura');
    const inputWeight = document.getElementById('peso');

    const userHeight = parseFloat(inputHeight.value);
    const userWeight = parseFloat(inputWeight.value);

    if(!verify(userHeight, userWeight)) return;

    const imc = calcularIMC(userHeight, userWeight);

    let msg = "";

    if(imc < 18.5){
        msg = "Abaixo do peso";
    }
    else if(imc <= 24.9){
        msg = "Peso normal";
    }
    else if(imc <= 29.9){
        msg = "Sobrepeso";
    }
    else if(imc <= 34.9){
        msg = "Obesidade grau 1";
    }
    else if(imc <= 39.9){
        msg = "Obesidade grau 2";
    }
    else{
        msg = "Obesidade grau 3";
    }

    setResult(msg, imc);
});