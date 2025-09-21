import React from "react";
import { TrendingUp, TrendingDown, LineChart } from "lucide-react";
import BarGraph from "./BarGraph";
// import RevenueChart from "./RevenueChart";
import TopSellingProducts from "./TopSellingProducts"

const statsData = [
    {
        title: "Customers",
        value: "3,781",
        change: "+11.01%",
        trend: "up",
        color: "bg-[#E3F5FF]/80", // light blue
    },
    {
        title: "Orders",
        value: "1,219",
        change: "-0.03%",
        trend: "down",
        color: "bg-[#F7F9FB]/80", // light yellow
    },
    {
        title: "Revenue",
        value: "$695",
        change: "+15.03%",
        trend: "up",
        color: "bg-[#F7F9FB]/80", // light gray-blue
    },
    {
        title: "Growth",
        value: "30.1%",
        change: "+6.08%",
        trend: "up",
        color: "bg-[#E5ECF6]/80", // light red
    },
];

function StatsGrid({ dark }) {
    return (
        <div>
            <p className="mb-4 font-semibold">eCommerce</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 xl:gap-2 gap-x-6 gap-y-4">
                <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-2 gap-x-6 gap-y-4">
                    {statsData.map((stat, index) => {
                        let darkBg = "";
                        if (dark) {
                            if (stat.title === "Orders" || stat.title === "Revenue") darkBg = "bg-[#1C1C1C]";
                            else if (stat.title === "Growth") darkBg = "bg-[#E5ECF6]/20"; // adjust opacity if needed
                        }

                        return (
                            <div
                                key={index}
                                className={`${stat.color} ${darkBg} dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-2 md:w-[202px] h-[102px] border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group`}
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-[14px] font-medium text-slate-600 dark:text-slate-400 mb-2">
                                            {stat.title}
                                        </p>
                                        <div className="flex items-center space-x-2">
                                            <p className="text-[24px] font-bold text-slate-800 dark:text-white">
                                                {stat.value}
                                            </p>
                                            <span className={`text-[12px] ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                                                {stat.change}
                                            </span>
                                            {stat.trend === "up" ? (
                                                <TrendingUp size={15} className="text-green-600" />
                                            ) : (
                                                <TrendingDown size={15} className="text-red-600" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <BarGraph />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] xl:grid-cols-[2fr_1fr] mt-5 gap-x-6 gap-y-4">
                {/* <RevenueChart /> */}
                <img
                    src="assets/revenue-chart.svg"
                    className={`w-[692px] h-[318px] ${dark ? 'filter invert' : ''}`}
                    alt="icon"
                />
                <img
                    src="assets/location-chart.svg"
                    className={`w-[222px] h-[318px] ${dark ? 'filter invert' : ''}`}
                    alt="icon"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] xl:grid-cols-[2fr_1fr] mt-5 gap-x-6 gap-y-4">
                <TopSellingProducts />
                <img
                    src="assets/sales.svg"
                    className={`w-[222px] h-[318px] ${dark ? 'filter invert' : ''}`}
                    alt="icon"
                />
            </div>
        </div>
    );
}


export default StatsGrid;
