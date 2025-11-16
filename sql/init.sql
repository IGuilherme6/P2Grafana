
CREATE TABLE IF NOT EXISTS vendas (
    id SERIAL PRIMARY KEY,
    categoria VARCHAR(100) NOT NULL,
    produto VARCHAR(200) NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    quantidade INTEGER NOT NULL,
    status VARCHAR(50) DEFAULT 'ativo',
    data_venda TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    vendedor VARCHAR(100),
    regiao VARCHAR(50)
);


INSERT INTO vendas (categoria, produto, valor, quantidade, vendedor, regiao, status) VALUES
('Eletrônicos', 'Notebook Dell', 3500.00, 1, 'João Silva', 'Sudeste', 'ativo'),
('Eletrônicos', 'Mouse Logitech', 150.00, 5, 'Maria Santos', 'Sul', 'ativo'),
('Livros', 'Clean Code', 89.90, 3, 'Pedro Costa', 'Nordeste', 'ativo'),
('Livros', 'Design Patterns', 95.00, 2, 'Ana Lima', 'Sudeste', 'ativo'),
('Roupas', 'Camisa Polo', 120.00, 10, 'Carlos Souza', 'Centro-Oeste', 'ativo'),
('Roupas', 'Calça Jeans', 189.90, 7, 'Juliana Alves', 'Norte', 'ativo'),
('Alimentos', 'Café Premium', 45.00, 20, 'Roberto Dias', 'Sul', 'ativo'),
('Alimentos', 'Chocolate Importado', 25.50, 15, 'Fernanda Rocha', 'Sudeste', 'ativo'),
('Móveis', 'Cadeira Gamer', 890.00, 2, 'Lucas Martins', 'Sudeste', 'ativo'),
('Móveis', 'Mesa de Escritório', 650.00, 3, 'Patricia Nunes', 'Sul', 'ativo'),
('Esportes', 'Bola de Futebol', 120.00, 8, 'Marcelo Ribeiro', 'Nordeste', 'ativo'),
('Esportes', 'Tênis Running', 350.00, 4, 'Carla Mendes', 'Sudeste', 'ativo'),
('Eletrônicos', 'Fone Bluetooth', 280.00, 6, 'João Silva', 'Sul', 'ativo'),
('Eletrônicos', 'Teclado Mecânico', 450.00, 3, 'Maria Santos', 'Sudeste', 'ativo'),
('Livros', 'JavaScript: The Good Parts', 78.00, 5, 'Pedro Costa', 'Centro-Oeste', 'ativo'),
('Roupas', 'Jaqueta de Couro', 380.00, 2, 'Ana Lima', 'Sul', 'ativo'),
('Alimentos', 'Azeite Extra Virgem', 55.00, 12, 'Carlos Souza', 'Sudeste', 'ativo'),
('Móveis', 'Estante Modular', 720.00, 1, 'Juliana Alves', 'Nordeste', 'ativo'),
('Esportes', 'Bicicleta Mountain Bike', 1200.00, 1, 'Roberto Dias', 'Sul', 'ativo'),
('Eletrônicos', 'Webcam HD', 220.00, 4, 'Fernanda Rocha', 'Sudeste', 'ativo'),
('Livros', 'Python Crash Course', 92.00, 3, 'Lucas Martins', 'Norte', 'ativo'),
('Roupas', 'Tênis Casual', 210.00, 6, 'Patricia Nunes', 'Sudeste', 'ativo'),
('Alimentos', 'Vinho Tinto', 85.00, 10, 'Marcelo Ribeiro', 'Sul', 'ativo'),
('Móveis', 'Poltrona Reclinável', 950.00, 2, 'Carla Mendes', 'Sudeste', 'ativo'),
('Esportes', 'Kit Musculação', 580.00, 3, 'João Silva', 'Centro-Oeste', 'ativo');