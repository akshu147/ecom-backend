const serachprodut = (req, res) => {
  try {
    const query = req.query.name?.toLowerCase()
    console.log(query)
    if (!query) return res.status({ message: 'please enter search query' })

    const products = [
      { id: 1, name: 'Apple iPhone 15' },
      { id: 2, name: 'Samsung Galaxy S24' },
      { id: 3, name: 'OnePlus 12' },
      { id: 4, name: 'MacBook Pro' },
      { id: 5, name: 'Dell XPS Laptop' }
    ]

    const results = products.filter(p => p.name.toLowerCase().includes(query))
    res.status(200).json({ message: 'success', results })
  } catch (err) {
    res.status(500).json({ message: 'server issue?' })
    console.log(err.message)
  }
}
module.exports = { serachprodut }

// import express from "express";
// import Product from "../models/Product.js";

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const query = req.query.q;
//     if (!query) return res.json([]);

//     const products = await Product.find({
//       name: { $regex: query, $options: "i" }
//     }).limit(5);

//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: "Something went wrong" });
//   }
// });

// export default router;

// import { useState, useEffect } from "react";

// export default function SearchBar() {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);

//   useEffect(() => {
//     const fetchSuggestions = async () => {
//       if (query.length < 2) {
//         setSuggestions([]);
//         return;
//       }

//       try {
//         const res = await fetch(`/api/search?q=${query}`);
//         const data = await res.json();
//         setSuggestions(data);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     const delay = setTimeout(fetchSuggestions, 300);
//     return () => clearTimeout(delay);
//   }, [query]);

//   return (
//     <div className="relative w-64">
//       <input
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         placeholder="Search..."
//         className="w-full border p-2 rounded"
//       />

//       {suggestions.length > 0 && (
//         <ul className="absolute left-0 right-0 bg-white shadow-lg border mt-1 z-10">
//           {suggestions.map((item) => (
//             <li
//               key={item._id}
//               className="p-2 hover:bg-gray-200 cursor-pointer"
//               onClick={() => setQuery(item.name)}
//             >
//               {item.name}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
