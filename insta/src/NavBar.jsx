function NavBar({setActivePage}){
    return (
        <div className="navBar">
         <h3 className="instaName">Instagram</h3>
         <button className="bi bi-house-door-fill"
         onClick={() => setActivePage("home")}> 
            Home
         </button>
         <h3 class="bi bi-search-heart"> Search</h3>
        </div>
    );
}

export default NavBar;