import { useMemo } from "react";

const useSearch = (data = [], text = "") => {
  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.title.toLowerCase().includes(text.toLowerCase())
    );
  }, [data, text]);

  return filteredData;
};

export default useSearch;
