import Image from "next/image";

export default function MehfilPage() {
  return (
    <div className="bg-[#f3f0f2] min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">

        {/* Details Section */}
        <div className="mb-8 text-[#74405B]">
          <ul className="list-disc pl-6 space-y-2 text-[16px] font-medium">
            <li>Setup – Mehfil</li>
            <li>Cost – 3,000 INR</li>
            <li>Time to setup – 30 mins</li>
          </ul>
        </div>

        {/* Images Section */}
        <div className="space-y-8">
          <Image
            src="/images/w1mehfil_5.jpg"
            alt="Mehfil Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />

          <Image
            src="/images/w2mehfil_1.jpg"
            alt="Mehfil Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />

          <Image
            src="/images/w3mehfil_4.jpg"
            alt="Mehfil Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />

          <Image
            src="/images/w4mehfil_3.jpg"
            alt="Mehfil Setup"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>

      </div>
    </div>
  );
}
