const client = require('prom-client');

// Criar registro de métricas
const register = new client.Registry();

// Adicionar métricas padrão (CPU, memória, etc)
client.collectDefaultMetrics({ register });

// Contador de requisições HTTP
const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total de requisições HTTP',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

// Histograma de duração das requisições
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duração das requisições HTTP em segundos',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.5, 1, 2, 5],
  registers: [register]
});

// Conexões ativas
const activeConnections = new client.Gauge({
  name: 'active_connections',
  help: 'Número de conexões ativas',
  registers: [register]
});

// Total de vendas
const totalVendas = new client.Gauge({
  name: 'total_vendas',
  help: 'Total de vendas no sistema',
  registers: [register]
});

// Receita total
const receitaTotal = new client.Gauge({
  name: 'receita_total',
  help: 'Receita total das vendas',
  registers: [register]
});

// Atualizar métricas de negócio
async function updateBusinessMetrics() {
  try {
    const db = require('./database');
    const stats = await db.getVendasStats();
    
    totalVendas.set(parseInt(stats.total_registros) || 0);
    receitaTotal.set(parseFloat(stats.receita_total) || 0);
  } catch (error) {
    console.error('Error updating business metrics:', error);
  }
}


function metricsMiddleware(req, res, next) {
  if (req.path === '/metrics') {
    return next();
  }

  const start = Date.now();
  activeConnections.inc();

  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const route = req.route ? req.route.path : req.path;
    const method = req.method;
    const statusCode = res.statusCode;

    httpRequestsTotal.labels(method, route, statusCode).inc();
    httpRequestDuration.labels(method, route, statusCode).observe(duration);
    activeConnections.dec();
  });

  next();
}

function setupMetrics(app) {
  setInterval(updateBusinessMetrics, 30000);
  updateBusinessMetrics();
}

module.exports = {
  register,
  metricsMiddleware,
  setupMetrics
};