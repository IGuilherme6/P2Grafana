const express = require('express');
const router = express.Router();
const db = require('./database');

// GET /api/vendas - Listar todas as vendas
router.get('/vendas', async (req, res) => {
  try {
    const vendas = await db.getAllVendas();
    res.json({
      success: true,
      data: vendas,
      count: vendas.length
    });
  } catch (error) {
    console.error('Error fetching vendas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar vendas'
    });
  }
});

// GET /api/vendas/categoria - Vendas por categoria
router.get('/vendas/categoria', async (req, res) => {
  try {
    const vendas = await db.getVendasByCategoria();
    res.json({
      success: true,
      data: vendas
    });
  } catch (error) {
    console.error('Error fetching vendas by categoria:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar vendas por categoria'
    });
  }
});

// GET /api/vendas/stats - Estatísticas gerais
router.get('/vendas/stats', async (req, res) => {
  try {
    const stats = await db.getVendasStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar estatísticas'
    });
  }
});

router.post('/vendas', async (req, res) => {
  try {
    const { categoria, produto, valor, quantidade, vendedor, regiao } = req.body;


    if (!categoria || !produto || !valor || !quantidade) {
      return res.status(400).json({
        success: false,
        error: 'Campos obrigatórios faltando'
      });
    }

    const novaVenda = await db.createVenda({
      categoria,
      produto,
      valor: parseFloat(valor),
      quantidade: parseInt(quantidade),
      vendedor: vendedor || 'Sistema',
      regiao: regiao || 'N/A'
    });

    res.status(201).json({
      success: true,
      data: novaVenda,
      message: 'Venda criada com sucesso'
    });
  } catch (error) {
    console.error('Error creating venda:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao criar venda'
    });
  }
});

module.exports = router;