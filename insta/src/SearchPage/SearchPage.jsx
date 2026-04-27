import SearchPageHeader from "./SearchPageHeader"
import SearchPagePosts from "./SearchPagePosts"

function SearchPage(){

    return(
        <div className="searchPage">
             <SearchPageHeader/>
             <SearchPagePosts/>
        </div>
       
    )
}

export default SearchPage