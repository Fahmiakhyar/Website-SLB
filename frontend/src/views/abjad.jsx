import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

// =====================================
// DATA GAMBAR ABJAD A-Z
// =====================================

const imageUrls = {
  A: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334915/A.png",
  B: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334915/B.png",
  C: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334917/C.png",
  D: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334917/D.png",
  E: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334915/E.png",
  F: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334917/F.png",
  G: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334917/G.png",
  H: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334918/H.png",
  I: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334917/I.png",
  J: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334919/J.png",
  K: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334919/K.png",
  L: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334919/L.png",
  M: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334917/M.png",
  N: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334918/N.png",
  O: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334918/O.png",
  P: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334920/P.png",
  Q: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334920/Q.png",
  R: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334915/R.png",
  S: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334915/S.png",
  T: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334920/T.png",
  U: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334915/U.png",
  V: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334920/V.png",
  W: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334921/W.png",
  X: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334921/X.png",
  Y: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334922/Y.png",
  Z: "https://res.cloudinary.com/yzlryyr3/image/upload/v1795334922/Z.png",
};

// =====================================
// DATA ABJAD
// =====================================

const abjadList = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  .split("")
  .map((letter, index) => ({
    id: index + 1,
    letter,
    image: imageUrls[letter],
  }));

// =====================================
// KOMPONEN ABJAD
// =====================================

export default function Abjad() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);

  // State navigasi keyboard
  const [activeIndex, setActiveIndex] = useState(0); // Index huruf di halaman aktif
  const [focusArea, setFocusArea] = useState("grid"); // "grid" atau "pagination"
  const [focusedPage, setFocusedPage] = useState(1); // Tombol pagination yang disorot

  // Jumlah huruf setiap halaman dan kolom grid
  const itemsPerPage = 12;
  const cols = 6;

  // Total halaman
  const totalPages = Math.ceil(abjadList.length / itemsPerPage);

  // Mengambil data berdasarkan halaman
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedAbjad = abjadList.slice(startIndex, startIndex + itemsPerPage);

  // Mempertahankan jumlah slot grid sebanyak 12
  const gridAbjad = Array.from(
    { length: itemsPerPage },
    (_, index) => displayedAbjad[index] ?? null,
  );

  // =====================================
  // FUNGSI PAGINATION
  // =====================================

  const handlePageChange = (page, nextActiveIndex = 0) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setFocusedPage(page);
      setActiveIndex(nextActiveIndex);
    }
  };

  // =====================================
  // NAVIGASI KEYBOARD
  // =====================================

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Kembali ke Beranda dengan Backspace
      if (e.key === "Backspace") {
        e.preventDefault();
        navigate("/beranda");
        return;
      }

      // Saat fokus di area Pagination
      if (focusArea === "pagination") {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setFocusedPage((prev) => (prev < totalPages ? prev + 1 : 1));
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setFocusedPage((prev) => (prev > 1 ? prev - 1 : totalPages));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setFocusArea("grid");
          // Pastikan activeIndex tidak melebihi jumlah huruf di halaman ini
          setActiveIndex((prev) => Math.min(prev, displayedAbjad.length - 1));
        } else if (e.key === "Enter") {
          e.preventDefault();
          handlePageChange(focusedPage, 0);
          setFocusArea("grid");
        }
        return;
      }

      // Saat fokus di area Grid Abjad
      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (activeIndex < displayedAbjad.length - 1) {
          setActiveIndex((prev) => prev + 1);
        } else if (currentPage < totalPages) {
          handlePageChange(currentPage + 1, 0); // Pindah ke halaman berikutnya
        } else {
          handlePageChange(1, 0); // Kembali ke halaman 1 huruf A
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (activeIndex > 0) {
          setActiveIndex((prev) => prev - 1);
        } else if (currentPage > 1) {
          const prevStart = (currentPage - 2) * itemsPerPage;
          const prevCount = abjadList.slice(
            prevStart,
            prevStart + itemsPerPage,
          ).length;
          handlePageChange(currentPage - 1, prevCount - 1); // Ke huruf terakhir di halaman sebelumnya
        } else {
          const lastStart = (totalPages - 1) * itemsPerPage;
          const lastCount = abjadList.slice(
            lastStart,
            lastStart + itemsPerPage,
          ).length;
          handlePageChange(totalPages, lastCount - 1); // Ke huruf Z
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (activeIndex + cols < displayedAbjad.length) {
          setActiveIndex((prev) => prev + cols); // Turun 1 baris
        } else {
          setFocusArea("pagination"); // Pindah ke tombol pagination
          setFocusedPage(currentPage);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (activeIndex - cols >= 0) {
          setActiveIndex((prev) => prev - cols); // Naik 1 baris
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = displayedAbjad[activeIndex];
        if (selected) {
          navigate(`/detail-abjad?huruf=${selected.letter}`);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  },);

  // =====================================
  // TAMPILAN
  // =====================================

  return (
    <div className="flex min-h-screen flex-col bg-[#fff9ef] font-sans">
      <main className="mx-auto w-full max-w-6xl flex-1 px-4.5 pt-5 pb-5 sm:px-8">
        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <section className="mb-2 flex items-start justify-between gap-2">
          {/* JUDUL */}

          <div className="min-w-0">
            <h1 className="text-[18px] font-bold leading-tight text-[#174d45] sm:text-[30px]">
              Abjad A - Z
            </h1>

            <p className="mt-1 text-[12px] leading-tight text-[#214f49] sm:text-base">
              Pilih huruf untuk melihat isyarat dan contoh benda.
            </p>
          </div>

          {/* TOMBOL KEMBALI */}

          <Link
            to="/beranda"
            className="mt-0.5 flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#278477] px-3 py-1.5 text-[10px] font-medium text-white transition hover:bg-[#1c6b60] active:scale-95 sm:px-5 sm:py-2 sm:text-[15px]"
          >
            <span className="me-2">‹</span>
            Kembali
          </Link>
        </section>

        {/* ================================= */}
        {/* GRID ABJAD */}
        {/* ================================= */}

        <section className="grid grid-cols-6 gap-x-1.5 gap-y-2 sm:gap-x-3 sm:gap-y-3">
          {gridAbjad.map((item, index) => {
            const isActive = focusArea === "grid" && activeIndex === index;

            return item ? (
              <Link
                key={item.id}
                to={`/detail-abjad?huruf=${item.letter}`}
                onMouseEnter={() => {
                  setFocusArea("grid");
                  setActiveIndex(index);
                }}
                className="group flex min-w-0 flex-col items-center gap-1"
              >
                {/* GAMBAR ISYARAT */}
                <div
                  className={`flex aspect-[1.35/1] w-full items-center justify-center overflow-hidden rounded-[11px] border bg-white shadow-sm transition duration-200 ${
                    isActive
                      ? "-translate-y-0.5 border-[#278477] shadow-md ring-2 ring-[#278477]"
                      : "border-[#a4a99e] group-hover:-translate-y-0.5 group-hover:shadow-md"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`Isyarat huruf ${item.letter}`}
                    loading="lazy"
                    className={`h-full w-full object-contain p-1 transition duration-200 ${
                      isActive ? "scale-105" : "group-hover:scale-105"
                    }`}
                  />
                </div>

                {/* LABEL HURUF */}
                <span className="flex h-5 min-w-7.5 items-center justify-center rounded-full bg-[#f8d568] px-3 text-[11px] font-bold text-[#000000] sm:h-6 sm:min-w-9 sm:text-[15px]">
                  {item.letter}
                </span>
              </Link>
            ) : (
              // SLOT KOSONG AGAR POSISI PAGINATION TETAP
              <div
                key={`empty-${index}`}
                aria-hidden="true"
                className="invisible flex min-w-0 flex-col items-center gap-1"
              >
                <div className="aspect-[1.35/1] w-full rounded-[11px]" />

                <span className="h-5 min-w-7.5 sm:h-6 sm:min-w-9">&nbsp;</span>
              </div>
            );
          })}
        </section>

        {/* ================================= */}
        {/* PAGINATION */}
        {/* ================================= */}

        <nav
          aria-label="Pagination abjad"
          className="mt-3 flex items-center justify-center gap-1.5 sm:mt-5"
        >
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => {
              const isPageFocused =
                focusArea === "pagination" && focusedPage === page;

              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => {
                    handlePageChange(page, 0);
                    setFocusArea("grid");
                  }}
                  onMouseEnter={() => {
                    setFocusArea("pagination");
                    setFocusedPage(page);
                  }}
                  aria-label={`Halaman ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-6 w-8 items-center justify-center rounded-full border text-[9px] font-medium transition duration-200 active:scale-95 sm:h-9 sm:w-10 sm:text-sm ${
                    currentPage === page
                      ? "border-[#278477] bg-[#278477] text-white"
                      : "border-[#278477] bg-transparent text-[#278477] hover:bg-[#e3f0eb]"
                  } ${
                    isPageFocused
                      ? "scale-110 ring-2 ring-[#174d45] ring-offset-2"
                      : ""
                  }`}
                >
                  {page}
                </button>
              );
            },
          )}
        </nav>
      </main>
    </div>
  );
}
