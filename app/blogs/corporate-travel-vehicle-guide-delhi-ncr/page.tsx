import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import Image from 'next/image'
import corporateBlogImg from "../images/fifth-blog.png"
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import AuthorCard from '../components/AuthorCard'

/* ------------------------------------------------------------
   SEO (doc se same)
------------------------------------------------------------ */
export const metadata: Metadata = {
  title: 'Corporate Cab Services in Delhi NCR | Employee & Executive Transport',
  keywords: `Corporate Travel Transportation in Delhi NCR,
Corporate cab services in Delhi NCR,
Corporate taxi service in Noida,
Employee transportation services in Delhi NCR,
Monthly corporate car rental,
Corporate employee pickup and drop,
Executive car rental for companies,
Corporate airport transfer service
`,
  alternates: {
    canonical: "/blogs/corporate-travel-vehicle-guide-delhi-ncr",
  },
  description:
    'Explore corporate cab services in Delhi NCR for employee transportation, executive travel, airport transfers and business events with Grab Your Cab.',
}

const heroAlt = 'Corporate Travel in Delhi NCR: Employee Transport & Executive Travel'

/* ------------------------------------------------------------
   MORE BLOGS: khali array = section render nahi hoga
------------------------------------------------------------ */
type RelatedBlog = {
  title: string
  slug: string
  excerpt: string
  image?: string
}

const relatedBlogs: RelatedBlog[] = [
  // { title: '...', slug: '...', excerpt: '...', image: '/images/blog/....jpg' },
]

/* ------------------------------------------------------------
   CONTENT (word to word as per doc)
------------------------------------------------------------ */
// [bold label, text]
const requirements: [string, string][] = [
  ["Employee travel:", "Daily office pickup and drop, shift transportation and staff movement between business locations."],
  ["Executive travel:", "Dedicated or pre-booked vehicles for directors, senior management and visiting business partners."],
  ["Airport transfers:", "Transportation for employees, clients, international delegates and VIP guests."],
  ["Business meetings:", "Cars for travelling between offices, hotels, conference centres and client locations."],
  ["Corporate events:", "Group transportation for conferences, seminars, training sessions and company outings."],
  ["Outstation business trips:", "Vehicles for employees travelling between Delhi NCR and other cities."],
]

const hatchbackExamples = [
  "Maruti Suzuki Wagon R",
  "Maruti Suzuki Celerio",
  "Maruti Suzuki Swift Dzire",
  "Hyundai Aura",
  "Honda City",
]

const premiumBestFor = [
  "Directors and senior management",
  "VIP guest pickups",
  "Important client meetings",
  "Hotel and airport transfers",
  "Business delegations",
]

const groupOptions = [
  "Tempo Travellers and Force Urbania, with listed seating options from 9 to 26 passengers.",
  "Luxury buses and coaches, with listed configurations from 27 to 55 passengers.",
]

const employeeServices = [
  "Daily employee pickup and drop.",
  "Scheduled transportation for different office shifts.",
  "Dedicated vehicles for regular routes.",
  "Transportation between offices and business locations.",
  "Vehicles for employee meetings, training programmes and corporate events.",
]

const airportVehicles: [string, string][] = [
  ["Sedan:", "Suitable for individual executives and small luggage requirements."],
  ["SUV or MUV:", "Useful for small groups or passengers carrying additional luggage."],
  ["Luxury cars:", "An option for VIP guests and senior management."],
  ["Tempo Travellers:", "Suitable for larger groups travelling together."],
]

const rentalTable = [
  ["Hourly", "Short meetings and local business visits"],
  ["Daily", "Full-day meetings, conferences and business travel"],
  ["Monthly", "Recurring employee and executive transportation"],
  ["Outstation", "Business trips to other cities"],
]

const checks: [string, string][] = [
  ["Passenger capacity:", "Ensure the vehicle can accommodate everyone comfortably."],
  ["Luggage requirements:", "Consider employee bags, business equipment and guest luggage."],
  ["Pickup schedules:", "Confirm reporting times, shift timings and multiple pickup points."],
  ["Journey distance:", "Consider whether the requirement is local or outstation."],
  ["Vehicle condition:", "Check cleanliness, maintenance and comfort."],
  ["Driver arrangements:", "Confirm driver details and relevant journey requirements."],
  ["Rental charges:", "Understand kilometre limits, waiting charges, tolls, parking and taxes."],
  ["Booking confirmation:", "Get the vehicle category, schedule and agreed charges confirmed in writing."],
]

const solutions = [
  "Hatchbacks and sedans for daily business travel.",
  "SUVs and MUVs for executives and small teams.",
  "Mercedes-Benz, BMW and other luxury vehicles for VIP guests, subject to availability.",
  "Tempo Travellers and Force Urbania for group transportation.",
  "Luxury buses for corporate events and larger groups.",
]

const requestDetails = [
  "Company name and contact person.",
  "Business contact number and email address.",
  "Pickup and drop locations.",
  "Number of employees or passengers.",
  "Travel date and pickup timings.",
  "Preferred vehicle category.",
  "Rental requirement: one-time, daily or monthly.",
  "Shift timings and route details, if applicable.",
  "Luggage requirements, where relevant.",
]

const faqs = [
  {
    q: "1. What are corporate cab services in Delhi NCR?",
    a: "Corporate cab services provide transportation for employees, executives, clients and business guests, including office commutes, airport transfers, meetings and corporate events.",
  },
  {
    q: "2. Does Grab Your Cab provide employee pickup and drop services?",
    a: "Yes. Grab Your Cab offers employee pickup and drop transportation options for businesses. Routes, schedules and vehicle availability can be discussed before booking.",
  },
  {
    q: "3. Can companies arrange monthly corporate car rental?",
    a: "Yes. Businesses can enquire about customised monthly transportation arrangements for employees, executives and recurring official travel requirements.",
  },
  {
    q: "4. Do you provide shift-based employee transportation?",
    a: "Yes. Companies can discuss transportation requirements for different office shifts, including morning, evening and night schedules.",
  },
  {
    q: "5. Can I book corporate airport transfers for VIP guests?",
    a: "Yes. Companies can enquire about premium vehicles for senior executives, clients, international delegates and VIP guests, subject to availability.",
  },
  {
    q: "6. Which vehicles are suitable for corporate employee transportation?",
    a: "Sedans and hatchbacks can suit individual employees, SUVs can accommodate small teams, and Tempo Travellers or buses can be considered for larger groups.",
  },
  {
    q: "7. Does Grab Your Cab provide corporate taxi services in Noida?",
    a: "Yes. Businesses can enquire about corporate transportation for employee travel, business meetings, airport transfers and other official journeys in Noida.",
  },
  {
    q: "8. How much does monthly corporate car rental cost?",
    a: "The cost depends on vehicle category, usage, routes, monthly distance, operating hours and other applicable charges. A customised quotation is required for accurate pricing.",
  },
  {
    q: "9. Can companies hire Tempo Travellers and luxury buses for corporate events?",
    a: "Yes. Grab Your Cab offers Tempo Traveller and luxury bus rental options for conferences, employee outings, training programmes and corporate group travel, subject to availability.",
  },
  {
    q: "10. How can a company enquire about corporate transportation?",
    a: "Companies can contact Grab Your Cab with their company details, passenger count, travel locations, schedules and one-time or monthly requirements to discuss suitable options.",
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

/* ------------------------------------------------------------
   STYLES (Grab Your Cab theme: maroon + slate)
------------------------------------------------------------ */
const pageCss = `
:root{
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

/* hero (title only, slim strip, centered single line) */
.blog .page-hero{position:relative;background:var(--slate);color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;isolation:isolate}
.blog .page-hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(33,43,54,.45) 0%,rgba(33,43,54,.85) 100%)}
.blog .page-hero .container{padding-top:0px;padding-bottom:0px;display:flex;justify-content:center}
.blog .page-hero h1{color:#fff;font-size:clamp(18px,2.4vw,28px);font-weight:700;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}

/* hero image (content width) */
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

/* steps */
.blog .steps{list-style:none;margin:0 0 14px;padding:0;counter-reset:s;display:flex;flex-direction:column;gap:10px}
.blog .steps li{counter-increment:s;display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:14px 16px;margin:0;font-size:15px}
.blog .steps li::before{content:counter(s);flex:none;width:32px;height:32px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;font-weight:700;font-size:14px}
.blog .steps li b{display:block;color:var(--ink);margin-bottom:4px}

/* faq */
.blog .faq{display:flex;flex-direction:column;gap:10px;max-width:840px;margin:0 auto}
.blog .faq details{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:0 18px}
.blog .faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 0;font-weight:600;font-size:15px;font-family:"Poppins","Inter",sans-serif;color:var(--ink)}
.blog .faq summary::-webkit-details-marker{display:none}
.blog .faq .chev{width:28px;height:28px;border-radius:50%;background:var(--grey);display:grid;place-items:center;flex:none;transition:transform .2s;font-weight:700;color:var(--red)}
.blog .faq details[open] .chev{transform:rotate(45deg)}
.blog .faq details p{color:var(--muted);font-size:14px;padding:0 0 16px;max-width:68ch;margin:0}

/* more blogs */
.blog .sec-head{text-align:center;margin-bottom:32px}
.blog .sec-head h2{font-size:clamp(24px,3.2vw,32px);font-weight:700;display:inline-block;position:relative;padding-bottom:14px}
.blog .sec-head h2::after{content:"";position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:70px;height:3px;background:var(--red)}
.blog .blog-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
.blog .blog-card{background:#fff;border:1px solid var(--line);border-radius:var(--r);overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .18s,border-color .18s}
.blog .blog-card:hover{box-shadow:var(--shadow);border-color:var(--red)}
.blog .blog-card .thumb{aspect-ratio:16/10;background:var(--slate);overflow:hidden}
.blog .blog-card .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.blog .blog-card .body{padding:18px 20px 20px;display:flex;flex-direction:column;gap:8px;flex:1}
.blog .blog-card h3{font-size:16.5px;font-weight:600}
.blog .blog-card p{font-size:13.5px;color:var(--muted);line-height:1.65}
.blog .blog-card .more{margin-top:auto;color:var(--red);font-weight:600;font-size:13.5px}

@media (max-width:620px){
  .blog .container{padding:0 16px}
  .blog .sec{padding:36px 0}
  .blog .page-hero .container{padding-top:18px;padding-bottom:18px}
  .blog .page-hero h1{white-space:normal;font-size:16px}
  .blog .article ul li{padding:12px 14px 12px 40px}
  .blog .article ul li::before{left:15px}
}
`

/* ------------------------------------------------------------
   PAGE
------------------------------------------------------------ */
const Page = () => {
  return (
    <>
      <Header />
      <main className="blog">
        <style dangerouslySetInnerHTML={{ __html: pageCss }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        {/* HERO (slim strip, centered single line) */}
        <header className="page-hero">
          <div className="container">
            <h1>{"Corporate Travel in Delhi NCR: Employee Transport & Executive Travel"}</h1>
          </div>
        </header>

        {/* ARTICLE */}
        <div className="sec">
          <div className="container">
            <article className="article">
              {/* HERO IMAGE - content width */}
              <div className="hero-img">
                <Image
                  src={corporateBlogImg}
                  alt={heroAlt}
                  priority
                  sizes="(max-width: 880px) 100vw, 840px"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>

              <section>
                <p>{"Business transportation involves more than arranging a car for an office meeting. Companies need vehicles for daily employee commutes, shift-based pickup and drop, executive travel, airport transfers, client visits and corporate events. Managing all these requirements becomes easier when businesses have access to suitable vehicles and a transportation partner who understands their schedules."}</p>
                <p>{"Corporate travel transportation in Delhi NCR should be planned around passenger numbers, pickup locations, working hours, journey distances and the type of travel required. A sedan may be suitable for an executive meeting, while an SUV, Tempo Traveller or luxury bus may be more practical for employee groups and corporate events."}</p>
                <p>{"Grab Your Cab offers multiple transportation options for businesses across Delhi, Noida, Greater Noida, Ghaziabad and Gurgaon. This guide explains how companies can select suitable vehicles and plan employee and executive transportation."}</p>
              </section>

              <section>
                <h2>{"Understanding Different Corporate Travel Requirements"}</h2>
                <p>{"Corporate travel transportation refers to the movement of employees, executives, clients and business guests for work-related journeys. It includes daily office commutes, business meetings, airport pickups, corporate events and outstation assignments."}</p>
                <p>{"Different businesses have different transportation requirements:"}</p>
                <ul>
                  {requirements.map(([t, d]) => (
                    <li key={t}>
                      <b>{t}</b> {d}
                    </li>
                  ))}
                </ul>
                <p>{"Identifying these requirements helps companies choose suitable vehicles and plan their transportation budgets more effectively."}</p>
              </section>

              <section>
                <h2>{"Which Vehicle Is Right for Your Business Travel?"}</h2>
                <p>{"The right vehicle depends on the number of passengers, luggage, journey duration and purpose of travel. A corporate fleet may include hatchbacks, sedans, SUVs, premium cars, Tempo Travellers and luxury buses."}</p>

                <h3>{"Hatchbacks and Sedans for Daily Business Travel"}</h3>
                <p>{"Hatchbacks and sedans are practical options for individual employees, local business visits and routine office-related journeys."}</p>
                <p>{"Examples include:"}</p>
                <ul>
                  {hatchbackExamples.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p><b>{"Best suited for:"}</b> {"Individual employee travel, local office visits, short business meetings and individual airport transfers."}</p>
                <p>{"A sedan can offer additional comfort for business meetings and client visits, while hatchbacks are useful for shorter journeys where a compact vehicle is sufficient."}</p>

                <h3>{"Premium Sedans for Executive Meetings"}</h3>
                <p>{"Senior management and business guests may require a more premium travel experience."}</p>
                <p>{"Depending on availability, companies can enquire about Mercedes-Benz, BMW and Audi vehicles for executive transportation."}</p>
                <p><b>{"Best suited for:"}</b></p>
                <ul>
                  {premiumBestFor.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>

                <h3>{"SUVs and MUVs for Business Teams"}</h3>
                <p>{"SUVs and MUVs offer additional passenger and luggage space compared with standard sedans."}</p>
                <p>{"Options may include Toyota Innova Crysta, Toyota Fortuner, Maruti Suzuki Brezza and other available SUV models."}</p>
                <p><b>{"Best suited for:"}</b> {"Small business teams, airport transfers with luggage, longer business journeys and intercity corporate travel."}</p>
                <p>{"For example, a team travelling together from Noida to Gurgaon may find an appropriate SUV or MUV more convenient than arranging several separate cars."}</p>

                <h3>{"Luxury Cars for VIP Guests and Corporate Delegates"}</h3>
                <p>{"Companies hosting international visitors, senior executives or important clients may consider premium vehicles such as Mercedes-Benz, BMW, Audi and Toyota Vellfire, subject to availability."}</p>
                <p>{"These vehicles are suitable for executive meetings, VIP transfers, premium hotel pickups and special corporate occasions."}</p>

                <h3>{"Tempo Travellers and Buses for Corporate Groups"}</h3>
                <p>{"For larger groups, arranging one suitable passenger vehicle can make travel coordination easier."}</p>
                <p>{"Grab Your Cab offers group transportation options including:"}</p>
                <ul>
                  {groupOptions.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p>{"These vehicles can be considered for conferences, employee outings, training programmes, corporate events and group airport transfers. Confirm the exact seating configuration and luggage capacity before booking."}</p>
              </section>

              <section>
                <h2>{"Corporate Employee Transportation Services in Delhi NCR"}</h2>
                <p>{"Companies with regular office operations may require transportation for employees working in different shifts or locations. A planned employee transportation arrangement can help businesses manage daily office pickup and drop requirements."}</p>
                <p>{"Depending on the company's needs, transportation may include:"}</p>
                <ul>
                  {employeeServices.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p>{"Companies should consider employee strength, pickup locations, shift timings, route planning and vehicle capacity before selecting a transportation arrangement."}</p>
                <p>{"Grab Your Cab can discuss employee transportation requirements and suitable vehicle options with businesses across Delhi NCR, subject to availability and agreed service terms."}</p>
              </section>

              <section>
                <h2>{"Corporate Airport Transfers for Employees and Business Guests"}</h2>
                <p>{"Companies frequently arrange airport transportation for visiting clients, senior executives, employees and business delegates."}</p>
                <p>{"The vehicle should be selected according to the number of passengers, luggage and travel requirements."}</p>
                <ul>
                  {airportVehicles.map(([t, d]) => (
                    <li key={t}>
                      <b>{t}</b> {d}
                    </li>
                  ))}
                </ul>
                <p>{"When requesting an airport transfer, share the flight details, terminal, pickup time, passenger count and luggage requirements. Confirm the pickup arrangements and applicable charges in advance."}</p>
              </section>

              <section>
                <h2>{"Corporate Travel Requirements Across Delhi NCR"}</h2>
                <p>{"Business transportation needs vary across different commercial and industrial locations."}</p>

                <h3>{"Business Transportation in Delhi and Gurgaon"}</h3>
                <p>{"Companies in Delhi and Gurgaon may require executive cars for meetings, employee transportation, airport pickups and vehicles for visiting clients."}</p>

                <h3>{"Corporate Taxi Service in Noida and Greater Noida"}</h3>
                <p>{"Businesses in Noida and Greater Noida may need employee pickup and drop, client visits, airport transfers and transportation between office locations."}</p>
                <p>{"Companies looking for a corporate taxi service in Noida should consider passenger numbers, pickup schedules and recurring travel requirements before selecting vehicles."}</p>

                <h3>{"Corporate Travel in Ghaziabad"}</h3>
                <p>{"Businesses in Ghaziabad may require transportation for meetings and office travel involving Delhi, Noida, Greater Noida and Gurgaon. Sedans, SUVs and group vehicles can be considered according to the journey."}</p>
              </section>

              <section>
                <h2>{"Hourly, Daily and Monthly Vehicle Rental: Which Option Works Best?"}</h2>
                <p>{"The rental arrangement should match how frequently the company requires transportation."}</p>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>{"Rental Type"}</th>
                        <th>{"Suitable For"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rentalTable.map((row) => (
                        <tr key={row[0]}>
                          <td>{row[0]}</td>
                          <td>{row[1]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>{"Hourly arrangements are useful for short journeys with multiple stops. Daily rentals work well for full-day business schedules."}</p>
                <p>{"Monthly corporate car rental is worth considering when a company has regular transportation requirements. Businesses can discuss customised arrangements based on vehicle categories, routes and usage."}</p>
                <p>{"Rental costs depend on vehicle type, distance, duration, kilometre limits, driver charges, tolls, parking and applicable taxes. Always request a detailed quotation with inclusions and exclusions before confirming."}</p>
              </section>

              <section>
                <h2>{"What Should Companies Check Before Selecting a Vehicle?"}</h2>
                <p>{"Before finalising a transportation arrangement, companies should check:"}</p>
                <ul>
                  {checks.map(([t, d]) => (
                    <li key={t}>
                      <b>{t}</b> {d}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2>{"Corporate Transportation Solutions by Grab Your Cab"}</h2>
                <p>{"Every organisation has different transportation requirements. Some companies need a sedan for executive meetings, while others require multiple vehicles for employee transportation, corporate events or business delegations."}</p>
                <p>{"Grab Your Cab offers a range of vehicle categories for corporate travel, including:"}</p>
                <ul>
                  {solutions.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p>{"Businesses can enquire about local transportation, airport transfers, employee travel, executive movement and outstation journeys."}</p>
                <p>{"Companies can also discuss recurring transportation requirements and monthly rental arrangements with our team."}</p>
                <p>{"To receive a suitable quotation, share your company requirements, pickup locations, travel schedule, passenger count and preferred vehicle category."}</p>
                <p>
                  {"Explore "}
                  {/* TODO: yahan apna corporate cab services page ka sahi URL daal dena */}
                  <Link className="inline" href="/corporate-cab-services">
                    {"Grab Your Cab Corporate Cab Services"}
                  </Link>
                  {" for detailed service information."}
                </p>
              </section>

              <section>
                <h2>{"How to Request the Right Vehicle for Your Business"}</h2>
                <p>{"To receive a suitable vehicle recommendation and quotation, companies should provide:"}</p>
                <ul>
                  {requestDetails.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p>{"Providing these details helps the team understand the requirement and check suitable vehicle options and pricing."}</p>
                <p>{"Contact Grab Your Cab to discuss your company's travel requirements and enquire about available corporate transportation options across Delhi NCR."}</p>
              </section>
            </article>
          </div>
        </div>

        {/* FAQ */}
        <section className="sec grey">
          <div className="container">
            <div className="sec-head">
              <h2>{"Frequently Asked Questions"}</h2>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span className="chev">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className='flex justify-center items-center p-4'>
            <AuthorCard />
          </div>
        </section>

        {/* MORE BLOGS: sirf tab render hoga jab relatedBlogs me data ho */}
        {relatedBlogs.length > 0 && (
          <section className="sec">
            <div className="container">
              <div className="sec-head">
                <h2>{"More Blogs"}</h2>
              </div>
              <div className="blog-grid">
                {relatedBlogs.map((b) => (
                  <Link href={`/blog/${b.slug}`} className="blog-card" key={b.slug}>
                    {b.image && (
                      <div className="thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={b.image} alt={b.title} loading="lazy" />
                      </div>
                    )}
                    <div className="body">
                      <h3>{b.title}</h3>
                      <p>{b.excerpt}</p>
                      <span className="more">{"Read more"}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}

export default Page