import "./Practicetable.css";

const Practicetable = () => {
  let array = [
    {
      title: "phone",
      price: 200,
      quantity: 2,
      description: "This is phone",
    },
    {
      title: "phone",
      price: 200,
      quantity: 2,
      description: "This is phone",
    },
    {
      title: "phone",
      price: 200,
      quantity: 2,
      description: "This is phone",
    },
    {
      title: "phone",
      price: 200,
      quantity: 2,
      description: "This is phone",
    },
  ];
  return (
    <div className="mainbox">
      {array.map((val) => {
        return (
          <div className="main1">
            <h1>{val.title}</h1>

            <div className="main2">
              <span>price {val.price} </span>
              <span>quantity {val.quantity}</span>
            </div>
            <p>{val.description}</p>
            <div className="main3">
              <button className="btn">add to card</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Practicetable;
