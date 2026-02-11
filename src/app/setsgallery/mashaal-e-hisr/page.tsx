import Image from "next/image";

export default function MashaalEHisrPage() {
  return (
    <div className="bg-[#f3f0f2] min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">

        {/* Details Section */}
        <div className="mb-8 text-[#74405B]">
          <ul className="list-disc pl-6 space-y-2 text-[16px] font-medium">
            <li>Setup – Mashaal E Hisr</li>
            <li>Cost – 1,000 INR</li>
            <li>Time to setup – 30 mins</li>
          </ul>
        </div>

        {/* Images Section */}
        <div className="space-y-8">
          <Image
            src="/images/w1mashaal-e-hisr_1.jpg"
            alt="Mashaal-E-Hisr Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />

          <Image
            src="/images/w2mashaal-e-hisr_2.jpg"
            alt="Mashaal-E-Hisr Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />

          <Image
            src="/images/w3mashaal-e-hisr_3.jpg"
            alt="Mashaal-E-Hisr Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />

         
        </div>

      </div>
    </div>
  );
}
