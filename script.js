const btn = document.getElementById('btn');

function calcularIMC(height, weight){
    return weight / (height ** 2);
}

btn.addEventListener("click", (submit) =>{
    submit.preventDefault();

    const userHeight = parseFloat(document.getElementById('altura').value);
    const userWeight = parseFloat(document.getElementById('peso').value);

    if(!userHeight || !userWeight){
        alert("Digite altura e peso válidos!");
        return;
    }

    const resultIMC = calcularIMC(userHeight, userWeight);

    let resultTxt = "";

    if(resultIMC < 18.5){
        resultTxt = "Abaixo do peso";
    }
    else if(resultIMC <= 24.9){
        resultTxt = "Peso normal";
    }
    else if(resultIMC <= 29.9){
        resultTxt = "Sobrepeso";
    }
    else if(resultIMC <= 34.9){
        resultTxt = "Obesidade grau 1";
    }
    else if(resultIMC <= 39.9){
        resultTxt = "Obesidade grau 2";
    }
    else{
        resultTxt = "Obesidade grau 3";
    }

    document.getElementById("resultadoIMCNumero").textContent = "IMC: " + resultIMC.toFixed(2);

    document.getElementById("resultadoIMCTexto").textContent = "Classificação: " + resultTxt;
});