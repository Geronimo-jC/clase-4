const prompt = require('prompt-sync')();

function numeroAleatorio(min,max){
    return Math.floor(Math.random()* (max - min + 1 ) + min);
}

function principal(){
    const random = numeroAleatorio(1,10);

    while(true){
        let buscar = Number(prompt("Ingrese el numero: "));

        if(random == buscar){
            console.log("Encontraste el numerito.");
            break;
        }

        console.log("===========[ Siga participando ]===========");
    }
}

principal()