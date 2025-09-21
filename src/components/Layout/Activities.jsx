import React from 'react'

function Activities() {
    const activities = [
        {
            text: "You have a bug that needs to be fixed.",
            time: "Just now",
            iconType: "img",
            icon: "assets/activities/acti-1.webp",
        },
        {
            text: "Released a new version",
            time: "59 minutes ago",
            iconType: "img",
            icon: "assets/activities/acti-2.webp"
        },
        {
            text: "Submitted a bug",
            time: "12 hours ago",
            iconType: "img",
            icon: "assets/activities/acti-3.webp",
        },
        {
            text: "Modified A data in Page X",
            time: "Today, 11:59 AM",
            iconType: "img",
            icon: "assets/activities/acti-4.webp",
        },
         {
            text: "Deleted a page in Project X",
            time: "Feb 2, 2023",
            iconType: "img",
            icon: "assets/activities/acti-5.webp",
        },
    ];

    return (
        <div className="dark:bg-black backdrop-blur-xl dark:border-slate-700/50 py-4 "><p className='font-[600] text-[14px]'>Activities</p>
            <div className="flex flex-col gap-2 mt-2">
                {activities.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                        {/* Dynamic icon */}
                        {item.iconType === "img" ? (
                            <img src={item.icon} alt="icon" className="w-8 h-8" />
                        ) : (
                            <div className="w-10 h-10">{item.icon}</div>
                        )}

                        {/* Text */}
                        <div>
                            <p className="truncate w-50 dark:text-white text-[14px]">
                                {item.text}
                            </p>
                            <span className=" dark:text-gray-400 text-[12px]">
                                {item.time}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Activities;