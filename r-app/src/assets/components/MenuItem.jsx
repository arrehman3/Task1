const MenuItem = (props) =>{
    return <li>
        <h2>{props.item.name}</h2>
        <span>{props.item.quantity}</span>

    </li>
}

export default MenuItem

  
