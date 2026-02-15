import axios from "axios";

const DeletePost = async (postId) => {
  try {
    await axios.delete(`http://localhost:5001/posts/${postId}`);
    window.location.reload();
  } catch (err) {
    console.log("Error deleting post:", err);
  }
}

export default DeletePost;