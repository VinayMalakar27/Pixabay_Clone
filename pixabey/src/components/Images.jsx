import React, { useContext } from "react";
import PixaContext from "../context/PixaContext.jsx";

const Images = () => {
  const { imageData } = useContext(PixaContext);

  return (
    <div className="container my-5 ">
    <div className="flex">
      {imageData && imageData.length > 0 ? (
        imageData.map((img) => (
          <div key={img.id}>
         <div className="item">
           <img  src={img.largeImageURL} alt={img.tags}  />
         </div>
         </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
    </div>
  );
};

export default Images;
