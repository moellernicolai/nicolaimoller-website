import { Nav } from "@/components/nav"
import { HomeHero } from "@/components/home-hero"
import { HomeManifesto } from "@/components/home-manifesto"
import { Career } from "@/components/career"
import { HomeBeliefs } from "@/components/home-beliefs"
import { HomeBeyond } from "@/components/home-beyond"
import { HomeContact } from "@/components/home-contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Nav />
      <HomeHero />
      <HomeManifesto />
      <Career />
      <HomeBeliefs />
      <HomeBeyond />
      <HomeContact />
      <Footer />
    </main>
  )
}
