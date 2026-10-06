// 1) გააკეთეთ setInterval ით ისე რომ კონსოლში ყოველ ერთ წამში იბეჭდებოს: 'hello world'
const int = setInterval(() => {
    console.log("hello world")
},1000)

// 2) შექმენით number ცვლადი და გაუტოლეთ ნულს. setInterval ის გამოყენებით ყოველ 1 წამში გაზარდეთ ერთით ამ ცვლადში შენახული რიცხვი და ასევე გამოიტანეთ კონსოლში მისი მნიშვნელობა. როცა number ცვლადი გაუტოლდება ხუთს, setInterval გათიშეთ ეს ინტერვალი

let number = 0
const num = setInterval(() => {
    number++
    if(number === 5) {
        console.log(number)
    }
},1000)

setTimeout(() => {
    clearInterval(num)
},12000)


// 3) შექმენით setInterval და ინტერვალი გაუწერეთ 1 წამი, 10 წამში ეს ინტერვალი უნდა გათიშოთ

const time = setInterval(() => {
    console.log("time")
},1000)

setTimeout(() => {
    clearInterval(time)
},10000)

// 4) რისთვისაა საჭირო web API და საიდან აქვს კომპიუტერს მასზე წვდომა