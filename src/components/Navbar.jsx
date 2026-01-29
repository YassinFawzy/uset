import '../_stylesheets/navbar.scss';
import Logo from '../_assets/logo.png';
import { useLocation } from 'react-router-dom';

export default function Navbar() {
    const location = useLocation();
    
    return (
        location.pathname == "/" && 
        <header className='navbar'>
            <img className='logo' src={Logo} alt="uset-logo" />
        </header>
    )
}