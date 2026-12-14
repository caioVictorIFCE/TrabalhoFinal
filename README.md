Byte Burguer, um site para realizar pedidos de uma hamburgueria.

Lista de recursos implementados:
- Layout responsivo (funciona bem em celular), com @media (1 ponto).
- Alternˆancia entre tema claro e escuro, guardando a escolha em localStorage (2 pontos).
- Botão que marca o item como concluído/entregue (classList.toggle()) (1 ponto).
- Filtro da lista por uma categoria (Categoria Utilizada: Tamanho do Lanche) (2 pontos).

Foi utilizado IA nos seguintes trechos:

*- Parte 1:*

body.escuro {
    background: #121212;
    color: #eee;
}
body.escuro .card-pedido,
body.escuro .formulario-pedido,
body.escuro input,
body.escuro select,
body.escuro textarea {
    background: #1e1e1e;
    color: #eee;
    border-color: #444;}
(Implementação  do modo escuro )
@media (max-width: 600px) {
    body {
        padding: 10px;
    }

   .container {
        flex-direction: column;
        width: auto;
        margin: 10px 0;
    }

   .painel-novo,
    .painel-registros,
    .cardapio {
        flex: none;
        width: 100%;
    }

   textarea {
        width: 100%;
    }
}


(Implementação @media)                                                                                                                                                                                      
* A imagem utilizada foi gerada por meio de IA (Gemini)
* * Foi utilizado IA para corrigir o tamanho das sections.


*- Parte 2:*

const filtroTamanho = document.getElementById('filtro-por-tamanho');

cartao.dataset.tamanho = tamanho.value;

function filtro() {
    const selected = filtroTamanho.value;
    const cards = document.querySelectorAll('.card-pedido');
    cards.forEach(function(cartao) {
        const equal = selected === 'all' || cartao.dataset.tamanho === selected; 
        cartao.hidden = !equal;
    });   
}

(Implementação do Filtro)
*Foi utilizado Claude AI para explicação e montagem da função (código Js) do filtro por tamanho do lanche.
