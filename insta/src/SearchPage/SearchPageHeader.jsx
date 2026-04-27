function SearchPageHeader(){

    return(
        <div className="searchHeader">
            <i className="bi bi-search"></i>
            <input
              type="text" 
              placeholder="Search" 
              className="searchInput"
            />
        </div>
    )
    
}

export default SearchPageHeader