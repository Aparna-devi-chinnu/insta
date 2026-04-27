function PostHeader({name,profilePic}){
    return(
        <div className="postHeader">
           <img className="profilePic" src={profilePic} alt="" />
           <p className="userName" >{name}</p>
           <i className="bi bi-three-dots iconHover optionsStyle"></i>
        </div>

    );
}

export default PostHeader;