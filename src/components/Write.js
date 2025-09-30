import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useLocalStorageData from "../hooks/useLocalStorageData";
import "../styles/Write.css";

function Write() {
  /* 입력 항목 ref */
  const title = useRef(null);
  const content = useRef(null);

  /* 수정 모드 */
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModify, setIsModify] = useState(false);

  /* posts, numbers 로컬스토리지 관리 */
  const [posts, setPosts] = useLocalStorageData("posts");
  const [numbers, setNumbers] = useLocalStorageData("numbers");

  /* 고유 코드 생성 */
  function createUniqueCode() {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /* 글 등록/수정 일시 생성 함수 */
  function dateToString(date) {
    const yyyy = date.getFullYear();
    const mm = date.getMonth() + 1;
    const dd = date.getDate();
    const hh = date.getHours();
    const mn = date.getMinutes();
    const ss = date.getSeconds();
    return `${yyyy}.${mm}.${dd} ${hh}:${mn}:${ss}`;
  }

  /* 수정 모드 글 데이터 불러오기 */
  useEffect(() => {
    if (id) {
      const targetPost = posts.find((p) => p.id === id);
      if (targetPost) {
        setIsModify(true);
        if (title.current) title.current.value = targetPost.title;
        if (content.current) content.current.value = targetPost.content;
      }
    }
  }, [id, posts]);

  /* 글 등록/수정 함수 */
  function submitPost(e) {
    e.preventDefault();

    const newPost = {
      title: title.current.value,
      content: content.current.value,
      date: new Date(),
      dateString: dateToString(new Date()),
    };

    if (isModify) {
      // 수정 모드
      const updatedPosts = posts.map((post) =>
        post.id === id ? { ...post, ...newPost, id } : post
      );
      setPosts(updatedPosts);
      alert("글 수정 완료");
      navigate(`/view/${id}`);
    } else {
      // 새 글 등록
      const newId = String((numbers.at(-1)?.number || 0) + 1);

      const postToSave = {
        id: newId,
        code: createUniqueCode(),
        ...newPost,
      };

      setPosts([...posts, postToSave]);
      setNumbers([
        ...numbers,
        { id: createUniqueCode().slice(0, 4), number: parseInt(newId, 10) },
      ]);

      alert("글 등록 완료");
      navigate(`/view/${newId}`);
    }
  }

  /* 글 작성/수정 취소 */
  function writeCancel() {
    if (
      window.confirm(
        "글 작성이 완료되지 않았습니다. 작성을 취소하고 돌아갈까요?"
      )
    ) {
      navigate(-1);
    }
  }

  return (
    <div className="write">
      <form onSubmit={submitPost}>
        <div className="ipt_wrap">
          <input
            className="ipt_txt"
            type="text"
            name="title"
            placeholder="제목을 입력하세요"
            ref={title}
            required
          />
        </div>
        <div className="ipt_wrap">
          <textarea
            className="ipt_ta"
            name="content"
            placeholder="내용을 입력하세요"
            ref={content}
            required
          />
        </div>
        <div className="btn_wrap">
          <button
            className="btn_style btn_del"
            type="button"
            onClick={writeCancel}
          >
            취소
          </button>
          <button className="btn_style btn_sbm">저장</button>
        </div>
      </form>
    </div>
  );
}

export default Write;