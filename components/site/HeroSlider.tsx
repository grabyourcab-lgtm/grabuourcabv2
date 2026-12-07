// // "use client";
// // import { useEffect, useState } from "react";

// // const SLIDES = [
// //   {
// //     img: "/slider-hero/hero_large.png",
// //     mobileImg: "/slider-hero/mobile1.jpeg",
// //     tag: "10 Years · 24/7",
// //     title: "Doorstep to the skies we take you everywhere",
// //     sub: "Self Drive Car, Taxi & Cab Service, Tempo Traveller, Luxury Bus, Special Taxi Service",
// //   },

// // ];

// // export default function HeroSlider() {
// //   const [i, setI] = useState(0);

// //   useEffect(() => {
// //     const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 4500);
// //     return () => clearInterval(t);
// //   }, []);

// //   return (
// //     <div className="slider">
// //       <div className="slides" style={{ transform: `translateX(-${i * 100}%)` }}>
// //         {SLIDES.map((s) => (
// //           <div className="slide" key={s.img}>
// //             <picture>
// //               {/* mobile image: screens up to 767px */}
// //               <source media="(max-width: 767px)" srcSet={s.mobileImg} />
// //               {/* default/desktop image */}
// //               <img src={s.img} alt={s.title} />
// //             </picture>
// //             <div className="cap">
// //               <div className="in"  style={{
// //     transform: "translateY(-120px)",
// //   }}>
// //                 <small>{s.tag}</small>
// //                 <h1 style={{
// //                   fontSize:30,
// //                   color:"white"
// //                 }}>{s.title}</h1>
// //                 <p style={{
// //                   fontSize:20
// //                 }}>{s.sub}</p>
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //       <div className="dots">
// //         {SLIDES.map((_, d) => (
// //           <button
// //             key={d}
// //             className={d === i ? "active" : ""}
// //             onClick={() => setI(d)}
// //             aria-label={`Slide ${d + 1}`}
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// "use client";
// import { useEffect, useState } from "react";

// const SLIDES = [
//   {
//     img: "/slider-hero/hero_large.png",
//     tag: "10 Years · 24/7",
//     title: "Doorstep to the skies we take you everywhere",
//     sub: "Self Drive Car, Taxi & Cab Service, Tempo Traveller, Luxury Bus, Special Taxi Service",
//   },
// ];

// export default function HeroSlider() {
//   const [i, setI] = useState(0);

//   useEffect(() => {
//     const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 4500);
//     return () => clearInterval(t);
//   }, []);

//   return (
//     <div className="slider">
//       <div className="slides" style={{ transform: `translateX(-${i * 100}%)` }}>
//         {SLIDES.map((s) => (
//           <div className="slide" key={s.img}>
//             <img src={s.img} alt={s.title} />
//             <div className="cap">
//               <div className="in" style={{ transform: "translateY(-120px)" }}>
//                 <small>{s.tag}</small>
//                 <h1 style={{ fontSize: 30, color: "white" }}>{s.title}</h1>
//                 <p style={{ fontSize: 20 }}>{s.sub}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="dots">
//         {SLIDES.map((_, d) => (
//           <button
//             key={d}
//             className={d === i ? "active" : ""}
//             onClick={() => setI(d)}
//             aria-label={`Slide ${d + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    img: "/slider-hero/hero_large.png",
    tag: "10 Years · 24/7",
    title: "Doorstep to the skies we take you everywhere",
    sub: "Self Drive Car, Taxi & Cab Service, Tempo Traveller, Luxury Bus, Special Taxi Service",
  },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 767);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (SLIDES.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#1e293b",
        width: "100%",
      }}
    >
      {/* slides track */}
      <div
        style={{
          display: "flex",
          transition: "transform .6s ease",
          transform: `translateX(-${i * 100}%)`,
        }}
      >
        {SLIDES.map((s) => (
          <div
            key={s.img}
            style={{
              flex: "0 0 100%",
              position: "relative",
              height: isMobile ? 420 : 480,
            }}
          >
            <img
              src={s.img}
              alt={s.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />

            {/* overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isMobile
                  ? "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.65))"
                  : "linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.15) 60%, transparent)",
              }}
            />

            {/* caption */}
            <div
              style={{
                position: "absolute",
                zIndex: 2,
                left: 0,
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              <div
                style={{
                  maxWidth: 1200,
                  margin: "0 auto",
                  padding: "0 20px",
                  color: "#fff",
                  textAlign: isMobile ? "center" : "left",
                }}
              >
                <small
                  style={{
                    display: "inline-block",
                    background: "#9F1C33",
                    padding: "5px 14px",
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                    borderRadius: 3,
                  }}
                >
                  {s.tag}
                </small>

                <h2
                  style={{
                    color: "#fff",
                    fontSize: isMobile ? 26 : 46,
                    fontWeight: 700,
                    maxWidth: "22ch",
                    lineHeight: 1.15,
                    margin: isMobile ? "0 auto" : 0,
                    textShadow: "0 2px 12px rgba(0,0,0,.35)",
                  }}
                >
                  {s.title}
                </h2>

                <p
                  style={{
                    color: "rgba(255,255,255,.9)",
                    marginTop: 10,
                    marginBottom: 0,
                    marginLeft: isMobile ? "auto" : 0,
                    marginRight: isMobile ? "auto" : 0,
                    maxWidth: "52ch",
                    fontSize: isMobile ? 15 : 18,
                    lineHeight: 1.5,
                  }}
                >
                  {s.sub}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* dots */}
      {SLIDES.length > 1 && (
        <div
          style={{
            position: "absolute",
            zIndex: 3,
            bottom: 18,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
          }}
        >
          {SLIDES.map((_, d) => (
            <button
              key={d}
              onClick={() => setI(d)}
              aria-label={`Slide ${d + 1}`}
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                border: `2px solid ${d === i ? "#e11d2e" : "#fff"}`,
                background: d === i ? "#e11d2e" : "transparent",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}