
"use client";


import { useState } from "react";
import Image from "next/image";
import Link from "next/link";


const sets = [
  { title: "Rajwada", image: "/sets/w3mehfil_4.jpg", href: "/setsgallery/mehfil"  },
  { title: "Mashaal E Hisr", image: "/sets/w1mashaal-e-hisr_1.jpg",href: "/setsgallery/mashaal-e-hisr"  },
  { title: "Garden Baha", image: "/sets/w1garden-baha_1.jpg",href: "/setsgallery/garden-baha"  },
  { title: "Movie Night", image: "/sets/w1movie-night_4.jpg",href: "/setsgallery/movie-night"  },
  { title: "Candle Cluster", image: "/sets/w6candle-cluster_12.jpg",href: "/setsgallery/candle-cluster"  },
  
 
  

  																	

  


  // 👉 Add remaining items up to 30
];



export default function Page() {

  const [showAll, setShowAll] = useState(false);
  
    const visibleSets = showAll ? sets : sets.slice(0, 30);
  
   
    
  return (
    <section className="px-2 md:px-[120px] py-10 bg-white ">
         {/* Heading */}
        
   
         {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
  {visibleSets.map((set, index) => (
    <Link
      key={index}
      href={set.href}
      className="relative overflow-hidden block group"
    >
      <Image
        src={set.image}
        alt={set.title}
        width={800}
        height={500}
        className="w-full h-[260px] object-cover group-hover:scale-105 transition duration-500"
      />

      {/* Title */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/30 px-6 py-2 setupbtn">
        <span className="text-white text-sm font-semibold ">
          {set.title}
        </span>
      </div>
    </Link>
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
