import { ArrowBigRight, Plus } from "lucide-react";
import React, { useState } from "react";


 const App = ()=>{

  const [src,setSrc] = useState('/vite.svg')
  const [original,setOriginal] = useState({
    height:0,
    width:0
  })

  const [suggestedheight,setSuggestedHeight] = useState(0)
  const [suggestedwidth,setSuggestedWidth] = useState(0)

  const chooseImage = ()=>{
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.click()
    input.onchange = ()=>{
      const file = input.files[0]
      const url = URL.createObjectURL(file)
      setSrc(url)
      const image = new Image()
      image.src = url
      image.onload = ()=>{
        
        setOriginal(
          {
            height:image.height,
            width:image.width
          }
        )
       
      }

    }
  }

  const findHeight = (e)=>{
    e.preventDefault()
    const width = e.target[0].value
   const height =  (width * original.height) / original.width
   setSuggestedHeight(Math.round(height))
  }

  const findWidth = (e)=>{
    e.preventDefault()
    const height = e.target[0].value
    const width = (height * original.width) / original.height
    setSuggestedWidth(Math.round(width))
  }

  return(
    <div className="bg-gray-300 min-h-screen">
      <div className="w-8/12 mx-auto py-16 flex flex-col gap-8">
       <button onClick={chooseImage} className="w-fit bg-indigo-600 text-white font-medium px-12 py-3 rounded-lg flex items-center gap-1 hover:scale-105 transition-transform duration-300">
        <Plus className="w-5 h-5"/>
        Add Image</button>
        <div className="bg-white rounded-xl p-8 flex justify-center">
          <img src={src} className="w-[40%]" />
        </div>
        <div className="bg-white rounded-xl p-8 grid grid-cols-2 gap-12">
          <div>
            <h1 className="mb-3 bg-rose-500 py-3 px-4 font-bold text-lg text-white w-fit">Height Finder</h1>
            <form onSubmit={findHeight}>
              <input
              name="width"
              type= "number"
              className="border border-gray-300 p-3 rounded"
              placeholder="Width"
              required
              />
              <button className="bg-indigo-600 text-white flex items-center gap-1 p-2 rounded mt-3">
                <ArrowBigRight/>
                Find
              </button>
            </form>
            <h1 className="mt-4 text-xl font-bold">Height Suggestion : {suggestedheight}</h1>
          </div>
            <div>
            <h1 className="mb-3 bg-green-500 py-3 px-4 font-bold text-lg text-white w-fit">Width Finder</h1>
            <form onSubmit={findWidth}>
              <input
              name="height"
              type= "number"
              className="border border-gray-300 p-3 rounded"
              placeholder="height"
              required
              />
              <button className="bg-indigo-600 text-white flex items-center gap-1 p-2 rounded mt-3">
                <ArrowBigRight/>
                Find
              </button>
            </form>
            <h1 className="mt-4 text-xl font-bold">Width Suggestion : {suggestedwidth}</h1>
          </div>
        </div>
        
      </div>
    </div>
  )

 }

 export default App