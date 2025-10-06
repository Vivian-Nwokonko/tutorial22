const person = {
    firstName: 'Steve',
    lastName: 'Smith',
    age: 30,
    email: 'ateve@gmail.com',
    hobbies: ['music', 'sports'],
    address: {
        city: 'Miamai',
        state: 'Fl'
    },
    getBirthYear: function(){
        return 2024 - this.age;
    }
}

let val;


val = person;
// Get specific value
val = person.firstName;
val = person['lastName'];
val = person.age;
val = person.hobbies;
val = person.hobbies[1];
val = person.address['city'];
val = person.getBirthYear();

console.log(val);

//arrays of objects

const people = [
    {name: 'John', age: 30},
    {name: 'Mike', age: 20},
    {name: 'Tracy', age: 22},
];

for(let i = 0; i < people.length; i++){
    console.log(people[i].name);
}