// 'use client'
// import Link from 'next/link'
// import Image from 'next/image'
// import { usePathname } from 'next/navigation'
// import { blogs } from '../data/blog'
// // apna sahi path do

// const css = `
// /* default (mobile/tablet): page ke last me, normal flow me */
// .rb-wrap{
//   display:block;
//   position:static;
//   width:100%;
//   max-width:840px;
//   margin:0 auto;
//   padding:30px 16px 40px;
// }

// /* desktop: right side me fixed */
// @media (min-width:1280px){
//   .rb-wrap{
//     position:fixed;
//     top:270px;
//     left:calc(50% + 440px);
//     width:250px;
//     max-width:none;
//     margin:0;
//     padding:0;
//     z-index:50;
//   }
// }
// .recent-blogs{background:#fff;border:1px solid #e1e1e1;border-radius:6px;padding:18px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
// .recent-blogs h3{font-family:"Poppins","Inter",sans-serif;font-size:17px;font-weight:700;color:#212529;margin:0 0 16px;padding-bottom:10px;position:relative}
// .recent-blogs h3::after{content:"";position:absolute;left:0;bottom:0;width:44px;height:3px;background:#9f1c33}
// .recent-blogs .rb-list{display:flex;flex-direction:column;gap:14px}
// .recent-blogs .rb-item{display:flex;gap:12px;align-items:flex-start;text-decoration:none;color:inherit}
// .recent-blogs .rb-thumb{flex:none;width:76px;height:60px;border-radius:4px;overflow:hidden;background:#33414f}
// .recent-blogs .rb-thumb img{width:100%;height:100%;object-fit:cover;display:block}
// .recent-blogs .rb-title{font-size:13.5px;font-weight:600;line-height:1.4;color:#212529;margin:0 0 4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
// .recent-blogs .rb-item:hover .rb-title{color:#9f1c33}
// .recent-blogs .rb-date{font-size:12px;color:#666}

// .blogs-shell{display:flex;flex-direction:column;min-height:100vh}
// .blogs-shell > footer{order:2}
// .rb-wrap{order:1}
// `

// export default function RecentBlogs({ limit = 4 }: { limit?: number }) {
//   const pathname = usePathname() // e.g. /blogs/self-drive-car-rental-diwali
//   const currentSlug = pathname.split('/').filter(Boolean).pop()
// const isDetailPage = pathname.startsWith('/blogs/') && pathname !== '/blogs/'
// if (!isDetailPage) return null
//   const recent = blogs.filter((b) => b.slug !== currentSlug).slice(0, limit)
//   if (!recent.length) return null

//   return (
//     <div className="rb-wrap">
//       <style dangerouslySetInnerHTML={{ __html: css }} />
//       <div className="rb-sticky">
//         <aside className="recent-blogs">
//           <h3>Recent Blogs</h3>
//           <div className="rb-list">
//             {recent.map((b) => (
//               <Link href={`/blogs/${b.slug}`} className="rb-item" key={b.slug}>
//                 <div className="rb-thumb">
//                   <Image src={b.thumbnail} alt={b.title} width={152} height={120} />
//                 </div>
//                 <div>
//                   <p className="rb-title">{b.title}</p>
//                   <span className="rb-date">{b.date}</span>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </aside>
//       </div>
//     </div>
//   )
// }

'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { blogs } from '../data/blog'
// apna sahi path do

const css = `
/* default (mobile/tablet): page ke last me, normal flow me */
.rb-wrap{
  display:block;
  position:static;
  width:100%;
  max-width:840px;
  margin:0 auto;
  padding:30px 16px 40px;
}

/* desktop: right side me fixed */
@media (min-width:1280px){
  .rb-wrap{
    position:fixed;
    top:170px;
    left:calc(50% + 440px);
    width:250px;
    max-width:none;
    margin:0;
    padding:0;
    z-index:50;
  }
}
.recent-blogs{background:#fff;border:1px solid #e1e1e1;border-radius:6px;padding:18px 8px 18px 18px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.recent-blogs h3{font-family:"Poppins","Inter",sans-serif;font-size:17px;font-weight:700;color:#212529;margin:0 10px 16px 0;padding-bottom:10px;position:relative}
.recent-blogs h3::after{content:"";position:absolute;left:0;bottom:0;width:44px;height:3px;background:#9f1c33}

/* scrollable list */
.recent-blogs .rb-list{
  display:flex;
  flex-direction:column;
  gap:14px;
  max-height:480px;
  overflow-y:auto;
  padding-right:10px;
  scrollbar-width:thin;
  scrollbar-color:#9f1c33 #f0f0f0;
}
@media (min-width:1280px){
  .recent-blogs .rb-list{max-height:calc(100vh - 120px - 110px)}
}
.recent-blogs .rb-list::-webkit-scrollbar{width:5px}
.recent-blogs .rb-list::-webkit-scrollbar-track{background:#f0f0f0;border-radius:10px}
.recent-blogs .rb-list::-webkit-scrollbar-thumb{background:#9f1c33;border-radius:10px}

.recent-blogs .rb-item{display:flex;gap:12px;align-items:flex-start;text-decoration:none;color:inherit}
.recent-blogs .rb-thumb{flex:none;width:76px;height:60px;border-radius:4px;overflow:hidden;background:#33414f}
.recent-blogs .rb-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.recent-blogs .rb-title{font-size:13.5px;font-weight:600;line-height:1.4;color:#212529;margin:0 0 4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.recent-blogs .rb-item:hover .rb-title{color:#9f1c33}
.recent-blogs .rb-date{font-size:12px;color:#666}

.blogs-shell{display:flex;flex-direction:column;min-height:100vh}
.blogs-shell > footer{order:2}
.rb-wrap{order:1}
`

// limit nahi diya to saare blogs dikhenge (list scroll hogi)
export default function RecentBlogs({ limit }: { limit?: number }) {
  const pathname = usePathname() // e.g. /blogs/self-drive-car-rental-diwali
  const currentSlug = pathname.split('/').filter(Boolean).pop()
  const isDetailPage = pathname.startsWith('/blogs/') && pathname !== '/blogs/'
  if (!isDetailPage) return null
  const others = blogs.filter((b) => b.slug !== currentSlug)
  const recent = limit ? others.slice(0, limit) : others
  if (!recent.length) return null

  return (
    <div className="rb-wrap">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="rb-sticky">
        <aside className="recent-blogs">
          <h3>Recent Blogs</h3>
          <div className="rb-list">
            {recent.map((b) => (
              <Link href={`/blogs/${b.slug}`} className="rb-item" key={b.slug}>
                <div className="rb-thumb">
                  <Image src={b.thumbnail} alt={b.title} width={152} height={120} />
                </div>
                <div>
                  <p className="rb-title">{b.title}</p>
                  <span className="rb-date">{b.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}