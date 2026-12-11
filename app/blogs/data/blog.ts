export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  thumbnail:string | StaticImageData;
};
import { StaticImageData } from "next/image";
import firstBlogImg from "../images/first-blog.png"
import secondBlogImg from "../images/second-blog.webp"
import thirdBlogImg from "../images/third-blog.webp"
import fourthBlogImg from "../images/fourth-blog.webp"
import fifthBlogImg from "../images/fifth-blog.png"



export const blogs: Blog[] = [
   {
    slug: "corporate-travel-vehicle-guide-delhi-ncr",
    title: "Corporate Travel in Delhi NCR: Employee Transport & Executive Travel",
    excerpt: `Business transportation involves more than arranging a car for an office meeting. Companies need vehicles for daily employee commutes, shift-based pickup and drop, executive travel, airport transfers, client visits and corporate events. Managing all these requirements becomes easier when businesses have access to suitable vehicles and a transportation partner who understands their schedules.`,
    category: "Corporate",
    date: "11 Dec 2026",
    thumbnail: fifthBlogImg,
    readTime: "8 min read",
  },
  {
  slug: "tempo-traveller-on-rent-delhi-ncr-jewar-airport",
  title: "Tempo Traveller on Rent in Delhi NCR and Jewar Airport",
  excerpt: `Planning a family holiday, group outing, wedding, corporate movement or airport transfer? Grab Your Cab offers Tempo Traveller rental options across Delhi NCR, including Noida, Greater Noida, Noida Extension, Ghaziabad, Gurgaon and Meerut.`,
  category: "Trip",
  date: "30 Nov 2026",
  thumbnail: fourthBlogImg,
  readTime: "7 min read",
},
  {
    slug: "self-drive-car-rental-noida-guide",
    title: "Self Drive Car Rental in Noida: How to Choose and Book the Right Car",
    excerpt: `If you are looking for an easy way to get around Noida without relying on drivers or public transport then a self drive car rental in Noida is something to consider. Eligible customers can rent a car based on the terms of the rental company.`,
    category: "Trip",
    date: "14 Nov 2026",
    thumbnail: thirdBlogImg,
    readTime: "4 min read",
  },
  {
    slug: "best-places-to-visit-near-delhi-by-cab",
    title: "Best Places to Visit Near Delhi: 15 One-Day Trips and Weekend Getaways",
    excerpt: `Delhi is surrounded by some of North India's most interesting travel destinations, making it easy to plan a refreshing
break from everyday city life. Whether you are looking for a peaceful lakeside outing, a historical monument, a spiritual
journey, a wildlife experience or a weekend escape, there are plenty of places to explore within a few hours of the capital.`,
    category: "Trip",
    date: "28 Oct 2026",
    thumbnail: secondBlogImg,
    readTime: "4 min read",
  },
  {
    slug: "self-drive-car-rental-diwali",
    title: "Self-Drive Car Rental for Diwali: A Complete Family Travel Guide",
    excerpt: "Diwali is a time for family gatherings, festive shopping, visiting relatives and taking a short holiday. But travelling during the festive season can be tough with crowded public transport, traffic jams and last-minute changes to travel plans. For the families who want more freedom, diwali self drive car rental would be a viable option.",
    category: "festival",
    date: "19 Oct 2026",
    thumbnail: firstBlogImg,
    readTime: "4 min read",
  },
  
  
  
];