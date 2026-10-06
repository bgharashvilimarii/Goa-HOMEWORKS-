// ) შექმენი ფორმა და შეინახეთ მასში 3 input თეგი. თითოეულს გაუწერე name ატრიბუტი და ფორმის საშუალებით მოიპოვე მათზე წვდომა და დაბეჭდე ისინი
const form = document.querySelector("form")
console.log(form.name)
console.log(form.surname)
console.log(form.pass)


// 2) შექმენით ფორმა სადაც იქნება 2 input: სახელი და ასაკი. ამ ფორმის submit ის დროს უნდა დაბეჭდოთ კონსოლში ესეთი ობიექტი, key-ს სახელი input ის name
//  ატრიბუტი იქნება ბოლო ის შეინახავს მის input ში შეყვანილ ინფორმაციას, გაითვალისწინეთ რომ საიტი არ უნდა დარეფრეშდეს
const form1 = document.getElementById(".form1")
form1.addEventListener("submit", function(e) {

    e.preventDefault()

    const result = {
        [form1.name1.name]: form.name1.value,
        [form1.age.name]: form.age.value

    }

    console.log(result)
})