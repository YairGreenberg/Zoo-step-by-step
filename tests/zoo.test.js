import test from 'node:test';
import assert from 'node:assert/strict'

import { Animal } from '../src/Animal.js';
import { Zoo } from '../src/Zoo.js';
import { Cat, Dog } from '../src/Dog.js';

test('Test Animal.eat() increases energy and never goes above 100',()=>{
    const instcance = new Animal("Leo");
    instcance.eat(50);
    assert.equal(instcance.getEnergy(),100);
    assert.throws(()=> instcance.eat(-5));
    assert.throws(()=> instcance.eat("10"));
});


test('Test Dog.speak() returns "Woof!" and Cat.speak() returns "Meow!"',()=>{
    const increases = new Dog("roky");
    const increases2 = new Cat("pizi");

    assert.equal(increases.speak(),"Woof!");
    assert.equal(increases2.speak(),"Meow!");

});

test('Test Zoo.addAnimal() throws an Error when adding something that is not an Animal',()=>{
    const increases = new Zoo()

    assert.throws(()=> increases.addAnimal({name:"rokyik"}))
    assert.throws(()=> increases.addAnimal("not an animal"))
});

test('Test Zoo.makeAllSpeak() returns the correct array in the correct order',()=>{
    const increases = new Zoo()
    increases.addAnimal(new Dog("roky"))
    increases.addAnimal(new Cat("pizi"))    
    const  array = increases.makeAllSpeak()
    console.log(111,array);
    
    assert.deepEqual(array,[ 'Woof!', 'Meow!' ],)

})