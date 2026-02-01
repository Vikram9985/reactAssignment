import { useState } from "react";
import "./FormWithPassword.css";

export default function FormWithPassword() {
  const [form, setForm] = useState({ name: "", email: "", id: "", password: "" });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const validate = () => {
    let e = {};
    if (!form.name) e.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid Email";
    if (!form.id) e.id = "Required";
    if (!form.password) e.password = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = e => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(form);
    setForm({ name: "", email: "", id: "", password: "" });
  };

  return (
    <div className="form-with-password">
      <h2>Form</h2>
      <form onSubmit={submit}>
        {["name", "email", "id"].map(f => (
          <div key={f} className="field">
            <input placeholder={f} value={form[f]}
              onChange={e => setForm({ ...form, [f]: e.target.value })} />
            {errors[f] && <span className="error">{errors[f]}</span>}
          </div>
        ))}

        <div className="field row">
          <input
            type={show ? "text" : "password"}
            placeholder="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          <button type="button" className="secondary" onClick={() => setShow(!show)}>Show</button>
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </div>
  );
}
