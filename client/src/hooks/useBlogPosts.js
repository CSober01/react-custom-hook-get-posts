import { useEffect, useState } from "react";
import axios from "axios";

function useBlogPosts() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const getBlogPosts = async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const response = await axios.get("http://localhost:4000/posts");

        if (isMounted) {
          setBlogPosts(response.data.data);
        }
      } catch (error) {
        if (isMounted) {
          setIsError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    getBlogPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  return { blogPosts, isLoading, isError };
}

export default useBlogPosts;
