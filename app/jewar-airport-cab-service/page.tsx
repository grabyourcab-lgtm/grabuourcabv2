
// import Footer from "@/components/site/Footer";
// import Header from "@/components/site/Header";
// import type { Metadata } from "next";
// import Link from "next/link";
// import TaxiSearch from "../taxi/page";
// import OtherServices from "@/components/sections/OtherServices";

// export const metadata: Metadata = {
//   title:
//     "Noida International Airport Taxi and car rental | Jewar Airport self drive cars & Cabs |",
//   description:
//     "Book taxi, cab and self-drive car rentals for Noida International Airport (Jewar Airport). Reliable airport transfers across Delhi NCR.",
//   alternates: {
//     canonical: "/jewar-airport-cab-service",
//   },
// };

// const pageCss = `
// /* ============================================================
//    GRAB YOUR CAB — noida-international-airport-taxi page styles
//    Maroon red #9f1c33 · slate #33414f · white/grey sections
//    ============================================================ */
// :root{
//   --red:#9f1c33;--red-dark:#7e1628;--slate:#33414f;--slate-dark:#2c2e36;
//   --ink:#212529;--text:#444;--muted:#666;--soft:#888;
//   --line:#e1e1e1;--line-2:#ddd;--bg:#ffffff;--grey:#f5f5f5;
//   --wa:#29ad00;--maxw:1200px;--r:6px;
//   --shadow:0 2px 10px rgba(0,0,0,.08);--shadow-lg:0 10px 30px rgba(0,0,0,.14);
// }
// *{margin:0;padding:0;box-sizing:border-box}
// html{scroll-behavior:smooth}
// body{font-family:"Inter","Segoe UI",Roboto,Arial,sans-serif;color:var(--text);background:var(--bg);
//   line-height:1.6;font-size:15px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
// h1,h2,h3,h4{font-family:"Poppins","Inter",sans-serif;color:var(--ink);line-height:1.25}
// a{color:inherit;text-decoration:none}
// img{max-width:100%;display:block}
// .container{max-width:var(--maxw);margin:0 auto;padding:0 20px;width:100%}
// .sec{padding:55px 0}
// .sec.grey{background:var(--grey)}

// .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:600;font-size:14px;
//   padding:11px 24px;border-radius:4px;cursor:pointer;border:1px solid transparent;font-family:inherit;
//   white-space:nowrap;text-transform:uppercase;letter-spacing:.03em;transition:all .18s}
// .btn:active{transform:translateY(1px)}
// .btn-amber{background:var(--red);color:#fff}
// .btn-amber:hover{background:var(--red-dark);box-shadow:var(--shadow)}
// .btn-dark{background:var(--slate);color:#fff}
// .btn-dark:hover{background:var(--slate-dark)}
// .btn-wa{background:var(--wa);color:#fff}
// .btn-wa:hover{background:#218a00;box-shadow:var(--shadow)}
// .btn-ghost{background:#fff;color:var(--red);border-color:var(--red)}
// .btn-ghost:hover{background:var(--red);color:#fff}

// .crumbs{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);margin-bottom:14px;flex-wrap:wrap}
// .crumbs a:hover{color:var(--red)}
// .crumbs b{color:var(--ink);font-weight:600}

// .page-hero{background:var(--slate);color:#fff;padding:44px 0}
// .page-hero .eyebrow{display:block;color:#ffb3c1;font-weight:600;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px}
// .page-hero h1{color:#fff;font-size:clamp(26px,3.8vw,40px);font-weight:700}
// .page-hero .lead{color:#cfd6dd;font-size:15px;margin-top:12px;max-width:60ch}
// .page-hero .crumbs{margin-bottom:14px;color:#aab6c0}
// .page-hero .crumbs a{color:#cfd6dd}
// .page-hero .crumbs b{color:#fff}
// .page-hero .btn-ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.5)}
// .page-hero .btn-ghost:hover{background:#fff;color:var(--slate);border-color:#fff}
// .hero-ctas{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:20px}
// .loc-pills{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
// .loc-pills span{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);
//   border-radius:3px;padding:6px 12px;font-size:12px;font-weight:600;color:#fff}

// /* ---- Jewar hero banner (image on desktop + mobile) ---- */
// .jewar-hero{
//   background-color:var(--slate);
//   background-image:url('/banners/jewar-page.png');
//   background-repeat:no-repeat;
//   background-size:cover;
//   background-position:center center;
//   position:relative;
//   width:100%;
//   height:60vh;
//   display:flex;
//   align-items:center;
//   justify-content:flex-start;
//   overflow:hidden;
// }
// /* overlay: desktop pe hidden, sirf mobile pe visible */
// .jewar-hero .hero-overlay{
//   display:none;
//   position:absolute;
//   inset:0;
//   background:rgba(0,0,0,.55);
//   z-index:0;
// }
// .jewar-hero .container{position:relative;z-index:1}
// /* desktop text color (black) */
// .jewar-hero .crumbs,
// .jewar-hero .crumbs a,
// .jewar-hero .crumbs span,
// .jewar-hero .crumbs b,
// .jewar-hero h1{color:#000}
// .page-hero.jewar-hero h1{font-size:30px}

// /* SEO content blocks */
// .seo-wrap{max-width:840px}
// .seo-block{margin-bottom:30px}
// .seo-block h2{font-size:clamp(19px,2.6vw,25px);font-weight:700;margin-bottom:12px;position:relative;padding-bottom:10px}
// .seo-block h2::after{content:"";position:absolute;left:0;bottom:0;width:54px;height:3px;background:var(--red)}
// .seo-block h3{font-size:clamp(16px,2.2vw,19px);font-weight:700;margin:18px 0 8px;color:var(--ink)}
// .seo-block p{color:var(--text);font-size:14.5px;margin-bottom:12px;line-height:1.75}
// .seo-block ul{margin:0 0 12px 20px}
// .seo-block ul li{color:var(--text);font-size:14.5px;line-height:1.8}

// .sec-head{display:block;width:100%;text-align:center;margin-bottom:34px}
// .sec-head .eyebrow{display:block;color:var(--red);font-weight:600;font-size:13px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:6px}
// .sec-head h2{font-size:clamp(24px,3.2vw,32px);font-weight:700;display:inline-block;position:relative;padding-bottom:14px}
// .sec-head h2::after{content:"";position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:70px;height:3px;background:var(--red)}
// .sec-head p{color:var(--muted);margin:12px auto 0;max-width:64ch;font-size:14.5px}

// /* service cards */
// .svc-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;width:100%;align-items:start}
// .svc-card{display:block;width:100%;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:24px 22px;box-sizing:border-box}
// .svc-card h3{display:block;width:100%;font-size:16.5px;font-weight:700;margin:0 0 10px 0;color:var(--ink);text-align:left}
// .svc-card p{display:block;width:100%;color:var(--muted);font-size:14px;line-height:1.7;margin:0;text-align:left}

// /* checklist grid */
// .check-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px 24px}
// .check-grid .item{display:flex;align-items:flex-start;gap:10px;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:12px 14px}
// .check-grid .item .dot{width:8px;height:8px;border-radius:50%;background:var(--red);margin-top:6px;flex:none}
// .check-grid .item p{color:var(--text);font-size:14px;margin:0}

// /* faq */
// .faq{display:flex;flex-direction:column;gap:10px;max-width:840px;margin:0 auto}
// .faq details{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:0 18px}
// .faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;
//   padding:15px 0;font-weight:600;font-size:14.5px;font-family:"Poppins";color:var(--ink)}
// .faq summary::-webkit-details-marker{display:none}
// .faq .chev{width:28px;height:28px;border-radius:50%;background:var(--grey);display:grid;place-items:center;flex:none;transition:transform .2s;font-weight:700;color:var(--red)}
// .faq details[open] .chev{transform:rotate(45deg)}
// .faq details p{color:var(--muted);font-size:13.5px;padding:0 0 16px;max-width:66ch}

// /* banner */
// .banner{position:relative;border-radius:var(--r);overflow:hidden;min-height:220px;display:grid;place-items:center;text-align:center;padding:50px 24px;background:var(--red)}
// .banner.alt{background:var(--slate)}
// .banner .in{position:relative;z-index:2;color:#fff;max-width:640px}
// .banner h2{font-size:clamp(22px,3.2vw,32px);font-weight:700;color:#fff}
// .banner p{color:rgba(255,255,255,.85);margin:10px 0 20px;font-size:14.5px}
// .banner .hbtns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}

// /* office / location section */
// .garage-head{margin-bottom:30px}
// .garage-head h2{font-size:clamp(22px,3vw,30px);font-weight:700;color:var(--red)}
// .garage-head hr{border:0;border-top:1px solid var(--line);margin-top:16px}
// .garage-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:30px;align-items:stretch}
// .garage-map{position:relative;border-radius:var(--r);overflow:hidden;border:1px solid var(--line);min-height:360px;background:var(--grey)}
// .garage-map iframe{width:100%;height:100%;min-height:360px;border:0;display:block}
// .garage-map .maps-link{position:absolute;top:14px;left:14px;z-index:2;background:#fff;border:1px solid var(--line);border-radius:4px;
//   padding:8px 14px;font-weight:600;font-size:13px;color:var(--red);display:inline-flex;align-items:center;gap:6px;box-shadow:var(--shadow)}
// .garage-info{display:flex;flex-direction:column;gap:26px;justify-content:center}
// .info-block{display:flex;gap:16px;align-items:flex-start}
// .info-block .ico{width:48px;height:48px;border-radius:10px;border:1.5px solid var(--red);display:grid;place-items:center;flex:none;color:var(--red)}
// .info-block .ico svg{width:20px;height:20px}
// .info-block h3{font-size:19px;font-weight:700;margin-bottom:6px}
// .info-block p{color:var(--muted);font-size:14.5px;line-height:1.6;margin:0}
// .info-block a{color:var(--muted)}
// .info-block a:hover{color:var(--red)}

// @media (max-width:1000px){
//   .svc-grid{grid-template-columns:1fr}
//   .check-grid{grid-template-columns:1fr}
//   .garage-grid{grid-template-columns:1fr}
//   .garage-map{min-height:300px}
//   .garage-map iframe{min-height:300px}
// }
// @media (max-width:620px){
//   .container{padding:0 16px}
//   .sec{padding:36px 0}
//   .page-hero{padding:32px 0}
//   .hero-ctas .btn{flex:1;padding:12px 8px;font-size:13px}
//   .banner{min-height:200px;padding:34px 16px}
//   .banner .hbtns{width:100%}
//   .banner .hbtns .btn{width:100%}
//   .garage-map{min-height:240px}
//   .garage-map iframe{min-height:240px}
//   .info-block .ico{width:42px;height:42px}
// }

// /* ---- MOBILE ONLY: banner image visible + dark overlay ON + white text ---- */
// @media (max-width: 767px) {
//   .jewar-hero{
//     height:auto;
//     min-height:50vh;
//     padding:40px 0;
//     background-size:cover;
//     background-position:center center;
//   }

//   .jewar-hero .hero-overlay{
//     display:block;
//   }

//   .jewar-hero h1,
//   .jewar-hero .crumbs,
//   .jewar-hero .crumbs a,
//   .jewar-hero .crumbs span,
//   .jewar-hero .crumbs b{
//     color:#fff !important;
//   }
// }
// `;

// const serviceUses = [
//   "Jewar Airport taxi pick up and drop off",
//   "From City to air port Transfers",
//   "Airport to city Transfers",
//   "One way cab from Airport",
//   "Round trip taxi at the airport",
//   "Airport Transfers for Families and Groups",
//   "Corporate & Business travel",
//   "Early morning and late night trips for Jewar Airport",
// ];

// const services = [
//   {
//     title: "Delhi to Jewar Airport Cab",
//     text: "A Delhi to Jewar Airport cab offers a one stop travel for air passenger across the Delhi to Jewar Airport in which you can easily travel from different parts of Delhi to Airport. You can book outstation cab for the pickup from home, hotel, office or any other place of your convenience.",
//   },
//   {
//     title: "Noida to Jewar Airport Cab",
//     text: "Travel comfortably from Noida to Noida International Airport (Jewar Airport) with Grab Your Cab. We offer reliable airport taxi services, one-way cabs, round trips, and self-drive car, luxury car rental, Tempo Travelers, Luxury Bus on rent for travelers across all major areas of Noida, including Sector 18, Sector 62, Sector 63, Sector 137, Sector 142, and Sector 150. Whether you're travelling from a residential area, corporate office, or the Noida Expressway, enjoy comfortable airport transfers, affordable fares, easy booking, and 24/7 customer support with Grab Your Cab.",
//   },
//   {
//     title: "Greater Noida to Jewar Airport Cab",
//     text: "Planning a trip from Greater Noida to Noida International Airport (Jewar Airport)? Grab Your Cab provides dependable airport cabs, one-way and round-trip taxi services, and self-drive car rentals across Greater Noida. Get easy airport transfers from Pari Chowk, Knowledge Park, Alpha, Beta, Gamma, and Greater Noida West, or Noida Extension with economic fare, simple booking process, sanitized cars, and 24/7 customer support.",
//   },
//   {
//     title: "Noida International Airport Transfer Service",
//     text: "Need a planned airport pickup or drop? Grab Your Cab provide 24 hours airport transfer services for individuals, families, corporate travellers, and groups from all the areas of Delhi NCR and Meerut. Book your vehicle in advance to avoid last time hassle for travel to or from Noida International Airport, Jewar by choosing a vehicle that suits your comfort and luggage requirements.",
//   },
//   {
//     title: "Local Taxi Service in Noida",
//     text: "Grab Your Cab offers local taxi services for customers travelling between residential areas, offices, hotels, commercial locations, from Noida International Airport. Book a cab for local travel or combine your local journey with an airport transfer.",
//   },
//   {
//     title: "Outstation Cab from Noida International Airport",
//     text: "Planning your journey outside Noida or Delhi NCR after arriving at Jewar Airport? Grab Your Cab provides outstation cab services for passengers travelling from Noida International Airport to destinations outside the local area. Choose a suitable vehicle 5 Seater or 7 Seater for individual, family, or group travel.",
//   },
//   {
//     title: "Outstation Cab from Noida International Airport",
//     text: "Looking for an economical one-way cab to or from Noida International Airport (Jewar Airport)? Why pay for a return journey when you are travelling only one way? With Grab Your Cab, you pay for the one-side distance for your one-way trip, helping you save on unnecessary return-distance charges. Whether travelling from Noida, Greater Noida, Delhi NCR, or nearby cities, book a comfortable and convenient one-way airport cab with Grab Your Cab.",
//   },
//   {
//     title: "Self Drive Cars Near Noida International Airport",
//     text: "Do you like to drive yourself? Grab Your Cab offers self-drive car rental options for customers travelling to or from Noida International Airport (Jewar Airport). Customers have option to select cars from various segment may it be Hatchback, Sedan, MiniSUV, SUV and luxury cars. We have all types of fuel and transmission both Manual and Automatic. Self-drive cars provide flexibility for business trips, family travel, local use, and longer journeys. Choose a suitable vehicle and arrange your booking in advance.",
//   },
//   {
//     title: "Luxury Car Rental at Jewar Airport (Noida Airport)",
//     text: "Grab Your Cab offers luxury car rental options for business travel, special occasions, weddings, corporate requirements, or premium airport transportation. We offer all type of luxury brand Toyota, Kia, MG, Audi, BMW, Mercedes, Jaguar, Ranger Rover, Rolls Royce, Hummer etc.according to your travel requirements and enjoy a comfortable journey to or from Noida International Airport.",
//   },
//   {
//     title: "SELF DRIVE AUTOMATIC CAR IN JEWAR AIRPORT",
//     text: "Looking for a self-drive automatic car on rent from Jewar Airport, Noida International Airport? Grab Your Cab provide self-drive automatic car rental options in all segment for customers who prefer to drive themselves after arriving at Jewar Airport. Whether you're visiting Noida, Greater Noida, Delhi NCR, travelling for business, or planning an outstation trip, you can choose an automatic self-drive car according to your travel requirements and rental duration. Book your self-drive automatic car from Noida International Airport in advance and enjoy the flexibility to travel at your own pace without depending on a taxi or chauffeur. Vehicle options are subject to availability and rental terms.",
//   },
//   {
//     title: "Tempo Traveller for Noida International Airport",
//     text: "Travelling with a larger family, group, or corporate team? A Tempo Traveller can be a practical option for airport transportation. Grab Your Cab provides all type of Tempo Traveller services for group transfers to and from Jewar Airport, helping passengers travel together with space for people and luggage. Grab your Cab provide 09 Seater, 12 Seater, 16 Seater, 18 Seater, 20 Seater, 26 Seater Tempo Travellers",
//   },
//   {
//     title: "Force Urbania for Jewar Airport",
//     text: "Seeing the popularity of Force Urbania Tempo Traveller on rent, Grab your Cab provides 09 Seater, 12 Seater, 16 Seater Tempo Traveller for all your local travel, outstation travel and Airport transfer. Force Urbania is available for airport transfers and group journeys. Book a Force Urbania for Noida International Airport travel when you need additional passenger space, comfortable seating, and room for luggage.",
//   },
//   {
//     title: "Caravan Rental Near Noida International Airport",
//     text: "Looking for a caravan for a trip, event, production, leisure journey, or special travel requirement? Grab Your Cab offers caravan rental options based on availability and booking requirements. Contact us to discuss your travel plans and vehicle requirements.",
//   },
//   {
//     title: "Luxury Bus Rental for Jewar Airport",
//     text: "For large groups, corporate teams, events, weddings, and organised travel, a luxury bus can provide a convenient group transportation solution. Grab Your Cab provides luxury bus rental services and Volvo bus for journeys to and from Noida International Airport, subject to vehicle and route availability.",
//   },
//   {
//     title: "Women-Only Taxi Service",
//     text: "Grab Your Cab is committed to maintaining the highest standards of safety, reliability, and customer care, therefore we offer, women-focused taxi service options subject to availability and advance booking for passenger who specifically are looking for woman only taxi arrangement. The Taxis are GPS enabled with SOS Emergency button and every car where only woman are travelling monitored by back office team which makes us the safest and best Cab for woman in Delhi NCR. Contact our booking team to discuss your requirements and arrange a suitable travel option.",
//   },
//   {
//     title: "Pet-Friendly Taxi Service at Jewar Airport",
//     text: "The love and care for pets is growing every day, and for many families, pets are an important part of life. Travelling without them is often not an option. However, many taxi and cab services do not allow pets, which often creates challenges for pet owners. To support animal lovers, Grab Your Cab offers pet-friendly taxi services to and from Noida International Airport (Jewar Airport). Whether you're travelling from Noida, Greater Noida, Ghaziabad, Gurgaon, Faridabad, Delhi, or anywhere in NCR, you can book a pet-friendly cab and travel comfortably with your furry companion. For a smoother journey, we recommend booking your pet-friendly airport taxi in advance and avoiding last-minute travel hassles. Because every trip is better when your pet can travel with you.",
//   },
//   {
//     title: "Self Drive Car rental with Armed Bodyguard or PSO",
//     text: "Need privacy, flexibility, and enhanced personal security while travelling? Grab Your Cab offers self-drive car rental or car rental with driver options with an Armed Bodyguard / PSO (Personal Security Officer) for clients with specialized security requirements. This service can be suitable for celebrities, social media influencers, event management companies, business executives, VIP guests, and high-profile individuals who require both independent mobility and professional security support. Whether travelling for events, business meetings, brand appearances, weddings, or private engagements, clients can plan their journey with greater convenience and confidence. Advance booking is recommended to discuss travel requirements, availability, and applicable legal and security arrangements.",
//   },
// ];

// const faqs = [
//   {
//     q: "How can I book a cab for Jewar Airport?",
//     a: "You can contact 24 hour customer care or book cab online from website by providing your pickup location, destination, travel date, time, passenger count, and preferred vehicle to arrange your airport transfer.",
//   },
//   {
//     q: "Does Grab Your Cab provide pickup from Jewar Airport?",
//     a: "Yes, airport pickup can be arranged based on your destination, travel requirements, and cab availability at the time of booking.",
//   },
//   {
//     q: "Can I book a cab from Delhi to Jewar Airport?",
//     a: "Yes. A Delhi to Jewar Airport cab can be arranged from a suitable pickup location in Delhi according to your travel schedule.",
//   },
//   {
//     q: "Is Jewar Airport cab service available for early morning flights?",
//     a: "Early morning airport transfers can be planned in advance. Share your required pickup time and location when making the booking.",
//   },
//   {
//     q: "How much does a cab to Jewar Airport cost?",
//     a: "The fare depends on the route, distance, vehicle category, travel date, and one-way or round-trip requirement. Confirm the applicable fare before booking. The minimum fare however starts from Rs. 500 for Cab and Rs. 1500/Day in self drive segment.",
//   },
//   {
//     q: "What types of cars are available for Jewar Airport transfers?",
//     a: "Maruti, Kia, Mahindra, Hyundai, MG, Toyota, Tata etc. Also in Luxury cars Audi, BMW, Mercedes, Range Rover etc. Brands are available depending on passenger requirements and fleet availability.",
//   },
//   {
//     q: "Can I book a cab for a family with luggage?",
//     a: "Yes. Share the number of passengers and luggage requirements so that a suitable vehicle category can be considered.",
//   },
//   {
//     q: "Can I rent an automatic self-drive car from Jewar Airport?",
//     a: "Yes, Grab Your Cab offers automatic self-drive car rental options from Noida International Airport (Jewar Airport), subject to vehicle availability. You can book a car based on your travel dates, rental duration, and vehicle requirements.",
//   },
//   {
//     q: "Do you provide one-way outstation cabs from Noida International Airport?",
//     a: "Yes, Grab Your Cab provides one-way outstation cab services in Noida international airport, Jewar for all the nearby districts and states.",
//   },
//   {
//     q: "Do you provide taxis from Greater Noida to Jewar Airport?",
//     a: "Yes, Grab Your Cab provides taxi and cab services from Greater Noida areas such as Pari Chowk, Knowledge Park, Alpha, Beta, Gamma, and Greater Noida West to Noida International Airport.",
//   },
//   {
//     q: "Can I book a self-drive car near Jewar Airport?",
//     a: "Yes, self-drive car rental options are available through Grab Your Cab, subject to vehicle availability and booking requirements.",
//   },
//   {
//     q: "Do you provide luxury cars for Noida International Airport?",
//     a: "Yes, Grab Your Cab offers luxury car rental options for airport transfers, business travel, special occasions, and other travel requirements, subject to availability.",
//   },
//   {
//     q: "Can I book a Tempo Traveller for Jewar Airport?",
//     a: "Yes, Tempo Traveller services are available for families, groups, corporate teams, and other passengers travelling to or from Noida International Airport.",
//   },
//   {
//     q: "Is Force Urbania available for Jewar Airport transfers?",
//     a: "Yes, you can enquire about Force Urbania for group airport transfers and other journeys to or from Noida International Airport, subject to availability.",
//   },
//   {
//     q: "Do you provide outstation cabs from Jewar Airport?",
//     a: "Yes, Grab Your Cab provides outstation cab services for passengers travelling from Noida International Airport to destinations outside the local area.",
//   },
//   {
//     q: "Can I travel with my pet in a taxi from Jewar Airport?",
//     a: "Pet-friendly taxi options may be available subject to vehicle availability and applicable travel requirements. Inform Grab Your Cab about your pet when making your booking.",
//   },
//   {
//     q: "Do you provide women-only taxi services?",
//     a: "Women-only taxi arrangements may be available subject to driver and vehicle availability. Advance booking is recommended.",
//   },
//   {
//     q: "Can I arrange a self-drive car with a PSO or armed bodyguard?",
//     a: "Security-supported travel arrangements may be available subject to applicable permissions, availability, and legal requirements. Contact Grab Your Cab in advance to discuss your specific requirements.",
//   },
// ];

// export default function NoidaInternationalAirportTaxiPage() {
//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: pageCss }} />
//       <Header />

//       {/* ---------- HERO ---------- */}
//       <section className="page-hero jewar-hero">
//         {/* Overlay: desktop pe hidden, sirf mobile pe visible (CSS se control) */}
//         <div className="hero-overlay" />

//         <div className="container">
//           <div className="crumbs">
//             <Link href="/">Home</Link>
//             <span>/</span>
//             <b>Noida International Airport Taxi</b>
//           </div>

//           <h1>
//             Noida International Airport, <br /> Jewar Cab Service for <br /> Easy Airport Transfers
//           </h1>

//           <div className="hero-ctas">
//             <a href="https://wa.me/917522817555" className="btn btn-wa">
//               Book on WhatsApp
//             </a>
//             <a href="tel:+917522817555" className="btn btn-ghost">
//               Call to Book
//             </a>
//           </div>
//         </div>
//       </section>

//       <TaxiSearch />

//       {/* ---------- INTRO ---------- */}
//       <section className="sec">
//         <div className="container">
//           <div className="seo-wrap">
//             <div className="seo-block">
//               <p>
//                 Flight schedules, baggage, and the ability to modify air travel plans aren't very
//                 flexible during airport trips. A pre-booked cab enables you to decide your pickup
//                 location, travel time, vehicle category as well as the number of passengers for
//                 your trip, even before you start your journey. Grab Your Cab caters for your
//                 travel needs at competitive rates. Travel from and to, The Grab Your Cab offers a
//                 comfortable journey to Jewar Airport from Noida, Greater Noida, Delhi, Gurgaon,
//                 Ghaziabad, Meerut and other nearby regions.
//               </p>
//             </div>

//             <div className="seo-block">
//               <h2>Reliable Jewar Airport Cab Service for Airport Transfers</h2>
//               <p>
//                 A Jewar Airport taxi service is a great choice for incoming as well as outgoing
//                 travelers. You can book a ride from your house, hotel, office or any other place
//                 to the airport, or get a cab from the airport to your destination.
//                 <br />
//                 The service can utilized for:
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ---------- SERVICE USES ---------- */}
//       <section className="sec grey">
//         <div className="container">
//           <div className="sec-head">
//             <span className="eyebrow">What's Included</span>
//             <h2>Reliable Jewar Airport Cab Service for Airport Transfers</h2>
//             <p>
//               A Jewar Airport taxi service is a great choice for incoming as well as outgoing
//               travelers. You can book a ride from your house, hotel, office or any other place to
//               the airport, or get a cab from the airport to your destination. The service can
//               utilized for:
//             </p>
//           </div>
//           <div className="check-grid">
//             {serviceUses.map((point) => (
//               <div className="item" key={point}>
//                 <span className="dot" />
//                 <p>{point}</p>
//               </div>
//             ))}
//           </div>
//           <div className="seo-wrap" style={{ marginTop: 26 }}>
//             <div className="seo-block" style={{ marginBottom: 0 }}>
//               <p>
//                 Booking is built around your travel plans which can include pickup location,
//                 destination, date, time, number of passengers and vehicle preference.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ---------- CAB SERVICE TO/FROM NOIDA INTERNATIONAL AIRPORT ---------- */}
//       <section className="sec">
//         <div className="container">
//           <div className="sec-head">
//             <span className="eyebrow">Where We Connect</span>
//             <h2>Cab Service to and From Noida International Airport</h2>
//             <p>
//               Grab Your Cab is available for airport outstation taxi rides from Noida
//               International Airport to most places in the Delhi-NCR area. The value of the right
//               vehicle and fare is determined by the route, trip needs, and booking information.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* ---------- ALL SERVICES ---------- */}
//       <section className="sec grey">
//         <div className="container">
//           <div className="sec-head">
//             <span className="eyebrow">Our Services</span>
//             <h2>Taxi, Cab &amp; Car Rental Services for Jewar Airport</h2>
//           </div>
//           <div className="svc-grid">
//             {services.map((item, i) => (
//               <div className="svc-card" key={`${item.title}-${i}`}>
//                 <h3>{item.title}</h3>
//                 <p>{item.text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ---------- AREAS WE SERVE ---------- */}
//       <section className="sec">
//         <div className="container">
//           <div className="seo-wrap">
//             <div className="seo-block">
//               <h2>Areas We Serve for Jewar Airport Transfers</h2>
//               <p>
//                 Grab Your Cab provides taxi, cab, self-drive car rental, luxury car rental, Tempo
//                 Traveller, Force Urbania, caravan, and airport transfer services to and from Noida
//                 International Airport (Jewar Airport). We serve travellers across Delhi NCR,
//                 including Noida, Greater Noida, Ghaziabad, Delhi, Gurugram, and Faridabad. Our
//                 services are also available for customers travelling from nearby cities and
//                 districts across Uttar Pradesh, Haryana, Rajasthan, Uttarakhand, Himachal Pradesh,
//                 and other parts of North India. Whether you need an airport taxi, self-drive car,
//                 luxury vehicle, or group transportation, we offer travel solutions for
//                 individuals, families, corporate travellers, and event groups. Advance booking is
//                 recommended to ensure vehicle availability and a smooth travel experience to or
//                 from Jewar Airport.
//               </p>
//             </div>

//             <div className="seo-block">
//               <h2>How to Book a Noida International Airport Taxi or Car Rental?</h2>
//               <p>
//                 You can book a taxi, cab, airport transfer, self-drive car, luxury vehicle, or
//                 group transportation service with Grab Your Cab by contacting our 24 hours
//                 customer care or using our online booking option. Share your travel date, pickup
//                 location, airport destination, number of passengers, luggage requirements, and
//                 preferred vehicle type so we can help arrange the appropriate service.
//               </p>
//             </div>

//             <div className="seo-block">
//               <h2>Why Choose Grab Your Cab for Jewar Airport Travel?</h2>
//               <p>
//                 Grab Your Cab offers a wide range of travel and mobility solutions for passengers
//                 travelling to and from Noida International Airport (Jewar Airport). Unlike many
//                 providers that focus on a single service, we bring together airport taxis, local
//                 cabs, one-way and outstation travel, self-drive car rentals, luxury car rentals,
//                 Tempo Travellers, Force Urbania, caravans, luxury buses, pet-friendly taxis,
//                 women-focused taxi options, and specialised travel arrangements under one
//                 platform. Whether you are an individual traveller, family, corporate client, event
//                 organiser, celebrity, influencer, or business professional, you can choose a
//                 travel solution that matches your requirements. Our goal is to provide
//                 flexibility, convenience, and reliable transportation options through a single
//                 trusted service provider. With services available across Delhi NCR and beyond,
//                 Grab Your Cab makes airport travel simpler by offering multiple mobility solutions
//                 under one roof.
//               </p>
//             </div>

//             <div className="seo-block">
//               <h2>Why Book Your Jewar Airport Cab in Advance?</h2>
//               <p>
//                 Booking in advance allows you more time to plan your route, pick-up point, vehicle
//                 choice and travel time. This is especially beneficial for people who have fixed
//                 flight schedule, travelling with family, group of persons and late night journey.
//               </p>
//               <p>
//                 A scheduled Jewar Airport taxi ride can also lessen the anxiety of finding
//                 transportation when you arrive.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ---------- BOOK NOW BANNER ---------- */}
//       <section className="sec grey">
//         <div className="container">
//           <div className="banner">
//             <div className="in">
//               <h2>Book Your Jewar Airport Cab with Grab Your Cab</h2>
//               <p>
//                 Schedule your airport ride for delivery and pickup from a convenient location near
//                 you with Jewar Airport cab, while we cater to your route, destination, passengers,
//                 and travel timings. If you are looking for a reliable taxi service in Jewar or want
//                 to book a cab from Jewar to Noida International Airport or an airport transfer
//                 from Noida to Delhi-NCR then look no further than Grab Your Cab as we can help you
//                 book the perfect travel option.
//               </p>
//               <p>
//                 Book your Jewar Airport taxi with Grab Your Cab and get to or from the airport
//                 with ease on reliable, pre-booked transportation.
//               </p>
//               <div className="hbtns">
//                 <a href="https://wa.me/917522817555" className="btn btn-wa">
//                   Book on WhatsApp
//                 </a>
//                 <a href="tel:+917522817555" className="btn btn-ghost">
//                   Call Now
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ---------- FAQ ---------- */}
//       <section className="sec">
//         <div className="container">
//           <div className="sec-head">
//             <span className="eyebrow">Got Questions?</span>
//             <h2>Frequently Asked Questions About Jewar Airport Cab Service</h2>
//           </div>
//           <div className="faq">
//             {faqs.map((item) => (
//               <details key={item.q}>
//                 <summary>
//                   {item.q}
//                   <span className="chev">+</span>
//                 </summary>
//                 <p>{item.a}</p>
//               </details>
//             ))}
//           </div>
//         </div>
//       </section>

//       <OtherServices current="jewar-airport-cab-service" />

//       {/* ---------- OUR OFFICE / LOCATION ---------- */}
//       <section className="sec grey">
//         <div className="container">
//           <div className="garage-head">
//             <h2>Our Noida International Airport Taxi Service Office</h2>
//             <hr />
//           </div>
//           <div className="garage-grid">
//             <div className="garage-map">
//               <a
//                 className="maps-link"
//                 href="https://www.google.com/maps/place/Grab+Your+Cab+Noida+International+Airport+Jewar+Taxi+and+Car+Rental,+Front+of+primary+school,+Kishorpur,+Uttar+Pradesh+203135/data=!4m2!3m1!1s0x390cb53bebf0c14d:0xd8560fc14a6f2a07!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjM3LjUYACDXggMqxwEsMTAwODM3NTI4LDk0MjY3NzI3LDk0MjkyMTk1LDk0Mjk5NTMyLDEwMDc5NjQ5OCwxMDA3OTc3NjEsMTAwNzk2NTM1LDk0MjgwNTc2LDEwMDgxMTk1OSw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxODY1Myw5NDIyOTgzOSw5NDI3NTE2OCw5NDI3OTYxOSwxMDA4MzU3MDQsMTAwODI1MDIxLDEwMDgyMDIzNywxMDA4MjI0OTQsMTAwODI3OTc1QgJJTg%3D%3D&skid=2cbf1ab8-ff43-493c-8578-27f006e93756"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Open in Maps ↗
//               </a>
//               <iframe
//                 title="Grab Your Cab Noida International Airport taxi service office location"
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3517.4112599786986!2d77.6013188!3d28.1644056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cb53bebf0c14d%3A0xd8560fc14a6f2a07!2sGrab%20Your%20Cab%20Noida%20International%20Airport%20Jewar%20Taxi%20and%20Car%20Rental!5e0!3m2!1sen!2sin!4v1790069273632!5m2!1sen!2sin"
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               />
//             </div>

//             <div className="garage-info">
//               <div className="info-block">
//                 <span className="ico">
//                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
//                     <circle cx="12" cy="10" r="3" />
//                   </svg>
//                 </span>
//                 <div>
//                   <h3>Our Location</h3>
//                   <p>Front of primary school, Kishorpur, Greater Noida, Uttar Pradesh 203135</p>
//                 </div>
//               </div>

//               <div className="info-block">
//                 <span className="ico">
//                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
//                   </svg>
//                 </span>
//                 <div>
//                   <h3>Phone Number</h3>
//                   <p>
//                     <a href="tel:+917522817555">+91-9953599735</a>
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </>
//   );
// }

import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import type { Metadata } from "next";
import Link from "next/link";
import TaxiSearch from "../taxi/page";
import OtherServices from "@/components/sections/OtherServices";

export const metadata: Metadata = {
  title:
    "Noida International Airport Taxi and car rental | Jewar Airport self drive cars & Cabs |",
  description:
    "Book taxi, cab and self-drive car rentals for Noida International Airport (Jewar Airport). Reliable airport transfers across Delhi NCR.",
  alternates: {
    canonical: "/jewar-airport-cab-service",
  },
};

const pageCss = `
/* ============================================================
   GRAB YOUR CAB — noida-international-airport-taxi page styles
   Maroon red #9f1c33 · slate #33414f · white/grey sections
   ============================================================ */
:root{
  --red:#9f1c33;--red-dark:#7e1628;--slate:#33414f;--slate-dark:#2c2e36;
  --ink:#212529;--text:#444;--muted:#666;--soft:#888;
  --line:#e1e1e1;--line-2:#ddd;--bg:#ffffff;--grey:#f5f5f5;
  --wa:#29ad00;--maxw:1200px;--r:6px;
  --shadow:0 2px 10px rgba(0,0,0,.08);--shadow-lg:0 10px 30px rgba(0,0,0,.14);
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:"Inter","Segoe UI",Roboto,Arial,sans-serif;color:var(--text);background:var(--bg);
  line-height:1.6;font-size:15px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3,h4{font-family:"Poppins","Inter",sans-serif;color:var(--ink);line-height:1.25}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.container{max-width:var(--maxw);margin:0 auto;padding:0 20px;width:100%}
.sec{padding:55px 0}
.sec.grey{background:var(--grey)}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:600;font-size:14px;
  padding:11px 24px;border-radius:4px;cursor:pointer;border:1px solid transparent;font-family:inherit;
  white-space:nowrap;text-transform:uppercase;letter-spacing:.03em;transition:all .18s}
.btn:active{transform:translateY(1px)}
.btn-amber{background:var(--red);color:#fff}
.btn-amber:hover{background:var(--red-dark);box-shadow:var(--shadow)}
.btn-dark{background:var(--slate);color:#fff}
.btn-dark:hover{background:var(--slate-dark)}
.btn-wa{background:var(--wa);color:#fff}
.btn-wa:hover{background:#218a00;box-shadow:var(--shadow)}
.btn-ghost{background:#fff;color:var(--red);border-color:var(--red)}
.btn-ghost:hover{background:var(--red);color:#fff}

.crumbs{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);margin-bottom:14px;flex-wrap:wrap}
.crumbs a:hover{color:var(--red)}
.crumbs b{color:var(--ink);font-weight:600}

.page-hero{background:var(--slate);color:#fff;padding:44px 0}
.page-hero .eyebrow{display:block;color:#ffb3c1;font-weight:600;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px}
.page-hero h1{color:#fff;font-size:clamp(26px,3.8vw,40px);font-weight:700}
.page-hero .lead{color:#cfd6dd;font-size:15px;margin-top:12px;max-width:60ch}
.page-hero .crumbs{margin-bottom:14px;color:#aab6c0}
.page-hero .crumbs a{color:#cfd6dd}
.page-hero .crumbs b{color:#fff}
.page-hero .btn-ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.5)}
.page-hero .btn-ghost:hover{background:#fff;color:var(--slate);border-color:#fff}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:20px}
.loc-pills{display:flex;gap:8px;flex-wrap:wrap;margin-top:22px}
.loc-pills span{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);
  border-radius:3px;padding:6px 12px;font-size:12px;font-weight:600;color:#fff}

/* ---- Jewar hero banner (image on desktop + mobile) ---- */
.jewar-hero{
  background-color:var(--slate);
  background-image:url('/banners/jewar-page.png');
  background-repeat:no-repeat;
  background-size:cover;
  background-position:center center;
  position:relative;
  width:100%;
  height:60vh;
  display:flex;
  align-items:center;
  justify-content:flex-start;
  overflow:hidden;
}
/* overlay: desktop pe hidden, sirf mobile pe visible */
.jewar-hero .hero-overlay{
  display:none;
  position:absolute;
  inset:0;
  background:rgba(0,0,0,.55);
  z-index:0;
}
.jewar-hero .container{position:relative;z-index:1}
/* desktop text color (black) */
.jewar-hero .crumbs,
.jewar-hero .crumbs a,
.jewar-hero .crumbs span,
.jewar-hero .crumbs b,
.jewar-hero h1{color:#000}
.page-hero.jewar-hero h1{font-size:30px}

/* SEO content blocks */
.seo-wrap{max-width:840px}
.seo-block{margin-bottom:30px}
.seo-block h2{font-size:clamp(19px,2.6vw,25px);font-weight:700;margin-bottom:12px;position:relative;padding-bottom:10px}
.seo-block h2::after{content:"";position:absolute;left:0;bottom:0;width:54px;height:3px;background:var(--red)}
.seo-block h3{font-size:clamp(16px,2.2vw,19px);font-weight:700;margin:18px 0 8px;color:var(--ink)}
.seo-block p{color:var(--text);font-size:14.5px;margin-bottom:12px;line-height:1.75}
.seo-block ul{margin:0 0 12px 20px}
.seo-block ul li{color:var(--text);font-size:14.5px;line-height:1.8}

.sec-head{display:block;width:100%;text-align:center;margin-bottom:34px}
.sec-head .eyebrow{display:block;color:var(--red);font-weight:600;font-size:13px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:6px}
.sec-head h2{font-size:clamp(24px,3.2vw,32px);font-weight:700;display:inline-block;position:relative;padding-bottom:14px}
.sec-head h2::after{content:"";position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:70px;height:3px;background:var(--red)}
.sec-head p{color:var(--muted);margin:12px auto 0;max-width:64ch;font-size:14.5px}

/* service cards */
.svc-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;width:100%;align-items:start}
.svc-card{display:block;width:100%;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:24px 22px;box-sizing:border-box}
.svc-card h3{display:block;width:100%;font-size:16.5px;font-weight:700;margin:0 0 10px 0;color:var(--ink);text-align:left}
.svc-card p{display:block;width:100%;color:var(--muted);font-size:14px;line-height:1.7;margin:0;text-align:left}

/* checklist grid */
.check-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px 24px}
.check-grid .item{display:flex;align-items:flex-start;gap:10px;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:12px 14px}
.check-grid .item .dot{width:8px;height:8px;border-radius:50%;background:var(--red);margin-top:6px;flex:none}
.check-grid .item p{color:var(--text);font-size:14px;margin:0}

/* faq */
.faq{display:flex;flex-direction:column;gap:10px;max-width:840px;margin:0 auto}
.faq details{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:0 18px}
.faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:15px 0;font-weight:600;font-size:14.5px;font-family:"Poppins";color:var(--ink)}
.faq summary::-webkit-details-marker{display:none}
.faq .chev{width:28px;height:28px;border-radius:50%;background:var(--grey);display:grid;place-items:center;flex:none;transition:transform .2s;font-weight:700;color:var(--red)}
.faq details[open] .chev{transform:rotate(45deg)}
.faq details p{color:var(--muted);font-size:13.5px;padding:0 0 16px;max-width:66ch}

/* banner */
.banner{position:relative;border-radius:var(--r);overflow:hidden;min-height:220px;display:grid;place-items:center;text-align:center;padding:50px 24px;background:var(--red)}
.banner.alt{background:var(--slate)}
.banner .in{position:relative;z-index:2;color:#fff;max-width:640px}
.banner h2{font-size:clamp(22px,3.2vw,32px);font-weight:700;color:#fff}
.banner p{color:rgba(255,255,255,.85);margin:10px 0 20px;font-size:14.5px}
.banner .hbtns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}

/* office / location section */
.garage-head{margin-bottom:30px}
.garage-head h2{font-size:clamp(22px,3vw,30px);font-weight:700;color:var(--red)}
.garage-head hr{border:0;border-top:1px solid var(--line);margin-top:16px}
.garage-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:30px;align-items:stretch}
.garage-map{position:relative;border-radius:var(--r);overflow:hidden;border:1px solid var(--line);min-height:360px;background:var(--grey)}
.garage-map iframe{width:100%;height:100%;min-height:360px;border:0;display:block}
.garage-map .maps-link{position:absolute;top:14px;left:14px;z-index:2;background:#fff;border:1px solid var(--line);border-radius:4px;
  padding:8px 14px;font-weight:600;font-size:13px;color:var(--red);display:inline-flex;align-items:center;gap:6px;box-shadow:var(--shadow)}
.garage-info{display:flex;flex-direction:column;gap:26px;justify-content:center}
.info-block{display:flex;gap:16px;align-items:flex-start}
.info-block .ico{width:48px;height:48px;border-radius:10px;border:1.5px solid var(--red);display:grid;place-items:center;flex:none;color:var(--red)}
.info-block .ico svg{width:20px;height:20px}
.info-block h3{font-size:19px;font-weight:700;margin-bottom:6px}
.info-block p{color:var(--muted);font-size:14.5px;line-height:1.6;margin:0}
.info-block a{color:var(--muted)}
.info-block a:hover{color:var(--red)}

@media (max-width:1000px){
  .svc-grid{grid-template-columns:1fr}
  .check-grid{grid-template-columns:1fr}
  .garage-grid{grid-template-columns:1fr}
  .garage-map{min-height:300px}
  .garage-map iframe{min-height:300px}
}
@media (max-width:620px){
  .container{padding:0 16px}
  .sec{padding:36px 0}
  .page-hero{padding:32px 0}
  .hero-ctas .btn{flex:1;padding:12px 8px;font-size:13px}
  .banner{min-height:200px;padding:34px 16px}
  .banner .hbtns{width:100%}
  .banner .hbtns .btn{width:100%}
  .garage-map{min-height:240px}
  .garage-map iframe{min-height:240px}
  .info-block .ico{width:42px;height:42px}
}

/* ---- MOBILE ONLY: banner image visible + dark overlay ON + white text ---- */
@media (max-width: 767px) {
  .jewar-hero{
    height:auto;
    min-height:50vh;
    padding:40px 0;
    background-size:cover;
    background-position:center center;
  }

  .jewar-hero .hero-overlay{
    display:block;
  }

  .jewar-hero h1,
  .jewar-hero .crumbs,
  .jewar-hero .crumbs a,
  .jewar-hero .crumbs span,
  .jewar-hero .crumbs b{
    color:#fff !important;
  }
}
`;

const serviceUses = [
  "Jewar Airport taxi pick up and drop off",
  "From City to air port Transfers",
  "Airport to city Transfers",
  "One way cab from Airport",
  "Round trip taxi at the airport",
  "Airport Transfers for Families and Groups",
  "Corporate & Business travel",
  "Early morning and late night trips for Jewar Airport",
];

const services = [
  {
    title: "Delhi to Jewar Airport Cab",
    text: "A Delhi to Jewar Airport cab offers a one stop travel for air passenger across the Delhi to Jewar Airport in which you can easily travel from different parts of Delhi to Airport. You can book outstation cab for the pickup from home, hotel, office or any other place of your convenience.",
  },
  {
    title: "Noida to Jewar Airport Cab",
    text: "Travel comfortably from Noida to Noida International Airport (Jewar Airport) with Grab Your Cab. We offer reliable airport taxi services, one-way cabs, round trips, and self-drive car, luxury car rental, Tempo Travelers, Luxury Bus on rent for travelers across all major areas of Noida, including Sector 18, Sector 62, Sector 63, Sector 137, Sector 142, and Sector 150. Whether you're travelling from a residential area, corporate office, or the Noida Expressway, enjoy comfortable airport transfers, affordable fares, easy booking, and 24/7 customer support with Grab Your Cab.",
  },
  {
    title: "Greater Noida to Jewar Airport Cab",
    text: "Planning a trip from Greater Noida to Noida International Airport (Jewar Airport)? Grab Your Cab provides dependable airport cabs, one-way and round-trip taxi services, and self-drive car rentals across Greater Noida. Get easy airport transfers from Pari Chowk, Knowledge Park, Alpha, Beta, Gamma, and Greater Noida West, or Noida Extension with economic fare, simple booking process, sanitized cars, and 24/7 customer support.",
  },
  {
    title: "Noida International Airport Transfer Service",
    text: "Need a planned airport pickup or drop? Grab Your Cab provide 24 hours airport transfer services for individuals, families, corporate travellers, and groups from all the areas of Delhi NCR and Meerut. Book your vehicle in advance to avoid last time hassle for travel to or from Noida International Airport, Jewar by choosing a vehicle that suits your comfort and luggage requirements.",
  },
  {
    title: "Local Taxi Service in Noida",
    text: "Grab Your Cab offers local taxi services for customers travelling between residential areas, offices, hotels, commercial locations, from Noida International Airport. Book a cab for local travel or combine your local journey with an airport transfer.",
  },
  {
    title: "Outstation Cab from Noida International Airport",
    text: "Planning your journey outside Noida or Delhi NCR after arriving at Jewar Airport? Grab Your Cab provides outstation cab services for passengers travelling from Noida International Airport to destinations outside the local area. Choose a suitable vehicle 5 Seater or 7 Seater for individual, family, or group travel.",
  },
  {
    title: "Outstation Cab from Noida International Airport",
    text: "Looking for an economical one-way cab to or from Noida International Airport (Jewar Airport)? Why pay for a return journey when you are travelling only one way? With Grab Your Cab, you pay for the one-side distance for your one-way trip, helping you save on unnecessary return-distance charges. Whether travelling from Noida, Greater Noida, Delhi NCR, or nearby cities, book a comfortable and convenient one-way airport cab with Grab Your Cab.",
  },
  {
    title: "Self Drive Cars Near Noida International Airport",
    text: "Do you like to drive yourself? Grab Your Cab offers self-drive car rental options for customers travelling to or from Noida International Airport (Jewar Airport). Customers have option to select cars from various segment may it be Hatchback, Sedan, MiniSUV, SUV and luxury cars. We have all types of fuel and transmission both Manual and Automatic. Self-drive cars provide flexibility for business trips, family travel, local use, and longer journeys. Choose a suitable vehicle and arrange your booking in advance.",
  },
  {
    title: "Luxury Car Rental at Jewar Airport (Noida Airport)",
    text: "Grab Your Cab offers luxury car rental options for business travel, special occasions, weddings, corporate requirements, or premium airport transportation. We offer all type of luxury brand Toyota, Kia, MG, Audi, BMW, Mercedes, Jaguar, Ranger Rover, Rolls Royce, Hummer etc.according to your travel requirements and enjoy a comfortable journey to or from Noida International Airport.",
  },
  {
    title: "SELF DRIVE AUTOMATIC CAR IN JEWAR AIRPORT",
    text: "Looking for a self-drive automatic car on rent from Jewar Airport, Noida International Airport? Grab Your Cab provide self-drive automatic car rental options in all segment for customers who prefer to drive themselves after arriving at Jewar Airport. Whether you're visiting Noida, Greater Noida, Delhi NCR, travelling for business, or planning an outstation trip, you can choose an automatic self-drive car according to your travel requirements and rental duration. Book your self-drive automatic car from Noida International Airport in advance and enjoy the flexibility to travel at your own pace without depending on a taxi or chauffeur. Vehicle options are subject to availability and rental terms.",
  },
  {
    title: "Tempo Traveller for Noida International Airport",
    text: "Travelling with a larger family, group, or corporate team? A Tempo Traveller can be a practical option for airport transportation. Grab Your Cab provides all type of Tempo Traveller services for group transfers to and from Jewar Airport, helping passengers travel together with space for people and luggage. Grab your Cab provide 09 Seater, 12 Seater, 16 Seater, 18 Seater, 20 Seater, 26 Seater Tempo Travellers",
  },
  {
    title: "Force Urbania for Jewar Airport",
    text: "Seeing the popularity of Force Urbania Tempo Traveller on rent, Grab your Cab provides 09 Seater, 12 Seater, 16 Seater Tempo Traveller for all your local travel, outstation travel and Airport transfer. Force Urbania is available for airport transfers and group journeys. Book a Force Urbania for Noida International Airport travel when you need additional passenger space, comfortable seating, and room for luggage.",
  },
  {
    title: "Caravan Rental Near Noida International Airport",
    text: "Looking for a caravan for a trip, event, production, leisure journey, or special travel requirement? Grab Your Cab offers caravan rental options based on availability and booking requirements. Contact us to discuss your travel plans and vehicle requirements.",
  },
  {
    title: "Luxury Bus Rental for Jewar Airport",
    text: "For large groups, corporate teams, events, weddings, and organised travel, a luxury bus can provide a convenient group transportation solution. Grab Your Cab provides luxury bus rental services and Volvo bus for journeys to and from Noida International Airport, subject to vehicle and route availability.",
  },
  {
    title: "Women-Only Taxi Service",
    text: "Grab Your Cab is committed to maintaining the highest standards of safety, reliability, and customer care, therefore we offer, women-focused taxi service options subject to availability and advance booking for passenger who specifically are looking for woman only taxi arrangement. The Taxis are GPS enabled with SOS Emergency button and every car where only woman are travelling monitored by back office team which makes us the safest and best Cab for woman in Delhi NCR. Contact our booking team to discuss your requirements and arrange a suitable travel option.",
  },
  {
    title: "Pet-Friendly Taxi Service at Jewar Airport",
    text: "The love and care for pets is growing every day, and for many families, pets are an important part of life. Travelling without them is often not an option. However, many taxi and cab services do not allow pets, which often creates challenges for pet owners. To support animal lovers, Grab Your Cab offers pet-friendly taxi services to and from Noida International Airport (Jewar Airport). Whether you're travelling from Noida, Greater Noida, Ghaziabad, Gurgaon, Faridabad, Delhi, or anywhere in NCR, you can book a pet-friendly cab and travel comfortably with your furry companion. For a smoother journey, we recommend booking your pet-friendly airport taxi in advance and avoiding last-minute travel hassles. Because every trip is better when your pet can travel with you.",
  },
  {
    title: "Self Drive Car rental with Armed Bodyguard or PSO",
    text: "Need privacy, flexibility, and enhanced personal security while travelling? Grab Your Cab offers self-drive car rental or car rental with driver options with an Armed Bodyguard / PSO (Personal Security Officer) for clients with specialized security requirements. This service can be suitable for celebrities, social media influencers, event management companies, business executives, VIP guests, and high-profile individuals who require both independent mobility and professional security support. Whether travelling for events, business meetings, brand appearances, weddings, or private engagements, clients can plan their journey with greater convenience and confidence. Advance booking is recommended to discuss travel requirements, availability, and applicable legal and security arrangements.",
  },
];

const faqs = [
  {
    q: "How can I book a cab for Jewar Airport?",
    a: "You can contact 24 hour customer care or book cab online from website by providing your pickup location, destination, travel date, time, passenger count, and preferred vehicle to arrange your airport transfer.",
  },
  {
    q: "Does Grab Your Cab provide pickup from Jewar Airport?",
    a: "Yes, airport pickup can be arranged based on your destination, travel requirements, and cab availability at the time of booking.",
  },
  {
    q: "Can I book a cab from Delhi to Jewar Airport?",
    a: "Yes. A Delhi to Jewar Airport cab can be arranged from a suitable pickup location in Delhi according to your travel schedule.",
  },
  {
    q: "Is Jewar Airport cab service available for early morning flights?",
    a: "Early morning airport transfers can be planned in advance. Share your required pickup time and location when making the booking.",
  },
  {
    q: "How much does a cab to Jewar Airport cost?",
    a: "The fare depends on the route, distance, vehicle category, travel date, and one-way or round-trip requirement. Confirm the applicable fare before booking. The minimum fare however starts from Rs. 500 for Cab and Rs. 1500/Day in self drive segment.",
  },
  {
    q: "What types of cars are available for Jewar Airport transfers?",
    a: "Maruti, Kia, Mahindra, Hyundai, MG, Toyota, Tata etc. Also in Luxury cars Audi, BMW, Mercedes, Range Rover etc. Brands are available depending on passenger requirements and fleet availability.",
  },
  {
    q: "Can I book a cab for a family with luggage?",
    a: "Yes. Share the number of passengers and luggage requirements so that a suitable vehicle category can be considered.",
  },
  {
    q: "Can I rent an automatic self-drive car from Jewar Airport?",
    a: "Yes, Grab Your Cab offers automatic self-drive car rental options from Noida International Airport (Jewar Airport), subject to vehicle availability. You can book a car based on your travel dates, rental duration, and vehicle requirements.",
  },
  {
    q: "Do you provide one-way outstation cabs from Noida International Airport?",
    a: "Yes, Grab Your Cab provides one-way outstation cab services in Noida international airport, Jewar for all the nearby districts and states.",
  },
  {
    q: "Do you provide taxis from Greater Noida to Jewar Airport?",
    a: "Yes, Grab Your Cab provides taxi and cab services from Greater Noida areas such as Pari Chowk, Knowledge Park, Alpha, Beta, Gamma, and Greater Noida West to Noida International Airport.",
  },
  {
    q: "Can I book a self-drive car near Jewar Airport?",
    a: "Yes, self-drive car rental options are available through Grab Your Cab, subject to vehicle availability and booking requirements.",
  },
  {
    q: "Do you provide luxury cars for Noida International Airport?",
    a: "Yes, Grab Your Cab offers luxury car rental options for airport transfers, business travel, special occasions, and other travel requirements, subject to availability.",
  },
  {
    q: "Can I book a Tempo Traveller for Jewar Airport?",
    a: "Yes, Tempo Traveller services are available for families, groups, corporate teams, and other passengers travelling to or from Noida International Airport.",
  },
  {
    q: "Is Force Urbania available for Jewar Airport transfers?",
    a: "Yes, you can enquire about Force Urbania for group airport transfers and other journeys to or from Noida International Airport, subject to availability.",
  },
  {
    q: "Do you provide outstation cabs from Jewar Airport?",
    a: "Yes, Grab Your Cab provides outstation cab services for passengers travelling from Noida International Airport to destinations outside the local area.",
  },
  {
    q: "Can I travel with my pet in a taxi from Jewar Airport?",
    a: "Pet-friendly taxi options may be available subject to vehicle availability and applicable travel requirements. Inform Grab Your Cab about your pet when making your booking.",
  },
  {
    q: "Do you provide women-only taxi services?",
    a: "Women-only taxi arrangements may be available subject to driver and vehicle availability. Advance booking is recommended.",
  },
  {
    q: "Can I arrange a self-drive car with a PSO or armed bodyguard?",
    a: "Security-supported travel arrangements may be available subject to applicable permissions, availability, and legal requirements. Contact Grab Your Cab in advance to discuss your specific requirements.",
  },
];

/* ---------- JSON-LD SCHEMA ---------- */
const schemaJson = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.grabyourcab.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Jewar Airport Cab Service",
      item: "https://www.grabyourcab.com/jewar-airport-cab-service",
    },
  ],
};

// Generated from the `faqs` array so page and schema always stay in sync
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function NoidaInternationalAirportTaxiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={schemaJson(breadcrumbSchema)}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={schemaJson(faqSchema)}
      />

      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <Header />

      {/* ---------- HERO ---------- */}
      <section className="page-hero jewar-hero">
        {/* Overlay: desktop pe hidden, sirf mobile pe visible (CSS se control) */}
        <div className="hero-overlay" />

        <div className="container">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <b>Noida International Airport Taxi</b>
          </div>

          <h1>
            Noida International Airport, <br /> Jewar Cab Service for <br /> Easy Airport Transfers
          </h1>

          <div className="hero-ctas">
            <a href="https://wa.me/917522817555" className="btn btn-wa">
              Book on WhatsApp
            </a>
            <a href="tel:+917522817555" className="btn btn-ghost">
              Call to Book
            </a>
          </div>
        </div>
      </section>

      <TaxiSearch />

      {/* ---------- INTRO ---------- */}
      <section className="sec">
        <div className="container">
          <div className="seo-wrap">
            <div className="seo-block">
              <p>
                Flight schedules, baggage, and the ability to modify air travel plans aren't very
                flexible during airport trips. A pre-booked cab enables you to decide your pickup
                location, travel time, vehicle category as well as the number of passengers for
                your trip, even before you start your journey. Grab Your Cab caters for your
                travel needs at competitive rates. Travel from and to, The Grab Your Cab offers a
                comfortable journey to Jewar Airport from Noida, Greater Noida, Delhi, Gurgaon,
                Ghaziabad, Meerut and other nearby regions.
              </p>
            </div>

            <div className="seo-block">
              <h2>Reliable Jewar Airport Cab Service for Airport Transfers</h2>
              <p>
                A Jewar Airport taxi service is a great choice for incoming as well as outgoing
                travelers. You can book a ride from your house, hotel, office or any other place
                to the airport, or get a cab from the airport to your destination.
                <br />
                The service can utilized for:
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICE USES ---------- */}
      <section className="sec grey">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">What's Included</span>
            <h2>Reliable Jewar Airport Cab Service for Airport Transfers</h2>
            <p>
              A Jewar Airport taxi service is a great choice for incoming as well as outgoing
              travelers. You can book a ride from your house, hotel, office or any other place to
              the airport, or get a cab from the airport to your destination. The service can
              utilized for:
            </p>
          </div>
          <div className="check-grid">
            {serviceUses.map((point) => (
              <div className="item" key={point}>
                <span className="dot" />
                <p>{point}</p>
              </div>
            ))}
          </div>
          <div className="seo-wrap" style={{ marginTop: 26 }}>
            <div className="seo-block" style={{ marginBottom: 0 }}>
              <p>
                Booking is built around your travel plans which can include pickup location,
                destination, date, time, number of passengers and vehicle preference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CAB SERVICE TO/FROM NOIDA INTERNATIONAL AIRPORT ---------- */}
      <section className="sec">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Where We Connect</span>
            <h2>Cab Service to and From Noida International Airport</h2>
            <p>
              Grab Your Cab is available for airport outstation taxi rides from Noida
              International Airport to most places in the Delhi-NCR area. The value of the right
              vehicle and fare is determined by the route, trip needs, and booking information.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- ALL SERVICES ---------- */}
      <section className="sec grey">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Our Services</span>
            <h2>Taxi, Cab &amp; Car Rental Services for Jewar Airport</h2>
          </div>
          <div className="svc-grid">
            {services.map((item, i) => (
              <div className="svc-card" key={`${item.title}-${i}`}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- AREAS WE SERVE ---------- */}
      <section className="sec">
        <div className="container">
          <div className="seo-wrap">
            <div className="seo-block">
              <h2>Areas We Serve for Jewar Airport Transfers</h2>
              <p>
                Grab Your Cab provides taxi, cab, self-drive car rental, luxury car rental, Tempo
                Traveller, Force Urbania, caravan, and airport transfer services to and from Noida
                International Airport (Jewar Airport). We serve travellers across Delhi NCR,
                including Noida, Greater Noida, Ghaziabad, Delhi, Gurugram, and Faridabad. Our
                services are also available for customers travelling from nearby cities and
                districts across Uttar Pradesh, Haryana, Rajasthan, Uttarakhand, Himachal Pradesh,
                and other parts of North India. Whether you need an airport taxi, self-drive car,
                luxury vehicle, or group transportation, we offer travel solutions for
                individuals, families, corporate travellers, and event groups. Advance booking is
                recommended to ensure vehicle availability and a smooth travel experience to or
                from Jewar Airport.
              </p>
            </div>

            <div className="seo-block">
              <h2>How to Book a Noida International Airport Taxi or Car Rental?</h2>
              <p>
                You can book a taxi, cab, airport transfer, self-drive car, luxury vehicle, or
                group transportation service with Grab Your Cab by contacting our 24 hours
                customer care or using our online booking option. Share your travel date, pickup
                location, airport destination, number of passengers, luggage requirements, and
                preferred vehicle type so we can help arrange the appropriate service.
              </p>
            </div>

            <div className="seo-block">
              <h2>Why Choose Grab Your Cab for Jewar Airport Travel?</h2>
              <p>
                Grab Your Cab offers a wide range of travel and mobility solutions for passengers
                travelling to and from Noida International Airport (Jewar Airport). Unlike many
                providers that focus on a single service, we bring together airport taxis, local
                cabs, one-way and outstation travel, self-drive car rentals, luxury car rentals,
                Tempo Travellers, Force Urbania, caravans, luxury buses, pet-friendly taxis,
                women-focused taxi options, and specialised travel arrangements under one
                platform. Whether you are an individual traveller, family, corporate client, event
                organiser, celebrity, influencer, or business professional, you can choose a
                travel solution that matches your requirements. Our goal is to provide
                flexibility, convenience, and reliable transportation options through a single
                trusted service provider. With services available across Delhi NCR and beyond,
                Grab Your Cab makes airport travel simpler by offering multiple mobility solutions
                under one roof.
              </p>
            </div>

            <div className="seo-block">
              <h2>Why Book Your Jewar Airport Cab in Advance?</h2>
              <p>
                Booking in advance allows you more time to plan your route, pick-up point, vehicle
                choice and travel time. This is especially beneficial for people who have fixed
                flight schedule, travelling with family, group of persons and late night journey.
              </p>
              <p>
                A scheduled Jewar Airport taxi ride can also lessen the anxiety of finding
                transportation when you arrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- BOOK NOW BANNER ---------- */}
      <section className="sec grey">
        <div className="container">
          <div className="banner">
            <div className="in">
              <h2>Book Your Jewar Airport Cab with Grab Your Cab</h2>
              <p>
                Schedule your airport ride for delivery and pickup from a convenient location near
                you with Jewar Airport cab, while we cater to your route, destination, passengers,
                and travel timings. If you are looking for a reliable taxi service in Jewar or want
                to book a cab from Jewar to Noida International Airport or an airport transfer
                from Noida to Delhi-NCR then look no further than Grab Your Cab as we can help you
                book the perfect travel option.
              </p>
              <p>
                Book your Jewar Airport taxi with Grab Your Cab and get to or from the airport
                with ease on reliable, pre-booked transportation.
              </p>
              <div className="hbtns">
                <a href="https://wa.me/917522817555" className="btn btn-wa">
                  Book on WhatsApp
                </a>
                <a href="tel:+917522817555" className="btn btn-ghost">
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="sec">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Got Questions?</span>
            <h2>Frequently Asked Questions About Jewar Airport Cab Service</h2>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span className="chev">+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OtherServices current="jewar-airport-cab-service" />

      {/* ---------- OUR OFFICE / LOCATION ---------- */}
      <section className="sec grey">
        <div className="container">
          <div className="garage-head">
            <h2>Our Noida International Airport Taxi Service Office</h2>
            <hr />
          </div>
          <div className="garage-grid">
            <div className="garage-map">
              <a
                className="maps-link"
                href="https://www.google.com/maps/place/Grab+Your+Cab+Noida+International+Airport+Jewar+Taxi+and+Car+Rental,+Front+of+primary+school,+Kishorpur,+Uttar+Pradesh+203135/data=!4m2!3m1!1s0x390cb53bebf0c14d:0xd8560fc14a6f2a07!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjM3LjUYACDXggMqxwEsMTAwODM3NTI4LDk0MjY3NzI3LDk0MjkyMTk1LDk0Mjk5NTMyLDEwMDc5NjQ5OCwxMDA3OTc3NjEsMTAwNzk2NTM1LDk0MjgwNTc2LDEwMDgxMTk1OSw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxODY1Myw5NDIyOTgzOSw5NDI3NTE2OCw5NDI3OTYxOSwxMDA4MzU3MDQsMTAwODI1MDIxLDEwMDgyMDIzNywxMDA4MjI0OTQsMTAwODI3OTc1QgJJTg%3D%3D&skid=2cbf1ab8-ff43-493c-8578-27f006e93756"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps ↗
              </a>
              <iframe
                title="Grab Your Cab Noida International Airport taxi service office location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3517.4112599786986!2d77.6013188!3d28.1644056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cb53bebf0c14d%3A0xd8560fc14a6f2a07!2sGrab%20Your%20Cab%20Noida%20International%20Airport%20Jewar%20Taxi%20and%20Car%20Rental!5e0!3m2!1sen!2sin!4v1790069273632!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="garage-info">
              <div className="info-block">
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <h3>Our Location</h3>
                  <p>Front of primary school, Kishorpur, Greater Noida, Uttar Pradesh 203135</p>
                </div>
              </div>

              <div className="info-block">
                <span className="ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                <div>
                  <h3>Phone Number</h3>
                  <p>
                    <a href="tel:+917522817555">+91-9953599735</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}