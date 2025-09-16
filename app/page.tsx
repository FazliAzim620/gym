import Hero from '@/components/Hero'
import Features from '@/components/Features'
import MembershipPlans from '@/components/MembershipPlans'
import ClassSchedule from '@/components/ClassSchedule'
import Trainers from '@/components/Trainers'
import Contact from '@/components/Contact'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <Features />
        <MembershipPlans />
        <ClassSchedule />
        <Trainers />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
