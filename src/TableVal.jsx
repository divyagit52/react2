import "./tableval.css";

const TableVal = () => {
   
  let array = [
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "harshank",
      age: 22,
      address: "khandwa",
      occupation: "job holder",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
    {
      name: "divya",
      age: 21,
      address: "khandwa",
      occupation: "bussiness",
    },
  ];
  return (
    <div>
      <div class=" container">
        <table class="table">
          <tr>
            <th>name</th>
            <th>age</th>
            <th>city</th>
            <th>occupation</th>
          </tr>
          {array.map((val) => {
            return (
              <tr>
                <td>{val.name}</td>
                <td>{val.age}</td>
                <td>{val.address}</td>
                <td>{val.occupation}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </div>
  );
};

export default TableVal;
