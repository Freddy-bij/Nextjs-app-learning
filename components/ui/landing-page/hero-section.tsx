
import Link from 'next/link'
import { Badge } from '../badge'
import { Button } from '../button'
import { ArrowRightIcon, EyeIcon, Rocket, SparkleIcon, UsersIcon } from 'lucide-react'
import StatsCart from '@/components/stats-cart'

const LiveBadge = () => {
 return <Badge variant="outline"
  className=" backdrop-blur-sm px-4 py-2 mb-8 text-sm " >
   <span className='h-2 w-2 relative flex'>
    <span className='animate-ping absolute
     inline-flex h-full rounded-full 
     bg-red-700 opacity-75'/>
     <span className='relative inline-flex 
     rounded-full h-2 w-2 bg-red-700 opacity-75 '/>
    
   </span>
   <span>
  Joind thounsands of creators sharing their work
   </span>
    </Badge>
}

const statsData = [
    {
      icon: Rocket, 
      value:"2.5k+" ,
      label: "Projects Shared"   
    },
     {
      icon: UsersIcon,
       value:"10k+" ,
       label: "Active Creators",
       hasborder:true
    },
    {
      icon: EyeIcon,
       value:"50k+" ,
       label: "Mentors visitor"   
    }

]

const HeroSection = () => {
  return (
    
    <div className='relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20'>
         <div className='wrapper' >
        <div className='flex flex-col items-center justify-center lg:py-24 py-12 text-center '>
       <LiveBadge/>
       <h1 className='text-5xl sm:text-6xl lg:text-7xl tracking-tigh font-bold mb-6 max-w-5xl'> Share What You&apos;ve Built,Discover What&apos;s Lauching</h1>
       <p className='text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed'>
        A community platform for crators to showcase their apps,Ai tools, saas products, and creative projects, Authtic launches, real builders,gemuine feedback
       </p>
       <div className='flex flex-col sm:flex-row mb-16 gap-4 '>
        <Button asChild size="lg" variant="destructive" className='text-base px-8 shadow-lg '>
            <Link href="/submit">
              <SparkleIcon className='size-5'/>
              Share your projects
            </Link>
        </Button>
       <Button asChild size="lg" variant="secondary" className='text-base px-8 shadow-lg '>
            <Link href="/explore">
            Explore projects<ArrowRightIcon className='size=5'/>
            </Link>
        </Button>
       </div>
      <div className='  grid grid-cols-1 sm:grid-cols-3 sm:gap-12 max-w-2xl w-full   '>
        {statsData.map((stat) =>(
        <StatsCart key={stat.label} {...stat}/>
      ))}
      </div>
      
      </div>
      
      
      </div>
    </div>
  )
}

export default HeroSection