// de onde virá o evento, seguido de ponto, o nome do método addEventListener, abrir parenteses, incluir o nome do evento entre aspas, vírgula para separar, indicação do que deve ser feito.


document.getElementById("botao-enviar").addEventListener("click",validaFormulario)



function validaFormulario(){

    if (document.getElementById("nome").value != "" && document.getElementById("email").value != ""){
        alert ("Prontinho! Você receberá as novidade por email!")

    }else{
        alert("Por favor, preencha os campos nome e email ")
    }
}

