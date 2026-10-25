// 1) შექმენი checkNumber(number) ფუნქცია, რომელიც აბრუნებს Promise-ს.
// თუ რიცხვი დადებითია → resolve("Positive")
// თუ უარყოფითია → reject("Negative")
// თუ 0 არის → resolve("Zero")
// გამოიძახე ფუნქცია და დაამატე .then() და .catch()


function checkNumber(number) {
    return new Promise((resolve,reject) => {
        if(number > 0) {
            return resolve("Positive")
        }else if(number < 0) {
            return reject("Negative")
        }else {
            return resolve("Zero")
        }

        })
}
checkNumber(5).then(() => {
    console.log("Your number is 0 or positive")
}).catch(() => {
    console.log("your number is negative")
}).finally(() => {
    console.log("promise is finished")
})

// prompt ით შემოაყვანინეთ მომხმარებელს რიცხვი, თუ რიცხვი არის 1234, მაშინ promise დაარეზოლვეთ(დაუწერეთ
//  რაიმე შესაბამისის ტექსტი), სხვა შემთხვევაში დაარეჯექთეთ(დაუწერეთ რაიმე შესაბამისის ტექსტი).
//   შედეგი კონსოლში გამოიტანეთ .then(), .catch() ის გამოყენებით

let num = Number(prompt("enter any number: "))

const numpromise = new Promise((resolve,reject) => {
    if(num === 1234) {
        return resolve("you got the number")
    }else {
        return reject("you failed")
    }
})

numpromise.then(() => {
    console.log("you got the number")
}).catch(() => {
    console.log("you failed")
}).finally(() => {
    console.log("promise is finished")
})