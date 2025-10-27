import { NavigateNext, NavigateBefore } from '@mui/icons-material';
import CarouselItem from './CarouselItem';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import ConDry from "../_assets/products/con_dry_oil.jpg"
import ContBath from "../_assets/products/con_scent_bath_salt.jpg"
import ContBath2 from "../_assets/products/con_scent_bath_salt_2.jpg"
import MagPar from "../_assets/products/mag_de_par.jpg"
import MagLot from "../_assets/products/mag_body_lot.jpg"
import MagOil from "../_assets/products/mag_aro_oil.jpg"
import MagDryOil from "../_assets/products/mag_dry_oil.jpg"
import MagBath from "../_assets/products/mag_scent_bath_salt.jpg"
import MagMist from "../_assets/products/mag_body_mist.jpg"
import MagBath2 from "../_assets/products/mag_scent_bath_salt_2.jpg"
import MagDryOil2 from "../_assets/products/mag_dry_oil_2.jpg"



function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      onClick={onClick}
      className="icon left"
    >
      <NavigateBefore />
    </div>
  );
}

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      onClick={onClick}
      className="icon right"
    >
      <NavigateNext />
    </div>
  );
}

export default function Carousel() {

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 0,
        }
      }
    ]
  };

  const products = [
    { img_path: ConDry, name: "Connection Dry Oil (sm)", price: '390', path: "con_dry", desc: "A nourishing oil for body and womb massage.", bullets: ["Enriched with frankincense and marjoram for relaxation and flow.", "Can be used for gentle womb self-massage or overall body care.", "Absorbs quickly leaving the skin nourished and the spirit soothed."] },
    { img_path: ContBath, name: "Connection Scented Bath Salt (lg)", price: '450', path: "con_bath", desc: "A womb-soothing soak for deep release.", bullets: ["Mineral-rich collection of salts infused with cypress and rose.", "Relaxes the pelvic area, eases tension and restores balance.", "Creates a therapeutic, spa-like ritual for body and soul."] },
    { img_path: ContBath2, name: "Connection Scented Bath Salt (sm)", price: '225', path: "con_bath_sm", desc: "A womb-soothing soak for deep release.", bullets: ["Mineral-rich collection of salts infused with cypress and rose.", "Relaxes the pelvic area, eases tension and restores balance.", "Creates a therapeutic, spa-like ritual for body and soul."] },
    { img_path: MagPar, name: "Magnetic Eau de Parfum (lg)", price: '780', path: "mag_par", desc: "The signature essence of the collection, your invisible crown of femininity.", bullets: ["Long-lasting fragrance with a sensual and radiant trail.", "Perfect for eveningwear or special occasions.", "A scent that awakens confidence and allure."] },

    { img_path: MagLot, name: "Magnetic Body Lotion (lg)", price: '345', path: "mag_lot", desc: "Silky hydrating blend that nourishes the skin, while leaving a soft and lingering fragrance.", bullets: ["Perfect for daily rituals of self-love.", "Enriched with natural oils for deep hydration.", "Light and non-greasy texture.", "Leaves your skin soft, radiant and delicately scented."] },
    { img_path: MagOil, name: "Magnetic Aromatic Oil (sm)", price: '280', path: "mag_oil", desc: "Concentrated elixir of the Magnetic scent, crafted for deep connection and energy alignment.", bullets: ["Can be used for anointing pulse points or ritual practices.", "Perfect for meditation, embodiment or as a sensual perfume oil.", "Long-lasting fragrance with a soulful touch."] },
    { img_path: MagDryOil, name: "Magnetic Dry Oil (lg)", price: '550', path: "mag_dry_oil", desc: "Lightweight, fast absorbing oil that nourishes skin and hair while leaving a subtle glow.", bullets: ["Multi-purpose: for body, hair or massage.", "Rich in vitamins and natural botanicals.", "Leaves your skin silky with a luminous finish."] },
    { img_path: MagBath, name: "Magnetic Scented Bath Salt (lg)", price: '300', path: "mag_bath", desc: "Immerse yourself in a bath ritual that relaxes the body and awakens the senses.", bullets: ["Mineral-rich collection of salts to ease the tension and detoxify.", "Infused with jasmine and patchouli for a grounding and sensual soak.", "Creates a luxurious spa-like experience at home."] },

    { img_path: MagMist, name: "Magnetic Body Mist (sm)", price: '320', path: "mag_mist", desc: "Refreshing veil of fragrance to uplift and energize throughout the day.", bullets: ["Gentle, alcohol-free formula.", "Ideal for layering with other products from the collection.", "A quick spritz to feel instantly radiant and magnetic."] },
    { img_path: MagBath2, name: "Magnetic Scented Bath Salt (sm)", price: '150', path: "mag_bath_sm", desc: "Immerse yourself in a bath ritual that relaxes the body and awakens the senses.", bullets: ["Mineral-rich collection of salts to ease the tension and detoxify.", "Infused with jasmine and patchouli for a grounding and sensual soak.", "Creates a luxurious spa-like experience at home."] },
    { img_path: MagDryOil2, name: "Magnetic Dry Oil (sm)", price: '330', path: "mag_dry_oil_sm", desc: "Lightweight, fast absorbing oil that nourishes skin and hair while leaving a subtle glow.", bullets: ["Multi-purpose: for body, hair or massage.", "Rich in vitamins and natural botanicals.", "Leaves your skin silky with a luminous finish."] },
  ]

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {
          products.map((product, index) => (
            <CarouselItem key={index} img={product.img_path} name={product.name} price={product.price} path={product.path} desc={product.desc} bullets={product.bullets} />
          ))
        }
      </Slider>
    </div>
  );
}