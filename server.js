const express = require("express");
const path = require("path");

const { Cliente, Vendedor, Produto, Venda } = require("./models/classes");

const app = express();
const porta = 3000; //PORTA DO SERVIDOR NODE.JS

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/cadastro_cliente", (req, res) => {
    const { nome, cpf, email, telefone, endereco, data_nascimento } = req.body;

    const cliente = new Cliente(nome, cpf, email, telefone, endereco, data_nascimento);

    cliente.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar cliente:", erro);
            return res.send("Erro ao cadastrar cliente.");
        }
res.redirect("/cadastro_cliente.html?sucesso=true");
        
    });
});

app.post("/cadastro_produto", (req, res) => {
    const {nome_produto, descricao, preco, quantidade_estoque, categoria } = req.body;

    const produto = new Produto(nome_produto, descricao, preco, quantidade_estoque, categoria);

    produto.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar produto:", erro);
            return res.send("Erro ao cadastrar produto.");
        }
res.redirect("/cadastro_produto.html?sucesso=true");
        
    });
});

app.post("/cadastro_vendedor", (req, res) => {
    const { id_vendedor, nome, email, telefone, matricula, setor, comissao } = req.body;

    const vendedor = new Vendedor(id_vendedor, nome, email, telefone, matricula, setor, comissao);

    vendedor.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar vendedor:", erro);
            return res.send("Erro ao cadastrar vendedor.");
        }
res.redirect("/cadastro_vendedor.html?sucesso=true");
        
    });
});

app.post("/venda_produto", (req, res) => {
    const { id_venda, id_cliente, id_vendedor, id_produto, quantidade, data_venda, valor_total } = req.body;

    const venda = new Venda(id_venda, id_cliente, id_vendedor, id_produto, quantidade, data_venda, valor_total);

    venda.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao efetuar venda:", erro);
            return res.send("Erro ao efetuar venda.");
        }
res.redirect("/venda_produto.html?sucesso=true");
        
    });
});

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});