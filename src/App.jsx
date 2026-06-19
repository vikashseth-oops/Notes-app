// import React from 'react'

import { useState } from "react"
// import { X } from 'lucide-react';

const App = () => {
  const [Title, setTitle] = useState("");
  const [Details, setDetails] = useState("");

  const [task, settask] = useState([]);
  // const titlechange = (e) => {
  // console.log(e)
  // settitle(e)
  // }
  // const detailchange = (e)=>{
  // console.log(e);
  // setDetails(e);
  // }
  const submitHandler = (e) => {
    e.preventDefault();
    // console.log(Title, Details);
    const copyTask = [...task];
    copyTask.push({
      Title, Details
    });
    // console.log(copyTask);

    settask(copyTask);


    setTitle("");
    setDetails("");
  }
  const deletenote = (idx)=>{
    const allTask = [...task]
    allTask.splice(idx , 1);
    settask(allTask);
  }
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <form onSubmit={(elem) => {
        submitHandler(elem);
      }} className="flex items-start justify-between">

        <div className="flex items-start flex-col gap-4 w-1/2">

          <h1 className="text-3xl font-bold">Add Notes</h1>


          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="w-full px-5 py-2 border-2 rounded outline-none font-medium text-sm"
            value={Title}
            onChange={(elem) => {
              setTitle(elem.target.value);
            }} />


          <textarea
            type="text"
            placeholder="Write Details"
            className="w-full px-5 py-2 h-32 border-2 rounded outline-none font-medium test-sm"
            value={Details}
            onChange={(elem) => {
              setDetails(elem.target.value)
            }}
          />


          <button className="px-5 py-2 w-full bg-white text-black rounded active:bg-zinc-200 
          active:scale-97">Add Notes</button>


        </div>

        <img className="h-70" src="https://pngimg.com/uploads/sticky_note/sticky_note_PNG18964.png" alt="" />

      </form>
      <div className="mt-10">
        <h1 className="text-3xl font-bold py-5">Recent Notes</h1>
        <div className="flex flex-wrap gap-5">
          {task.map((elem, idx) => {
            return (
              <div key={idx} className="flex justify-between flex-col items-start relative h-62 w-50 rounded-2xl text-black px-5 py-10 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOI0reQLJbYio3nDn-3Do7tojc55WBcflQZPNwCsBcg&s=10')] bg-cover">
                {/* <h2 className="absolute top-7 right-5 bg-red-500 p-1 text-xs rounded-full"><X strokeWidth={2.5} /></h2> */}
                <h3 className="leading-tight text-xl font-bold">{elem.Title}</h3>
                <p className="leading-tight font-medium text-gray-500 pb-22">{elem.Details}</p>
                <button onClick={()=>{
                  deletenote(idx)
                }}className="w-full cursor-pointer active:scale-94 bg-red-500 text-white py-1 text-xs rounded font-bold mt-10">Delete</button>
              </div>
            )
          })}

      </div>
    </div>
    </div>
  )
}

export default App

