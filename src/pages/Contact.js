import { useState, useEffect } from "react"
import axios from "axios"

function Contact() {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState([])
    const [selectData, setSelectData] = useState([])
    const [selectValue, setSelectValue] = useState('')



    useEffect(() => {
        let processing = true
        axiosFetchData(processing)
        return () => {
            processing = false
        }
    }, [])

    const axiosFetchData = async (processing) => {
        await axios.get('http://localhost:4000/users')
            .then(res => {
                if (processing) {
                    setSelectData(res.data)
                }
            })
            .catch(err => console.log(err))
    }

    const axiosPostData = async () => {
        const postData = {
            email: email,
            website: selectValue,
            message: message
        }

        await axios.post('http://localhost:4000/contact', postData)
            .then(res => setError(<p className="success">{res.data}</p>))
    }

    const SelectDropdown = () => {
        return (
            <select value={selectValue} onChange={(e) => setSelectValue(e.target.value)}>
                {
                    selectData?.map((item) => (
                        <option value={item.website} key={item.website}>{item.website}</option>
                    )
                }
            </select>
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(email + ' | ' + selectedValue + ' | ')

        if (!message) {
            setError(<p className="required">Message is empty</p>)
        } else {
            setError('')
        }

        setError('')
        postData()
    }

    return (
        <>
            <h1>Contact us</h1>
            <form className="contactForm">
                <label>Email</label>
                <input type="text" id="email" name="email" />
                <label>How Did You Hear About Us?</label>
                <SelectDropdown />

                <label>Message</label>
                <textarea id="message" name="message" value="" />
                {error}
                <button type="submit" onClick={handleSubmit} />
            </form>
        </>
    )
}
export default Contact;