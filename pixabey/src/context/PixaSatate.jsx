import React, { useEffect, useState } from "react";
import PixaContext from "./PixaContext";

const pixabaystate = (props) => {
  const [imageData, setImageData] = useState([]);
  const [query, setQuery] = useState('london');
  const api_key = "51732932-91911a73baaede36a4b7c591e";

  useEffect(() => {
    const fetchData = async () => {
      const apiData = await fetch(
        `https://pixabay.com/api/?key=${api_key}&q=${query}&image_type=photo&pretty=true&per_page=100`
      );

      const data = await apiData.json();
      setImageData(data.hits);
      console.log(data);
    };
    fetchData();
  }, [query]);

  const fetchImageByCategory = async (cat) => {
    
      const apiData = await fetch(
        `https://pixabay.com/api/?key=${api_key}&category=${cat}&image_type=photo&pretty=true&per_page=100`
      );
      const data = await apiData.json();
      setImageData(data.hits);
      console.log(data);

  };

  

  return (
    <PixaContext.Provider
      value={{
        imageData,
        fetchImageByCategory,
        setQuery
      }}
    >
      {props.children}
    </PixaContext.Provider>
  );
};

export default pixabaystate;
