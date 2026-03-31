import './AboutPage.css'

export default function AboutPage() {
    return (
        <>
        <div>
            <p className='text-center about-head'>
                Welcome To<br /> <span>Rayalseema Spicy Biriyani</span>
            </p>
        </div>
            <div className="about-container row align-items-center mb-5">
                <div className='col-md-6'>
                    <img src="images/icon/Logoicon.jpg" className='img-fluid rounded' alt="" />
                </div>
                <div  className='about-content text-center col-md-6'>
                    <p>
                        Rayalseema Spicy Biriyani is your go-to destination for delicious, 
                        authentic biryani prepared with handpicked spices and high-quality ingredients. 
                        Known for its rich aroma, perfectly cooked rice, and tender meat, every dish reflects true traditional flavors.
                         Whether you're craving a spicy chicken biryani or a hearty meal with friends, Rayalseema Spicy Biriyani promises
                          a satisfying and memorable experience.
                    </p>
                </div>
            </div>
        </>
    )
}