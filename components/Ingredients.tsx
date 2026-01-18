import Image from "next/image";

const ingredients = [
  {
    name: "Roasted Peanuts",
    desc: "Crunchy, premium quality nuts selected by AI for maximum energy.",
    image: "/peanut.png", // Make sure to add this image later
    color: "bg-orange-100",
    textColor: "text-orange-800"
  },
  {
    name: "Golden Caramel",
    desc: "Gooey, rich caramel layer that melts in your mouth instantly.",
    image: "/caramel2.png",
    color: "bg-yellow-100",
    textColor: "text-yellow-800"
  },
  {
    name: "Soft Nougat",
    desc: "The fluffy foundation that balances the crunch with softness.",
    image: "/nougat3.jpeg",
    color: "bg-gray-100",
    textColor: "text-gray-800"
  }
];

export default function Ingredients() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-snickersBlue mb-4">
            WHAT'S <span className="text-snickersRed">INSIDE?</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Deconstructed by AI. Perfected by nature. See what makes the new Snickers limitless.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ingredients.map((item, index) => (
            <div key={index} className={`relative group p-8 rounded-3xl ${item.color} hover:scale-105 transition-all duration-500 cursor-pointer shadow-xl`}>
              {/* Image Placeholder Circle */}
              <div className="h-40 w-40 mx-auto bg-white rounded-full shadow-inner flex items-center justify-center mb-6 overflow-hidden relative">
                 {/* Once you have images, uncomment the line below */}
                 { <Image src={item.image} alt={item.name} width={120} height={120} className="object-contain" /> }
                 <span className="text-4xl"></span> {/* Temporary Icon */}
              </div>
              
              <h3 className={`text-2xl font-bold mb-2 ${item.textColor}`}>{item.name}</h3>
              <p className="text-gray-600 font-medium">{item.desc}</p>
              
              {/* Hover Effect Line */}
              <div className="absolute bottom-0 left-0 w-0 h-2 bg-snickersRed group-hover:w-full transition-all duration-500 rounded-b-3xl"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}