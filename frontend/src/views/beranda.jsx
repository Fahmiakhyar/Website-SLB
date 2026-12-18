import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const menuBelajar = [
  {
    title: "Materi",
    description: "Belajar memahami kosakata benda.",
    button: "Belajar sekarang",
    img: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795272966/Belajar_Kosakata_Benda_Ceria_1.png",
    link: "/materi",
  },
  {
    title: "Abjad",
    description: "Belajar huruf A-Z dengan bahasa isyarat.",
    button: "Belajar sekarang",
    img: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795272966/Learn_Alphabet_with_Sign_Language_1.png",
    link: "/abjad",
  },
  {
    title: "Latihan",
    description: "Latihan mengenal kosakata benda.",
    button: "Latihan sekarang",
    img: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795272966/Kartu_Kuis_Edukasi_Ceria_2.png",
    link: "/latihan",
  },
];

export default function Beranda() {
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0); // Menyimpan menu yang sedang aktif (mulai dari 0)

  const handleNavigate = (link) => {
    if (isExiting) return;

    setIsExiting(true);

    setTimeout(() => {
      navigate(link);
    }, 900);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isExiting) return;

      if (e.key === "ArrowRight") {
        // Pindah ke kanan, jika sudah di ujung kanan balik ke awal (0)
        setActiveIndex((prev) => (prev + 1) % menuBelajar.length);
      } else if (e.key === "ArrowLeft") {
        // Pindah ke kiri, jika sudah di awal (0) pindah ke ujung kanan
        setActiveIndex(
          (prev) => (prev - 1 + menuBelajar.length) % menuBelajar.length,
        );
      } else if (e.key === "Enter") {
        // Masuk ke halaman menu yang sedang dipilih
        handleNavigate(menuBelajar[activeIndex].link);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  },);

  return (
    <div
      className={`landing-page min-h-screen bg-[#fff9ef] font-sans ${
        isExiting ? "page-exit" : "page-enter"
      }`}
    >
      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl px-6 pt-8 sm:px-8 sm:pt-5">
        {/* Heading */}
        <section className="mb-5">
          <h1 className="text-[23px] font-bold leading-tight text-[#174d45] sm:text-[40px]">
            Ayo mulai belajar!
          </h1>

          <p className="mt-1 text-[14px] text-[#214f49] sm:text-[20px]">
            Pilih salah satu menu di bawah ini 
          </p>
        </section>

        {/* Menu Cards */}
        <section className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-3 sm:gap-4">
          {menuBelajar.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={item.link}
                onMouseEnter={() => setActiveIndex(index)} // Sinkron dengan hover mouse
                className={`flex min-h-42.5 flex-col items-center justify-between rounded-2xl border bg-white px-3 py-3 text-center transition duration-200 ${
                  isActive
                    ? "-translate-y-1 border-[#278477] shadow-md ring-2 ring-[#278477]"
                    : "border-[#999b91] hover:-translate-y-1 hover:shadow-md"
                }`}
              >
                {/* Image */}
                <div className="flex h-50 w-full items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-50 w-50 object-contain"
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col items-center">
                  <h2 className="text-[25px] font-bold leading-tight text-[#174d45]">
                    {item.title}
                  </h2>

                  <p className="mt-1 max-w-32.5 text-[15px] leading-5.75 text-[#31534e]">
                    {item.description}
                  </p>
                </div>

                {/* Button */}
                <a
                  href={item.link}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.link);
                  }}
                  aria-disabled={isExiting}
                  className={`mt-3 flex w-full items-center justify-center gap-1 rounded-xl px-2 py-5 text-[15px] font-medium text-white transition focus:outline-none focus:ring-2 focus:ring-[#278477] focus:ring-offset-2 ${
                    isActive
                      ? "bg-[#1c6b60]"
                      : "bg-[#278477] hover:bg-[#1c6b60]"
                  } ${isExiting ? "pointer-events-none" : ""}`}
                >
                  {item.button}
                  <span className="text-base leading-none">›</span>
                </a>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
