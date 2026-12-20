
import PageLayout from "../components/PageLayout";

const Gallery = () => {
  const photos = [
  {
    image: "photo-1509062522246-3755977927d7",
    title: "Classroom Learning",
    effect: "hover:rotate-1",
  },
  {
    image: "photo-1503676260728-1c00da094a0b",
    title: "Student Activities",
    effect: "hover:-rotate-1",
  },
  {
    image: "photo-1427504494785-3a9ca7044f45",
    title: "Group Learning",
    effect: "hover:scale-[1.03]",
  },
  {
    image: "photo-1529390079861-591de354faf5",
    title: "School Events",
    effect: "hover:-translate-y-2",
  },
  {
    image: "photo-1503454537195-1dcabb73ffb9",
    title: "Creative Moments",
    effect: "hover:rotate-1",
  },
  {
    image: "photo-1580582932707-520aed937b7b",
    title: "School Environment",
    effect: "hover:scale-[1.03]",
  },
  {
    image: "photo-1497633762265-9d179a990aa6",
    title: "Reading & Learning",
    effect: "hover:-rotate-1",
  },
  {
    image: "photo-1516321318423-f06f85e504b3",
    title: "Digital Learning",
    effect: "hover:rotate-1",
  },
  {
    image: "photo-1532094349884-543bc11b234d",
    title: "Science Experiments",
    effect: "hover:scale-[1.03]",
  },
  {
    image: "photo-1523240795612-9a054b0db644",
    title: "Student Teamwork",
    effect: "hover:-translate-y-2",
  },
  {
    image: "photo-1516627145497-ae6968895b74",
    title: "Fun Activities",
    effect: "hover:rotate-1",
  },
  {
    image: "photo-1475721027785-f74eccf877e2",
    title: "School Celebrations",
    effect: "hover:-rotate-1",
  },
  {
    image: "photo-1574629810360-7efbbe195018",
    title: "Sports & Fitness",
    effect: "hover:scale-[1.03]",
  },
  {
    image: "photo-1516321497487-e288fb19713f",
    title: "Creative Projects",
    effect: "hover:-translate-y-2",
  },
  {
    image: "photo-1509062522246-3755977927d7",
    title: "Learning Together",
    effect: "hover:rotate-1",
  },
];

  return (
    <PageLayout
      title="School Gallery"
      subtitle="Memories, Learning and Celebrations"
    >
      {/* Gallery Heading */}
      <div className="text-center mb-12">
        <p className="text-orange-500 font-bold tracking-widest">
          OUR MEMORIES
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-violet-900 mt-3">
          Moments at Raynott
        </h2>

        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
          Explore the wonderful moments, activities and experiences
          that make our school special.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {photos.map((photo, i) => (
          <div
            key={i}
            style={{ animationDelay: `${i * 120}ms` }}
            className={`group relative overflow-hidden rounded-2xl
            bg-white p-2
            border border-slate-100
            shadow-lg shadow-violet-200/60
            hover:shadow-2xl hover:shadow-violet-400/50
            hover:border-violet-300
            transition-all duration-500 ease-out
            animate-gallery
            ${photo.effect}`}
          >

            {/* Top Violet Blue Highlight */}
            <div
              className="absolute top-0 left-0 w-full h-1.5 z-20
              bg-gradient-to-r from-violet-600 via-blue-500 to-violet-600"
            ></div>

            {/* Image */}
            <div className="relative overflow-hidden rounded-xl">
              <img
                className="w-full h-64 object-cover
                group-hover:scale-110
                transition-transform duration-700 ease-out"
                src={`https://images.unsplash.com/${photo.image}?w=700`}
                alt={photo.title}
                loading="lazy"
              />

              {/* Image Overlay */}
              <div
                className="absolute inset-0
                bg-gradient-to-t from-violet-950/80 via-transparent to-transparent
                opacity-0 group-hover:opacity-100
                transition-opacity duration-500"
              ></div>

              {/* Image Title */}
              <div
                className="absolute bottom-0 left-0 w-full p-5
                translate-y-5 opacity-0
                group-hover:translate-y-0 group-hover:opacity-100
                transition-all duration-500"
              >
                <h3 className="text-white text-lg font-bold">
                  {photo.title}
                </h3>

                <div className="w-12 h-1 bg-orange-500 rounded-full mt-2"></div>
              </div>
            </div>

          </div>
        ))}

      </div>
    </PageLayout>
  );
};

export default Gallery;
