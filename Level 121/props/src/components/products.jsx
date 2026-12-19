const ProductCard = ({name,price,children}) => {
    return (
        <div>
            <p>name: {name}</p>
            <p>price: {price}</p>
            <p>{children}</p>

        </div>
    )
}

export default ProductCard;