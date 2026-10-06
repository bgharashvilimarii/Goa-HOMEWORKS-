// 1) შექმენი კლასი Dog, და მან უნდა დააბრუნოს ობიექტი ორი key-value წყვილით, პირველი იქნება ასაკის და მეორე სახელის და გამოიძახე რაიმე ცვალდში
class dog {
    constructor(name,age) {
        this._name = name,
        this._age = age
    };
    get name() {
        return this._name
    };
    get age() {
        return this._age
    };
    set newname(axalisaxeli) {
        this._name = axalisaxeli
    };
}

const newdog = new dog("puppy" , 1.2);
console.log(newdog);


// 2) dog კლასს დაამატე getter მეთოდი ორივე კუთვნილებაზე და გამოიძახე უკვე შექმნილი ცვლადის სახელით
console.log(newdog.name);
console.log(newdog.age);
// 3) იგივე dog კლასის კუთვნილებებს დაუმატე setter მეთოდებიც
newdog.newname = "lucy";
console.log(newdog.name);


// 4) შექმენი მშობელი კლასი რომლშიც გექნება ორი ნებისმიერ key-valu წყვილი და შეუქმენი ორი შვილი კლასი და ამ კლასებში დაუმატე 2-2 key-value წყვილი(სახელები და მნიშვნელობები თქვენ მოუფიქრეთ)

class parent {
    constructor(job, skill) {
        this._job = job;
        this._skill = skill;
    }

}
const parent1 = new parent("it", "HTML");

class firstChild extends parent {
    constructor(job, skill) {
        super(job, skill);
    }

}
const child1 = new firstChild("it", "HTML");
console.log(child1);


class secondChild extends parent {
    constructor(job, skill) {
        super(job, skill);
    }

}
const child2 = new secondChild("it", "CSS");
console.log(child2);