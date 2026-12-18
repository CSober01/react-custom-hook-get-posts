import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { blogPosts, isLoading, isError } = useBlogPosts();

  const [post, setPost] = useState(null);
  const [isPostLoading, setIsPostLoading] = useState(true);
  const [isPostError, setIsPostError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const getPost = async () => {
      try {
        setIsPostLoading(true);
        setIsPostError(false);

        const response = await axios.get(`http://localhost:4000/posts/${id}`);

        if (isMounted) {
          setPost(response.data.data);
        }
      } catch (error) {
        if (isMounted) {
          setIsPostError(true);
        }
      } finally {
        if (isMounted) {
          setIsPostLoading(false);
        }
      }
    };

    getPost();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return (
    <div>
      <h1>View Post Page</h1>

      {isPostLoading ? <h2>Loading ....</h2> : null}
      {isPostError ? <h2>Request failed</h2> : null}

      {!isPostLoading && !isPostError && post ? (
        <div className="view-post-container">
          <h2>{post.title}</h2>
          <p>{post.content}</p>
          <p>Likes: {post.likes}</p>
        </div>
      ) : null}

      <hr />

      <div className="show-all-posts-container">
        <h2>All Posts</h2>

        {isLoading ? <h3>Loading ....</h3> : null}
        {isError ? <h3>Request failed</h3> : null}

        {!isLoading && !isError
          ? blogPosts.map((blogPost) => {
              return (
                <div key={blogPost.id} className="post">
                  <h2>{blogPost.title}</h2>
                  <div className="post-actions">
                    <button
                      className="view-button"
                      onClick={() => navigate(`/post/view/${blogPost.id}`)}
                    >
                      View post
                    </button>
                  </div>
                </div>
              );
            })
          : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
