import { Zoo } from "./src/Zoo.js";
import { Dog ,Cat} from "./src/Dog.js";
import { Animal } from "./src/Animal.js";

const zoo = new Zoo()



const roky = new Animal("roky");
const cat1 = new Cat("pizi")
const dog1 = new Dog("koko")
zoo.addAnimal(roky)
zoo.addAnimal(cat1)
// zoo.addAnimal(dog1)
// console.log(dog1.name);
console.log(zoo.addAnimal(dog1));
