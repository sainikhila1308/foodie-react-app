import"../Navbar.css";
function Navbar ({cart}){
    return(
       <nav>
        <h2>foodie</h2>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#cart">🛒 {cart.length}</a></li>
           
        </ul>
       </nav> 
    );
}
export default Navbar
