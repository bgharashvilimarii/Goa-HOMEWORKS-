// import StudentComp from "./student/studentcomp.jsx";

// const App = () => {
//   const students = [
//     { name: "ანა", surname: "გელაშვილი", age: 18 },
//     { name: "ნიკა", surname: "მაისურაძე", age: 20 },
//     { name: "მარიამი", surname: "კაპანაძე", age: 19 },
//   ];
//   return (
//     <div>
//       {students.map((cur) => {
//         return <StudentComp student={cur}/>
//       })}
//     </div>
//   )



// }

// export default App;


import ProductsComp from "./student/products.jsx";

const App = () => {
  const products = [
  { id: 1, name: "ლეპტოპი", price: 2500, category: "ელექტრონიკა" },
  { id: 2, name: "ყურსასმენები", price: 180, category: "ელექტრონიკა" },
  { id: 3, name: "ზურგჩანთა", price: 95, category: "აქსესუარები" },
  { id: 4, name: "ყავის აპარატი", price: 420, category: "სახლი" },
  { id: 5, name: "სპორტული ფეხსაცმელი", price: 230, category: "ტანსაცმელი" },
];
  return (
    <div>
      {products.map((cur) => {
        return <ProductsComp product={cur}/>
      })}
    </div>
  )
}

export default App;