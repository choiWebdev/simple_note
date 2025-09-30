import { Link } from "react-router-dom";
import "../styles/ErrorPage.css";

function ErrorPage() {
  return (
    <div class="error_page">
      <p>
        😢<br />
        글이 존재하지 않거나, 잘못된 접근입니다.
      </p>
      <Link to="/" className="btn_style">돌아가기</Link>
    </div>
  )
}

export default ErrorPage;