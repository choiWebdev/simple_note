import { useEffect, useState } from "react";

export default function useLocalStorageData(key = "posts") {
  const [data, setData] = useState([]);

  useEffect(() => {
    // 로컬스토리지에서 데이터 가져오기
    const saved = localStorage.getItem(key);
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      // 초기 데이터 없이 빈 배열만 저장
      localStorage.setItem(key, JSON.stringify([]));
      setData([]);
    }
  }, [key]);

  // 데이터 업데이트 함수 (추가/수정/삭제 시 사용)
  const updateData = (newData) => {
    setData(newData);
    localStorage.setItem(key, JSON.stringify(newData));
  };

  return [data, updateData];
}