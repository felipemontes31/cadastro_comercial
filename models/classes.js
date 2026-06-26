const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "comercial"
});

class Cliente {
    constructor(nome, cpf, email, telefone, endereco, data_nascimento) {
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.endereco = endereco;
        this.data_nascimento = data_nascimento;

    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO cliente (nome, cpf, email, telefone, endereco, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [
            this.nome,
            this.cpf,
            this.email,
            this.telefone,
            this.endereco,
            this.data_nascimento

        ], callback);
    }
}

class Vendedor {
    constructor(id_vendedor, nome, email, telefone, matricula, setor, comissao) {
        this.id_vendedor = id_vendedor;
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.matricula = matricula;
        this.setor = setor;
        this.comissao = comissao;

    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO vendedor (id_vendedor, nome, email, telefone, matricula, setor, comissao)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [
            this.id_vendedor,
            this.nome,
            this.email,
            this.telefone,
            this.matricula,
            this.setor,
            this.comissao

        ], callback);
    }
}

class Produto {
    constructor(nome_produto, descricao, preco, quantidade_estoque, categoria) {
        
        this.nome_produto = nome_produto;
        this.descricao = descricao;
        this.preco = preco;
        this.quantidade_estoque = quantidade_estoque;
        this.categoria = categoria;

    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO produto (nome_produto, descricao, preco, quantidade_estoque, categoria)
            VALUES (?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [
        
        this.nome_produto,
        this.descricao,
        this.preco,
        this.quantidade_estoque,
        this.categoria
        
         ], callback);
    }
}


class Venda {
    constructor(id_venda, id_cliente, id_vendedor, id_produto, quantidade, data_venda, valor_total) {
        this.id_venda = id_venda;
        this.id_cliente = id_cliente;
        this.id_vendedor = id_vendedor;
        this.id_vendedor = id_vendedor;
        this.id_produto = id_produto;
        this.quantidade = quantidade;
        this.data_venda = data_venda;
        this.valor_total = valor_total;
        
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO venda (id_venda, id_cliente, id_vendedor, id_produto, quantidade, data_venda, valor_total)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [
        this.id_venda,
        this.id_cliente,
        this.id_vendedor,
        this.id_vendedor,
        this.id_produto,
        this.quantidade,
        this.data_venda,
        this.valor_total
        

        ], callback);
    }
}





module.exports = {
    Cliente,
    Vendedor,
    Produto,
    Venda

};