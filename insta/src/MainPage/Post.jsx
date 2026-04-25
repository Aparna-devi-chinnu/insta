import PostHeader from "./PostHeader";
import PostBody from "./PostBody";
import profilePic from '../assets/profilePic.jpg' 
import postPic from '../assets/postPic.avif' 

function Post(){

    return(
        <div className="post" >
            <PostHeader name="dummyName" profilePic={profilePic}/>
            <PostBody postPic={postPic}/>
        </div>

    );

}
export default Post;