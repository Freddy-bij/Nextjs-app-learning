import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'
import React from 'react'

const StatsCart = ({icon:Icon , value , label , hasborder}: {icon:LucideIcon , value:string, label:string , hasborder?:boolean}) => {
  return (
    <div className={cn("space-y-2" , hasborder && "border-x border-border")}>
      <div className='flex items-center justify-center gap-2'>
        <Icon className='size-5 text-red-700/70'/>
        <p className='text-3xl sm:text-4xl font-bold'>{value}</p>
        
    </div>
    <p className='text-sm text-muted-foreground text-center '>{label}</p>
    </div>
    
  )
}

export default StatsCart