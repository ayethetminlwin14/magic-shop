import { useLoaderData,Link } from "react-router-dom"
import { useState,useMemo } from "react";
import ProductColors from './ProductColors'
import content from '../../data/content.json'
import Rating from '../../components/Rating/Rating'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import _ from 'lodash';
import SizeFilter from '../../components/Filters/SizeFilter'
import SvgCreditCard from '../../components/common/SvgCreditCard'
import SvgCloth from '../../components/common/SvgCloth'
import SvgShipping from '../../components/common/SvgShipping'
import SvgReturn from '../../components/common/SvgReturn'

const extraSections = [
  {
    icon:<SvgCreditCard />,
    label:'Secure payment'
  },
  {
    icon:<SvgCloth />,
    label:'Size & Fit'
  },
  {
    icon:<SvgShipping />,
    label:'Free shipping'
  },
  {
    icon:<SvgReturn />,
    label:'Free Shipping & Returns'
  }
]

const ProductDetails = () => {
    const product = useLoaderData();
    const [image, setImage] = useState(product?.thumbnail);
    const categories = content?.categories;

    // 1. Find the category
    const productCategory = useMemo(() => {
    return categories?.find((category) => category?.id === product?.category_id);
  }, [product,categories]);

  // 2. Safely sync the default image when the product changes
  // useEffect(() => {
  //   if (product?.thumbnail) {
  //     setImage(product.thumbnail);
  //   }
  // }, [product]);

  // 3. Derive the breadcrumbs purely from product and category data (No useEffect needed!)
  const breadCrumbLinks = useMemo(() => {
    if (!product) return [];
    const arrayLinks = [
      { title: 'Shop', path: '/' },
      { title: productCategory?.name || 'Category', path: `/${productCategory?.name || ''}` }
    ];

    const productType = productCategory?.categoryTypes?.find(
      (item) => item?.id === product?.categoryTypeId
    );

    if (productType) {
      arrayLinks.push({
        title: productType?.name,
        path: `/${productCategory?.name}/${productType?.name}` // Nested pathing is usually safer
      });
    }

    return arrayLinks;
  }, [productCategory, product]);

  // 4. Extract unique colors and sizes
  const colors = useMemo(()=>{
    const colorSet = _.uniq(_.map(product?.variants,'color'));
    return colorSet

  },[product]);
  const sizes = useMemo(()=>{
    const sizeSet = _.uniq(_.map(product?.variants,'size'));
    return sizeSet

  },[product]);

  return (
    <div className='flex flex-col md:flex-row px-10'>
      <div className='w-full lg:w-[50%] md:w-[40%]'>
        {/* Image */}
        <div className='flex flex-col md:flex-row'>
          <div className='w-full md:w-[20%] justify-center h-10 md:h-105'>
            {/* Stack images */}
            <div className='flex flex-row md:flex-col justify-center h-full'>
              {
                product?.productResources?.map((item, index) => (
                  <button key={index} onClick={() => setImage(item?.url)} className='rounded-lg w-fit p-2 mb-2'><img src={item?.url} className='h-15 w-15 rounded-lg bg-cover bg-center hover:scale-105 hover:border' alt={'sample-' + index} /></button>
                ))
              }
            </div>

          </div>
          <div className='w-full md:w-[80%] flex justify-center md:pt-0 pt-10'>
            <img src={image} className='h-full w-full max-h-130
         border rounded-lg cursor-pointer object-cover' alt={product?.name} />
          </div>
        </div>

      </div>
      <div className='w-[60%] px-10'>
        {/* Product Description */}
        <Breadcrumb links={breadCrumbLinks} />
        <p className='text-3xl pt-4'>{product?.title}</p>
        <Rating rating={product?.rating} />
        {/* Price Tag */}
        <p className='text-xl bold py-2'>${product?.price}</p>
        <div className='flex flex-col py-2'>
          <div className='flex gap-2'>
            <p className='text-sm bold'>Select Size</p>
            <Link className='text-sm text-gray-500 hover:text-gray-900' to={'https://en.wikipedia.org/wiki/Clothing_sizes'} target='_blank'>{'Size Guide ->'}</Link>
          </div>
        </div>
        <div className='mt-2'><SizeFilter sizes={sizes} hidleTitle multi={false}/></div>
        <div>
          <p className='text-lg bold'>Colors Available</p>
          <ProductColors colors={colors} />
        </div>
        <div className='flex py-4'>
         <button className='bg-black rounded-lg hover:bg-gray-700'><div className='flex h-10.5 rounded-lg w-37.5 px-2 items-center justify-center bg-black text-white hover:bg-gray-700'><svg width="17" height="16" className='' viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 1.33325H2.00526C2.85578 1.33325 3.56986 1.97367 3.6621 2.81917L4.3379 9.014C4.43014 9.8595 5.14422 10.4999 5.99474 10.4999H13.205C13.9669 10.4999 14.6317 9.98332 14.82 9.2451L15.9699 4.73584C16.2387 3.68204 15.4425 2.65733 14.355 2.65733H4.5M4.52063 13.5207H5.14563M4.52063 14.1457H5.14563M13.6873 13.5207H14.3123M13.6873 14.1457H14.3123M5.66667 13.8333C5.66667 14.2935 5.29357 14.6666 4.83333 14.6666C4.3731 14.6666 4 14.2935 4 13.8333C4 13.373 4.3731 12.9999 4.83333 12.9999C5.29357 12.9999 5.66667 13.373 5.66667 13.8333ZM14.8333 13.8333C14.8333 14.2935 14.4602 14.6666 14 14.6666C13.5398 14.6666 13.1667 14.2935 13.1667 13.8333C13.1667 13.373 13.5398 12.9999 14 12.9999C14.4602 12.9999 14.8333 13.373 14.8333 13.8333Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>Add to cart</div></button>
        </div>
         <div className='grid md:grid-cols-2 gap-4 pt-4'>
          {/*  */}
          {
            extraSections?.map((section,index)=>(
              <div key={index} className='flex items-center'>
                {section?.icon}
                <p className='px-2'>{section?.label}</p>
              </div>
            ))
          }    

        </div>           
      </div>     
    </div>
  )
}

export default ProductDetails
