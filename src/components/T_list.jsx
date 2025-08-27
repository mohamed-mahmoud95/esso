import React, { useRef, useState } from "react";

const T_list = () => {
  const [todos, settodos] = useState([]);

  const inputRef = useRef();

  const handleAdd = () => {
    const text = inputRef.current.value;
    const newitem = { completed: false, text };
    settodos([...todos, newitem]);
    inputRef.current.value = "";
  };
  const marker = (index) => {
    const newtodos = [...todos];
    newtodos[index].completed = !newtodos[index].completed;
    settodos(newtodos);
  };

  const handleDelete = (index) => {
    const newtodos = [...todos];
    newtodos.splice(index, 1);
    settodos(newtodos);
  };
  return (
    <div className="bg-white max-w-md rounded-xl flex flex-col  w-11/12 place-self-center max-w-md min-h-[550px] p-7">
      <div className="flex item-center gap-2 mt-7">
        {/* <img className="w-8" src={todo} alt="" /> */}
        <h1 className="text-3xl font-semibold">To-Do List</h1>
      </div>
      <div className="flex items-center bg-gray-200 rounded-full my-7">
        <input
          ref={inputRef}
          className="bg-transparent flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600   border-0 outline-none "
          type="text"
          placeholder="Add Your Task"
        />
        <button
          onClick={handleAdd}
          className="border-none rounded-full bg-orange-600 text-white text-lg font-medium cursor-pointer h-14 w-32 "
        >
          ADD +
        </button>
      </div>
      <ul className="cursor-pointer">
        {todos.map(({ text, completed }, index) => {
          return (
            <div
              className="flex justify-between font-semibold items-center p-4 border-b-2 border-gray-300"
              key={index}
            >
              <li
                className={completed ? "done" : ""}
                key={index}
                onClick={() => marker(index)}
              >
                {text}
              </li>
              <span className="icons " onClick={() => handleDelete(index)}>
                ❌
              </span>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default T_list;
