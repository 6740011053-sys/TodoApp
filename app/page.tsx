"use client";
import { useState } from "react";

export default function Page() {
  const [count, setCount] = useState(5);

  const addNumber = () => {
    setCount(count + 1);
  };

  const subtractNumber = () => {
    setCount(count - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[200px] mt-10 flex flex-col mx-auto gap-4">
        <div className="bg-blue-500 text-white text-center text-3xl py-3 rounded-xl">
          {count}
        </div>
        <div className="flex justify-between gap-4">
          <button
            onClick={addNumber}
            className="bg-blue-400 w-full py-2 rounded-xl text-xl"
          >
            +
          </button>

          <button
            onClick={subtractNumber}
            className="bg-blue-400 w-full py-2 rounded-xl text-xl"
          >
            -
          </button>
        </div>

      </div>
    </div>
  );
}