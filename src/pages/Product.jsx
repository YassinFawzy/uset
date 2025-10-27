import { useLocation, useNavigate } from "react-router-dom";
import '../_stylesheets/product.scss';
import { NavigateBefore } from "@mui/icons-material";

export default function Product() {
    const navigate = useNavigate();
    const location = useLocation();
    const { name, price, img, desc, bullets } = location.state || {};

    console.log(name, price, desc, bullets);
    return (
        <div className="main-prod-container">
            <div className="back-button" onClick={() => navigate('/')}><NavigateBefore sx={{ fontSize: 52 }} /></div>
            <div className="product-info">
                <div className="img-cont">
                    <img src={img} />
                    <button>Order Through WhatsApp: +20 109 729 5600</button>
                </div>
                <div className="info-cont">
                    <h2 className="title">{name}</h2>
                    <h3 className="price">{price} EGP</h3>
                    <p className="description">{desc}</p>
                    <ul className="bullets">
                        {bullets.map((point, index) => (
                            <li key={index} className="point">{point}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}