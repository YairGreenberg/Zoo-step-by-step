export class Animal {
  #energy;
  constructor(name) {
    this.name = name;
    this.#energy = 100;
  }
  getEnergy() {
    return this.#energy;
  }
  eat(amount) {
    if (amount < 0 || typeof amount !== "number") {
      throw new Error(`amount is not be positive number `);
    }
    if (this.#energy + amount > 100) {
      this.#energy = 100;
    } else {
      this.#energy += amount;
    }
  }
  speak(){
    return "..."
  }
}
