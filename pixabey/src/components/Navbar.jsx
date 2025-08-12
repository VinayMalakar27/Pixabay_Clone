import React, { useContext } from "react";
import PixaContext from "../context/PixaContext";

const Navbar = () => {
    const {fetchImageByCategory, setQuery} = useContext(PixaContext)
  return (
    <>
    <div className="container text-center my-3">
      <button onClick={()=>fetchImageByCategory("nature")} type="button" className="btn btn-outline-primary mx-3">
        Nature
      </button>
      <button onClick={()=>fetchImageByCategory("science")} type="button" className="btn btn-outline-light">
        Science
      </button>
      <button onClick={()=>fetchImageByCategory("places")} type="button" className="btn btn-outline-success mx-3">
        places
      </button>
      <button onClick={()=>fetchImageByCategory("animals")} type="button" className="btn btn-outline-danger mx-3">
        animals
      </button>
      <button onClick={()=>fetchImageByCategory("sports")} type="button" className="btn btn-outline-warning mx-3">
        sports
      </button>
      <button onClick={()=>fetchImageByCategory("travel")} type="button" className="btn btn-outline-info mx-3">
        travel
      </button>
      <button onClick={()=>fetchImageByCategory("business")} type="button" className="btn btn-outline-light mx-3">
        business
      </button>
      <button onClick={()=>fetchImageByCategory("food")} type="button" className="btn btn-outline-primary mx-3">
        Food
      </button>
      </div>
    <div onChange={(e)=>(setQuery(e.target.value))}  className="searchBar">
        <input type="text" placeholder="Search Anything Here" />
    </div>

    </>
  );
};

export default Navbar;
