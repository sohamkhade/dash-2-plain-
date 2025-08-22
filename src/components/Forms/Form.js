import React, { useEffect, useState } from "react";

const FormDiv = () => {
  const [name, setName] = useState("");
  const [fruit, setFruit] = useState("");

  let arr = [{ name: "Soham", fruit: "kiwi" }];

  const [users, setUsers] = useState([{ name: "Soham", fruit: "kiwi" }]);

  useEffect(() => {
    const fetchData = () => {
      fetch('/api/v1/users')
      .then(res => res.json())
      .then(data => setUsers(data));
      
    }
    fetchData();
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    setName(e.target.value);
    setUsers((prev) => [...prev, { name: name, fruit: fruit }]);
  };
  function handleChange(e) {
    setName(e.target.value);
  }
  function handleSelect(e) {
    setFruit(e.target.value);
  }
  return (
    <div>
      <label>
        Pick a fruit:
        <select value={fruit} onChange={handleSelect}>
          <option value="apple">Apple</option>
          <option value="banana">Banana</option>
          <option value="orange">Orange</option>
        </select>
      </label>
      <label> Name</label>
      <input
        className="text-black"
        name="name"
        value={name}
        onChange={handleChange}
      />
      <button className="" onClick={handleSubmit} type="submit" value={name}>
        {" "}
        Submit
      </button>

      <div>
        <ul>
          {users.map((item) => {
            return (
              <li key={item.name}>
                {item.name}, {item.fruit}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default FormDiv;
