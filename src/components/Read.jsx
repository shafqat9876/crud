import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AssignButton from "./AssignButton";

// Product images imports
import biscuitsImg from './assets/biscuits.jpg';
import bottlesImg from './assets/bottles.jpg';
import burgerImg from './assets/burger.jpg';
import cakesImg from './assets/cakes.jpg';
import cheetoseImg from './assets/cheetose.jpg';
import cholatesImg from './assets/cholates.jpg';
import jalleyImg from './assets/jalley.jpg';
import kurkeImg from './assets/Kurke.jpg';
import laysImg from './assets/Lays.jpg';
import papasImg from './assets/papas.jpg';
import saldesImg from './assets/saldes.jpg';
import toffesImg from './assets/toffes.jpg';

const Read = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const res = await axios.get("https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube");
      if (res?.data) setData(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube/${id}`);
      getData();
    } catch (err) {
      console.error("Error deleting data:", err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const imgMap = {
    "Biscuits": biscuitsImg,
    "Bottles": bottlesImg,
    "Burger": burgerImg,
    "Cakes": cakesImg,
    "Cheetose": cheetoseImg,
    "Cholates": cholatesImg,
    "Jalley": jalleyImg,
    "Kurke": kurkeImg,
    "Lays": laysImg,
    "Papas": papasImg,
    "Saldes": saldesImg,
    "Toffes": toffesImg
  };

  return (
    <div className="container mt-4">
      <h1>Read Operation</h1>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
            <th>Assign</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={imgMap[item.name] || biscuitsImg}
                    alt={item.name || "Product"}
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                </td>
                <td>{item.name || "N/A"}</td>
                <td>{item.email || "N/A"}</td>
                <td>
                  <Link to={`/update/${item.id}`}>
                    <button className="btn btn-success">Edit</button>
                  </Link>
                </td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>
                    Delete
                  </button>
                </td>
                <td>
                  <AssignButton id={item.id} />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">No data found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Read;
