import { Animal } from "./Animal.js";

export class Zoo {
  #animal;
  constructor() {
    this.#animal = [];
  }
  addAnimal(animal) {
    if (!(animal instanceof Animal)) {
      throw new Error("is not instance Animal");
    } else {
      this.#animal.push(animal);
      return this.#animal;
    }
  }
  makeAllSpeak() {
    const arrySpeak = []
    this.#animal.forEach((animal) => {
      arrySpeak.push(animal.speak());
    });
    return arrySpeak;
  }
};

