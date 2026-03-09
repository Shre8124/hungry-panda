import { useState, useRef } from "react";

const restaurants = [
  { id: 1, name: "Sakura Kitchen", cuisine: "Japanese", rating: 4.8, reviews: 342, time: "20-30", delivery: 1.99, image: "🍣", tag: "Popular", tagColor: ["#FF5A2C", "#FFE8E0"], items: [
    { id: 1, name: "Salmon Nigiri", desc: "Fresh Atlantic salmon over seasoned rice", price: 12.99, cal: 210, image: "🍣", reviews: [{user:"Alex M.", rating:5, text:"Perfectly fresh, melt-in-your-mouth salmon!"}, {user:"Priya S.", rating:4, text:"Great quality, fast delivery too."}] },
    { id: 2, name: "Dragon Roll", desc: "Shrimp tempura, avocado, cucumber", price: 16.99, cal: 380, image: "🌯", reviews: [{user:"James K.", rating:5, text:"Best dragon roll I've had outside Japan!"}, {user:"Nina R.", rating:4, text:"Huge portions, very filling."}] },
    { id: 3, name: "Miso Ramen", desc: "Rich miso broth, chashu pork, soft egg", price: 14.99, cal: 520, image: "🍜", reviews: [{user:"Tom W.", rating:5, text:"Incredible depth of flavor, arrived hot!"}, {user:"Sara L.", rating:3, text:"Good but broth was a bit salty for me."}] },
    { id: 4, name: "Edamame", desc: "Steamed salted soybeans", price: 4.99, cal: 120, image: "🫘", reviews: [{user:"Leo B.", rating:5, text:"Simple and perfect, great snack."}] },
    { id: 5, name: "Gyoza (6pc)", desc: "Pan-fried pork & cabbage dumplings", price: 8.99, cal: 290, image: "🥟", reviews: [{user:"Mei C.", rating:5, text:"Crispy outside, juicy inside. Addictive!"}] },
  ]},
  { id: 2, name: "Bella Napoli", cuisine: "Italian", rating: 4.6, reviews: 218, time: "25-35", delivery: 2.49, image: "🍕", tag: "Trending", tagColor: ["#E67E22", "#FFF3E0"], items: [
    { id: 1, name: "Margherita Pizza", desc: "San Marzano tomato, mozzarella, basil", price: 15.99, cal: 720, image: "🍕", reviews: [{user:"Carlo V.", rating:5, text:"Authentic Neapolitan style, wood-fired perfection."}, {user:"Emma T.", rating:4, text:"Great pizza, crust was nice and charred."}] },
    { id: 2, name: "Cacio e Pepe", desc: "Tonnarelli, Pecorino Romano, black pepper", price: 13.99, cal: 480, image: "🍝", reviews: [{user:"Marco R.", rating:5, text:"Romans would approve. Absolutely flawless."}] },
    { id: 3, name: "Osso Buco", desc: "Braised veal shank, gremolata, saffron risotto", price: 24.99, cal: 680, image: "🥩", reviews: [{user:"Diana F.", rating:5, text:"Fell off the bone, sauce was extraordinary."}] },
    { id: 4, name: "Burrata Salad", desc: "Fresh burrata, heirloom tomatoes, basil oil", price: 11.99, cal: 310, image: "🥗", reviews: [{user:"Sophie G.", rating:4, text:"Creamy and fresh, but a touch pricey."}] },
    { id: 5, name: "Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone", price: 7.99, cal: 420, image: "🍰", reviews: [{user:"Luca M.", rating:5, text:"Heavenly. The best tiramisu outside of Italy."}] },
  ]},
  { id: 3, name: "Spice Route", cuisine: "Indian", rating: 4.7, reviews: 410, time: "30-40", delivery: 0, image: "🍛", tag: "Free Delivery", tagColor: ["#1A9E5A", "#E8F8EF"], items: [
    { id: 1, name: "Butter Chicken", desc: "Tender chicken in rich tomato-cream sauce", price: 15.99, cal: 540, image: "🍛", reviews: [{user:"Rahul P.", rating:5, text:"Tastes like my mom's kitchen. Incredible."}, {user:"Chloe B.", rating:5, text:"Rich, creamy, perfect spice level!"}] },
    { id: 2, name: "Lamb Biryani", desc: "Aged basmati, slow-cooked lamb, saffron", price: 17.99, cal: 650, image: "🍚", reviews: [{user:"Ahmed K.", rating:5, text:"Aromatic and layered, lamb was so tender."}] },
    { id: 3, name: "Paneer Tikka", desc: "Marinated cottage cheese, bell peppers", price: 13.99, cal: 380, image: "🧀", reviews: [{user:"Pooja S.", rating:4, text:"Smoky and delicious, great vegetarian option."}] },
    { id: 4, name: "Garlic Naan (3pc)", desc: "Hand-stretched leavened bread, garlic butter", price: 4.99, cal: 290, image: "🫓", reviews: [{user:"Ben H.", rating:5, text:"Pillowy and buttery. Ordered extra!"}] },
    { id: 5, name: "Mango Lassi", desc: "Alphonso mango, yogurt, cardamom", price: 4.49, cal: 220, image: "🥭", reviews: [{user:"Rina T.", rating:5, text:"Thick, sweet, refreshing. Perfect with spicy food."}] },
  ]},
  { id: 4, name: "The Burger Lab", cuisine: "American", rating: 4.5, reviews: 290, time: "15-25", delivery: 1.49, image: "🍔", tag: "Fast", tagColor: ["#2563EB", "#EFF6FF"], items: [
    { id: 1, name: "Classic Smash", desc: "Double smash patty, American cheese, pickles", price: 11.99, cal: 720, image: "🍔", reviews: [{user:"Jake D.", rating:5, text:"Crispy edges, juicy center. Smash burger done right!"}, {user:"Mia K.", rating:4, text:"Messy but so worth it."}] },
    { id: 2, name: "Truffle Fries", desc: "Crispy fries, truffle oil, parmesan", price: 5.99, cal: 380, image: "🍟", reviews: [{user:"Oscar W.", rating:5, text:"Addictive. The parmesan makes all the difference."}] },
    { id: 3, name: "Nashville Hot", desc: "Crispy chicken thigh, slaw, hot sauce", price: 13.99, cal: 680, image: "🍗", reviews: [{user:"Tyler C.", rating:4, text:"Spicy kick, great texture, loved the coleslaw."}] },
    { id: 4, name: "Onion Rings", desc: "Beer-battered, smoky dipping sauce", price: 4.99, cal: 340, image: "🧅", reviews: [{user:"Zoe H.", rating:4, text:"Thick-cut, crispy, the sauce is secret weapon."}] },
    { id: 5, name: "Shake (any flavor)", desc: "Thick-blended milkshake, whipped cream", price: 6.99, cal: 520, image: "🥤", reviews: [{user:"Finn O.", rating:5, text:"So thick I needed two straws. Fantastic."}] },
  ]},
  { id: 5, name: "Green Bowl", cuisine: "Healthy", rating: 4.9, reviews: 187, time: "20-30", delivery: 1.99, image: "🥗", tag: "Top Rated", tagColor: ["#7C3AED", "#F5F3FF"], items: [
    { id: 1, name: "Acai Power Bowl", desc: "Acai, banana, granola, honey, berries", price: 12.99, cal: 420, image: "🫐", reviews: [{user:"Luna A.", rating:5, text:"Gorgeous and delicious. Full of energy after!"}, {user:"Kai S.", rating:5, text:"Fresh, vibrant, not too sweet."}] },
    { id: 2, name: "Buddha Bowl", desc: "Quinoa, roasted veggies, tahini dressing", price: 13.99, cal: 480, image: "🥗", reviews: [{user:"River J.", rating:4, text:"Filling, nutritious, tahini dressing is a dream."}] },
    { id: 3, name: "Avocado Toast", desc: "Sourdough, smashed avo, poached egg, chili", price: 10.99, cal: 380, image: "🥑", reviews: [{user:"Indie P.", rating:4, text:"Classic done beautifully. Egg was perfect."}] },
    { id: 4, name: "Green Goddess Wrap", desc: "Grilled chicken, kale, avocado, green sauce", price: 11.99, cal: 510, image: "🌯", reviews: [{user:"Sage M.", rating:5, text:"The green sauce is life-changing, please bottle it."}] },
    { id: 5, name: "Cold Brew", desc: "24-hr steep, oat milk, light sweetened", price: 4.49, cal: 80, image: "☕", reviews: [{user:"Blake T.", rating:5, text:"Smooth and rich. My morning ritual now."}] },
  ]},
  { id: 6, name: "Taco Libre", cuisine: "Mexican", rating: 4.4, reviews: 156, time: "20-30", delivery: 0, image: "🌮", tag: "Free Delivery", tagColor: ["#1A9E5A", "#E8F8EF"], items: [
    { id: 1, name: "Birria Tacos (3pc)", desc: "Slow-braised beef, consommé, onion, cilantro", price: 14.99, cal: 560, image: "🌮", reviews: [{user:"Rosa L.", rating:5, text:"The consommé for dipping is everything. Obsessed."}, {user:"Pedro G.", rating:5, text:"Authentic flavors, generous portions!"}] },
    { id: 2, name: "Loaded Nachos", desc: "Tortilla chips, jalapeños, cheese, guacamole", price: 10.99, cal: 720, image: "🧀", reviews: [{user:"Camila V.", rating:4, text:"Cheesy goodness. Extra guac is worth it."}] },
    { id: 3, name: "Carnitas Bowl", desc: "Slow-cooked pork, rice, beans, pico de gallo", price: 12.99, cal: 640, image: "🍚", reviews: [{user:"Diego R.", rating:4, text:"Hearty and flavorful. Great value."}] },
    { id: 4, name: "Churros (4pc)", desc: "Fried dough, cinnamon sugar, chocolate dip", price: 5.99, cal: 380, image: "🍩", reviews: [{user:"Isabella M.", rating:5, text:"Crispy outside, soft inside, addictive."}] },
    { id: 5, name: "Horchata", desc: "Rice milk, cinnamon, vanilla", price: 3.99, cal: 180, image: "🥛", reviews: [{user:"Miguel F.", rating:5, text:"Creamy, not too sweet. Reminds me of home."}] },
  ]},
];

const categories = ["All", "Japanese", "Italian", "Indian", "American", "Healthy", "Mexican"];
const STEP_LABELS = ["Order Placed", "Confirmed", "Preparing", "On the Way", "Delivered"];
const STEP_ICONS  = ["✅", "☑️", "🍳", "🛵", "🏠"];

// FIX: Stars defined outside App — prevents remount on every parent render
function Stars({ rating, size, interactive, value, onChange, dimColor }) {
  const sz = size || 14;
  const val = value || 0;
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s}
          onClick={() => { if (interactive && onChange) onChange(s); }}
          style={{ fontSize: sz, cursor: interactive ? "pointer" : "default", color: s <= (interactive ? val : Math.round(rating)) ? "#FFB800" : (dimColor || "#BBBBBB"), transition: "color 0.1s" }}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function App() {
  const [dark, setDark]               = useState(false);
  const [screen, setScreen]           = useState("login");
  const [authMode, setAuthMode]       = useState("login");
  const [email, setEmail]             = useState("");
  const [password, setPassword]       = useState("");
  const [userName, setUserName]       = useState("");
  const [selRest, setSelRest]         = useState(null);
  const [openItem, setOpenItem]       = useState(null);   // itemKey string
  const [cart, setCart]               = useState([]);
  const [filterCat, setFilterCat]     = useState("All");
  const [search, setSearch]           = useState("");
  const [cartOpen, setCartOpen]       = useState(false);
  const [orderProgress, setOrderProgress] = useState(0);
  const [orderStep, setOrderStep]     = useState(0);
  const [newReview, setNewReview]     = useState({ rating: 0, text: "" });
  const [userReviews, setUserReviews] = useState({});
  const [loginError, setLoginError]   = useState("");
  const [showPass, setShowPass]       = useState(false);
  // FIX: stable order number — not regenerated on each render
  const orderNumRef = useRef(String(Math.floor(Math.random() * 9000 + 1000)));

  const d = dark;
  const th = {
    bg:         d ? "#0F0F10" : "#F7F7F5",
    card:       d ? "#1A1A1D" : "#FFFFFF",
    card2:      d ? "#222226" : "#F2F2EF",
    border:     d ? "#2A2A2E" : "#EBEBEA",
    text:       d ? "#F0F0EE" : "#111111",
    text2:      d ? "#8A8A90" : "#888888",
    text3:      d ? "#5A5A60" : "#BBBBBB",
    accent:     "#FF5A2C",
    accentSoft: d ? "#3A1A10" : "#FFF0EB",
    green:      "#1A9E5A",
    input:      d ? "#1E1E22" : "#F2F2EF",
    inputBorder:d ? "#2E2E34" : "#E0E0DC",
    overlay:    d ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.4)",
  };

  const filtered = restaurants.filter(r => {
    const mc = filterCat === "All" || r.cuisine === filterCat;
    const ms = r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  });

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal   = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = selRest
    ? selRest.delivery
    : cart.length > 0
      ? (restaurants.find(r => r.id === cart[0].restaurantId) || { delivery: 0 }).delivery
      : 0;
  const tax   = subtotal * 0.09;
  const total = subtotal + deliveryFee + tax;

  const addToCart = (item, restaurant) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id && c.restaurantId === restaurant.id);
      if (exists) return prev.map(c => c.id === item.id && c.restaurantId === restaurant.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1, restaurantId: restaurant.id, restaurantName: restaurant.name }];
    });
  };

  const removeFromCart = (itemId, restaurantId) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === itemId && c.restaurantId === restaurantId);
      if (exists && exists.qty > 1) return prev.map(c => c.id === itemId && c.restaurantId === restaurantId ? { ...c, qty: c.qty - 1 } : c);
      return prev.filter(c => !(c.id === itemId && c.restaurantId === restaurantId));
    });
  };

  const getQty = (itemId, restaurantId) => {
    const found = cart.find(c => c.id === itemId && c.restaurantId === restaurantId);
    return found ? found.qty : 0;
  };

  const placeOrder = () => {
    setCartOpen(false);
    setScreen("tracking");
    setOrderProgress(0);
    setOrderStep(0);
    orderNumRef.current = String(Math.floor(Math.random() * 9000 + 1000));
    const progressSteps = [20, 45, 70, 100];
    let i = 0;
    const iv = setInterval(() => {
      if (i < progressSteps.length) {
        setOrderProgress(progressSteps[i]);
        setOrderStep(i + 1);
        i++;
      } else {
        clearInterval(iv);
      }
    }, 3000);
  };

  const submitReview = (itemKey) => {
    if (!newReview.rating || !newReview.text.trim()) return;
    setUserReviews(prev => ({
      ...prev,
      [itemKey]: [...(prev[itemKey] || []), { user: userName || "You", rating: newReview.rating, text: newReview.text }],
    }));
    setNewReview({ rating: 0, text: "" });
  };

  const handleLogin = () => {
    if (!email || !password) { setLoginError("Please fill in all fields."); return; }
    if (authMode === "signup" && !userName) { setLoginError("Please enter your name."); return; }
    setLoginError("");
    setScreen("home");
  };

  return (
    <div style={{ fontFamily: "'Nunito','Segoe UI',sans-serif", background: th.bg, minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative", overflow: "hidden", transition: "background 0.3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Playfair+Display:wght@700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:0;}
        .screen{animation:fadeSlide 0.28s cubic-bezier(.4,0,.2,1);}
        @keyframes fadeSlide{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .tap:active{transform:scale(0.96);opacity:.85;}
        input,textarea{outline:none;border:none;background:transparent;font-family:inherit;}
        input::placeholder,textarea::placeholder{opacity:.45;}
        @keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .float{animation:float 3s ease-in-out infinite;}
        textarea{resize:none;}
      `}</style>

      {/* ── LOGIN ── */}
      {screen === "login" && (
        <div className="screen" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", padding: "0 28px" }}>
          <div style={{ position: "absolute", top: -80, right: -60, width: 220, height: 220, background: "radial-gradient(circle,#FF5A2C33 0%,transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: 60, left: -80, width: 180, height: 180, background: "radial-gradient(circle,#FFB80022 0%,transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

          <div style={{ paddingTop: 80, textAlign: "center", marginBottom: 36 }}>
            <div className="float" style={{ fontSize: 70, marginBottom: 12, display: "inline-block" }}>🐼</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700, color: th.text, letterSpacing: -0.5 }}>Hungry Panda</div>
            <div style={{ fontSize: 14, color: th.text2, marginTop: 4 }}>Delicious food, delivered fast</div>
          </div>

          <div style={{ display: "flex", background: th.card2, borderRadius: 16, padding: 4, marginBottom: 28 }}>
            {["login","signup"].map(m => (
              <div key={m} onClick={() => { setAuthMode(m); setLoginError(""); }} className="tap"
                style={{ flex:1, textAlign:"center", padding:"10px", borderRadius:12, cursor:"pointer", fontSize:14, fontWeight:700,
                  background: authMode===m ? th.accent : "transparent",
                  color: authMode===m ? "#fff" : th.text2, transition:"all .2s" }}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {authMode === "signup" && (
              <div style={{ background: th.input, border: `1.5px solid ${th.inputBorder}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18, opacity: .5 }}>👤</span>
                <input value={userName} onChange={e => setUserName(e.target.value)} placeholder="Full name" style={{ flex:1, fontSize:15, color:th.text }} />
              </div>
            )}
            <div style={{ background: th.input, border: `1.5px solid ${th.inputBorder}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18, opacity: .5 }}>✉️</span>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" type="email" style={{ flex:1, fontSize:15, color:th.text }} />
            </div>
            <div style={{ background: th.input, border: `1.5px solid ${th.inputBorder}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18, opacity: .5 }}>🔒</span>
              <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type={showPass ? "text" : "password"} style={{ flex:1, fontSize:15, color:th.text }} />
              <span onClick={() => setShowPass(!showPass)} style={{ fontSize:16, cursor:"pointer", opacity:.5 }}>{showPass ? "🙈" : "👁"}</span>
            </div>
            {loginError && <div style={{ fontSize:12, color:"#FF5A2C", textAlign:"center", fontWeight:600 }}>{loginError}</div>}
            <div onClick={handleLogin} className="tap"
              style={{ background:th.accent, color:"#fff", borderRadius:16, padding:"16px", textAlign:"center", cursor:"pointer", fontSize:16, fontWeight:800, marginTop:4, boxShadow:"0 8px 24px #FF5A2C44" }}>
              {authMode === "login" ? "Sign In 🍜" : "Create Account 🎉"}
            </div>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:12, margin:"22px 0" }}>
            <div style={{ flex:1, height:1, background:th.border }} />
            <span style={{ fontSize:12, color:th.text3, fontWeight:600 }}>OR CONTINUE WITH</span>
            <div style={{ flex:1, height:1, background:th.border }} />
          </div>

          <div style={{ display:"flex", gap:12 }}>
            {[["🍎","Apple"],["🌐","Google"]].map(([icon, label]) => (
              <div key={label} onClick={handleLogin} className="tap"
                style={{ flex:1, background:th.card, border:`1.5px solid ${th.border}`, borderRadius:14, padding:"13px", textAlign:"center", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                <span style={{ fontSize:18 }}>{icon}</span>
                <span style={{ fontSize:13, fontWeight:700, color:th.text }}>{label}</span>
              </div>
            ))}
          </div>

          <div onClick={() => setDark(!d)} className="tap"
            style={{ margin:"28px auto 0", display:"flex", alignItems:"center", gap:8, cursor:"pointer", color:th.text2, fontSize:13, fontWeight:600 }}>
            <span style={{ fontSize:18 }}>{d ? "☀️" : "🌙"}</span>
            {d ? "Light Mode" : "Dark Mode"}
          </div>
        </div>
      )}

      {/* ── HOME ── */}
      {screen === "home" && (
        <div className="screen" style={{ paddingBottom: 90 }}>
          <div style={{ padding:"52px 20px 16px", background:th.card, borderBottom:`1px solid ${th.border}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div>
                <div style={{ fontSize:11, color:th.text2, fontWeight:700, letterSpacing:.8 }}>DELIVER TO</div>
                <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:2 }}>
                  <span style={{ fontSize:15, fontWeight:800, color:th.text }}>123 Main Street</span>
                  <span style={{ color:th.accent, fontSize:11 }}>▼</span>
                </div>
              </div>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                <div onClick={() => setDark(!d)} className="tap"
                  style={{ width:38, height:38, borderRadius:19, background:th.card2, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18, border:`1px solid ${th.border}` }}>
                  {d ? "☀️" : "🌙"}
                </div>
                <div onClick={() => setScreen("login")}
                  style={{ width:38, height:38, borderRadius:19, background:th.accentSoft, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, cursor:"pointer" }}>🐼</div>
              </div>
            </div>
            <div style={{ background:th.input, borderRadius:14, padding:"12px 16px", display:"flex", alignItems:"center", gap:10, border:`1px solid ${th.border}` }}>
              <span style={{ fontSize:16, opacity:.4 }}>🔍</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search restaurants or cuisines..." style={{ flex:1, fontSize:14, color:th.text }} />
            </div>
          </div>

          <div style={{ margin:"16px 20px", background:"linear-gradient(135deg,#FF5A2C 0%,#FF8C42 100%)", borderRadius:20, padding:"20px 22px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", right:-8, top:-8, fontSize:90, opacity:.12 }}>🐼</div>
            <div style={{ fontSize:11, fontWeight:800, color:"rgba(255,255,255,.75)", letterSpacing:1.2, marginBottom:6 }}>LIMITED TIME</div>
            <div style={{ fontSize:21, fontWeight:900, color:"#fff", lineHeight:1.2, marginBottom:4 }}>Free delivery on<br />your first 3 orders</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,.7)", marginBottom:14 }}>Code: <strong>PANDA</strong></div>
            <div className="tap" style={{ background:"#fff", color:th.accent, fontSize:12, fontWeight:800, padding:"8px 18px", borderRadius:20, display:"inline-block", cursor:"pointer" }}>Order Now →</div>
          </div>

          {/* FIX: removed stray quote character from gap value */}
          <div style={{ padding:"0 20px 12px", overflowX:"auto", display:"flex", gap:8 }}>
            {categories.map(cat => (
              <div key={cat} onClick={() => setFilterCat(cat)} className="tap"
                style={{ padding:"8px 16px", borderRadius:20, whiteSpace:"nowrap", cursor:"pointer", fontSize:13, fontWeight:700, flexShrink:0, transition:"all .15s",
                  background: filterCat===cat ? th.accent : th.card,
                  color: filterCat===cat ? "#fff" : th.text2,
                  border: `1.5px solid ${filterCat===cat ? th.accent : th.border}` }}>
                {cat}
              </div>
            ))}
          </div>

          <div style={{ padding:"4px 20px 12px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontSize:19, fontWeight:900, color:th.text, fontFamily:"'Playfair Display',serif" }}>{filterCat==="All" ? "All Restaurants" : filterCat}</div>
            <div style={{ fontSize:12, color:th.text2 }}>{filtered.length} places</div>
          </div>

          <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
            {filtered.map(r => (
              <div key={r.id} onClick={() => { setSelRest(r); setScreen("menu"); }} className="tap"
                style={{ background:th.card, borderRadius:20, overflow:"hidden", boxShadow: d?"0 2px 20px rgba(0,0,0,.4)":"0 2px 16px rgba(0,0,0,.07)", border:`1px solid ${th.border}`, cursor:"pointer" }}>
                <div style={{ background: d?"#1E1E22":r.tagColor[1], height:120, display:"flex", alignItems:"center", justifyContent:"center", fontSize:62, position:"relative" }}>
                  {r.image}
                  <div style={{ position:"absolute", top:12, left:12, background:r.tagColor[1], color:r.tagColor[0], fontSize:10, fontWeight:800, padding:"3px 9px", borderRadius:20, border:`1px solid ${r.tagColor[0]}44` }}>{r.tag}</div>
                </div>
                <div style={{ padding:"14px 16px 16px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontSize:16, fontWeight:800, color:th.text }}>{r.name}</div>
                      <div style={{ fontSize:13, color:th.text2, marginTop:1 }}>{r.cuisine}</div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:4, background:th.card2, padding:"5px 10px", borderRadius:10 }}>
                      <span style={{ fontSize:12, color:"#FFB800" }}>★</span>
                      <span style={{ fontSize:13, fontWeight:800, color:th.text }}>{r.rating}</span>
                      <span style={{ fontSize:11, color:th.text3 }}>({r.reviews})</span>
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:16, marginTop:10 }}>
                    <span style={{ fontSize:12, color:th.text2 }}>⏱ {r.time} min</span>
                    <span style={{ fontSize:12, color: r.delivery===0 ? th.green : th.text2 }}>🛵 {r.delivery===0 ? "Free delivery" : `$${r.delivery.toFixed(2)}`}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MENU ── */}
      {screen === "menu" && selRest && (
        <div className="screen" style={{ paddingBottom: 100 }}>
          <div style={{ background: d?"#1E1E22":selRest.tagColor[1], height:180, display:"flex", alignItems:"center", justifyContent:"center", fontSize:80, position:"relative" }}>
            {selRest.image}
            <div onClick={() => setScreen("home")} className="tap"
              style={{ position:"absolute", top:52, left:16, width:38, height:38, background: d?"rgba(255,255,255,.1)":"rgba(255,255,255,.85)", borderRadius:19, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18, border:`1px solid ${th.border}` }}>←</div>
            <div onClick={() => setDark(!d)} className="tap"
              style={{ position:"absolute", top:52, right:16, width:38, height:38, background: d?"rgba(255,255,255,.1)":"rgba(255,255,255,.85)", borderRadius:19, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18, border:`1px solid ${th.border}` }}>{d?"☀️":"🌙"}</div>
          </div>

          <div style={{ background:th.card, padding:"18px 20px 14px", borderBottom:`1px solid ${th.border}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontSize:22, fontWeight:900, color:th.text, fontFamily:"'Playfair Display',serif" }}>{selRest.name}</div>
                <div style={{ fontSize:13, color:th.text2, marginTop:2 }}>{selRest.cuisine}</div>
              </div>
              <div style={{ background:th.card2, padding:"5px 12px", borderRadius:12, display:"flex", alignItems:"center", gap:4 }}>
                <span style={{ color:"#FFB800" }}>★</span>
                <span style={{ fontWeight:800, color:th.text }}>{selRest.rating}</span>
                <span style={{ fontSize:11, color:th.text3 }}>({selRest.reviews})</span>
              </div>
            </div>
            <div style={{ display:"flex", gap:20, marginTop:10 }}>
              <span style={{ fontSize:13, color:th.text2 }}>⏱ {selRest.time} min</span>
              <span style={{ fontSize:13, color: selRest.delivery===0 ? th.green : th.text2 }}>🛵 {selRest.delivery===0 ? "Free delivery" : `$${selRest.delivery.toFixed(2)}`}</span>
            </div>
          </div>

          <div style={{ padding:"16px 20px" }}>
            <div style={{ fontSize:17, fontWeight:900, color:th.text, marginBottom:12, fontFamily:"'Playfair Display',serif" }}>Menu</div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {selRest.items.map(item => {
                const qty      = getQty(item.id, selRest.id);
                const itemKey  = `${selRest.id}-${item.id}`;
                const allRevs  = [...item.reviews, ...(userReviews[itemKey] || [])];
                const avgRating = allRevs.reduce((s, r) => s + r.rating, 0) / allRevs.length;
                const isOpen   = openItem === itemKey;

                return (
                  <div key={item.id} style={{ background:th.card, borderRadius:18, padding:"14px 16px", boxShadow: d?"0 2px 12px rgba(0,0,0,.3)":"0 2px 12px rgba(0,0,0,.05)", border:`1px solid ${th.border}` }}>
                    <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                      <div onClick={() => setOpenItem(isOpen ? null : itemKey)}
                        style={{ fontSize:40, width:58, height:58, background:th.card2, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, cursor:"pointer" }}>
                        {item.image}
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div onClick={() => setOpenItem(isOpen ? null : itemKey)} style={{ fontSize:14, fontWeight:800, color:th.text, marginBottom:2, cursor:"pointer" }}>{item.name}</div>
                        <div style={{ fontSize:11, color:th.text2, marginBottom:5, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{item.desc}</div>
                        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                          <Stars rating={avgRating} size={11} dimColor={th.text3} />
                          <span style={{ fontSize:10, color:th.text3 }}>({allRevs.length})</span>
                        </div>
                      </div>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8 }}>
                        <span style={{ fontSize:15, fontWeight:800, color:th.text }}>${item.price.toFixed(2)}</span>
                        {qty === 0 ? (
                          <div onClick={() => addToCart(item, selRest)} className="tap"
                            style={{ background:th.accent, color:"#fff", width:30, height:30, borderRadius:15, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:20 }}>+</div>
                        ) : (
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            <div onClick={() => removeFromCart(item.id, selRest.id)} className="tap"
                              style={{ background:th.card2, color:th.text, width:28, height:28, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18, border:`1px solid ${th.border}` }}>−</div>
                            <span style={{ fontSize:14, fontWeight:800, color:th.text, minWidth:14, textAlign:"center" }}>{qty}</span>
                            <div onClick={() => addToCart(item, selRest)} className="tap"
                              style={{ background:th.accent, color:"#fff", width:28, height:28, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18 }}>+</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {isOpen && (
                      <div style={{ marginTop:14, borderTop:`1px solid ${th.border}`, paddingTop:14 }}>
                        <div style={{ fontSize:13, fontWeight:800, color:th.text, marginBottom:10 }}>Reviews</div>
                        {allRevs.map((rv, i) => (
                          <div key={i} style={{ marginBottom:10, paddingBottom:10, borderBottom: i < allRevs.length-1 ? `1px solid ${th.border}` : "none" }}>
                            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                              <span style={{ fontSize:12, fontWeight:700, color:th.text }}>{rv.user}</span>
                              <Stars rating={rv.rating} size={11} dimColor={th.text3} />
                            </div>
                            <div style={{ fontSize:12, color:th.text2, lineHeight:1.5 }}>{rv.text}</div>
                          </div>
                        ))}
                        <div style={{ background:th.card2, borderRadius:14, padding:12, marginTop:8, border:`1px solid ${th.border}` }}>
                          <div style={{ fontSize:12, fontWeight:800, color:th.text, marginBottom:8 }}>Write a Review</div>
                          <Stars rating={0} size={22} interactive value={newReview.rating} onChange={v => setNewReview(p => ({ ...p, rating: v }))} dimColor={th.text3} />
                          <textarea value={newReview.text} onChange={e => setNewReview(p => ({ ...p, text: e.target.value }))}
                            placeholder="Share your experience..." rows={2}
                            style={{ width:"100%", marginTop:8, fontSize:13, color:th.text, lineHeight:1.5, borderBottom:`1px solid ${th.border}`, paddingBottom:6 }} />
                          <div onClick={() => submitReview(itemKey)} className="tap"
                            style={{ marginTop:10, background:th.accent, color:"#fff", borderRadius:10, padding:"8px 16px", fontSize:12, fontWeight:800, display:"inline-block", cursor:"pointer" }}>
                            Post Review
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── TRACKING ── */}
      {screen === "tracking" && (
        <div className="screen" style={{ paddingBottom: 100 }}>
          <div style={{ padding:"52px 20px 18px", background:th.card, borderBottom:`1px solid ${th.border}`, display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
            <div>
              <div style={{ fontSize:22, fontWeight:900, color:th.text, fontFamily:"'Playfair Display',serif" }}>Order Tracking</div>
              <div style={{ fontSize:12, color:th.text2, marginTop:2 }}>Order #HP-{orderNumRef.current}</div>
            </div>
            <div onClick={() => setDark(!d)} className="tap"
              style={{ width:36, height:36, borderRadius:18, background:th.card2, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18, border:`1px solid ${th.border}` }}>
              {d?"☀️":"🌙"}
            </div>
          </div>

          <div style={{ height:200, background: d?"linear-gradient(160deg,#1A2030,#0D1520)":"linear-gradient(160deg,#E8F4FF,#D0E8FF)", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
            {[0,1,2,3,4,5].map(i => (
              <div key={i} style={{ position:"absolute", left:`${10+i*16}%`, top:`${20+i*10}%`, width:`${30+i*10}px`, height:2, background: d?"#203040":"#90B8D4", opacity:.4, transform:`rotate(${i*30}deg)`, borderRadius:2 }} />
            ))}
            <div style={{ textAlign:"center", zIndex:1 }}>
              <div style={{ fontSize:46, marginBottom:6 }} className={orderStep < 4 ? "float" : ""}>{orderStep >= 4 ? "✅" : "🛵"}</div>
              <div style={{ fontSize:13, color: d?"#60A0C0":"#4A7FA5", fontWeight:700 }}>{orderStep < 4 ? "On the way to you..." : "Delivered! 🎉"}</div>
            </div>
          </div>

          <div style={{ background:th.card, margin:"10px 0", padding:"20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <div style={{ fontSize:16, fontWeight:800, color:th.text }}>{STEP_LABELS[orderStep]}</div>
              <div style={{ fontSize:13, color:th.accent, fontWeight:700 }}>{orderStep < 4 ? `~${Math.max(5,(4-orderStep)*8)} min` : "Done!"}</div>
            </div>
            <div style={{ height:7, background:th.card2, borderRadius:4, overflow:"hidden", border:`1px solid ${th.border}` }}>
              <div style={{ height:"100%", width:`${orderProgress}%`, background:"linear-gradient(90deg,#FF5A2C,#FF8C42)", borderRadius:4, transition:"width 2.5s ease" }} />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:14 }}>
              {STEP_ICONS.map((icon, i) => (
                <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <div style={{ fontSize:20, opacity: i<=orderStep ? 1 : .25, transition:"opacity .5s" }}>{icon}</div>
                  <div style={{ fontSize:9, fontWeight:700, color: i<=orderStep ? th.text : th.text3, textAlign:"center" }}>{STEP_LABELS[i]}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background:th.card, margin:"10px 20px", borderRadius:20, padding:18, border:`1px solid ${th.border}` }}>
            <div style={{ fontSize:11, fontWeight:800, color:th.text2, letterSpacing:.8, marginBottom:12 }}>YOUR RIDER</div>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:52, height:52, borderRadius:26, background:th.accentSoft, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>😊</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:16, fontWeight:800, color:th.text }}>Marco R.</div>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <Stars rating={5} size={11} dimColor={th.text3} />
                  <span style={{ fontSize:11, color:th.text2 }}>1,240 deliveries</span>
                </div>
              </div>
              <div style={{ display:"flex", gap:10 }}>
                {["📞","💬"].map(ic => (
                  <div key={ic} className="tap" style={{ width:40, height:40, borderRadius:20, background:th.card2, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:18, border:`1px solid ${th.border}` }}>{ic}</div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ background:th.card, margin:"10px 20px", borderRadius:20, padding:18, border:`1px solid ${th.border}` }}>
            <div style={{ fontSize:11, fontWeight:800, color:th.text2, letterSpacing:.8, marginBottom:12 }}>ORDER SUMMARY</div>
            {cart.map(item => (
              <div key={`${item.restaurantId}-${item.id}`} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontSize:13, color:th.text2 }}>{item.qty}× {item.name}</span>
                <span style={{ fontSize:13, color:th.text, fontWeight:600 }}>${(item.price*item.qty).toFixed(2)}</span>
              </div>
            ))}
            <div style={{ borderTop:`1px solid ${th.border}`, paddingTop:10, marginTop:6, display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontSize:15, fontWeight:800, color:th.text }}>Total paid</span>
              <span style={{ fontSize:15, fontWeight:800, color:th.accent }}>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      {/* ── CART SHEET ── */}
      {cartOpen && (
        <div style={{ position:"fixed", inset:0, zIndex:100 }}>
          <div onClick={() => setCartOpen(false)} style={{ position:"absolute", inset:0, background:th.overlay, backdropFilter:"blur(3px)" }} />
          <div style={{ position:"absolute", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:430, background:th.card, borderRadius:"24px 24px 0 0", padding:"20px 20px 36px", animation:"slideUp .3s cubic-bezier(.4,0,.2,1)", maxHeight:"88vh", overflowY:"auto", border:`1px solid ${th.border}` }}>
            <div style={{ width:36, height:4, background:th.border, borderRadius:2, margin:"0 auto 20px" }} />
            <div style={{ fontSize:20, fontWeight:900, color:th.text, marginBottom:20, fontFamily:"'Playfair Display',serif" }}>Your Cart 🛒</div>

            {cart.length === 0 ? (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ fontSize:52, marginBottom:12 }}>🐼</div>
                <div style={{ fontSize:16, color:th.text2, fontWeight:700 }}>The panda is hungry too!</div>
                <div style={{ fontSize:13, color:th.text3, marginTop:4 }}>Add some food to get started</div>
              </div>
            ) : (
              <>
                <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
                  {cart.map(item => (
                    <div key={`${item.restaurantId}-${item.id}`} style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ fontSize:28, width:46, height:46, background:th.card2, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{item.image}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:14, fontWeight:700, color:th.text }}>{item.name}</div>
                        <div style={{ fontSize:11, color:th.text2 }}>{item.restaurantName}</div>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div onClick={() => removeFromCart(item.id, item.restaurantId)} className="tap"
                          style={{ background:th.card2, color:th.text, width:28, height:28, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16, border:`1px solid ${th.border}` }}>−</div>
                        <span style={{ fontSize:13, fontWeight:800, color:th.text, minWidth:14, textAlign:"center" }}>{item.qty}</span>
                        <div onClick={() => { const r = restaurants.find(r => r.id === item.restaurantId); if (r) addToCart(item, r); }} className="tap"
                          style={{ background:th.accent, color:"#fff", width:28, height:28, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16 }}>+</div>
                      </div>
                      <div style={{ fontSize:14, fontWeight:800, color:th.text, minWidth:52, textAlign:"right" }}>${(item.price*item.qty).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                {/* FIX: removed TypeScript "as number" — using Number() cast instead */}
                <div style={{ borderTop:`1px solid ${th.border}`, paddingTop:16, marginBottom:20 }}>
                  {[["Subtotal", subtotal], ["Delivery fee", deliveryFee === 0 ? null : deliveryFee], ["Tax (9%)", tax]].map(([label, val]) => (
                    <div key={String(label)} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                      <span style={{ fontSize:13, color:th.text2 }}>{label}</span>
                      <span style={{ fontSize:13, color: val===null ? th.green : th.text, fontWeight: val===null ? 700 : 400 }}>
                        {val === null ? "Free" : `$${Number(val).toFixed(2)}`}
                      </span>
                    </div>
                  ))}
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:10, paddingTop:10, borderTop:`1px solid ${th.border}` }}>
                    <span style={{ fontSize:16, fontWeight:900, color:th.text }}>Total</span>
                    <span style={{ fontSize:16, fontWeight:900, color:th.accent }}>${total.toFixed(2)}</span>
                  </div>
                </div>
                <div onClick={placeOrder} className="tap"
                  style={{ background:th.accent, color:"#fff", borderRadius:16, padding:16, textAlign:"center", cursor:"pointer", fontSize:15, fontWeight:800, boxShadow:"0 8px 24px #FF5A2C44" }}>
                  🐼 Place Order · ${total.toFixed(2)}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── BOTTOM NAV ── */}
      {screen !== "login" && (
        <div style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:430, background:th.card, borderTop:`1px solid ${th.border}`, padding:"10px 0 20px", display:"flex", justifyContent:"space-around", alignItems:"center", zIndex:50 }}>
          {[
            { icon:"🏠", label:"Home",   dest:"home"     },
            { icon:"🔍", label:"Search", dest:"home"     },
            { icon:"📋", label:"Orders", dest:"tracking" },
            { icon:"🐼", label:"Profile",dest:"login"    },
          ].map(tab => {
            const active = screen === tab.dest || (tab.dest === "home" && screen === "menu");
            return (
              <div key={tab.label} onClick={() => setScreen(tab.dest)} className="tap"
                style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, cursor:"pointer", opacity: active ? 1 : .4 }}>
                <span style={{ fontSize:22 }}>{tab.icon}</span>
                <span style={{ fontSize:10, fontWeight:800, color: active ? th.accent : th.text2, letterSpacing:.2 }}>{tab.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* ── CART FAB ── */}
      {totalItems > 0 && screen !== "tracking" && screen !== "login" && (
        <div onClick={() => setCartOpen(true)} className="tap"
          style={{ position:"fixed", bottom:78, left:"50%", transform:"translateX(-50%)", background: d?"#1A1A1D":"#111", color:"#fff", borderRadius:22, padding:"14px 28px", display:"flex", alignItems:"center", gap:12, cursor:"pointer", boxShadow:"0 8px 32px rgba(0,0,0,.35)", zIndex:49, whiteSpace:"nowrap", border:`1px solid ${d?"#333":"#222"}` }}>
          <div style={{ background:th.accent, borderRadius:10, width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900 }}>{totalItems}</div>
          <span style={{ fontSize:14, fontWeight:800 }}>View Cart</span>
          <span style={{ fontSize:14, fontWeight:800, color:"#FF8C42" }}>${total.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
}
