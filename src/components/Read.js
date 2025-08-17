import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Read = () => {
  const [data, setData] = useState([]);

  const getData = () => {
    axios.get("https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube")
      .then((res) => {
        setData(res.data);  
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  };

  const handleDelete = (id) => {
    axios.delete(`https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube/${id}`)
      .then(() => {
        getData();
      })
      .catch((err) => {
        console.error("Error deleting data:", err);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <h1>Read Operation</h1>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>
                <Link to={`/update/${item.id}`}>
                  <button className="btn btn-success">Edit</button>
                </Link>
              </td>
              <td>
                <button 
                  className="btn btn-danger" 
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default Read
