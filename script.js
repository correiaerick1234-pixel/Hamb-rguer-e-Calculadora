document.body.style.background = "orange";
document.body.style.textAlign = "center";

const saladaBurguer = 12;
const bancoBurguer = 15;
const francoBurguer = 19;
const calabresaBurguer = 16;
const pernilBurguer = 20;
const um = 0;
const pedido1 = Number(prompt(`
         Catapio:
        Salada Burguer | ${saladaBurguer}
        Banco Burguer | ${bancoBurguer}
        Franco Burguer | ${francoBurguer}
        Calabresa Burguer | ${calabresaBurguer}
        Pernil Burguer | ${pernilBurguer}
        Digite o preço não o Burguer apenas uma vez, ser colocou errado reiniciar o site:`
    ));

const pedido2 = Number(prompt(`
        cardápio:
        Salada Burguer | ${saladaBurguer}
        Banco Burguer | ${bancoBurguer}
        Franco Burguer | ${francoBurguer}
        Calabresa Burguer | ${calabresaBurguer}
        Pernil Burguer | ${pernilBurguer}
        Só quero um pedido | ${um}
        Digite o preço não o Burguer uma vez, ser colocou errado reiniciar o site:`));
    
let resultadoM = pedido1 + pedido2;
let resultadoMe = pedido1 - pedido2;
let resultadoV = pedido1 * pedido2;
let resultadoD = pedido1 / pedido2;

alert(`Mais ${resultadoM}
    Menos ${resultadoMe}
    Vezes ${resultadoV}
    Divisão ${resultadoD}`)