import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // optional icons

function Pagination({ totalPages = 5 }) {
  const [currentPage, setCurrentPage] = useState(1);

  const goPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-start md:justify-end space-x-2 mt-4">
      {/* Left arrow */}
      <button
        onClick={goPrev}
        className="px-2 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Page numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <button
          key={num}
          onClick={() => setCurrentPage(num)}
          className={`px-3 py-1  rounded ${
            currentPage === num
              ? "bg-[#1C1C1C0D] dark:text-white"
              : "hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
        >
          {num}
        </button>
      ))}

      {/* Right arrow */}
      <button
        onClick={goNext}
        className="px-2 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

export default Pagination;
