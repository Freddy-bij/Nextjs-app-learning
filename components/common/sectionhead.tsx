import { LucideIcon } from 'lucide-react'


const SectionHead = ({title , icon:Icon , description}:{title:string , description:string, icon:LucideIcon}) => {
  return (
    <div>
        <div className='flex items-center justify-between'>
        <h2>{title}</h2>
        <Icon/>
        <p>{description}</p>
    </div>
    </div>
  
  )
}

export default SectionHead