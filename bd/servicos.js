import { produtos } from "./bd.js";

function listarProdutos(){
    return produtos
}

function listarPorCategoria(categoria){
    const produtosFiltrados = produtos.filter(produto => 
        produto.categoria === categoria
    );
    return produtosFiltrados
}

function contarDinheiroEmEstoque(){
    let total = 0
    for (let produto of produtos) {
        total += produto.preco * produto.quantidade
    }
    return total
}
//listar um produto por id
function listarPorId(id){
    const produtoEncontrado = produtos.find(produto => 
        produto.id === id
    );
    return produtoEncontrado
}   

function listarPorNome(nome){
    const produtoEncontrado = produtos.find(produto => 
        produto.nome === nome
    );
    return produtoEncontrado
}
//Buscar os itens cuja quantidade é menor que 10
function listarItensComEstoqueBaixo(){
    return produtos.filter(produto => produto.quantidade < 10)
}
//Identificar os 5 itens com maior valor em estoque
function listarCincoItensComMaiorValorEmEstoque(){
    let produtosOrdenados = produtos.sort((a, b) => b.preco * b.quantidade - a.preco * a.quantidade)
    return produtosOrdenados.slice(0, 5)
}
//Qual item que possui maior valor em estoque
function listarItemComMaiorValorEmEstoque(){
    return produtos.reduce((maior, produto) => {
        return (produto.preco * produto.quantidade) > (maior.preco * maior.quantidade) ? produto : maior;
    });
}
//Contar quanto há de dinheiro empregado em cada categoria
function contarDinheiroPorCategoria(){
    const totalPorCategoria = {};
    for (let produto of produtos) {
        if (!totalPorCategoria[produto.categoria]) {
            totalPorCategoria[produto.categoria] = 0;
        }
        totalPorCategoria[produto.categoria] += produto.preco * produto.quantidade;
    }
    return totalPorCategoria;
}
export {listarProdutos, listarPorCategoria, listarPorNome, contarDinheiroEmEstoque, listarPorId, listarItensComEstoqueBaixo, listarCincoItensComMaiorValorEmEstoque, listarItemComMaiorValorEmEstoque, contarDinheiroPorCategoria}