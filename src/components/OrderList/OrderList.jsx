import React, { useState } from "react";
import Pagination from "./Pagination";

const ordersData = [
    { id: "#CM9801", img: "assets/order-list/user/1.png", user: "Natali Craig", project: "Landing Page", address: "Meadow Lane Oakland", date: "Just now", status: "In Progress" },
    { id: "#CM9802", img: "assets/order-list/user/2.png", user: "Kate Morrison", project: "CRM Admin pages", address: "Larry San Francisco", date: "A minute ago", status: "Complete" },
    { id: "#CM9803", img: "assets/order-list/user/3.png", user: "Drew Cano", project: "Client Project", address: "Bagwell Avenue Ocala", date: "1 hour ago", status: "Pending" },
    { id: "#CM9804", img: "assets/order-list/user/4.png", user: "Orlando Diggs", project: "Admin Dashboard", address: "Washburn Baton Rouge", date: "Yesterday", status: "Approved" },
    { id: "#CM9805", img: "assets/order-list/user/5.png", user: "Andi Lane", project: "App Landing Page", address: "Nest Lane Olivette", date: "Feb 2, 2023", status: "Rejected" },
    { id: "#CM9806", img: "assets/order-list/user/1.png", user: "Natali Craig", project: "Landing Page", address: "Meadow Lane Oakland", date: "Just now", status: "In Progress" },
    { id: "#CM9807", img: "assets/order-list/user/2.png", user: "Kate Morrison", project: "CRM Admin pages", address: "Larry San Francisco", date: "A minute ago", status: "Complete" },
    { id: "#CM9808", img: "assets/order-list/user/3.png", user: "Drew Cano", project: "Client Project", address: "Bagwell Avenue Ocala", date: "1 hour ago", status: "Pending" },
    { id: "#CM9809", img: "assets/order-list/user/4.png", user: "Orlando Diggs", project: "Admin Dashboard", address: "Washburn Baton Rouge", date: "Yesterday", status: "Approved" },
    { id: "#CM98010", img: "assets/order-list/user/5.png", user: "Andi Lane", project: "App Landing Page", address: "Nest Lane Olivette", date: "Feb 2, 2023", status: "Rejected" },
    // repeat if needed
];

function OrderList({ dark }) {
    const [checked, setChecked] = useState({});

    const toggleCheck = (id) => {
        setChecked({ ...checked, [id]: !checked[id] });
    };

    return (
        <div>
            <p>Order List</p>
            <div className="flex justify-between items-center mt-4">
                {/* Left buttons */}
                <div className="flex space-x-2 items-center">
                    <img src="assets/order-list/button-1.svg" className={`w-7 h-7 ${dark ? 'filter invert' : ''}`} alt="icon" />
                    <img src="assets/order-list/button-2.svg" className={`w-7 h-7 ${dark ? 'filter invert' : ''}`} alt="icon" />
                    <img src="assets/order-list/button-3.svg" className={`w-7 h-7 ${dark ? 'filter invert' : ''}`} alt="icon" />
                </div>

                {/* Right search box */}
                <div className="relative w-64 hidden md:block">
                    {/* Left Icon */}
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <img src="assets/menu/search.svg" className={`w-7 h-4 ${dark ? 'filter invert' : ''}`} alt="icon" />
                    </span>

                    {/* Input */}
                    <input
                        type="text"
                        placeholder="Search"
                        className={`w-full pl-10 pr-10 py-1.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${dark
                            ? "bg-black text-gray-300 border-gray-700 placeholder-gray-500"
                            : "bg-slate-100 text-slate-800 border-slate-200 placeholder-slate-500"
                            }`}
                    />
                </div>
            </div>

            <div className="w-full md:overflow-x-auto" style={{ maxWidth: '100%' }}>
                <table className="min-w-[700px] w-full border-collapse">
                    <thead className="">
                        <tr>
                            <th className="p-2 border-b">Select</th>
                            <th className="p-2 border-b">Order ID</th>
                            <th className="p-2 border-b">User</th>
                            <th className="p-2 border-b">Project</th>
                            <th className="p-2 border-b">Address</th>
                            <th className="p-2 border-b">Date</th>
                            <th className="p-2 border-b">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ordersData.map((order, idx) => (
                            <tr key={idx} className="">
                                <td className="p-2 text-center">
                                    <input
                                        type="checkbox"
                                        checked={!!checked[order.id]}
                                        onChange={() => toggleCheck(order.id)}
                                        className="w-5 h-5 accent-black"
                                    />
                                </td>
                                <td className="p-2">{order.id}</td>
                                {/* User column with image */}
                                <td className="p-2 flex items-center space-x-2">
                                    {order.img && (
                                        <img
                                            src={order.img}
                                            alt={order.user}
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    )}
                                    <span>{order.user}</span>
                                </td>
                                <td className="p-2">{order.project}</td>
                                <td className="p-2">{order.address}</td>
                                <td className="p-2">{order.date}</td>
                                <td className="p-2 flex items-center space-x-2">
                                    <span
                                        className="w-3 h-3 rounded-full"
                                        style={{
                                            backgroundColor:
                                                order.status === "In Progress" ? "#8A8CD9" :
                                                    order.status === "Complete" ? "#4AA785" :
                                                        order.status === "Pending" ? "#59A8D4" :
                                                            order.status === "Approved" ? "#FFC555" :
                                                                order.status === "Rejected" ? "#606060" : "#000"
                                        }}
                                    />
                                    <span
                                        style={{
                                            color:
                                                order.status === "In Progress" ? "#8A8CD9" :
                                                    order.status === "Complete" ? "#4AA785" :
                                                        order.status === "Pending" ? "#59A8D4" :
                                                            order.status === "Approved" ? "#FFC555" :
                                                                order.status === "Rejected" ? "#606060" : "#000"
                                        }}
                                    >
                                        {order.status}
                                    </span>
                                </td>                     
                                
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            <Pagination />
        </div>

    );
};

export default OrderList;
