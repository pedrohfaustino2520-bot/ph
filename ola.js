/*
const nome= "pedro";
console.log ("Olá,", nome);
console.log("ola. mundo");

console.log ("A terceira letra do meu nome é", nome[2]);
const introd = "meu nome é "+nome;
const idade =18;
console.log(introd);

console.log(`meu nome é ${nome} e minha idade é ${idade}`)
*/
function imprimireceita(){ 
    const receita = `1. colocar a farinha no recipiente 
                    2. colocar os ovos
                    3. colocar o fermento
                    4. misturar todos os ingedientes
                    5. levar ao forno`;
    return receita;

}


const rece = imprimireceita()

function adaptaringredientes(porcoes){
    const qtdovo=3
    const porcoesOrig= 1;
const qtdfermento=1

console.log(`receita bolo para ${porcoes} pessoas`);
console.log( `${qtdovo*porcoes} ovos!` ); 
    return `receita bolo para ${porcoes} pessoas\n` +  `${qtdovo*porcoes} ovos!`;
}

const ingred = adaptaringredientes(20);
let resul = rece+ingred;
resul = resul.toUpperCase();
resul =  resul.replaceAll("a","u");
console.log(resul.replaceAll("a","u"));
console.log(rece.toUpperCase());
console.log(rece.toLowerCase());
/*
adaptaringredientes(10)
adaptaringredientes(15)
adaptaringredientes(10000000)




const receita = `1. colocar a farinha no recipiente 
                    2. colocar os ovos
                    3. colocar o fermento
                    4. misturar todos os ingedientes
                    5. levar ao forno`;

const ingedientes= ovos
                   farinha
                   fermento

                   const result receitado {
                    +
                   } while (for (let index = 0; index < array.length; index++) {
                    const element = array[index];
                    condition
                   });ingedientes;

console.log(result.replaceAll("a","u").replaceAll("e","u"));




