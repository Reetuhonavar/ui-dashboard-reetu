import React from 'react'

import { Sun, Moon } from "lucide-react";


function Header({ dark, setDark, sideBarCollapsed, onToggleSidebar, onToggleNotiSidebar, setCurrentPage }) {
    return (
        <div className={`px-2 py-4 mt-0 rounded-xl transition-all ${dark ? "bg-black-800 text-white" : "bg-white text-black"
            }`}>
            <div className="dark:bg-black backdrop-blur-xl dark:border-slate-700/50 px-6 py-4">
                <div className="flex items-center justify-evenly gap-[50px]">
                    <div className="flex items-center justify-between">
                        {/* Left Section  */}
                        <div className="flex items-center space-x-4">
                            <img onClick={onToggleSidebar} 
                                src="assets/menu/notibar.svg"
                                className={`hidden md:block w-7 h-7 ${dark ? 'filter invert' : ''} cursor-pointer`}
                                alt="icon"
                            />
                            <img src="assets/menu/star.svg"
                                className={`w-7 h-7 ${dark ? 'filter invert' : ''}`}
                                alt="icon"
                            />
                            <p
                                className="cursor-pointer"
                                onClick={() => setCurrentPage('dashboard')}
                            >
                                Dashboards
                            </p>
                            <span>/</span>
                            <p
                                className="cursor-pointer"
                                onClick={() => setCurrentPage('orderlist')} // clicking this shows order list
                            >
                                Default
                            </p>                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="flex-1 max-w-md mx-4 md:block hidden">
                                <div className="relative">
                                    {/* Left Icon */}
                                    <span className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                        <img src="assets/menu/search.svg"
                                            className={`w-7 h-4 ${dark ? 'filter invert' : ''}`}
                                            alt="icon"
                                        />
                                    </span>

                                    {/* Input */}
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        className={`w-full pl-10 pr-4 py-1.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${dark
                                            ? "bg-black text-gray-300 border-gray-700 placeholder-gray-500"
                                            : "bg-slate-100 text-slate-800 border-slate-200 placeholder-slate-500"
                                            }`}
                                    />

                                    {/* Right Icon */}
                                    <span className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-300">
                                        <img src="assets/menu/search-2.svg"
                                            className={`w-7 h-7 ${dark ? 'filter invert' : ''}`}
                                            alt="icon"
                                        />
                                    </span>
                                </div>
                            </div>
                            {/* Toggle */}
                            <button
                                onClick={() => setDark(!dark)}
                                className={`cursor-pointer p-2.5 transition-all ${dark ? "bg-black" : "bg-white"
                                    }`}
                            >
                                <Sun />
                            </button>

                            <button>
                                <img 
                                    src="assets/menu/reverse.svg"
                                    className={`md:block hidden w-7 h-7 ${dark ? 'filter invert' : ''}`}
                                    alt="icon"
                                />
                            </button>
                            <button>
                                <img
                                    src="assets/menu/bell.svg"
                                    className={`md:block hidden w-7 h-7 ${dark ? 'filter invert' : ''}`}
                                    alt="icon"
                                />

                            </button>
                            <button className="cursor-pointer">
                                <img onClick={onToggleNotiSidebar}
                                    src="assets/menu/notibar.svg"
                                    className={`md:block hidden w-7 h-7 ${dark ? 'filter invert' : ''}`}
                                    alt="icon"
                                />
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    )
}

export default Header;
