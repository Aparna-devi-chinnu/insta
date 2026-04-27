import adamProfilePic from '../assets/adamProfilePic.jpg' 
import adamPostPic from '../assets/adamPostPic.avif' 
import eveProfilePic from '../assets/eveProfilePic.jpg' 
import evePostPic from '../assets/evePostPic.jpg' 
import aparnaProfilePic from '../assets/aparnaProfilePic.jpg' 
import aparnaPostPic from '../assets/aparnaPostPic.jpg' 
import Post from './Post'

function PostsList(){

    const postList = [
        {
        
            name: "adam",
            profilePic: adamProfilePic,
            postPic: adamPostPic
        },
        {
            name: "eve",
            profilePic: eveProfilePic,
            postPic: evePostPic
        },
        {
            name: "aparna",
            profilePic: aparnaProfilePic,
            postPic: aparnaPostPic
        }
    ];

    const postMap = postList.map((post,index) => 
        <Post key={index} name={post.name} profilePic={post.profilePic} postPic={post.postPic} />
    )

    return(
        <div className="mainContent" >
           <div className="feed">
                {postMap}
            </div>
        </div>
    );

}

export default PostsList;