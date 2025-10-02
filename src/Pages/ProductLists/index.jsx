import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { actions as productActions, useProductList } from "../../store/product";
import { hideLoading, showLoading } from "../../store/ui";

function ProductLists() {
    const dispatch = useDispatch();
    const products = useProductList();

    useEffect(() => {
        dispatch(showLoading());
        try {
            dispatch(productActions.getList());
        } catch (error) {
            console.log(error);
        } finally {
            dispatch(hideLoading());
        }
    }, [dispatch]);

    console.log(products);

    return (
        <div>
            <h1>Product List</h1>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>{product.title}</li>
                ))}
            </ul>
        </div>
    );
}

export default ProductLists;
