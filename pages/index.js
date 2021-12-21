import Footer from '../src/components/common/Footer/index'
import Sidebar from '../src/components/common/Sidebar/index'
import Navbar from '../src/components/common/Navbar'

export default function Home() {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <Navbar />
      <Footer />
      <Sidebar />
    </div>
  )
}
