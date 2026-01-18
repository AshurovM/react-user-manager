import { useState } from "react";
import style from "./Modal.module.css";
function Modal({ setShowModal, setCards }) {
  const handleDelete = (e) => {
    if (e.target.classList.contains("overlay")) {
      setShowModal(false);
    }
  };
  const [obj, setObj] = useState({
    img: "",
    name: "",
    surname: "",
    age: null,
    from: "",
    job: "",
  });
  const add = (e) => {
    e.preventDefault();
    console.log(obj);
    setCards((prev) => [...prev, obj]);
    setShowModal(false);
  };
  return (
    <div
      className={`${style.overlay} overlay`}
      onClick={(e) => handleDelete(e)}
    >
      <div className={style.main}>
        <h2>Create New User</h2>
        <form action="">
          <label>
            <span>Image URL:</span>
            <input
              type="text"
              onChange={(e) =>
                setObj((prev) => {
                  return { ...prev, img: e.target.value };
                })
              }
            />
          </label>
          <label>
            <span>First Name:</span>
            <input
              type="text"
              onChange={(e) =>
                setObj((prev) => {
                  return { ...prev, name: e.target.value };
                })
              }
            />
          </label>
          <label>
            <span>Last Name:</span>
            <input
              type="text"
              onChange={(e) =>
                setObj((prev) => {
                  return { ...prev, surname: e.target.value };
                })
              }
            />
          </label>
          <label>
            <span>Age:</span>
            <input
              type="number"
              onChange={(e) =>
                setObj((prev) => {
                  return { ...prev, age: e.target.value };
                })
              }
            />
          </label>
          <label>
            <span>From:</span>
            <input
              type="text"
              onChange={(e) =>
                setObj((prev) => {
                  return { ...prev, from: e.target.value };
                })
              }
            />
          </label>
          <label>
            <span>Job:</span>
            <input
              type="text"
              onChange={(e) =>
                setObj((prev) => {
                  return { ...prev, job: e.target.value };
                })
              }
            />
          </label>
          {/* <label>
            <span>Gender:</span>
            <input type="radio" onChange={(e) => setGender(e.target.value)} />
          </label> */}
          <div className={style.center}>
            <button onClick={add}>Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
