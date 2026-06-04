import SectionHeading from "./SectionsHeading/SectionHeading"
import Card from '../Card/Card';
import Jeans from '../../assets/img/jeans.jpg'
import Shirts from '../../assets/img/shirts.jpg'
import Tshirt from '../../assets/img/tshirts.jpeg'
import dresses from '../../assets/img/dresses.jpg'
import Joggers from '../../assets/img/joggers.jpg'
import Kurtis from '../../assets/img/kurtis.jpg'
import CarouselComponent from 'react-multi-carousel';
import responsive from '../../utils/Section.constants'
import './NewArrivals.css';

const Carousel = CarouselComponent.default || CarouselComponent;

const items = [{
    'title':'Jeans',
    imagePath:Jeans
},{
    'title':'Shirts',
    imagePath:Shirts
},{
    'title':'T-Shirts',
    imagePath:Tshirt
},{
    'title':'Dresses',
    imagePath:dresses
},
{
    'title':'Joggers',
    imagePath:Joggers
},
{
    'title':'Kurtis',
    imagePath:Kurtis
}];
const NewArrivals = () => {
  return (
    <div>
      <SectionHeading title={'New Arrivals'}/>
      <Carousel
        responsive={responsive}
        autoPlay={false}
        swipeable={true}
        draggable={false}
        showDots={false}
        infinite={false}
        partialVisible={false}
        itemClass={'react-slider-custom-item'}
        className='px-8'>
      {items && items?.map((item,index)=> <Card key={item?.title +index} title={item.title} imagePath={item.imagePath}/>)}
      </Carousel>
    </div>
  )
}

export default NewArrivals
