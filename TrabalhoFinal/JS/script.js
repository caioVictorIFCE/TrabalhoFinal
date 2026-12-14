const pimenta = document.getElementById('pimenta');
const valorPimenta = document.getElementById('valor-pimenta');
const nomeCliente = document.getElementById('nome');
const telCliente = document.getElementById('telefone');
const lancheCliente = document.getElementById('lanche');
const quantLanche = document.getElementById('quantidade');
const timePedido = document.getElementById('horario');
const obsPedido = document.getElementById('observacoes');
const formPedido = document.querySelector('.formulario-pedido');
const mensErro = document.getElementById('mensagens');
const listaPedidos = document.getElementById('lista-pedidos');
const contador = document.getElementById('contador');
const totalGeral = document.getElementById('total-geral');
const filtroTamanho = document.getElementById('filtro-por-tamanho');

function obterRadioMarcado(nomeDoGrupo) {
    const opcoes = document.querySelectorAll('input[name="' + nomeDoGrupo + '"]');
    for (const opcao of opcoes) {
        if (opcao.checked) {
            return opcao;
        }
    }
    return null;
}

function obterAdicionais() {
    const marcados = document.querySelectorAll('input[name="adicional"]:checked');
    const nomes = [];
    let soma = 0;
    marcados.forEach(function (item) {
        nomes.push(item.value);
        soma = soma + Number(item.dataset.preco);
    });
    return { nomes: nomes, soma: soma };
}


function exibirErro(texto) {
    const paragrafo = document.createElement('p');
    paragrafo.textContent = texto;
    mensErro.appendChild(paragrafo);
}

function atualizarResumo() {
    const cartoes = document.querySelectorAll('.card-pedido');
    let total = 0;
    cartoes.forEach(function (cartao) {
        total = total + Number(cartao.dataset.subtotal);
    });
    if (cartoes.length === 0) {
        contador.textContent = 'Nenhum pedido registrado.';
    }
    else {
        contador.textContent = cartoes.length + ' pedido(s) feito(s).';
    }
    totalGeral.textContent = 'Valor Total dos Pedidos Feitos: R$ ' + total.toFixed(2).replace('.', ',');
}

pimenta.addEventListener('input', function () {
    valorPimenta.textContent = pimenta.value;
});

formPedido.addEventListener('submit', function (event) {
    event.preventDefault();
    mensErro.textContent = '';
    const errorSpace = formPedido.querySelectorAll('.erro');

    errorSpace.forEach(function (espaco) {
        espaco.classList.remove('erro');
    })
    const tamanho = obterRadioMarcado('tamanho');
    const entrega = obterRadioMarcado('entrega');
    const adicionais = obterAdicionais();

    console.log('Nome:', nomeCliente.value);
    console.log('Telefone:', telCliente.value);
    console.log('Lanche:', lancheCliente.value);
    console.log('Tamanho:', tamanho);
    console.log('Quantidade:', quantLanche.value);
    console.log('Adicionais:', adicionais);
    console.log('Pimenta:', pimenta.value);
    console.log('Entrega:', entrega);
    console.log('Horário:', timePedido.value);
    console.log('Observações:', obsPedido.value);
    let validForm = true;

    if (nomeCliente.value.trim() === '') {
        exibirErro('Informe o nome do cliente.');
        nomeCliente.classList.add('erro');
        validForm = false;
    }
    if (lancheCliente.value.trim() === '') {
        exibirErro('Informe o lanche do cliente.');
        lancheCliente.classList.add('erro');
        validForm = false;
    }
    if (tamanho === null) {
        exibirErro('Informe o tamanho do lanche.');
        document.querySelectorAll('input[name="tamanho"]').forEach(function (radio) {
            radio.classList.add('erro');
        });
        validForm = false;
    }
    if (entrega === null) {
        exibirErro('Informe o modo de entrega.');
        document.querySelectorAll('input[name="entrega"]').forEach(function (radio) {
            radio.classList.add('erro');
        });
        validForm = false;
    }
    if (timePedido.value === '') {
        exibirErro('Informe o horário do pedido.');
        timePedido.classList.add('erro');
        validForm = false;
    }
    if (quantLanche.value < 1 || quantLanche.value > 10) {
        exibirErro('A quantidade para ser selecionada deve ser de 1 a 10.');
        quantLanche.classList.add('erro');
        validForm = false;
    }
    if (!validForm) {
        return;
    }
    const opcaoEscolhida = lancheCliente.options[lancheCliente.selectedIndex];
    const precoLanche = Number(opcaoEscolhida.dataset.preco);
    const precoTamanho = Number(tamanho.dataset.preco);
    const qtd = Number(quantLanche.value);
    const subtotal = (precoLanche + precoTamanho + adicionais.soma) * qtd;

    listaPedidos.querySelector('.paragrafo1')?.remove();
    const cartao = document.createElement('article');
    cartao.classList.add('card-pedido');
    cartao.dataset.subtotal = subtotal;
    cartao.dataset.tamanho = tamanho.value;
    const titulo = document.createElement('h3');
    titulo.textContent = nomeCliente.value.trim() + ' - ' + opcaoEscolhida.textContent.split(' - ')[0] + ' (' + tamanho.value + ')';
    cartao.appendChild(titulo);
    const statusPedido = document.createElement('p');
    statusPedido.textContent = 'Pedido Pronto.';
    statusPedido.classList.add('status-pedido');
    cartao.appendChild(statusPedido);

    const informacoes = document.createElement('p');
    let tipoEntrega = entrega.value;
    if (tipoEntrega === 'delivery') {
        tipoEntrega = 'Delivery';
    } else {
        tipoEntrega = 'Retirada';
    }
    informacoes.textContent = 'Qtd: ' + qtd + ' | ' + tipoEntrega + ' às ' + timePedido.value;
    cartao.appendChild(informacoes);

    const informacaoPimenta = document.createElement('p');
    informacaoPimenta.textContent = 'Pimenta: ' + pimenta.value + '/5';
    cartao.appendChild(informacaoPimenta);

    if (adicionais.nomes.length > 0) {
        const ul = document.createElement('ul');

        adicionais.nomes.forEach(function (nomeAdicional) {
            const li = document.createElement('li');
            li.textContent = nomeAdicional;
            ul.appendChild(li);
        });

        cartao.appendChild(ul);
    }

    if (obsPedido.value.trim() !== '') {
        const paragrafoObservacoes = document.createElement('p');
        paragrafoObservacoes.textContent = 'Obs.: ' + obsPedido.value.trim();
        cartao.appendChild(paragrafoObservacoes);
    }

    const paragrafoSubtotal = document.createElement('p');
    paragrafoSubtotal.textContent = 'Subtotal: R$ ' + subtotal.toFixed(2).replace('.', ',');
    cartao.appendChild(paragrafoSubtotal);

    const acts = document.createElement('div');
    acts.classList.add('acts-card');
    const buttonOK = document.createElement('button');
    buttonOK.textContent = 'Assinalar como Pronto';
    buttonOK.type = 'button';

    buttonOK.addEventListener('click', function () {
        const pronto = cartao.classList.toggle('pedido-pronto');

        if (pronto) {
            statusPedido.textContent = 'Pronto.';
            buttonOK.textContent = 'Retornar para o preparo.';
        }
        else {
            statusPedido.textContent = 'Em preparo.';
            buttonOK.textContent = 'Assinalar como Pronto.';
        }
    });
    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = 'Remover';
    botaoRemover.type = 'button';
    botaoRemover.addEventListener('click', function () {
        cartao.remove();
        atualizarResumo();
    });
    acts.appendChild(buttonOK);
    acts.appendChild(botaoRemover);
    cartao.appendChild(acts);
    listaPedidos.appendChild(cartao);
    atualizarResumo();

    formPedido.reset();
    valorPimenta.textContent = pimenta.value;
    nomeCliente.focus();
});

function filtro() {
    const selected = filtroTamanho.value;
    const cards = document.querySelectorAll('.card-pedido');
    cards.forEach(function(cartao) {
        const equal = selected === 'all' || cartao.dataset.tamanho === selected; 
        cartao.hidden = !equal;
    });   
}

filtroTamanho.addEventListener('change', filtro);

atualizarResumo();
const botaoTema = document.getElementById('botao-tema');

function aplicarTema(tema) {
    document.body.classList.toggle('escuro', tema === 'escuro');
    botaoTema.textContent = tema === 'escuro' ? 'Tema claro' : 'Tema escuro';
}

botaoTema.addEventListener('click', function() {
    const novoTema = document.body.classList.contains('escuro') ? 'claro' : 'escuro';
    localStorage.setItem('tema', novoTema);
    aplicarTema(novoTema);
});

// Ao abrir a página, usa o tema salvo (ou o claro)
aplicarTema(localStorage.getItem('tema') || 'claro');
