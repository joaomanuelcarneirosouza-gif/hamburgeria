let sanduiche = prompt("Escolha o sanduíche: X-Burguer, X-Salada ou X-Bacon");
let valor = 0;

if (sanduiche.toLowerCase() == "x-burguer") {
    valor = 10;
} else if (sanduiche.toLowerCase() == "x-salada") {
    valor = 12;
} else if (sanduiche.toLowerCase() == "x-bacon") {
    valor = 15;
}

let pedido = sanduiche;

let acompanhamentos = confirm("Deseja escolher acompanhamentos?");

if (acompanhamentos) {
    if (confirm("Maionese - R$ 2,00")) {
        valor += 2;
        pedido += "\nMaionese";
    }

    if (confirm("Carne - R$ 2,00")) {
        valor += 2;
        pedido += "\nCarne";
    }

    if (confirm("Queijo - R$ 2,00")) {
        valor += 2;
        pedido += "\nQueijo";
    }

    if (confirm("Bacon - R$ 2,00")) {
        valor += 2;
        pedido += "\nBacon";
    }

    if (confirm("Salada - R$ 2,00")) {
        valor += 2;
        pedido += "\nSalada";
    }
}

confirm("Pedido:\n" + pedido + "\n\nTotal: R$ " + valor.toFixed(2) + "\n\nFinalizar?");