
export const clone1 = structuredClone(person);
export const clone2 = structuredClone(person);
const samePerson = structuredClone(person);
person.age += 1;
person.country = 'FR'
if (person.name != 'Rick' || person.age != 77 || person.country != 'US') {
    samePerson = person;
}
console.log(samePerson)



//   const person = {
//     name: 'Rick',
//     age: 77,
//     country: 'US',
//   }
