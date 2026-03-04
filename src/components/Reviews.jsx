import React, { useState, useEffect, useRef } from "react";

const Reviews = () => {
  const reviewsData = [
    {
      name: "Archana Chandran",
      text: "Joining Lion's  gym Poojapura has been one of the best decisions I’ve made for myself. The space has a positive, uplifting vibe that instantly boosts your mood the moment you walk in. The trainer, Mr Jithin is truly exceptional , someone who understands your pace, your goals, and even your low-energy days. The guidance he gives is always personalised, encouraging, and perfectly balanced, pushing me just enough without overwhelming me. I’ve learned the importance of proper form, consistency from him and enjoying the process. Over time, I can genuinely feel a difference in my energy levels, strength, and overall confidence. This gym and Jithin has not only helped me get fitter but also made my fitness journey enjoyable. Highly recommended!",
      img: "https://i.pinimg.com/736x/35/25/35/35253504a6c21c3475872c511ae4e4fe.jpg",
    },
    {
      name: "Hrushikesh K",
      text: "Lion Gym Poojapura is a great place to work out, with a great ambience that keeps you motivated and a truly friendly vibe from both trainers and gym mates. The trainers are supportive and approachable, making fitness feel enjoyable rather than intimidating. A special mention to Jaison, an excellent personal trainer disciplined, knowledgeable, and genuinely invested in real transformations. With his guidance, visible and sustainable results are absolutely achievable. All the very best to Lion Gym for continuing to build such a positive and inspiring fitness community.",
      img: "https://i.pinimg.com/736x/35/25/35/35253504a6c21c3475872c511ae4e4fe.jpg",
    },
    {
      name: "Arun T.",
      text: "Premium facilities, 24/7 access, and incredibly clean. The personal training program transformed my fitness journey completely.",
      img: "https://i.pinimg.com/736x/35/25/35/35253504a6c21c3475872c511ae4e4fe.jpg",
    },
    {
      name: "Meera V.",
      text: "Highly recommend their group fitness classes. The energy is unmatched and the community is super supportive.",
      img: "https://i.pinimg.com/736x/35/25/35/35253504a6c21c3475872c511ae4e4fe.jpg",
    },
    {
      name: "Shajith Khan",
      text: "Lion Gym offers a neat and hygienic workout space with well-kept equipment. The trainers are friendly, experienced, and always ready to help. Great guidance for beginners and advanced lifters alike. A clean, motivating place to train and stay consistent.",
      img: "https://i.pinimg.com/736x/35/25/35/35253504a6c21c3475872c511ae4e4fe.jpg",
    },
    {
      name: "Vaishnav V Nair",
      text: "It is one of the best gym in saw in tvm, it's spacious and give us a good ambience to workout.. The trainers are very friendly the give good guide to our physical goal.. And equipments are premium and injury free from Jerai. And I strtrongly suggest everyoneyto visit this place for workout...",
      img: "https://i.pinimg.com/736x/35/25/35/35253504a6c21c3475872c511ae4e4fe.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) setCardsPerView(1);
      else if (window.innerWidth <= 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex >= reviewsData.length - cardsPerView ? 0 : prevIndex + 1,
        ),
      5000,
    );
    return () => resetTimeout();
  }, [currentIndex, reviewsData.length, cardsPerView]);

  const nextSlide = () => {
    setCurrentIndex(
      currentIndex >= reviewsData.length - cardsPerView ? 0 : currentIndex + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex(
      currentIndex === 0 ? reviewsData.length - cardsPerView : currentIndex - 1,
    );
  };

  return (
    <section className="reviews reveal" id="reviews">
      <h2 className="title-cond text-center">Member Stories</h2>
      <div className="review-slider-window" style={{ overflow: "hidden" }}>
        <div
          className="review-slider"
          style={{
            transform: `translateX(calc(${-currentIndex * (100 / cardsPerView)}%))`,
          }}
        >
          {reviewsData.map((review, index) => (
            <div className="review-card" key={index}>
              <div className="review-avatar">
                <img src={review.img} alt={review.name} />
              </div>
              <div className="stars">★★★★★</div>
              <p className="review-text">"{review.text}"</p>
              <h4 className="title-cond">- {review.name}</h4>
            </div>
          ))}
        </div>
      </div>
      <div>
        <a target="_blank" href="https://www.google.com/maps/place/LION+GYM+Vattiyoorkavu/@8.5249687,76.997774,15z/data=!4m8!3m7!1s0x3b05bb0b9b642b91:0x38325ef579155c4a!8m2!3d8.5250324!4d76.9892929!9m1!1b1!16s%2Fg%2F11h_ytgx6c!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D"><button className="btn-ghost">See More Reviews</button></a>
      </div>
      <div className="slider-controls">
        <button className="slider-btn" onClick={prevSlide}>
          ←
        </button>
        <button className="slider-btn" onClick={nextSlide}>
          →
        </button>
      </div>
    </section>
  );
};

export default Reviews;
