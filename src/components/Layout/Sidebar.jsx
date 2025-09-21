import React from 'react'
import { useState } from "react";

import { ChevronRight } from "lucide-react";

function Sidebar({ collapsed, onToggle, dark }) {
    const [dashopenMenu, setDashopenMenu] = useState(null);
    const [pageopenMenu, setPageopenMenu] = useState(null);
    const [activeMenu, setActiveMenu] = useState("Default"); // tracks active item

    const handleClick = (menuName) => {
        setActiveMenu(menuName);
    };

    const dashboardmenus = [
        {
            name: "eCommerce",
            icon: <img src="assets/menu/ecommerce.svg" alt="profile" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["Products", "Orders", "Customers"],
        },
        {
            name: "Projects",
            icon: <img src="assets/menu/projects.svg" alt="projects" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["Active", "Archived"],
        },
        {
            name: "Online Courses",
            icon: <img src="assets/menu/course.svg" alt="course" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["My Courses", "Assignments"],
        },
    ];

    const pagesmenus = [
        {
            name: "User Profile",
            icon: <img src="assets/menu/profile.svg" alt="profile" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["Overview", "Projects", "Campaigns", "Documents", "Followers"],
        },
        {
            name: "Account",
            icon: <img src="assets/menu/account.svg" alt="account" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["Active", "Archived"],
        },
        {
            name: "Corporate",
            icon: <img src="assets/menu/corporate.svg" alt="corporate" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["My Courses", "Assignments"],
        },
        {
            name: "Blog",
            icon: <img src="assets/menu/blog.svg" alt="blog" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["My Courses", "Assignments"],
        },
        {
            name: "Social",
            icon: <img src="assets/menu/social.svg" alt="social" className={`w-4 h-4 ${dark ? "filter invert" : ""}`} />,
            sub: ["My Courses", "Assignments"],
        },
    ];

    return (
        <div className={`hidden md:block overflow-hidden md:px-6 py-4 p-2 mt-0 rounded-xl transition-all ${dark ? "bg-black-800 text-white" : "bg-white text-black"
            }`}>
            <div className={`${collapsed ? "w-0" : "w-50"} transition-all duration-300 ease-in-out dark:bg-black backdrop-blur-xl flex flex-col relative z-10`}>
                {!collapsed && (
                    <div className='p-4 dark:bg-black'>
                        <div className="flex items-center space-x-3">
                            <img src='/assets/logo-icon.png' />
                            <p>ByeWind</p>
                        </div>
                        {/* Menu Items */}
                        <div className="flex items-center space-x-3 mt-5">
                            <span className={`text-[14px] ${dark ? 'text-white' : 'text-[#1C1C1C66]'}`}>Favorites</span>
                            <span className={`text-[14px] ${dark ? 'text-white' : 'text-[#1C1C1C66]'}`}>Recently</span>
                        </div>
                        <ul className={`mt-5 list-disc pl-3 list-inside [text-indent:-0.1em] ${dark ? 'marker:text-white' : 'marker:text-[#1C1C1C33]'}`}>
                            <li>Overview</li>
                            <li>Projects</li>
                        </ul>

                        {/* Dashboards */}
                        <div className="mt-4">
                            <p className="">Dashboards</p>
                            <div className="w-50 dark:bg-black">
                                <ul className="space-y-2">
                                    {/* Default item */}
                                    <li>
                                        <button
                                            className="flex items-center w-full px-2 pt-3 rounded hover:bg-gray-200 dark:hover:bg-gray-800"
                                            style={{ backgroundColor: activeMenu === "Default" ? "#1C1C1C0D" : "transparent" }}
                                            onClick={() => handleClick("Default")}
                                        >
                                            <span className="flex items-center gap-2">
                                                <svg
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 20 20"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M7.50002 2.92969V8.55469L2.62502 11.3672C2.29959 9.61066 2.61183 7.79565 3.50554 6.24885C4.39925 4.70205 5.81572 3.52504 7.50002 2.92969Z"
                                                        fill={dark ? "#fff" : "#1C1C1C"}
                                                        fillOpacity={dark ? "1" : "0.1"}
                                                    />
                                                    <path
                                                        d="M7.81249 9.09609C7.90753 9.04123 7.98644 8.96231 8.04129 8.86727C8.09615 8.77223 8.12502 8.66442 8.12499 8.55469V2.92969C8.12443 2.83004 8.10006 2.73198 8.0539 2.64367C8.00774 2.55536 7.94113 2.47936 7.85964 2.42202C7.77814 2.36469 7.68412 2.32766 7.5854 2.31405C7.48669 2.30043 7.38616 2.31062 7.29218 2.34375C5.46794 2.98939 3.93383 4.26457 2.96563 5.94005C1.99743 7.61554 1.65863 9.58145 2.01015 11.4844C2.02837 11.5828 2.06995 11.6754 2.1314 11.7544C2.19285 11.8333 2.27237 11.8964 2.36327 11.9383C2.44519 11.9766 2.53456 11.9963 2.62499 11.9961C2.73469 11.9961 2.84247 11.9673 2.93749 11.9125L7.81249 9.09609ZM6.87499 3.87656V8.19375L3.13437 10.3523C3.12499 10.2344 3.12499 10.1156 3.12499 10C3.1261 8.73309 3.47678 7.49106 4.13843 6.41066C4.80007 5.33025 5.74701 4.45337 6.87499 3.87656ZM17.0578 5.97812C17.0508 5.96406 17.0437 5.94922 17.0351 5.93516C17.0266 5.92109 17.0195 5.90938 17.0109 5.89688C16.2946 4.67328 15.2706 3.65834 14.0408 2.95282C12.8109 2.24729 11.4179 1.87572 9.99999 1.875C9.83423 1.875 9.67526 1.94085 9.55805 2.05806C9.44084 2.17527 9.37499 2.33424 9.37499 2.5V9.67422L3.21796 13.2602C3.14651 13.3016 3.08398 13.3567 3.03398 13.4225C2.98398 13.4882 2.9475 13.5632 2.92665 13.6431C2.9058 13.723 2.901 13.8062 2.91251 13.888C2.92403 13.9698 2.95164 14.0485 2.99374 14.1195C3.89708 15.6578 5.28156 16.856 6.93353 17.5293C8.58549 18.2025 10.4131 18.3134 12.1344 17.8448C13.8556 17.3762 15.3748 16.3541 16.4575 14.9364C17.5401 13.5186 18.1261 11.7839 18.125 10C18.1268 8.58916 17.7588 7.20247 17.0578 5.97812ZM10.625 3.15313C11.6162 3.24437 12.5759 3.54965 13.4376 4.04791C14.2994 4.54617 15.0428 5.22552 15.6164 6.03906L10.625 8.94609V3.15313ZM9.99999 16.875C8.90891 16.8722 7.834 16.6111 6.86323 16.113C5.89247 15.6149 5.05345 14.894 4.41484 14.0094L10.3055 10.5789L10.3226 10.568L16.2422 7.12031C16.7253 8.16777 16.9372 9.31996 16.8582 10.4708C16.7792 11.6216 16.4119 12.734 15.7902 13.7057C15.1684 14.6773 14.3122 15.4768 13.3003 16.0307C12.2885 16.5845 11.1535 16.8749 9.99999 16.875Z"
                                                        fill={dark ? "#fff" : "#1C1C1C"}
                                                    />
                                                </svg>


                                                Default
                                            </span>
                                        </button>
                                    </li>

                                    {/* Other menus */}
                                    {dashboardmenus.map((menu, index) => {
                                        const isOpen = dashopenMenu === index;
                                        return (
                                            <li key={index} className="m-0">
                                                <button
                                                    className="flex items-center w-full justify-start px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 gap-2"
                                                    style={{ backgroundColor: activeMenu === menu.name ? "#1C1C1C0D" : "transparent" }}
                                                    onClick={() => {
                                                        setDashopenMenu(isOpen ? null : index);
                                                        handleClick(menu.name);
                                                    }}
                                                >
                                                    {/* Arrow first */}
                                                    <span
                                                        className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`}
                                                    >
                                                        <ChevronRight size={16} />
                                                    </span>

                                                    {/* Menu icon */}
                                                    {menu.icon}

                                                    {/* Menu text */}
                                                    <span>{menu.name}</span>
                                                </button>

                                                {/* Animated submenu */}
                                                <div
                                                    className="overflow-hidden transition-[max-height] duration-300"
                                                    style={{ maxHeight: isOpen ? `${menu.sub.length * 2.5}rem` : "0" }}
                                                >
                                                    <ul className="ml-6 mt-1 space-y-1">
                                                        {menu.sub.map((subItem, subIndex) => (
                                                            <li
                                                                key={subIndex}
                                                                className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer"
                                                                style={{ backgroundColor: activeMenu === subItem ? "#1C1C1C0D" : "transparent" }}
                                                                onClick={() => handleClick(subItem)}
                                                            >
                                                                {subItem}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>

                        {/* Pages */}
                        <div className="mt-4">
                            <p className="">Pages</p>
                            <div className="w-50 dark:bg-black dark:text-black">
                                <ul className="space-y-2">

                                    {/* Other menus */}
                                    {pagesmenus.map((menu, index) => {
                                        const isOpen = pageopenMenu === index;
                                        return (
                                            <li key={index} className="m-0">
                                                <button
                                                    className="flex items-center w-full justify-start px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 gap-2"
                                                    style={{ backgroundColor: activeMenu === menu.name ? "#1C1C1C0D" : "transparent" }}
                                                    onClick={() => {
                                                        setPageopenMenu(isOpen ? null : index);
                                                        handleClick(menu.name);
                                                    }}
                                                >
                                                    {/* Arrow first */}
                                                    <span
                                                        className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`}
                                                    >
                                                        <ChevronRight size={16} />
                                                    </span>

                                                    {/* Menu icon */}
                                                    {menu.icon}

                                                    {/* Menu text */}
                                                    <span>{menu.name}</span>
                                                </button>

                                                {/* Animated submenu */}
                                                <div
                                                    className="overflow-hidden transition-[max-height] duration-300"
                                                    style={{ maxHeight: isOpen ? `${menu.sub.length * 2.5}rem` : "0" }}
                                                >
                                                    <ul className="ml-6 mt-1 space-y-1">
                                                        {menu.sub.map((subItem, subIndex) => (
                                                            <li
                                                                key={subIndex}
                                                                className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer"
                                                                style={{ backgroundColor: activeMenu === subItem ? "#1C1C1C0D" : "transparent" }}
                                                                onClick={() => handleClick(subItem)}
                                                            >
                                                                {subItem}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>

    )
}

export default Sidebar