import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const FormWeb = () => {
  const [inputValue, setInputValue] = useState("");
  const [show, setShow] = useState(false);
  const [storeValue, setStoreValue] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(storeValue);
  }, [storeValue]);

  const handleChange = () => {
    setStoreValue(inputValue);
    setShow(true);
  };

  return (
    <div>
      {!show && (
        <div>
          <input
            type="text"
            name="form1"
            id="form1"
            placeholder="enter your"
            required
            onChange={(e) => {
              setInputValue(e.target.value);
            }}
          />
          <button onClick={handleChange}>submit</button>
        </div>
      )}

      {show && storeValue.length > 0 && (
        <div>
          <h1 className="title">this is count websites</h1>
          <div className="box">
            <div className="box1">
              <h2>count {count} </h2>
              <div className="btn">
                <button
                  className="btndes"
                  onClick={() => {
                    setCount(Number(count) + 1);
                  }}
                >
                  +
                </button>

                <button
                  className="btndes"
                  onClick={() => {
                    if (count <= 0) {
                      return;
                    } else {
                      setCount(Number(count) - 1);
                    }
                  }}
                >
                  -
                </button>
                <button
                  onClick={() => {
                    setShow(false);
                  }}
                >
                  {" "}
                  reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormWeb;
