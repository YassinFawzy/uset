import { useNavigate } from "react-router-dom"

export default function CarouselItem({ name, price, img, path, desc, bullets }) {

    const navigate= useNavigate();
    console.log(path)

    const navToProd = (prod_path) =>{
        navigate(`/${prod_path}`, {state: {name: name, price: price, img: img, desc: desc, bullets: bullets}})
    }

    return (
        <div className='carousel-item' onClick={()=>navToProd(path)} >
            <div className="imgcont">
                <img src={img} alt={name} />
            </div>
            <p>{name}</p>
            <p>{price} EGP</p>
        </div>
    )
}