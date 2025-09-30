import React, { useMemo, useState } from "react";
import "../styles/List.css";
import useLocalStorageData from "../hooks/useLocalStorageData";
import Search from "./Search";
import Note from "./Note";
import Footer from "./Footer";
import NoPost from "./NoPost";

function List() {
  const [posts] = useLocalStorageData("posts");
  const [search, setSearch] = useState("");

  const filteringPosts = useMemo(() => {
    if (!posts) return [];

    let result = [...posts];

    // 검색 필터링
    if (search) {
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(search.toLowerCase()) ||
          post.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 최신순 정렬 (date 기준, 내림차순)
    result.sort((a, b) => new Date(b.date) - new Date(a.date));

    return result;
  }, [posts, search]);

  const handleSearch = (note) => {
    setSearch(note);
  };

  return (
    <>
      <div className="list">
        <Search onSearch={handleSearch} />
        <div className="note_list">
          {(!posts || posts.length === 0) ? (
            <NoPost />
          ) : (
            filteringPosts.map((post) => (
              <Note
                title={post.title}
                content={post.content}
                id={post.id}
                key={post.id} // code 대신 id가 더 안전
              />
            ))
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default List;