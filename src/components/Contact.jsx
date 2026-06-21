import React, {useState} from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { FaDribbble, FaEnvelope, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from "react-icons/fa";
import { toast } from "react-toastify";

const  Contact = () => {


  const [formData, setFormData] = useState({
  name: "",
  email: "",
  number: "",
  message: ""
});

const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState(false);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    const response = await fetch(
      "http://localhost:5000/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (data.success) {
      setSuccess(true);

      toast.success(
        "🚀 Message delivered successfully. I'll contact you soon!"
      );

      setFormData({
        name: "",
        email: "",
        number: "",
        message: "",
      });

      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }

  } catch (error) {
    console.log(error);

    toast.error(
      "❌ Failed to send message. Please try again."
    );

  } finally {
    setLoading(false);
  }
};

  return (

 
   <motion.div 
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition= {{duration:0.9, ease:'easeOut'}}
    viewport = {{once:false, amount:0.2}}
    id='contact'
    className='py-20 bg-dark-100'
    >

   <div className='container mx-auto px-6 ' >
    <h2 className='text-3xl font-bold text-center mb-4' >
      Get IN
      <span className='text-purple' >Touch</span>
      </h2>
      <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16 ' >Have a project in mind or want to collaborate ? Let's talk!</p>

     <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto' >

      {/* Contact Form */}
      <div>

        <form className='space-y-6' onSubmit={handleSubmit} >
          <div>
           <label htmlFor='name' className='block text-gray-300  mb-2' >Your Name</label>
           <input className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none transition-all
duration-300
focus:border-purple
focus:ring-2
focus:ring-purple/30 ' 
           type='text'
           name="name"
           value={formData.name}
           onChange={handleChange}

           />
          </div>
          
           <div>
           <label htmlFor='email' className='block text-gray-300  mb-2' >Email Address</label>
           <input className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none  transition-all
duration-300
focus:border-purple
focus:ring-2
focus:ring-purple/30 ' 
           type='email'
           name="email"
              value={formData.email}
onChange={handleChange}
           />
          </div>

            <div>
           <label htmlFor='number' className='block text-gray-300  mb-2' >Your Mobile Number</label>
           <input className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none transition-all
duration-300
focus:border-purple
focus:ring-2
focus:ring-purple/30 ' 
           type='number'
           name="number"
           value={formData.number}
onChange={handleChange}
        
           />
          </div>

            <div>
           <label htmlFor='message' className='block text-gray-300  mb-2' >Your Message</label>
           <textarea className='w-full h-40 bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none transition-all
duration-300
focus:border-purple
focus:ring-2
focus:ring-purple/30 ' 
           type='text'
           name='message'
           value={formData.message}
onChange={handleChange}/>
          </div>

        <motion.button
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  disabled={loading}
  type="submit"
  className="
  bg-purple
  w-full
  px-6
  py-3
  rounded-lg
  font-medium
  transition-all
  duration-300
  disabled:opacity-70
  disabled:cursor-not-allowed
  "
>
  {loading ? (
    <div className="flex items-center justify-center gap-3">
      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      <span>Sending Message...</span>
    </div>
  ) : (
    "Send Message 🚀"
  )}
</motion.button>

        </form>

      </div>

      {/* Contact Information  */}

  <div className='space-y-8' >

    <div className='flex items-start' >
   <div className='text-purple text-2xl mr-4' >
    <FaMapMarkerAlt />
   </div>
    
   <div>
    <h3 className='text-lg font-semibold mb-2 ' >Location</h3>
    <p className='text-gray-400' >Madhya Pradesh , Gwalior</p>

  </div>
  </div>

 <div className='flex items-start' >
   <div className='text-purple text-2xl mr-4' >
    <FaEnvelope />
   </div>
    
   <div>
    <h3 className='text-lg font-semibold mb-2 ' >Email</h3>
    <p className='text-gray-400' >mv8515592@gmail.com</p>

  </div>
  </div>

   <div className='flex items-start' >
   <div className='text-purple text-2xl mr-4' >
    <FaPhone />
   </div>
    
   <div>
    <h3 className='text-lg font-semibold mb-2 ' >Phone</h3>
    <p className='text-gray-400' >+91 7999568881</p>
</div>
  </div>


<div  className='pt-4' >
  <h3 className='text-lg font-semibold mb-4' >Follow Me</h3>
  <div  className='flex space-x-4' >
    
  <a  href='#'  className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300' >
    <FaLinkedin />
  </a>

  <a  href='#'  className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition duration-300' >
    <FaTwitter />
  </a>

  <a  href='#'  className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300' >
    <FaInstagram />
  </a>

  <a  href='#'  className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:bg-blue hover:text-white transition duration-300' >
    <FaFacebook />
  </a>

  <a  href='#'  className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-pink hover:bg-pink hover:text-white transition duration-300' >
    <FaDribbble />
  </a>
  </div>


</div>


</div>
      </div>    

   </div>

    </motion.div>
    
  )
}

export default Contact;