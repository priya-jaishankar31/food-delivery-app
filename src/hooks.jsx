import { useState } from 'react'

export default function Hooks() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [age, setAge] = useState('')
    const [formData, setFormData] = useState({ name: '', email: '', age: '' })

    const submitForm = (e) => {
        e.preventDefault()
        console.log("Form submitted with name: ", name, " and email: ", email, " and age: ", age);
    }

  return (
    <>
    <div>
        <form onSubmit={submitForm}>
            <input type="text" placeholder='Enter your name' 
            value={name} onChange={(e) => setName(e.target.value)} />

            <input type="email" placeholder='Enter your email' 
            value={email} onChange={(e) => setEmail(e.target.value)} />

            <input type="number" placeholder='Enter your age' value={age} onChange={(e) => setAge(e.target.value)} />
            <input type="submit" value="Submit"/>
        </form>
        <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Age</th></tr>
        </thead>
        <tbody>
            <tr>
              <td>{name}</td>
              <td>{email}</td>
              <td>{age}</td>
            </tr>
        </tbody>
      </table>
    </div>
    </>
  )
}
