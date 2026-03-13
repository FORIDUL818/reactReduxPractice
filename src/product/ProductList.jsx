import { useSelector, useDispatch } from "react-redux";
import { deleteProduct } from "../features/products/productSlice";

function ProductList(){

 const products = useSelector(state => state.products.products);

 const dispatch = useDispatch();

 return(

  <div>

   {products.map(product => (

     <div key={product.id}>

       <h3>{product.name}</h3>
       <p>{product.price}</p>

       <button
        onClick={()=>dispatch(deleteProduct(product.id))}
       >
        Delete
       </button>

     </div>

   ))}

  </div>

 )

}

export default ProductList;