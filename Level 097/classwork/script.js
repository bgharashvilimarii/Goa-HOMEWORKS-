// const student = {
//     name: "mari",
//     age: 16,
//     skills: ["HTML", "CSS", "JavaScript"],
//     city: "Tbilisi"
// }

// const {name,age} = student;
// console.log(name)
// console.log(age)

// for(const key in student) {
//     console.log(key)
//     console.log(student[key])
// }


// for(const i of student.skills) {
//     console.log(i)
// }


// function showSkills(first, ...otherSkills) {
//     console.log(first)
//     console.log(otherSkills)
// }

// showSkills(["HTML", "CSS", "JavaScript"])

// const users = new Set();

// users.add("Mariam");
// users.add("Nika");
// users.add("Giorgi");
// users.add("Mariam");
// users.add("Ana");

// console.log(users.size)
// console.log(users.has("Nika"))
// users.delete("Giorgi")
// users.add("Saba")
// console.log(users.size)

// for(const name of users) {
//     console.log(name)
// }


// const user = new Map(); 

// user.set("name", "mariami");
// user.set("age", 20);
// user.set("city", "Tbilisi");

// console.log(user.get("name"));
// console.log(user.get("age"))

// console.log(user.has("city"))

// user.delete("city");
// console.log(user.size)







class user{
    constructor(name,age) {
        this._name = name;
        this._age = age;

    }
}

const user1 = new user("mari", 16)

console.log(user1)



class sis {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }

    sayHi() {
        console.log(`Hello Dear ${this.name}`)
    }

    agefun() {
        console.log(`next year u will be ${this.age + 1} years old.`)
    }

    us() {
        return `${this.name} is ${this.age} years old`
    }
}

const sisuser = new sis("lika",24);
console.log(sisuser);

sisuser.sayHi();

sisuser.agefun();

console.log(sisuser.us())
