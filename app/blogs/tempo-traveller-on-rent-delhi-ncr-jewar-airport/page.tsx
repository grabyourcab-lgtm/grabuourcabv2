import type { Metadata } from 'next'
import Image from 'next/image'
import fourthBlogImg from '../images/fourth-blog.webp'
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import AuthorCard from '../components/AuthorCard'

export const metadata: Metadata = {
  "title": "Tempo Traveller on Rent in Delhi NCR & Jewar Airport | Grab Your Cab",
  "description": "Book a Tempo Traveller on rent in Delhi NCR, Noida, Greater Noida, Ghaziabad, Gurgaon, Meerut and Jewar Airport. Choose regular, luxury and ultra-luxury travellers",
  "keywords": "Tempo Traveller on Rent in Delhi NCR, Jewar Airport taxi, Noida International Airport cab, Tempo Traveller from Jewar Airport, airport pickup and drop, luxury Tempo Traveller, ultra-luxury Tempo Traveller, luxury caravan rental, vanity van rental.",
  "alternates": {
    "canonical": "/blogs/tempo-traveller-on-rent-delhi-ncr-jewar-airport"
  }
}

const faqs = [
  {
    "q": "Can I book a Tempo Traveller from Noida International Airport, Jewar?",
    "a": "You can enquire with Grab Your Cab for a pre-arranged pickup or drop involving Jewar Airport. Share your flight details, passenger count, luggage and destination so the team can check the suitable vehicle and arrangements."
  },
  {
    "q": "Does Grab Your Cab have an office near Jewar Airport?",
    "a": "Grab Your Cab has an office presence in the Jewar area near Noida International Airport. Contact the team to confirm the office location and the best way to coordinate your booking."
  },
  {
    "q": "Which areas do you serve?",
    "a": "Enquiries are accepted for Noida, Greater Noida, Noida Extension, Ghaziabad, Gurgaon, Meerut, Jewar and other Delhi NCR or outstation destinations, subject to availability."
  },
  {
    "q": "Do you provide luxury and ultra-luxury Tempo Travellers?",
    "a": "Yes, Grab Your Cab can assist with enquiries for luxury and ultra-luxury Tempo Travellers. Vehicle models, seating layouts and amenities vary, so request current photographs and specifications."
  },
  {
    "q": "Can I hire a luxury caravan or vanity van?",
    "a": "You can enquire about luxury caravan and vanity-van rental for productions, events, celebrity movement and other specialised requirements. Confirm the exact vehicle facilities, availability, rental duration and operating conditions."
  },
  {
    "q": "What seating capacities are available?",
    "a": "Different configurations may be available, including commonly requested 9, 12, 16, 18, 20 and 26-seat options. The approved capacity of the specific vehicle must be confirmed before booking."
  },
  {
    "q": "How is the rental price calculated?",
    "a": "Rates depend on vehicle category, kilometres, duration, route, date, tolls, parking, taxes and special requirements. Ask for a written quotation with all inclusions and additional charges clearly listed."
  },
  {
    "q": "What information is needed for an airport transfer?",
    "a": "Share the flight number, terminal, arrival or departure time, pickup or drop address, passenger count, luggage details and a contact number."
  }
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const pageCss = `
.blog{
  --red:#9f1c33;--red-dark:#7e1628;--slate:#33414f;
  --ink:#212529;--text:#444;--muted:#666;
  --line:#e1e1e1;--bg:#ffffff;--grey:#f5f5f5;
  --maxw:1200px;--r:6px;--shadow:0 2px 10px rgba(0,0,0,.08);
}
.blog *{box-sizing:border-box}
.blog{font-family:"Inter","Segoe UI",Roboto,Arial,sans-serif;color:var(--text);background:var(--bg);line-height:1.6;font-size:15px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
.blog h1,.blog h2,.blog h3{font-family:"Poppins","Inter",sans-serif;color:var(--ink);line-height:1.25}
.blog a{color:inherit;text-decoration:none}
.blog .container{max-width:var(--maxw);margin:0 auto;padding:0 20px;width:100%}
.blog .sec{padding:55px 0}
.blog .sec.grey{background:var(--grey)}

/* hero (title only, centered title strip) */
.blog .page-hero{position:relative;background:var(--slate);color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;isolation:isolate}
.blog .page-hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(33,43,54,.45) 0%,rgba(33,43,54,.85) 100%)}
.blog .page-hero .container{padding-top:24px;padding-bottom:24px;display:flex;justify-content:center}
.blog .page-hero h1{color:#fff;font-size:clamp(18px,2.4vw,28px);font-weight:700;margin:0;max-width:100%}

.blog .hero-img{max-width:840px;margin:0 auto 30px;border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow)}
.blog .hero-img img{display:block;width:100%;height:auto}

/* article */
.blog .article{max-width:840px;margin:0 auto}
.blog .article section{margin-bottom:38px}
.blog .article h2{font-size:clamp(20px,2.6vw,26px);font-weight:700;margin-bottom:14px;position:relative;padding-bottom:10px}
.blog .article h2::after{content:"";position:absolute;left:0;bottom:0;width:54px;height:3px;background:var(--red)}
.blog .article h3{font-size:17px;font-weight:600;margin:18px 0 6px}
.blog .article p{font-size:15px;line-height:1.8;margin-bottom:12px}
.blog .article p.meta{margin-bottom:2px}
.blog .article p.meta b,.blog .article p.tip b{color:var(--red);font-weight:600}
.blog .article p.tip{margin-top:8px}
.blog .article a.inline{color:var(--red);font-weight:600;border-bottom:1px solid rgba(159,28,51,.35)}
.blog .article a.inline:hover{border-color:var(--red)}

/* lists (card style) */
.blog .article ul{list-style:none;margin:0 0 18px;padding:0;display:flex;flex-direction:column;gap:10px}
.blog .article ul li{position:relative;margin:0;padding:12px 16px 12px 44px;background:#fff;border:1px solid var(--line);border-left:3px solid var(--red);border-radius:var(--r);font-size:15px;line-height:1.7;color:var(--text);transition:box-shadow .18s,transform .18s}
.blog .article ul li:hover{box-shadow:var(--shadow);transform:translateX(2px)}
.blog .article ul li::before{content:"";position:absolute;left:18px;top:20px;width:8px;height:8px;border-radius:50%;background:var(--red);box-shadow:0 0 0 4px rgba(159,28,51,.15)}
.blog .article ul li b{color:var(--red);font-weight:600}

/* table */
.blog .table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r);margin:16px 0 18px;box-shadow:var(--shadow)}
.blog table{width:100%;border-collapse:collapse;min-width:560px;font-size:14.5px;background:#fff}
.blog thead th{background:var(--slate);color:#fff;text-align:left;font-weight:600;padding:13px 16px;font-family:"Poppins","Inter",sans-serif;font-size:14px}
.blog tbody td{padding:12px 16px;border-top:1px solid var(--line);vertical-align:top;color:var(--text)}
.blog tbody tr:nth-child(even) td{background:var(--grey)}
.blog tbody td:first-child{font-weight:600;color:var(--ink);border-left:3px solid var(--red)}

/* faq */
.blog .faq{display:flex;flex-direction:column;gap:10px;max-width:840px;margin:0 auto}
.blog .faq details{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:0 18px}
.blog .faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 0;font-weight:600;font-size:15px;font-family:"Poppins","Inter",sans-serif;color:var(--ink)}
.blog .faq summary::-webkit-details-marker{display:none}
.blog .faq .chev{width:28px;height:28px;border-radius:50%;background:var(--grey);display:grid;place-items:center;flex:none;transition:transform .2s;font-weight:700;color:var(--red)}
.blog .faq details[open] .chev{transform:rotate(45deg)}
.blog .faq details p{color:var(--muted);font-size:14px;padding:0 0 16px;max-width:68ch;margin:0}

/* FAQ heading */
.blog .sec-head{text-align:center;margin-bottom:32px}
.blog .sec-head h2{font-size:clamp(24px,3.2vw,32px);font-weight:700;display:inline-block;position:relative;padding-bottom:14px}
.blog .sec-head h2::after{content:"";position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:70px;height:3px;background:var(--red)}
@media (max-width:620px){
  .blog .container{padding:0 16px}
  .blog .sec{padding:36px 0}
  .blog .page-hero .container{padding-top:18px;padding-bottom:18px}
  .blog .page-hero h1{white-space:normal;font-size:16px}
  .blog .article ul li{padding:12px 14px 12px 40px}
  .blog .article ul li::before{left:15px}
}
`

export default function Page() {
  return (
    <>
      <Header />
      <main className="blog">
        <style dangerouslySetInnerHTML={{ __html: pageCss }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
        />
        <header className="page-hero">
          <div className="container">
            <h1>{"Tempo Traveller on Rent in Delhi NCR and Jewar Airport"}</h1>
          </div>
        </header>

        <div className="sec">
          <div className="container">
            <article className="article">
              <div className="hero-img">
                <Image
                  src={fourthBlogImg}
                  alt="Tempo Traveller at Noida International Airport, Jewar"
                  priority
                  sizes="(max-width: 880px) 100vw, 840px"
                />
              </div>

              <section>
                <p>{"Planning a family holiday, group outing, wedding, corporate movement or airport transfer? Grab Your Cab offers Tempo Traveller rental options across Delhi NCR, including Noida, Greater Noida, Noida Extension, Ghaziabad, Gurgaon and Meerut. Our range includes regular, Maharaja, luxury and ultra-luxury Tempo Travellers, along with selected luxury caravans for specialised travel and production requirements."}</p>
                <p>{"With an office presence in the Jewar area near Noida International Airport, Grab Your Cab can also assist with planned airport pickups, drops and group transfers. Whether your group is travelling to Noida, Greater Noida, Delhi, Ghaziabad, Gurgaon, Meerut or another destination, share your travel details so the suitable vehicle and route can be arranged."}</p>
                <p>{"For a smooth booking, provide your travel date, pickup point, destination, passenger count, luggage details and preferred vehicle category."}</p>
              </section>

              <section>
                <h2>{"Why choose a Tempo Traveller?"}</h2>
                <ul>
                  <li>{"Suitable for family trips, friends’ outings, weddings and religious tours."}</li>
                  <li>{"Useful for corporate travel, employee movement and team outings."}</li>
                  <li>{"Convenient for airport transfers involving groups and luggage."}</li>
                  <li>{"Different seating layouts and comfort categories may be available, subject to fleet availability."}</li>
                  <li>{"Can be more convenient than arranging several separate cars for the same group."}</li>
                </ul>
              </section>

              <section>
                <h2>{"Tempo Traveller and airport transfers at Noida International Airport, Jewar"}</h2>
                <p>{"Noida International Airport is located in the Jewar area of Gautam Buddha Nagar, Uttar Pradesh. Grab Your Cab has an office presence in the Jewar area and offers travel assistance for customers planning airport transfers to and from the surrounding region."}</p>
                <p>{"For families, business groups, wedding guests and other passengers travelling together, a Tempo Traveller can be a convenient option for a pre-arranged airport pickup or drop. Share your flight details and ground-transport requirements in advance so that the pickup plan can be coordinated."}</p>
                <h3>{"Airport transfer services can be planned for"}</h3>
                <ul>
                  <li>{"Jewar Airport to Noida and Greater Noida."}</li>
                  <li>{"Jewar Airport to Noida Extension and nearby residential areas."}</li>
                  <li>{"Jewar Airport to Ghaziabad and Gurgaon."}</li>
                  <li>{"Jewar Airport to Meerut, Bulandshahr and Sikandrabad."}</li>
                  <li>{"Jewar Airport to other destinations in Uttar Pradesh, Delhi NCR and nearby states, subject to route and vehicle availability."}</li>
                </ul>
                <p>{"Airport access rules, pickup locations, parking arrangements, tolls and waiting charges may change. Confirm the applicable arrangements and charges at the time of booking. Grab Your Cab is an independent travel service provider; do not assume airport-authorised operator status unless separately confirmed."}</p>
              </section>

              <section>
                <h2>{"Tempo Traveller rental across Delhi NCR"}</h2>
                <h3>{"Noida"}</h3>
                <p>{"Book a Tempo Traveller in Noida for family functions, corporate travel, airport transfers, local sightseeing and outstation journeys. Share your sector or pickup address, passenger count and destination to receive a suitable option."}</p>
                <h3>{"Greater Noida and Noida Extension"}</h3>
                <p>{"For residents, societies, schools, offices and event organisers, a Tempo Traveller can help move groups together for weddings, airport transfers, weekend trips and business travel."}</p>
                <h3>{"Ghaziabad"}</h3>
                <p>{"Arrange group transportation from Ghaziabad for family tours, religious journeys, weddings, corporate outings and airport transfers. Pickup planning can be discussed according to your location and schedule."}</p>
                <h3>{"Gurgaon / Gurugram"}</h3>
                <p>{"Tempo Travellers can be arranged for corporate groups, employee movement, events, family travel and outstation journeys from Gurgaon, subject to vehicle availability and the confirmed itinerary."}</p>
                <h3>{"Meerut"}</h3>
                <p>{"Customers in Meerut can enquire about Tempo Traveller rentals for airport transfers, family holidays, religious trips, weddings and journeys to Delhi NCR or other destinations."}</p>
              </section>

              <section>
                <h2>{"Types of Tempo Travellers available"}</h2>
                <h3>{"Standard Tempo Traveller"}</h3>
                <p>{"A practical choice for group travel where basic comfort and seating capacity are the main requirements. Suitable for family trips, local travel and outstation journeys."}</p>
                <h3>{"Maharaja Tempo Traveller"}</h3>
                <p>{"A more comfort-focused category that may offer upgraded seating and interior finishes. Confirm the exact seating layout and features before booking."}</p>
                <h3>{"Luxury Tempo Traveller"}</h3>
                <p>{"Designed for customers who want a more comfortable travel experience. Depending on the vehicle, features may include better seat cushioning, reclining seats, improved interiors, charging points or entertainment options. Confirm the features of the specific vehicle."}</p>
                <h3>{"Force Urbania"}</h3>
                <p>{"Force Urbania is another option for customers looking for a modern group-travel vehicle. Seating layout, luggage space and available amenities vary by configuration, so request vehicle details and photographs before confirming."}</p>
              </section>

              <section>
                <h2>{"Ultra-Luxury Tempo Travellers for premium group travel"}</h2>
                <p>{"Grab Your Cab also offers access to a selection of ultra-luxury Tempo Travellers for customers who want a more premium travel arrangement. These vehicles can be considered for destination weddings, VIP guest movement, celebrity transportation, corporate events, special family occasions and premium outstation journeys."}</p>
                <p>{"Depending on the particular vehicle, premium features may include:"}</p>
                <ul>
                  <li>{"Captain-style or premium reclining seats."}</li>
                  <li>{"Enhanced interior finish and comfortable cabin layout."}</li>
                  <li>{"Entertainment systems and individual charging options."}</li>
                  <li>{"Improved lighting, storage and passenger convenience features."}</li>
                  <li>{"A more private and premium travel environment."}</li>
                </ul>
                <p>{"Vehicle specifications are not identical across the fleet. Ask for current photographs, seating configuration, luggage capacity and a confirmed list of amenities before booking."}</p>
              </section>

              <section>
                <h2>{"Luxury caravan rental and vanity vans"}</h2>
                <p>{"For specialised requirements, Grab Your Cab can also assist with luxury caravan and vanity-van rental enquiries. These vehicles may be suitable for film and television shoots, advertising productions, music videos, concerts, celebrity movement, destination weddings and long-duration events."}</p>
                <p>{"Depending on the model and fit-out, a caravan or vanity van may include facilities such as:"}</p>
                <ul>
                  <li>{"Lounge or seating area."}</li>
                  <li>{"Resting space, berths or bedroom-style arrangements."}</li>
                  <li>{"Washroom facilities, where fitted."}</li>
                  <li>{"Pantry or kitchenette, fridge and storage, where fitted."}</li>
                  <li>{"Changing, makeup or vanity space."}</li>
                  <li>{"Air conditioning, power outlets and entertainment facilities."}</li>
                </ul>
                <p>{"Always confirm the exact facilities of the selected caravan. Not every vehicle has every facility, and the availability of washrooms, sleeping arrangements, pantry equipment or vanity areas depends on the specific model."}</p>
              </section>

              <section>
                <h2>{"Seating capacity and vehicle selection"}</h2>
                <p>{"Tempo Travellers may be available in different seating configurations, including options commonly requested for 9, 12, 16, 18, 20 or 26 passengers. Actual legal passenger capacity, including the driver, depends on the vehicle's registration and approved configuration."}</p>
                <p>{"Choose a vehicle based on the number of passengers, luggage volume, journey distance, comfort expectations and route. Do not select a vehicle based only on the advertised seat count. Ask the team to confirm the registered capacity and luggage suitability for your group."}</p>
                <div className="table-wrap"><table>
                  <thead><tr><th>{"Requirement"}</th><th>{"What to confirm"}</th></tr></thead>
                  <tbody>
                    <tr><td>{"Passenger count"}</td><td>{"Number of travellers and approved seating capacity"}</td></tr>
                  
                    <tr><td>{"Luggage"}</td><td>{"Number and size of bags; available luggage space"}</td></tr>
                  
                    <tr><td>{"Comfort category"}</td><td>{"Standard, Maharaja, luxury, ultra-luxury or Urbania"}</td></tr>
                  
                    <tr><td>{"Special facilities"}</td><td>{"Washroom, pantry, berth, vanity or entertainment, if required"}</td></tr>
                  
                    <tr><td>{"Journey details"}</td><td>{"Pickup, destination, date, timing, stops and return plan"}</td></tr>
                  </tbody>
                </table></div>
              </section>

              <section>
                <h2>{"Tempo Traveller vs multiple cars"}</h2>
                <p>{"For a group travelling to the same destination, one Tempo Traveller can simplify coordination. Everyone can follow the same schedule, and the organiser has one vehicle arrangement to manage. Multiple cars may still be more suitable when passengers have different pickup points, separate schedules, special privacy needs or significantly different destinations."}</p>
                <p>{"The right choice depends on the group size, route, luggage, budget and comfort expectations. Ask for a comparison based on your actual itinerary."}</p>
              </section>

              <section>
                <h2>{"Tempo Traveller rental cost: what affects the price?"}</h2>
                <p>{"The rental price depends on the vehicle category, travel date, journey duration, total kilometres, pickup location, destination, number of days, route, tolls, parking, state taxes and any special requirements. Luxury and ultra-luxury vehicles may have different rates from standard options."}</p>
                <p>{"For airport transfers, confirm whether the quotation includes airport parking, waiting time, tolls and any applicable entry or access charges. For outstation trips, ask whether the quote is calculated on a per-day kilometre basis and whether driver allowance, night charges or additional stops apply."}</p>
                <p>{"Request a written quotation that clearly lists inclusions, exclusions, payment terms, cancellation conditions and any extra-hour or extra-kilometre charges."}</p>
              </section>

              <section>
                <h2>{"Popular journeys from Jewar Airport and Delhi NCR"}</h2>
                <ul>
                  <li>{"Jewar Airport to Noida and Greater Noida."}</li>
                  <li>{"Jewar Airport to Ghaziabad and Gurgaon."}</li>
                  <li>{"Jewar Airport to Meerut, Bulandshahr and Sikandrabad."}</li>
                  <li>{"Delhi NCR to Agra and Mathura–Vrindavan."}</li>
                  <li>{"Delhi NCR to Haridwar and Rishikesh."}</li>
                  <li>{"Delhi NCR to Jaipur and Chandigarh."}</li>
                </ul>
                <p>{"These are example travel corridors, not a guarantee of fixed journey times or vehicle availability. Confirm the route, travel date and expected duration when requesting a quote."}</p>
              </section>

              <section>
                <h2>{"Who can book a Tempo Traveller or luxury caravan?"}</h2>
                <ul>
                  <li>{"Families planning holidays, reunions and religious tours."}</li>
                  <li>{"Wedding planners arranging guest transfers and event transportation."}</li>
                  <li>{"Companies organising employee movement, meetings and offsites."}</li>
                  <li>{"Schools, colleges and institutions arranging group journeys."}</li>
                  <li>{"Event organisers, production houses and media teams."}</li>
                  <li>{"VIP, artist and celebrity travel coordinators."}</li>
                  <li>{"Customers who need a specialised caravan or vanity-van arrangement."}</li>
                </ul>
              </section>

              <section>
                <h2>{"Why book with Grab Your Cab?"}</h2>
                <p>{"Grab Your Cab provides travel and vehicle rental services across Delhi NCR and selected outstation locations. Customers can enquire about regular taxis, self-drive cars, Tempo Travellers, luxury vehicles, buses and specialised travel arrangements."}</p>
                <ul>
                  <li>{"Options for regular, luxury and ultra-luxury group travel."}</li>
                  <li>{"Enquiries for luxury caravans and vanity-van requirements."}</li>
                  <li>{"Service coverage across Noida, Greater Noida, Ghaziabad, Gurgaon and Meerut."}</li>
                  <li>{"Office presence in the Jewar area near Noida International Airport."}</li>
                  <li>{"Support for family, corporate, wedding, event and production travel."}</li>
                </ul>
                <p>{"Vehicle availability and exact specifications are subject to confirmation for the requested date and itinerary."}</p>
              </section>

              <section>
                <h2>{"How to book a Tempo Traveller"}</h2>
                <p>{"To help the team recommend the right vehicle and share an accurate quotation, provide the following details:"}</p>
                <ul>
                  <li>{"Travel date and reporting time."}</li>
                  <li>{"Pickup address and destination."}</li>
                  <li>{"Return date and time, if applicable."}</li>
                  <li>{"Number of passengers and luggage details."}</li>
                  <li>{"Preferred category: standard, Maharaja, luxury, ultra-luxury or Urbania."}</li>
                  <li>{"Any special requirements, such as airport pickup, child seating, accessibility or caravan facilities."}</li>
                </ul>
                <p>{"For airport bookings, also provide the flight number, terminal details and arrival or departure time. Once the itinerary and vehicle are confirmed, review the written quotation and booking terms before making payment."}</p>
              </section>

              <section>
                <h2>{"Book your group journey with Grab Your Cab"}</h2>
                <p>
  {"Whether you need a standard Tempo Traveller for a family trip, a luxury vehicle for a wedding, an ultra-luxury traveller for VIP guests or a specialised caravan for a production, contact "}
  <a href="https://www.grabyourcab.com/" className="inline">
    Grab Your Cab
  </a>
  {" with your travel plan."}
</p>
              </section>
            </article>
          </div>
        </div>

        <section className="sec grey">
          <div className="container">
            <div className="sec-head">
              <h2>Frequently asked questions</h2>
            </div>
            <div className="faq">
              {faqs.map(({ q, a }) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span className="chev" aria-hidden="true">+</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            
          </div>
          <div className='flex justify-center items-center'>

          <AuthorCard/>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
