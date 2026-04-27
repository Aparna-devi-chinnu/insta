function NavBar({setActivePage}){
    return (
        <div className="navBar">
         <h3 className="instaName">Instagram</h3>
         <h3 className="bi bi-house-door-fill iconHover"
         onClick={() => setActivePage("home")}> 
            Home
        </h3>
         <h3 class="bi bi-search-heart iconHover"
         onClick={() => setActivePage("search")}> Search</h3>
        </div>
    );
}

export default NavBar;