"use client"

import React, { useState } from "react";

function Cookie() {
    const [cookie, setCookie] = useState(0);
    const [isPopping, setIsPopping] = useState(false);

    const clickMe = () => {
        setCookie(cookie + 1);
        setIsPopping(true);
        setTimeout(() => setIsPopping(false), 100); // very short "pop"
    };

    return (
        <div className="flex justify-center gap-4 flex-col items-center bg-white min-h-screen">

            <h1 className="text-3xl font-bold text-black h-[auto] w-[auto] px-[3px] flex justify-center mb-[-15px] items-center rounded-[5px]">
                Koekie Klikker!
            </h1>
            <p className="text-1xl font-bold text-gray-600 h-[auto] w-[auto] px-[3px] flex justify-center items-center rounded-[5px]">
                Het doel is 67 koekjes!
            </p>

            <button
                onClick={clickMe}
                className={`transition-transform duration-100 ${isPopping ? "scale-110" : "scale-100"}`}
            >
                <img
                    src="https://static.wikitide.net/allthetropeswiki/6/67/Cookie-clicker-icon.png"
                    alt="Cookie"
                    className="w-40 h-40 rounded-[20px]"
                />
            </button>

            <div className="text-white font-bold bg-blue-500 w-[auto] h-[20px] rounded-[5px] flex justify-center items-center">
                {cookie}
            </div>

            {cookie >= 67 && (
                <p className="text-white font-bold bg-green-600 w-[auto] h-[auto] px-[3px] rounded-[5px] flex justify-center items-center">
                    Gefeliciteerd je hebt 67 koekjes!
                </p>
            )}
        </div>
    );
}

export default Cookie;
