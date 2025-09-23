import { useState } from 'react'
import './Section2.css'
import photo1 from '..//assets/avto-him.png'
import photo2 from '..//assets/avto-him1.png'
import photo4 from '..//assets/bit-him.png'
import photo5 from '..//assets/bit-him1.png'
import photo6 from '..//assets/dezinfect.png'
import photo7 from '..//assets/dezinfect1.png'

export default function Section2() {
  const [count, setCount] = useState(0)

  return (
  <>
  <section className='contract-production'>
      <div className='container'>
        <h1>КОНТРАКТНОЕ ПРОИЗВОДСТВО</h1>
        
        <div className='production-grid'>
          
          
          <div className='production-item'>
            <div className='item-content'>
              <div className='text-part'>
                <h2>Автомобильная химия</h2>
                <p>Безусловно, сплоченность команды профессионалов позволяет оценить значение форм воздействия.</p>
              </div>
              <div className='image-part'>
                
                <img src={photo1} alt='Автомобильная химия' />
              </div>
            </div>
          </div>

          
          <div className='production-item'>
            <div className='item-content'>
              <div className='text-part'>
                <h2>Бытовая химия</h2>
                <p>А также стремищиеся вытеснить традиционное производство, нанотехнологии функционально разнесены на независимые элементы.</p>
              </div>
              <div className='image-part'>
               
                <img src={photo2} alt='Бытовая химия' />
              </div>
            </div>
          </div>

          
          <div className='production-item'>
            <div className='item-content'>
              <div className='text-part'>
                <h2>Дезинфицирующие средства</h2>
                <p>Лишь интерактивные прототипы призваны к ответу.</p>
              </div>
              <div className='image-part'>
               
                <img src= {photo7} alt='Дезинфицирующие средства' />
              </div>
            </div>
          </div>

          
          <div className='production-item'>
            <div className='item-content'>
              <div className='text-part'>
                <h2>Пищевые аэрозоли</h2>
                <p>Безусловно, сплоченность команды профессионалов позволяет оценить значение форм воздействия.</p>
              </div>
              <div className='image-part'>
              
                <img src={photo4} alt='Пищевые аэрозоли' />
              </div>
            </div>
          </div>

          
          <div className='production-item'>
            <div className='item-content'>
              <div className='text-part'>
                <h2>Косметическая продукция</h2>
                <p>Лишь интерактивные прототипы призваны к ответу.</p>
              </div>
              <div className='image-part'>
                
                <img src={photo5} alt='Косметическая продукция' />
              </div>
            </div>
          </div>

        
          <div className='production-item'>
            <div className='item-content'>
              <div className='text-part'>
                <h2>Краски аэрозольные</h2>
                <p>А также стремищиеся вытеснить традиственное производство, нанотехнологии функционально разнесены на независимые элементы.</p>
              </div>
              <div className='image-part'>
                
                <img src={photo6} alt='Краски аэрозольные' />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
  )
}
