import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ErrorPage from "./ErrorPage";
import "../styles/View.css";

function View() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigator = useNavigate();

  // 게시글 불러오기
  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const foundPost = savedPosts.find((p) => String(p.id) === String(id));
    if (foundPost) {
      setPost(foundPost);
    }
  }, [id]);

  // 게시글 삭제
  function deletePost() {
    if (window.confirm("삭제 하시겠습니까?")) {
      const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];
      const updatedPosts = savedPosts.filter((p) => String(p.id) !== String(id));
      localStorage.setItem("posts", JSON.stringify(updatedPosts));

      alert("글 삭제 완료");
      navigator("/");
    }
  }

  if (!post) {
    return <ErrorPage />;
  }

  return (
    <>
      <div className="view">
        <h4 className="title">{post.title}</h4>
        <pre className="content">{post.content}</pre>
      </div>
      <div className="btn_wrap">
        <button className="btn_style btn_del" onClick={deletePost}>
          삭제
        </button>
        <Link className="btn_style btn_mdf" to={`/modify/${id}`}>
          수정
        </Link>
        <Link className="btn_style" to="/">목록</Link>
      </div>
    </>
  );
}

export default View;