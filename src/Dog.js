import { Animal } from "./Animal.js";
export class Dog extends Animal{
    speak(){
        return "Woof!"
    }
} 
export class Cat  extends Animal{
    constructor(name){
        super(name)
    }
    speak(){
        return "Meow!"
    }
} 




// const roky = new Animal("roky");
// const cat1 = new Cat("pizi")
// const dog1 = new Dog("koko")

// console.log(dog1.name);
