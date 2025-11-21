import React, { useEffect, useState, useRef } from "react";
import "./Create.css";
import Track from "./Track";

const Create = () => {
  const [expenditure, setExpenditure] = useState(0);
  const [money, setMoney] = useState(0);
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [Tncs, setTncs] = useState([]);
  const [id, setId] = useState("");
  const transactionsRef = useRef(null);

  useEffect(() => {
    setTncs([
      {
        money: 500,
        description: "Groceries",
        date: "2024-06-01",
      },{
        money: 1500,
        description: "Rent",
        date: "2024-06-03",

      }

    ])
  }, []);

  useEffect(() => {
    if (transactionsRef.current) {
      transactionsRef.current.scrollTop = transactionsRef.current.scrollHeight;
    }
  }, [Tncs]);

  function addTransaction(description, money, date) {
    setTncs([
      ...Tncs,
      {
        money,
        description,
        date,
      },
    ]);
  }

  useEffect(() => {
    let a = 0;
    for (let i = 0; i < Tncs.length; i++) {
      a += parseInt(Tncs[i].money);
    }
    setExpenditure(a);
  }, [Tncs]);

  return (
    <div className="container">
      <div className="Inputdata">
        <h1>₹{expenditure}</h1>
        <button
          className="btn-success"
          onClick={() => {
            setTncs([]);
          }}
        >
          CLEAR
        </button>

        <input
          type="text"
          name="data"
          id="data"
          placeholder="Description"
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />
        <input
          type="date"
          onChange={(e) => {
            setDate(e.target.value);
          }}
        />
        <input
          type="number"
          placeholder="Amount"
          onChange={(e) => {
            setMoney(e.target.value);
          }}
        />
        <button
          onClick={() => {
            addTransaction(description, money, date);
            
          }}
        >
          Update
        </button>
      </div>

      <div className="box" ref={transactionsRef}>
        <h3 style={{ textAlign: "center", color: "#02b3a4" }}>Transactions</h3>
        <div style={{ display: "flex", gap: "5px" }}>
          
          
        </div>
        <div className="transactions-list">
          {Tncs.map((transaction) => {
            return (
              <Track
                key={transaction.date + transaction.description}
                money={transaction.money}
                date={transaction.date}
                description={transaction.description}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Create;
