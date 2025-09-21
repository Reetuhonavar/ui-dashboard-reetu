import React from "react";
import Activities from "./Activities";
import Contacts from "./Contacts";

function Notifications({ notiBarCollapsed }) {
  const notifications = [
    {
      text: "You have a bug that needs to be fixed.",
      time: "Just now",
      iconType: "img",
      icon: "assets/noti/noti-1.webp",
    },
    {
      text: "New user registered",
      time: "59 minutes ago",
      iconType: "img",
      icon: "assets/noti/noti-2.webp",
    },
    {
      text: "You have a bug that needs to be fixed.",
      time: "12 hours ago",
      iconType: "img",
      icon: "assets/noti/noti-1.webp",
    },
    {
      text: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
      iconType: "img",
      icon: "assets/noti/noti-3.webp",
    },
  ];

  return (
    <div
      className={`${
        notiBarCollapsed ? "w-0" : "w-72"
      } transition-all duration-300 ease-in-out dark:bg-black-900/80 dark:border-slate-700/50 flex flex-col p-4 relative z-10`}
    >
      {!notiBarCollapsed && (
        <>
          <p className="font-[600] text-[14px]">Notification</p>

          {/* Notifications */}
          <div className="flex flex-col gap-2 mt-4">
            {notifications.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                {item.iconType === "img" ? (
                  <img src={item.icon} alt="icon" className="w-10 h-10" />
                ) : (
                  <div className="w-10 h-10">{item.icon}</div>
                )}
                <div>
                  <p className="truncate w-[180px] dark:text-white text-[14px]">
                    {item.text}
                  </p>
                  <span className="dark:text-gray-400 text-[12px]">
                    {item.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Activities */}
          <Activities />

          {/* Contacts */}
          <Contacts />
        </>
      )}
    </div>
  );
}

export default Notifications;
