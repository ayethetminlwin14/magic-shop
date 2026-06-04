import './Shop.css'
import HomeSection from './components/HomeSection/HomeSection'
import NewArrivals from './components/Sections/NewArrivals'
import content from './data/content.json'
import Category from './components/Sections/Categories/Category'
import Footer from './components/Footer/Footer'

function Shop() {
  return (
    <>
      <HomeSection/>
      <NewArrivals/>
      {content?.categories && content?.categories?.map((item,index)=>(<Category key={item?.title+index} {...item}/>))}
      <Footer content={content?.footer}/>
    </>
  )
}

export default Shop
