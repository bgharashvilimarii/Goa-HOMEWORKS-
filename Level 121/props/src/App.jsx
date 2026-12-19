// import UserCard from "./components/user.jsx";
// import CostumButton from "./components/CostumButton.jsx";


// const App = () => {
//   const users = [
//     {name: "mari", age: 16, city: "tbilisi"},
//     {name: "lika", age: 21, city: "tbilisi"},
//     {name: "luka", age: 16, city: "tbilisi"}
//   ];
//   return (
//     <div>
//     {users.map(cur => {
//       return (
//       <UserCard user={cur}>
//         <CostumButton>დადასტურება</CostumButton>
//         <CostumButton>გაუქმება</CostumButton>
//         <CostumButton>გაგრძელება</CostumButton>

//       </UserCard>
//     )

//     })}
//     </div>
//   )


// }

// export default App;
import ProductCard from "./components/products.jsx";

const App = () => {

  return (
    <div> 
      <ProductCard name="computer" price={2600}>So Cool</ProductCard>
      <ProductCard name="mouse" price={80}>amazing modern mouse</ProductCard>
      <ProductCard name="speaker" price={60}>good speaker</ProductCard>
    </div>
  )


}

export default App;