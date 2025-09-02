qtdjogos = 0;
function alterarStatus(id){
    let game = document.getElementById(`game-${id}`);
    let imagem = game.querySelector('.dashboard__item__img');
    let botao = game.querySelector('.dashboard__item__button');

    if (imagem.classList.contains('dashboard__item__img--rented')){
        let escolha = prompt('DESEJA PROSSEGUIR COM A DEVOLUÇÃO?');
        if (escolha == 'Sim' || escolha == 'SIM'){        
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
        } else {
            alert('Devolução cancelada.')
        }     
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
        qtdjogos = qtdjogos + 1
        jogosAlugados_console(qtdjogos);
    }
}

function jogosAlugados_console (n){
    let jogos = n;
    console.log(`Quantidade de jogos alugados: ${jogos}`);
}