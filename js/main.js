function validaFormulario(){
      
    if(document.frmnumero.txturma1.value==""){
        alert("Preencha da quantidade de alunos da 1ª turma");
        document.frmnumero.txturma1.focus();
        return false;
    } else if (document.frmnumero.txturma2.value==""){
        alert("Preencha da quantidade de alunos da 2ª turma");
        document.frmnumero.txturma2.focus();
        return false;
    } else if (document.frmnumero.txturma3.value==""){
        alert("Preencha da quantidade de alunos da 3ª turma");
        document.frmnumero.txturma3.focus();
        return false;
    } else {
           let nu=parseInt(document.getElementById('num').value);
           for(let i= 0;i<11;i++){
            console.log(nu+ " x "+ i + " = " + nu * i);
           }
         return false;
        }
}

//parseFloat