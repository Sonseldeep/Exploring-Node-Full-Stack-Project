import { useEffect, useState } from "react"
import axios from "axios"
import DeletePost from "./DeletePost";
const Feed = () => {

  const [posts, setPosts] =  useState([]);

  useEffect( () => {
    const fetchPosts = async () => {
        try {
            const res = await axios.get("http://localhost:5001/posts");
            setPosts(res.data.data);
        } catch (err) {
            console.log(err);
            setPosts([]);
        }
    }
    fetchPosts();
  },[]);

  return (
    <section className="feed-section">
        {
           posts.length > 0 ? (
            posts.map((post) => (
                <div key = {post._id} className="post-card"> 
                   <img src = {post.image} alt={post.caption} className="post-image" />
                   <p className="post-caption">{post.caption}</p>
                   <button className="delete-button" onClick = {() => DeletePost(post._id)}>🗑️</button>
                </div>  
            ))
           ) : (
            <h1>No posts available</h1>
           )
        }
        
    </section>
  )
}

export default Feed