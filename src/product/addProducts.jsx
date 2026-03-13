import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";

function AddProduct() {

 const dispatch = useDispatch();

 const handleAdd = () => {

   const product = {
     id: Date.now(),
     name: "Laptop",
     price: 50000
   };

   dispatch(addProduct(product));
 };

 return (
   <button onClick={handleAdd}>
     Add Product
   </button>
 );

}

export default AddProduct;