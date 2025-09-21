import React from "react";
import categories from "../models/categories";


function FilterBar({ selectedCategory, onSelectCategory }) {
    return (
        <div>
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    style={{
                        background: selectedCategory === category ? "#2563eb" : "#fff",
                        color: selectedCategory === category ? "#fff" : "#2563eb",
                        border: "1px solid #2563eb",
                        borderRadius: "4px",
                        margin: "4px",
                        padding: "8px 16px",
                        cursor: "pointer"
                    }}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}

export default FilterBar;