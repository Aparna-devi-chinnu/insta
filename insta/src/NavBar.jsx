function NavBar({setActivePage}){
    return (
        <div className="navBar">
         <h3 className="instaName">Instagram</h3>
         <h3 className="bi bi-house-door-fill"
         onClick={() => setActivePage("home")}
         style={{ cursor: "pointer" }}> 
            Home
        </h3>
         <h3 class="bi bi-search-heart"> Search</h3>
        </div>
    );
}

export default NavBar;