import axios from "axios"
import { useNavigate } from "react-router-dom";


const CreatePost = () => {

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        try {
            await axios.post("http://localhost:5001/create-post", formData);
            navigate("/feed");
             
        } catch (err) {
            console.log("Error creating post:", err);
        }
    }

    

  return (
    <section className="create-post-section">

        <h1>Create post</h1>

        <form onSubmit={handleSubmit} >

            <input type="file" name="image" accept="image/*" />
            <input type="text" name="caption" placeholder="Enter caption" required/>
            <button type="submit">Submit</button>

        </form>
    </section>
  )
}

export default CreatePost;