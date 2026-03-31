import ProductCard from "../../components/ProductCard/Productcard"
// import products_data from "../../components/products_data/products_data"
import products_list from "../../data/products_data/products_data"
import './ProductPage.css'
 

export default function ProductPage(){
    return(
        <>
        
        <div className='card-section row row-cols-1 row-cols-md-4 g-4 w-100'>
            {
                products_list.map((products,index)=>(
                    <ProductCard product={products}/>
                ))
            }
            
        </div>
        </>
    )

}