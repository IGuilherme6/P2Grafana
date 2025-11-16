
const API_URL = '/api';


const receitaTotalEl = document.getElementById('receitaTotal');
const totalVendasEl = document.getElementById('totalVendas');
const vendasAtivasEl = document.getElementById('vendasAtivas');
const ticketMedioEl = document.getElementById('ticketMedio');
const categoriasChartEl = document.getElementById('categoriasChart');
const vendasTableBodyEl = document.getElementById('vendasTableBody');
const novaVendaForm = document.getElementById('novaVendaForm');


function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value || 0);
}


function formatNumber(value) {
    return new Intl.NumberFormat('pt-BR').format(value || 0);
}


async function fetchStats() {
    try {
        const response = await fetch(`${API_URL}/vendas/stats`);
        const result = await response.json();
        
        if (result.success) {
            const stats = result.data;
            receitaTotalEl.textContent = formatCurrency(stats.receita_total);
            totalVendasEl.textContent = formatNumber(stats.total_registros);
            vendasAtivasEl.textContent = formatNumber(stats.registros_ativos);
            ticketMedioEl.textContent = formatCurrency(stats.ticket_medio);
        }
    } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
    }
}

async function fetchVendasByCategoria() {
    try {
        const response = await fetch(`${API_URL}/vendas/categoria`);
        const result = await response.json();
        
        if (result.success && result.data.length > 0) {
            renderChart(result.data);
        }
    } catch (error) {
        console.error('Erro ao buscar vendas por categoria:', error);
    }
}

function renderChart(data) {
    const maxValue = Math.max(...data.map(item => parseFloat(item.receita_total)));
    categoriasChartEl.innerHTML = '';
    
    data.forEach(item => {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        const height = (parseFloat(item.receita_total) / maxValue) * 100;
        bar.style.height = `${height}%`;
        
        const label = document.createElement('div');
        label.className = 'chart-bar-label';
        label.textContent = item.categoria;
        bar.appendChild(label);
        
        const value = document.createElement('div');
        value.className = 'chart-bar-value';
        value.textContent = formatCurrency(item.receita_total);
        bar.appendChild(value);
        
        categoriasChartEl.appendChild(bar);
    });
}

async function fetchUltimasVendas() {
    try {
        const response = await fetch(`${API_URL}/vendas`);
        const result = await response.json();
        
        if (result.success) {
            renderVendasTable(result.data.slice(0, 10));
        }
    } catch (error) {
        console.error('Erro ao buscar vendas:', error);
        vendasTableBodyEl.innerHTML = '<tr><td colspan="5">Erro ao carregar</td></tr>';
    }
}

function renderVendasTable(vendas) {
    if (vendas.length === 0) {
        vendasTableBodyEl.innerHTML = '<tr><td colspan="5">Nenhuma venda</td></tr>';
        return;
    }
    
    vendasTableBodyEl.innerHTML = vendas.map(venda => `
        <tr>
            <td>${venda.produto}</td>
            <td>${venda.categoria}</td>
            <td>${formatCurrency(venda.valor)}</td>
            <td>${venda.quantidade}</td>
            <td><span class="status-${venda.status}">${venda.status}</span></td>
        </tr>
    `).join('');
}

novaVendaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(novaVendaForm);
    const venda = {
        produto: formData.get('produto'),
        categoria: formData.get('categoria'),
        valor: parseFloat(formData.get('valor')),
        quantidade: parseInt(formData.get('quantidade')),
        vendedor: formData.get('vendedor') || 'Sistema',
        regiao: formData.get('regiao') || 'N/A'
    };
    
    try {
        const response = await fetch(`${API_URL}/vendas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(venda)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Venda adicionada!');
            novaVendaForm.reset();
            loadAllData();
        } else {
            alert('❌ Erro: ' + result.error);
        }
    } catch (error) {
        alert('❌ Erro ao adicionar venda');
    }
});

function loadAllData() {
    fetchStats();
    fetchVendasByCategoria();
    fetchUltimasVendas();
}


loadAllData();


setInterval(loadAllData, 30000);
