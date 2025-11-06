import React, { useState } from "react";
import List from "../assets/List.json";
import Lottie from "lottie-react";

import Typewriter from "typewriter-effect";

const Todo = () => {
  const [activity, setActivity] = useState("");
  const [listData, setListData] = useState([]);

  function handelActivity(e) {
    const data = e.target.value;
    setActivity(data);
  }

  function handelAddList() {
    if (activity != "") {
      setListData((listData) => {
        const dataList = [...listData, activity];
        setActivity("");
        console.log(dataList);

        return dataList;
      });
    } else {
      alert("Add Activity First");
    }
  }

  function handelDelet(idx) {
    const updateData = listData.filter((ele, id) => {
      if (id != idx) {
        return ele;
      }
    });
    setListData(updateData);
  }

  function handelDeletAll(){
    setListData([])
  }

  return (
    <div className="flex justify-center items-center h-screen ">
      <div className=" min-h-150 w-170 bg-blue-400 mt-10 rounded-2xl ">
        <div className="flex justify-center">
          <Lottie animationData={List} loop={true} className="h-28" />
          <p className="text-center text-4xl text-white p-3.5 mt-5">
            Todo List
          </p>
        </div>

        <div className="flex justify-center mt-3 ">
          <input
            type="text"
            placeholder="Add Activity"
            value={activity}
            onChange={handelActivity}
            className="bg-white p-3 rounded-l-2xl w-70 border-none outline-0"
          />
          <button
            className="p-[0.7rem] bg-amber-300 text-white w-20 text-[1.1rem]  rounded-r-2xl hover:bg-amber-500 duration-500 ease-in-out outline-0"
            onClick={handelAddList}
          >
            Add
          </button>
        </div>

        <div className="text-white flex justify-center items-center mt-11 text-3xl mb-6">
          <p className="mr-1">Here </p>{" "}
          <Typewriter
            options={{
              strings: [" Is Your List"],
              autoStart: true,
              loop: true,
            }}
          />
        </div>

        {listData.length > 0 &&
          listData.map((list, idx) => {
            return (
              <div className="flex justify-center">
                <div
                  key={idx}
                  className="text-white  text-[1rem] ml-3.5 w-full min-w-65   ml-4 p-3 rounded-l-2xl mb-2 outline-1"
                >
                  {list}
                </div>
                <button
                  className="text-white text-center outline-1 p-3 h-12 bg-red-500 rounded-r-2xl px-5 hover:bg-red-800  duration-500 ease-in-out mr-3.5"
                  onClick={() => {
                    handelDelet(idx);
                  }}
                >
                  Delete
                </button>
              </div>
            );
          })}
          {listData.length>0 &&  <div className="flex justify-center "><button className="py-2.5 px-5 bg-red-500 text-white outline-0 rounded-2xl hover:bg-red-700 mt-8 mb-5" onClick={handelDeletAll}>Delete All</button></div> }
      </div>
    </div>

  );
};

export default Todo;
