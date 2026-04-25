function PostHeader({name,profilePic}){
    return(
        <div className="postHeader">
           <img className="profilePic" src={profilePic} alt="" />
            <p className="userName" >{name}</p>
        </div>

    );
}

export default PostHeader;