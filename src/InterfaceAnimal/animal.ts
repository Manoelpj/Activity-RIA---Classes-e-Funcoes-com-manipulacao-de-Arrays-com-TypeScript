// Interface Animal com método comum
export interface Animal {
  nome: string;
  idade: number;

  falar(): string;
}

// Classe Cachorro
export class Cachorro implements Animal {
  nome: string;
  idade: number;
  raca: string;

  constructor(nome: string, idade: number, raca: string) {
    this.nome = nome;
    this.idade = idade;
    this.raca = raca;
  }   

  falar(): string {
    return `Au Au`;
  }
}

// Classe Gato
export class Gato implements Animal { 
  nome: string;
  idade: number;
  cor: string;

  constructor(nome: string, idade: number, cor: string) {
    this.nome = nome;
    this.idade = idade;
    this.cor = cor;
  }   
  
  falar(): string {
    return `Miau Miau`;
  }
}
