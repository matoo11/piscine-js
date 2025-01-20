
export let clone1 = structuredClone(person);
export let clone2 = structuredClone(person);
let samePerson = structuredClone(person);
person.age += 1;
person.country = 'FR'
samePerson=person
console.log(samePerson)