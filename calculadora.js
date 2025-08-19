function calculadora(opcao, n1, n2)
{
    if (opcao === 1)
    {
        console.log("Resultado da soma: " + (n1+n2));
    }
    else if (opcao === 2)
    {
        console.log("Resultado da subtração: " + (n1-n2))
    }
    else if (opcao === 3)
    {
        console.log("Resultado da multiplicação: " + (n1*n2))
    }
    else if (opcao === 4)
    {
        if (n2 === 0){
            console.log("Não é possivel dividir por zero")
        }
        else
        {
        console.log("Resultado da divisão: " + (n1/n2))
        }
    }
}

//testes
calculadora(4,5,5);