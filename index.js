import express from 'express'

import { listarProdutos, listarPorCategoria } from './bd/servicos.js'


const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/produtos', (req, res) => {
   let produtos = listarProdutos()
   res.json(produtos)
})

app.get('/produtosCategoria/:categoria', (req, res) => {
   let {categoria} = req.params
   let produtosFiltrados = listarPorCategoria(categoria)
   res.json(produtosFiltrados)
})



app.get('/estoque', (req, res) => {
   let total = 0
   let produtos = listarProdutos()
   for (let produto of produtos) {
      total += produto.preco * produto.quantidade
   }
   res.json({ total })
})

app.get('/produtos/:id', (req, res) => {
   let produto = listarProdutos().find(p => p.id === id)
   if (produto) {
      res.json(produto)
   } else {
      res.status(404).json({ error: 'Produto não encontrado' })
   }
})


app.get('/produtos/nome/:nome', (req, res) => {
   let {nome} = req.params
   let produto = listarProdutos().find(p => p.nome === nome)
   if (produto) {
      res.json(produto)
   } else {
      res.status(404).json({ error: 'Produto não encontrado' })
   }
})


app.get('/produtos/estoque/baixo', (req, res) => {
   let produtos = listarProdutos()
   let produtosFiltrados = produtos.filter(p => p.quantidade < 10)
   res.json(produtosFiltrados)
})


app.get('/produtos/estoque/maior', (req, res) => {
   let produtos = listarProdutos()
   let produtosOrdenados = produtos.sort((a, b) => b.preco * b.quantidade - a.preco * a.quantidade)
   let cincoMaiores = produtosOrdenados.slice(0, 5)
    res.json(cincoMaiores)
})


app.get('/produtos/estoque/maior_valor', (req, res) => {
   let produtos = listarProdutos()
   let produtoMaiorValor = produtos.reduce((max, produto) => {
      let valorEstoque = produto.preco * produto.quantidade
      return valorEstoque > max.preco * max.quantidade ? produto : max
   })
   res.json(produtoMaiorValor)
})


app.get('/produtos/categoria/:categoria/valor', (req, res) => {
   let {categoria} = req.params
   let produtos = listarProdutos()
   let produtosDaCategoria = produtos.filter(p => p.categoria === categoria)
   let valorTotal = produtosDaCategoria.reduce((total, produto) => {
      return total + (produto.preco * produto.quantidade)
   }, 0)
   res.json({ categoria, valorTotal })
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})