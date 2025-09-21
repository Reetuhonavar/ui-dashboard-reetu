import React from "react";

const products = [
  { name: "ASOS Ridley High Waist", price: "$79.49", qty: 82, amount: "$6,518.18" },
  { name: "Marco Lightweight Shirt", price: "$128.50", qty: 37, amount: "$4,754.50" },
  { name: "Half Sleeve Shirt", price: "$39.99", qty: 64, amount: "$2,559.36" },
  { name: "Lightweight Jacket", price: "$20.00", qty: 184, amount: "$3,680.00" },
  { name: "Marco Shoes", price: "$79.49", qty: 64, amount: "$1,965.81" },
];

function TopSellingProducts() {
  return (
    <div className="dark:bg-black-900 p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold text-lg mb-4 text-white-800 dark:text-slate-100">
        Top Selling Products
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-500 dark:text-gray-400 text-sm">
              <th className="pb-2">Name</th>
              <th className="pb-2">Price</th>
              <th className="pb-2">Quantity</th>
              <th className="pb-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr
                key={index}
                className="text-gray-500 dark:text-gray-400 text-sm"
              >
                <td className="py-3 px-2 font-medium">{item.name}</td>
                <td className="py-3 px-2">{item.price}</td>
                <td className="py-3 px-2">{item.qty}</td>
                <td className="py-3 px-2">{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TopSellingProducts;
