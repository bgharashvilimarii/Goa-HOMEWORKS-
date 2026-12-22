const Counter = ({number,setNumber}) => {
    return (
          <>
          <p>{number}</p>
          <button onClick={() => {
            return setNumber(number++)
          }}>+</button>
          <button onClick={() => {
            return setNumber(number--)
          }}>-</button>
          <button onClick={() => {setNumber(number = 0)}}>reset</button>
          </>
    )


}

export default Counter;