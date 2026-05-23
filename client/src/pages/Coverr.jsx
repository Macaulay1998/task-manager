import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import carone from "../assets/Component 1.png";
const Coverr = () => {
  // useState:is a hook used when you want a component to remeber something and update the screen when that thing changes
  // Think of useState like a small box where React store a value.

  const [count, setcount] = useState(0);
  // let count =0

  // useEffect: is a hook used when you went something to happen after the component shows on the screen.
  // it id often used for:
  // 1. fetching data
  // 2. setting a timer
  // 3. changing the page title
  // 4. Listening to events
  // useEffect(() => {
  //   document.title = `clicked ${count} times`;
  // }, [count]);
  return (
    <main>
      <div className="max-w-360 px-42.5 pt-16.25 mx-auto flex items-end justify-between">
        {/* <div>
          <p className="text-[10px]">you click the button {count} times</p>
          <button
            onClick={() => {
              setcount(count + 1);
            }}
            className="py-4 px-6 rounded-xl bg-gray-800 text-white text-[24px]"
          >
            click me{" "}
          </button>
        </div> */}
        <div className="flex flex-col items-start gap-5.25 max-w-133.75 text-start">
          <h1 className="font-medium text-[50px] leading-tight text-[#292929]">
            Mange your Tasks on <span className="text-[#974FD0]">TaskDuty</span>
          </h1>
          <p className="text-[24px] font-normal leading-tight text-[#737171]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non tellus,
            sapien, morbi ante nunc euismod ac felis ac. Massa et, at platea
            tempus duis non eget. Hendrerit tortor fermentum bibendum mi nisl
            semper porttitor. Nec accumsan.
          </p>
          <Link
            to="/task"
            className="w-50.25 h-12.5 flex items-center justify-center rounded-lg bg-[#974FD0] text-[#FAF9FB] text-[24px] font-medium"
          >
            Go to My Tasks
          </Link>
        </div>
        <div>
          <img src={carone} alt="" />
        </div>
      </div>
    </main>
  );
};

export default Coverr;
