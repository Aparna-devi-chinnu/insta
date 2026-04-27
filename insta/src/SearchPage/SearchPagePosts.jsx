import searchPic1 from "../assets/searchPic1.webp"
import searchPic2 from "../assets/searchPic2.jpg"
import searchPic3 from "../assets/searchPic3.webp"
import searchPic4 from "../assets/searchPic4.avif"
import searchPic5 from "../assets/searchPic5.jpeg"
import searchPic6 from "../assets/searchPic6.jpg"

function SearchPagePosts(){

   const searchPics = [searchPic1,searchPic2,searchPic3,searchPic4,searchPic5,searchPic6];

    return(
        <div  className="imageGrid" >
        {
            searchPics.map((image , index) => 
                <img key={index} src={image} className="gridImage" />
            )
        }
        </div>


    )

}

export default SearchPagePosts;