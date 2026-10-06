// 2) კომენტარების სახით ახსენით რისთვის გამოიყენება კლასები
// class javascriptshi aris ertgvari shabloni risi daxmarebitac shegvidzlia shevkmnat bevri ertnairi struqturis mkone obiejecti

// 3) შექმენით რაიმე კლასი სადაც გექნებათ 3 key-value წყვილი. ამ კლასში ყველა key ს გაუკეთეთ თავისი getter და setter მეთოდები და გამოიძახეთ
class mari {
    constructor(name,age) {
        this.name = name,
        this.age = age
    }
    get myname() {
        return this.name
    }
    get myage() {
        return this.age
    }
    set newname(namee) {
        this.name = namee
    }
}

const marii = new mari("mari",16);
marii.newname = "opa";
console.log(marii.name)
// 4) გააკეთეთ მშობელი და შვილი კლასის მაგალითები

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    sayHi() {
        console.log(`Hi, my name is ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, age, school) {
        super(name, age);
        this.school = school;
    }

    study() {
        console.log(`${this.name} is studying`);
    }
}

const student1 = new Student("Lika", 24, "GOA");

console.log(student1.name);
console.log(student1.age);
console.log(student1.school);

student1.sayHi();
student1.study();