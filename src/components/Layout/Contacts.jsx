import React from 'react'

function Contacts() {
    const contacts = [
        {
            text: "Natali Craig",
            iconType: "img",
            icon: "assets/contacts/contact-1.webp",
        },
        {
            text: "Drew Cano",
            iconType: "img",
            icon: "assets/contacts/contact-2.webp"
        },
        {
            text: "Orlando Diggs",
            iconType: "img",
            icon: "assets/contacts/contact-3.webp",
        },
        {
            text: "Andi Lane",
            iconType: "img",
            icon: "assets/contacts/contact-4.webp",
        },
        {
            text: "Kate Morrison",
            iconType: "img",
            icon: "assets/contacts/contact-5.webp",
        },
         {
            text: "Koray Okumus",
            iconType: "img",
            icon: "assets/contacts/contact-6.webp",
        },
    ];
    return (
        <div className="dark:bg-black backdrop-blur-xl py-4 "><p className='font-[600] text-[14px]'>Contacts</p>
            <div className="flex flex-col gap-2 mt-2">
                {contacts.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                        {/* Dynamic icon */}
                        {item.iconType === "img" ? (
                            <img src={item.icon} alt="icon" className="w-8 h-8" />
                        ) : (
                            <div className="w-10 h-10">{item.icon}</div>
                        )}

                        {/* Text */}
                        <div>
                            <p className="truncate w-64 dark:text-white text-[14px]">
                                {item.text}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Contacts
