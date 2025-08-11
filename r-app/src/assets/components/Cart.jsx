
import MenuItem from "./MenuItem";

const Cart = () =>{

    
    return <>
        <section>
        <h1>Cart</h1>
        <MenuItem item={{
            name:'Biryani',
            quantity:2
        }}/>
        <MenuItem item={{
            name:'Pizza',
            quantity:3
        }}/>
        <MenuItem item={{
            name:'Burger',
            quantity:4
        }}/>
        </section>
     </>
}
export default Cart;