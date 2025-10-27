import '../_stylesheets/navbar.scss';
import Logo from '../_assets/logo.png';

export default function Navbar() {
    return (
        <header className='navbar'>
            <img className='logo' src={Logo} alt="uset-logo" />
        </header>
    )
}