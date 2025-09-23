import './Section6.css'

export default function Section6(){
    return(
        <section className="blog_section">
            <h2 className="title_blog">Блог экспертов в области производства</h2>
            <div className='cards'>
                <div className='blog_card'>
                    <h5>
                    Современная методология разработки одухотворила всех причастных
                    </h5>
                    <p>Действия представителей оппозиции, превозмогая сложившуюся непростую экономическую ситуацию, в равной степени предоставлены...</p>
                </div>
                <div className='blog_card1'>
                    <h5>
                    Сложно сказать, почему жизнь прекрасна
                    </h5>
                    <p>Сложно сказать, почему элементы политического процесса функционально разнесены на независимые элементы. Безусловно, высокотехнологичная...</p>
                </div>
            </div>
            <div>
                <div>
                    <div></div>    
                    <a href="">Весь блог</a>
                </div>
                <div>
                    <button className='button'>типо стрелочка влево</button>
                    <button className='button'> типо стрелочка вправо</button>
                </div>
            </div>
        </section>
    )
}