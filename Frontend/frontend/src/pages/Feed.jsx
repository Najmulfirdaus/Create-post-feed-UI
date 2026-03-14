import { useState,useEffect } from "react";
import axios from "axios"
const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNu9uulWIgqP6ax8ikiM4eQUf2cNqGtOMkaQ&s",
      caption: "screenshot"
    }
  ]);
useEffect(()=>{

axios.get("http://localhost:3000/post")
.then((res)=>{
    // console.log(res.data)
    setPosts(res.data.post)
})

},[])
  return (
    <div>
      <section className="feed-section">
        {posts.length> 0? (
            posts.map((post)=>(
                <div key={post._id} className='post-card'>
               <img src={post.image} alt={post.content}/>
               <p>{post.content}</p>
                </div>
            ))
        ):(<h1>no post </h1>)}
      </section>
    </div>
  );
};

export default Feed;