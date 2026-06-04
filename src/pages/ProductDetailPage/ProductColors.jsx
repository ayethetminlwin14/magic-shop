import {ColorSelector} from '../../components/Filters/ColorsFilter'

const ProductColors = ({colors}) => {
  return (
    <div className='flex pt-2'>
        {colors?.map((color,index)=>(
            <div key={index} className={`rounded-[50%] w-4 h-4 mx-2`} style={{background:ColorSelector()[color]}}></div>
        ))}
    </div>
  )
}

export default ProductColors
