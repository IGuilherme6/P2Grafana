const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'vendas_db',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'admin123',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function initDatabase() {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    console.log('Database connected at:', result.rows[0].now);
    client.release();
    return true;
  } catch (err) {
    console.error('Database connection error:', err);
    throw err;
  }
}

async function query(text, params) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Query executed', { duration, rows: res.rowCount });
    return res;
  } catch (err) {
    console.error('Query error:', err);
    throw err;
  }
}


async function getAllVendas() {
  const result = await query(`
    SELECT * FROM vendas 
    ORDER BY data_venda DESC
  `);
  return result.rows;
}


async function getVendasByCategoria() {
  const result = await query(`
    SELECT 
      categoria,
      COUNT(*) as total_vendas,
      SUM(valor * quantidade) as receita_total,
      AVG(valor) as ticket_medio
    FROM vendas
    WHERE status = 'ativo'
    GROUP BY categoria
    ORDER BY receita_total DESC
  `);
  return result.rows;
}

async function getVendasStats() {
  const result = await query(`
    SELECT 
      COUNT(*) as total_registros,
      COUNT(CASE WHEN status = 'ativo' THEN 1 END) as registros_ativos,
      SUM(valor * quantidade) as receita_total,
      AVG(valor) as ticket_medio
    FROM vendas
  `);
  return result.rows[0];
}

// Criar nova venda
async function createVenda(venda) {
  const { categoria, produto, valor, quantidade, vendedor, regiao } = venda;
  const result = await query(
    `INSERT INTO vendas (categoria, produto, valor, quantidade, vendedor, regiao) 
     VALUES ($1, $2, $3, $4, $5, $6) 
     RETURNING *`,
    [categoria, produto, valor, quantidade, vendedor, regiao]
  );
  return result.rows[0];
}

module.exports = {
  pool,
  query,
  initDatabase,
  getAllVendas,
  getVendasByCategoria,
  getVendasStats,
  createVenda
};