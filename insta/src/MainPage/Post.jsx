import PostHeader from "./PostHeader";
import PostBody from "./PostBody";

function Post({name , profilePic ,postPic}){

    return(
        <div className="post" >
            <PostHeader name={name} profilePic={profilePic}/>
            <PostBody postPic={postPic}/>
        </div>

    );

}
export default Post;