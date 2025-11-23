import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Items(){
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editing, setEditing] = useState(null);

  async function load(){
    try {
      const res = await API.get("/items");
      setItems(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        alert("Please login again");
        localStorage.removeItem("token");
      }
    }
  }

  useEffect(()=>{ load(); }, []);

  async function createOrUpdate(e){
    e.preventDefault();
    try {
      if (editing) {
        const res = await API.put(`/items/${editing._id}`, form);
        setItems(items.map(it => it._id === editing._id ? res.data : it));
        setEditing(null);
      } else {
        const res = await API.post("/items", form);
        setItems([res.data, ...items]);
      }
      setForm({ title: "", description: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error");
    }
  }

  async function remove(id){
    if(!window.confirm("Delete?")) return;
    try {
      await API.delete(`/items/${id}`);
      setItems(items.filter(i=>i._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting");
    }
  }

  function editItem(item){
    setEditing(item);
    setForm({ title: item.title, description: item.description });
  }

  return (
    <div style={{ maxWidth: 800, margin: "20px auto" }}>
      <h2>Your Items</h2>

      <form onSubmit={createOrUpdate}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
        <input placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <button type="submit">{editing ? "Update" : "Create"}</button>
        {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ title:"", description:"" }) }}>Cancel</button>}
      </form>

      <ul>
        {items.map(it => (
          <li key={it._id} style={{ border: "1px solid #ddd", padding: 10, marginTop:10 }}>
            <strong>{it.title}</strong>
            <p>{it.description}</p>
            <button onClick={()=>editItem(it)}>Edit</button>
            <button onClick={()=>remove(it._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
