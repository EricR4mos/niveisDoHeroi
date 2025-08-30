

let nomeHeroi = prompt("Digite o nome do heroi: ");
while (nomeHeroi === "" || nomeHeroi === null) {
    nomeHeroi = prompt("Nome do heroi nao pode ser vazio. Digite novamente: ");
}


let xpHero = prompt("Digite a quantidade de XP do heroi: ");
while (xpHero === "" || xpHero === null || isNaN(xpHero) || xpHero < 0) {
    xpHero = prompt("Quantidade de XP invalida. Digite novamente: ");
}


if (xpHero < 1000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Ferro.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Ferro.`);
} else if (xpHero >= 1001 && xpHero <= 2000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Bronze.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Bronze.`);
} else if (xpHero >= 2001 && xpHero <= 5000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Prata.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Prata.`);
} else if (xpHero >= 5001 && xpHero <= 7000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Ouro.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Ouro.`);
} else if (xpHero >= 7001 && xpHero <= 8000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Platina.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Platina.`);
} else if (xpHero >= 8001 && xpHero <= 9000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Ascendente.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Ascendente.`);
} else if (xpHero >= 9001 && xpHero <= 10000) {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Imortal.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Imortal.`);
} else {
    console.log(`O heroi de nome ${nomeHeroi} esta no nivel Radiante.`);
    alert(`O heroi de nome ${nomeHeroi} esta no nivel Radiante.`);
}