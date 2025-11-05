import React from "react";
import { useState } from "react";
import data from "./dataGlasses.json"
const ReplaceGlasses = () => {
  const [glasses,setGlasses] = useState(data);
  const [glass,setGlass] = useState(null);

  const handleChangeGlasse = (id)=>{
    const glasseFind = glasses.find((glass1)=> glass1.id ===id);
    setGlass(glasseFind);
  }

  const renderListGlasses = () =>{
    return glasses.map((glasse)=>{
      return (
         <button className="border-2 border-gray-400 mx-auto cursor-pointer" onClick={()=>handleChangeGlasse(glasse.id)} key={glasse.id}>
          <img className="" src= {glasse.url} alt="glasses" />
        </button>
      )
    })
  }
  return (
    <div className="relative bg-[url('/glassesImage/background.jpg')] bg-cover bg-center h-screen ">
      <div className="absolute inset-0 bg-black/60 z-0"></div>
      <div className="relative flex items-center justify-center text-center text-3xl h-20 bg-gray-500 z-10">
        <h1>TRY GLASSES APP ONLINE</h1>
      </div>
      <div className="relative z-10 flex justify-between w-[80%] mx-auto pt-10">
        <div className="relative">
          <img className="w-xs" src="/glassesImage/model.jpg" alt="model" />
          {/* ảnh kính chồng lên */}
          {glass&&<img
            src={glass.url}
            alt="glasses"
            className="absolute top-[105px] left-1/2 w-[160px] -translate-x-1/2 opacity-80"
          />}
          <div className="absolute bottom-0 bg-amber-400/40 z-0">
            <h1 className="relative z-10 text-blue-600 text-2xl">{glass&&glass.name}</h1>
            <p className="relative z-10 text-white">{glass&&glass.desc}</p>
          </div>
        </div>
        <div>
          <img className="w-xs" src="/glassesImage/model.jpg" alt="model" />
        </div>
      </div>
      <div className="relative z-10 bg-white mt-5 w-[80%] mx-auto grid grid-cols-6 gap-10 p-5 ">
        {renderListGlasses()}
      </div>
    </div>
  );
};

export default ReplaceGlasses;
