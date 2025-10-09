import { Cachorro, Gato, Animal } from './animal.js';

test("Testa método falar() e atributos das classes Cachorro e Gato", () => {

  const cachorro: Cachorro = new Cachorro("César", 5, "Labrador");
  const gato: Gato = new Gato("Kula", 3, "Cinza");
  expect(cachorro.falar()).toBe("Au Au");
  expect(gato.falar()).toBe("Miau Miau");

  expect(cachorro.nome).toBe("César");
  expect(cachorro.idade).toBe(5);

  expect(gato.nome).toBe("Kula");
  expect(gato.idade).toBe(3);

  expect(cachorro.raca).toBe("Labrador");
  expect(gato.cor).toBe("Cinza");

});
