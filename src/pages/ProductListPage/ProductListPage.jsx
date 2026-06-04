import { useMemo } from 'react';
import content from '../../data/content.json'
import FilterIcon from '../../components/common/FilterIcon';
import Categories from '../../components/Filters/Categories';
import PriceFilter from '../../components/Filters/PriceFilter';
import ColorsFilter from '../../components/Filters/ColorsFilter';
import SizeFilter from '../../components/Filters/SizeFilter';
import ProductCard from './ProductCard';

const categories = content?.categories;

const ProductListPage = ({categoryType}) => {

  const categoryContent = useMemo(()=>{
    return categories?.find((category)=> category.code === categoryType);
  },[categoryType]);

  const productListItems = useMemo(()=>{
    return content?.products?.filter((product)=> product?.category_id === categoryContent?.id );
  },[categoryContent]);


  return (
    <div>
        <div className='flex'>
            <div className='w-[20%] p-2.5 border rounded-lg m-5'>
                {/* Filters */}
                <div className='flex justify-between '>
                  <p className='text-[16px] text-gray-600'>Filter</p>
                  <FilterIcon />               
                </div>
                 {/* Product types */}
                <div>                
                  <p className='text-[16px] text-black mt-5'>Categories</p>
                  <Categories types={categoryContent?.types}/>
                  <hr></hr>
                </div>
                  {/* Price */}
                  <PriceFilter />
                  <hr></hr>
                  {/* Colors */}
                  <ColorsFilter colors={categoryContent?.meta_data?.colors}/>
                  <hr></hr>
                  {/* Sizes */}
                  <SizeFilter sizes={categoryContent?.meta_data?.sizes}/>
            </div>

            <div className='p-3.75'>
                <p className='text-black text-lg'>{categoryContent?.description}</p>
                {/* Products */}
                <div className='pt-4 grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8 px-2'>
                {productListItems?.map((item,index)=>(
                  <ProductCard key={item?.id+"_"+index} {...item} title={item?.name}/>
                ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProductListPage
