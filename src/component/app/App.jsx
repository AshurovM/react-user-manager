import { useState } from "react";
import Modal from "../modal/Modal";
import style from "./App.module.css";
import Card from "../cards/Card";
function App() {
  const [cards, setCards] = useState([
    {
      img: 'https://sun9-70.userapi.com/impg/pgGatLoWs089UsppPi392V7kVzfGJNRTuac5xQ/-y73X7q-lCA.jpg?size=1400x1400&quality=96&sign=a76def047c151dfc2962695cfe043ebf&c_uniq_tag=09TXIY7-GrEUxxoCDyRp2kt1UkWzj1ktYU-gy0ZyYvA&type=album',
      name: "Cristiano",
      surname: "Ronaldo",
      age: 36,
      from: "Portugaliya",
      job: "Footbal",
      gender: "Male",
      id: 1,
    }
  ]);
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <div className={style.header}>
        <div className={style.container}>
          <div className={style.between}>
            <h1 className={style.logo}>CUser</h1>
            <h2>{cards.length === 0 ? 'No user:(' : 'You have : ' + cards.length}</h2>
          </div>
        </div>
      </div>
      <div className={style.mainBtn} onClick={() => setShowModal(true)}>
        Create User
      </div>
      {showModal && <Modal setShowModal={setShowModal} setCards={setCards} />}
      <Card cards={cards} setCards={setCards} />
    </>
  );
}

export default App;
