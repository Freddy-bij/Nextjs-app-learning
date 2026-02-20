import SectionHead from "@/components/common/sectionhead"
import { StarIcon } from "lucide-react"




const FeaturedProduct = () => {
  return (
    <div className='py-20 bg-muted-20'>
      <div className='wrapper'>
        <div className='flex items-center justify-between mb-8'>
          <SectionHead title="Featured Today" icon={StarIcon} description="Top picks from our community this weeks"/>
        </div>
        
      </div>
     
      </div>
  )
}

export default FeaturedProduct