import { useNavigate } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function HomePage() {
  const navigate = useNavigate();
  const { blogPosts, isLoading, isError } = useBlogPosts();

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Posts</h1>
        <button onClick={() => navigate("/post/create")}>Create Post</button>
      </div>

      {isLoading ? <h1>Loading ....</h1> : null}
      {isError ? <h1>Request failed</h1> : null}

      {!isLoading && !isError ? (
        <div className="board">
          {blogPosts.map((post) => {
            return (
              <div key={post.id} className="post">
                <h1>{post.title}</h1>
                <div className="post-actions">
                  <button
                    className="view-button"
                    onClick={() => navigate(`/post/view/${post.id}`)}
                  >
                    View post
                  </button>
                  <button
                    className="edit-button"
                    onClick={() => navigate(`/post/edit/${post.id}`)}
                  >
                    Edit post
                  </button>
                </div>

                <button className="delete-button">x</button>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export default HomePage;
