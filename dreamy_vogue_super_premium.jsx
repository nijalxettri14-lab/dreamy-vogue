/* Dreamy Vogue World Class Luxury Brand Version */

import { useState } from "react";
import { motion } from "framer-motion";

export default function DreamyVogue() {
  const [products,setProducts] = useState(productsDB);
  const [upload,setUpload] = useState({name:"",price:"",image:""});

  function orderProduct(product){
    const phone = "9779800000000";
    const message = encodeURIComponent(`I want to order ${product.name} - रु ${product.price}`);
    window.open(`https://wa.me/${phone}?text=${message}`);
  }

  function addProduct(){
    if(!upload.name || !upload.price || !upload.image) return;
    setProducts([...products,upload]);
    setUpload({name:"",price:"",image:""});
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f5f0] to-white font-sans scroll-smooth">

      {/* Navbar */}
      <header className="fixed w-full z-50 backdrop-blur-xl bg-black/80 text-yellow-400 p-5 flex justify-between items-center shadow-2xl">
        <h1 className="text-3xl font-bold tracking-[8px]">Dreamy Vogue ✨</h1>
        <nav className="hidden md:flex gap-10 text-white text-lg">
          <a href="#shop" className="hover:text-yellow-400 transition">Shop</a>
          <a href="#about" className="hover:text-yellow-400 transition">About</a>
          <a href="#dashboard" className="hover:text-yellow-400 transition">Dashboard</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center bg-cover bg-center" style={{backgroundImage:"url('https://images.unsplash.com/photo-1600721391689-2564bb8055a5')"}}>
        <motion.div
          initial={{opacity:0, y:100}}
          animate={{opacity:1, y:0}}
          transition={{duration:1.2}}
          className="backdrop-blur-2xl bg-black/60 p-16 rounded-[40px] text-center shadow-2xl"
        >
          <h2 className="text-8xl text-yellow-400 font-bold mb-8">Dreamy Vogue</h2>
          <p className="text-white text-3xl mb-10">Luxury Jewellery Brand in Nepal</p>
          <a href="#shop" className="bg-yellow-400 text-black px-12 py-5 rounded-full font-bold hover:bg-yellow-500 transition text-xl">
            Discover Collection
          </a>
        </motion.div>
      </section>

      {/* Products */}
      <section id="shop" className="p-20 text-center">
        <h2 className="text-6xl font-bold mb-20 tracking-wide">Premium Collection</h2>

        <div className="grid md:grid-cols-3 gap-16 max-w-7xl mx-auto">
          {products.map((p,i)=>(
            <motion.div
              key={i}
              whileHover={{scale:1.06}}
              className="bg-white rounded-[35px] shadow-2xl overflow-hidden border border-gray-100"
            >
              <img src={p.image} className="h-80 w-full object-cover" />
              <div className="p-8">
                <h3 className="text-3xl font-semibold mb-3">{p.name}</h3>
                <p className="text-gray-500 text-xl mb-6">रु {p.price}</p>
                <button onClick={()=>orderProduct(p)} className="bg-yellow-400 w-full py-5 rounded-full font-semibold hover:bg-yellow-500 transition text-xl shadow-lg">
                  Order via WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Nepal Payment Section */}
      <section className="bg-black text-white p-24 text-center">
        <h2 className="text-5xl text-yellow-400 mb-10">Secure Payment (Nepal)</h2>
        <div className="flex flex-col md:flex-row justify-center gap-10 text-xl">
          <button className="bg-purple-600 px-10 py-5 rounded-full hover:scale-105 transition">Esewa Payment</button>
          <button className="bg-blue-600 px-10 py-5 rounded-full hover:scale-105 transition">Khalti Payment</button>
        </div>
      </section>

      {/* Product Upload Dashboard */}
      <section id="dashboard" className="p-24 bg-gray-50 text-center">
        <h2 className="text-5xl font-bold mb-14">Luxury Admin Dashboard</h2>

        <div className="max-w-2xl mx-auto space-y-6">
          <input
            placeholder="Product Name"
            value={upload.name}
            onChange={e=>setUpload({...upload,name:e.target.value})}
            className="w-full p-4 border rounded-xl text-lg"
          />
          <input
            placeholder="Price"
            value={upload.price}
            onChange={e=>setUpload({...upload,price:e.target.value})}
            className="w-full p-4 border rounded-xl text-lg"
          />
          <input
            placeholder="Image URL"
            value={upload.image}
            onChange={e=>setUpload({...upload,image:e.target.value})}
            className="w-full p-4 border rounded-xl text-lg"
          />

          <button onClick={addProduct} className="bg-black text-yellow-400 px-10 py-5 rounded-full mt-8 w-full text-xl hover:scale-105 transition">
            Upload Premium Product
          </button>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-black text-white p-20 text-center">
        <h2 className="text-5xl text-yellow-400 mb-8">About Dreamy Vogue</h2>
        <p className="max-w-4xl mx-auto leading-9 text-xl">
          Dreamy Vogue is a world-class luxury jewellery brand based in Nepal.
          We focus on premium modern accessories with safe delivery inside Nepal.
          Our mission is to bring international luxury fashion experience to Nepal.
        </p>
        <p className="mt-8 text-2xl">🚚 Delivery inside Nepal only</p>
      </section>

      <footer className="bg-black text-white text-center p-12 text-lg">
        <h3 className="text-3xl text-yellow-400 mb-5">Dreamy Vogue ✨</h3>
        <p>Instagram: @dreamy_vogue</p>
        <p>Email: dreamyvogue@gmail.com</p>
        <p className="mt-8">© 2026 Dreamy Vogue | Nepal Luxury Brand</p>
      </footer>
    </div>
  );
}

// Product Database
const productsDB = [
  {
    name:"Luxury Ring",
    price:3500,
    image:"https://images.unsplash.com/photo-1588444650700-6c5b79d4f7b0"
  },
  {
    name:"Gold Necklace Style",
    price:5500,
    image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f"
  },
  {
    name:"Elegant Bracelet",
    price:2500,
    image:"https://images.unsplash.com/photo-1608042314453-ae338d80c427"
  }
];
