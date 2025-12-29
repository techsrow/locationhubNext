
"use client";


import { useState } from "react";
import Image from "next/image";

const sets = [
  { title: "Rajwada", image: "/sets/w3mehfil_4.jpg" },
  { title: "Lawn", image: "/sets/w1mashaal-e-hisr_1.jpg" },
  { title: "Western Greece", image: "/sets/w1garden-baha_1.jpg" },
  { title: "Library", image: "/sets/w1movie-night_4.jpg" },
  { title: "Royal Room", image: "/sets/w6candle-cluster_12.jpg" },
  
 
  

  

  


  // 👉 Add remaining items up to 30
];



export default function Page() {

  const [showAll, setShowAll] = useState(false);
  
    const visibleSets = showAll ? sets : sets.slice(0, 30);
  
   
    
  return (
    <section className="px-6 md:px-[120px] py-7 bg-white">
         {/* Heading */}
        
   
         {/* Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
           {visibleSets.map((set, index) => (
             <div key={index} className="relative overflow-hidden">
               <Image
                 src={set.image}
                 alt={set.title}
                 width={800}
                 height={500}
                 className="w-full h-[260px] object-cover"
               />
   
               {/* Title */}
               <div className="absolute btntext bottom-3 left-1/2 -translate-x-1/2 bg-black/60 px-6 py-2">
                 <span className="text-white text-sm font-[600]">
                   {set.title}
                 </span>
               </div>
             </div>
           ))}
         </div>
   
         {/* Load More Button */}
         {!showAll && sets.length > 6 && (
           <div className="text-center mt-10">
             <button
               onClick={() => setShowAll(true)}
               className="bg-[#ff8c1a] text-white px-8 py-3 font-[600] hover:bg-[#e57c14] transition"
             >
               Load More
             </button>
           </div>
         )}
       </section>
  );
}
