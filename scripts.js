
const Ope = document.getElementById('ope');

Ope.addEventListener('click', function(){
    const num1 = document.getElementById('num1');
    const num2 = document.getElementById('num2');
    const operation = document.getElementById('operation');

    const vNum1 = Number(num1.value);//Nesse caso o Number é usado pra converter o valor de num1, que entra como String, e converte pra Numero em vNum1
    const vNum2 = Number(num2.value);
    const lOperation = operation.value;
    const lRes = document.getElementById('Resultado');
    let Res = 0;

    if (lOperation == 1){
      let rSoma = vNum1 + vNum2;
      Res = rSoma;
    };if(lOperation == 2){
      let rSubt = vNum1 - vNum2;
      Res = rSubt;
    };if(lOperation == 3){
       let rMulti = vNum1 * vNum2;
       Res = rMulti;
    };if(lOperation == 4){
       let rDiv = vNum1 / vNum2;
       Res = rDiv;
    };

    lRes.textContent = Res;

});