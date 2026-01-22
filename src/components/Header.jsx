import instantLogo from '../assets/food icon.png'
import style from './Header.module.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


const Header = ()=> {
    const style = {
        backgroundColor: "#dd6604ff",
        color: "#fff",
        
    }
    // return (
    //     <div className='d-flex justify-content-between align-items-center py-3 px-5 header'>
    //         <div className="navbrand d-flex align-items-center">
    //             <h3><img className='me-2' width="30" height="30" src={instantLogo} alt="" />instant<span className='text-danger fw-bolder'>Bite</span></h3>
    //         </div>
    //         <ul className="nav-links d-flex justify-content-around align-items-center gap-4 list-unstyled">
    //             <li><a className='text-decoration-none text-dark' href="">Home</a></li>
    //             <li><a className='text-decoration-none text-dark'href="">About</a></li>
    //             <li><a className='text-decoration-none text-dark'href="">FAQ</a></li>
    //             <li><a className='text-decoration-none text-dark'href="">Food Category</a></li>
    //             <li><a className='text-decoration-none text-dark'href="">Contact Us</a></li>
    //             {/* <li><a className='text-decoration-none text-dark'href="">Cart</a></li> */}
    //             <li><a className='text-decoration-none pb-2 px-3 py-1 rounded-5'href="" style={style}>Login</a></li>
    //         </ul>

    //         <div className='cart p-3 rounded-circle bg-light'>
    //             <i className="ri-shopping-cart-2-line fs-3" style={{color: "#dd6604ff"}}></i>
    //         </div>
    //     </div>
        
    // )


     return (
    <nav className="navbar navbar-expand-lg px-5 py-3 header">
      {/* Brand */}
      <a className="navbar-brand d-flex align-items-center" href="#"><img src={instantLogo} alt="instantBite" width="30" height="30" className="me-2"/>instant<span className="text-danger fw-bolder">Bite</span></a>

      {/* Hamburger button */}
      <button
        className='navbar-toggler'
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Collapsible links */}
      <div className="collapse navbar-collapse" id="mainNavbar">
        <ul className="navbar-nav ms-auto gap-4">
          <li className="nav-item">
            <a className="nav-link" href="#">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">FAQ</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Food Category</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Contact Us</a>
          </li>

          <li className="nav-item">
            <div className="d-inline-block">
            <a className="nav-link  px-3 py-1 rounded-5 text-white pb-2"
              style={{ backgroundColor: '#dd6604ff'}}
              href="#"
            >Login</a>
            </div> 
          </li>
        </ul>
      </div>

      {/* Cart icon */}
      <div className="ms-lg-3 p-3 rounded-circle bg-light  d-block">
        <i className="ri-shopping-cart-2-line fs-2 text-warning"></i>
      </div>
    </nav>
  );
}

export default Header;