import RecentBlogs from './components/RecentBlogs'

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="blogs-shell" style={{ position: 'relative' }}>
      {children}
      <RecentBlogs />
    </div>
  )
}