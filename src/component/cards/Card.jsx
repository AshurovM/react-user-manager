import { useState } from "react";
import style from "./Card.module.css";
function Card({ cards, setCards }) {
  const deleted = (id) => {
    const filteredItem = cards.filter((item) => {
      return item.id !== id;
    });
    setCards(filteredItem);
  };
  const [showImg, setShowImg] = useState(false)
  return (
    <>
      <div className={style.container}>
        <div className={style.cards}>
          {cards.map((card) => {
            return (
              <div className={style.card} key={card.id}>
                <img
                  src={card.img}
                  alt="check the url and try again"
                  className={style.main}
                  onClick={() => setShowImg(true)}
                />
                <h3>
                  {card.name} {card.surname}, {card.age}age
                </h3>
                <p>From: {card.from}</p>
                <p>Job: {card.job}</p>
                <p>Gender: {card.gender}</p>
                <button onClick={() => deleted(card.id)}>Delete</button>
                {showImg && (
                  <div className={style.imgOverlay} onClick={() => setShowImg(false)}>
                    <img src={card.img} className={style.secondary} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Card;
