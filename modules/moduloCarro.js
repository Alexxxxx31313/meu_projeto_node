export class Carro {
    constructor(marca, modelo, ano, cor, preco) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.cor = cor;
        this.preco = preco;
    }

    obterDescricao() {
        return `${this.marca} ${this.modelo} ${this.ano} - ${this.cor} - R$ ${this.preco}`;
    }
}

export function criarFrota() {
    return [
        new Carro('Toyota', 'Corolla', 2022, 'Prata', 85000),
        new Carro('Honda', 'Civic', 2023, 'Preto', 95000),
        new Carro('Ford', 'Mustang', 2021, 'Vermelho', 120000)
    ];
}