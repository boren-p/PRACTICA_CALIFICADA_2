import React, { useState, useEffect} from 'react';

const App = () => {
  const [image, setImage]=useState([]);

  useEffect(()=>{
    fetch("https://api.pexels.com/v1/search?query=nature", {
      headers: {Authorization: "2PEF5jglUCduG0enDChVJgNVT2ixIyeRol7dZU2Uzgd6V4S243YSxlI2"}
    })
    .then(res => res.json())
    .then((data) => {
      console.log(data);
      setImage(data.photos);
    })
  }, [])

  return (
    <>
    <div className='columns-3 gap-4 my-2 mx-15 min-w-[500px]'>
    {image.map((photo)=>{
      return (
      <div className='relative mb-4 group rounded overflow-hidden'>
        <img src={photo.src.original} alt={photo.alt} />
        <div className='absolute bottom-0 hidden items-end p-2 bg-black opacity-50 w-full h-full group-hover:flex'></div>
        <p className='absolute hidden bottom-1 left-1 group-hover:flex'>By {photo.photographer}</p>
      </div>
      );
    })} 
    </div>
    </>
  );
}

export default App;
