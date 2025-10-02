import { useSelector } from "react-redux";
import { getList } from "./selectors";

export const useProductList = () => {
    const products = useSelector(getList);
    return products;
};
