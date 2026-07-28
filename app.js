const{useState,useRef,useEffect}=React;
const h=React.createElement;

const FRUITS=[
  {id:1,name:'Apple',emoji:'🍎',price:120,oldPrice:150,unit:'per kg',desc:'Fresh Himalayan apples. Sweet, crispy, and full of vitamins. Sourced directly from orchards.',category:'Popular',badge:'Fresh',discount:'20% off'},
  {id:2,name:'Banana',emoji:'🍌',price:40,oldPrice:null,unit:'per dozen',desc:'Organic Nanjangud bananas. Rich in potassium and natural energy. Perfect for daily consumption.',category:'Popular',badge:'Fresh',discount:null},
  {id:3,name:'Orange',emoji:'🍊',price:80,oldPrice:100,unit:'per kg',desc:'Juicy Nagpur oranges. Packed with Vitamin C. Great for juice or eating fresh.',category:'Popular',badge:'Fresh',discount:'20% off'},
  {id:4,name:'Mango',emoji:'🥭',price:200,oldPrice:250,unit:'per kg',desc:'Alphonso mangoes — the king of fruits! Rich, creamy, and aromatic. Seasonal special.',category:'Seasonal',badge:'Special',discount:'20% off'},
  {id:5,name:'Grapes',emoji:'🍇',price:90,oldPrice:null,unit:'per kg',desc:'Seedless green and black grapes. Sweet with a perfect crunch. Imported quality.',category:'Popular',badge:'Fresh',discount:null},
  {id:6,name:'Watermelon',emoji:'🍉',price:25,oldPrice:null,unit:'per kg',desc:'Farm-fresh watermelons. Hydrating, sweet, and ideal for summer. Cut pieces available.',category:'Seasonal',badge:'Fresh',discount:null},
  {id:7,name:'Pineapple',emoji:'🍍',price:60,oldPrice:80,unit:'per piece',desc:'Sweet and tangy pineapples. Rich in enzymes and Vitamin C. Fresh from Kerala farms.',category:'Exotic',badge:'Fresh',discount:'25% off'},
  {id:8,name:'Strawberry',emoji:'🍓',price:150,oldPrice:180,unit:'per 250g',desc:'Premium Mahabaleshwar strawberries. Perfect for desserts, smoothies, or eating fresh.',category:'Exotic',badge:'Special',discount:'16% off'},
  {id:9,name:'Papaya',emoji:'🍈',price:45,oldPrice:null,unit:'per kg',desc:'Ripe papayas rich in papain enzyme. Great for digestion and skin health.',category:'Popular',badge:'Fresh',discount:null},
  {id:10,name:'Pomegranate',emoji:'🍎',price:140,oldPrice:170,unit:'per kg',desc:'Ruby red pomegranates bursting with antioxidants. Best quality from Solapur.',category:'Popular',badge:'Fresh',discount:'17% off'},
  {id:11,name:'Guava',emoji:'🍐',price:50,oldPrice:null,unit:'per kg',desc:'Fresh guavas high in Vitamin C. Sweet and fragrant. Perfect for juice and salads.',category:'Popular',badge:'Fresh',discount:null},
  {id:12,name:'Kiwi',emoji:'🥝',price:200,oldPrice:240,unit:'per 6 pcs',desc:'New Zealand kiwi fruits. Tangy, sweet, and packed with nutrients. Premium imported variety.',category:'Exotic',badge:'Imported',discount:'16% off'},
];

const CATS=['All','Popular','Seasonal','Exotic'];

function App(){
  const[page,setPage]=useState('home');
  const[cart,setCart]=useState([]);
  const[showCart,setShowCart]=useState(false);
  const[showAuth,setShowAuth]=useState(false);
  const[authMode,setAuthMode]=useState('login');
  const[user,setUser]=useState(null);
  const[search,setSearch]=useState('');
  const[cat,setCat]=useState('All');
  const[selectedFruit,setSelectedFruit]=useState(null);
  const[toast,setToast]=useState(null);
  const[showOrder,setShowOrder]=useState(false);
  const[orderId,setOrderId]=useState('');
  const toastRef=useRef(null);

  function showT(msg){
    setToast(msg);
    clearTimeout(toastRef.current);
    toastRef.current=setTimeout(()=>setToast(null),2200);
  }

  function addToCart(fruit,e){
    if(e)e.stopPropagation();
    setCart(prev=>{
      const ex=prev.find(i=>i.id===fruit.id);
      if(ex)return prev.map(i=>i.id===fruit.id?{...i,qty:i.qty+1}:i);
      return[...prev,{...fruit,qty:1}];
    });
    showT(fruit.emoji+' '+fruit.name+' added to cart!');
  }

  function updateQty(id,delta){
    setCart(prev=>prev.map(i=>i.id===id?{...i,qty:Math.max(0,i.qty+delta)}:i).filter(i=>i.qty>0));
  }

  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const delivery=subtotal>500?0:30;
  const total=subtotal+delivery;
  const cartCount=cart.reduce((s,i)=>s+i.qty,0);

  let filtered=FRUITS.filter(f=>{
    const cOk=cat==='All'||f.category===cat;
    const sOk=!search||f.name.toLowerCase().includes(search.toLowerCase());
    return cOk&&sOk;
  });

  function handleOrder(){
    if(!user){setShowCart(false);setShowAuth(true);return}
    const id='MF-'+Math.random().toString(36).substring(2,6).toUpperCase()+'-'+Date.now().toString().slice(-4);
    setOrderId(id);setShowOrder(true);setCart([]);setShowCart(false);
  }

  function openWhatsApp(){
    const items=cart.map(i=>`${i.emoji} ${i.name} x${i.qty} = ₹${i.price*i.qty}`).join('%0A');
    const msg=`Hello MURUGAN FRUITY!%0AI'd like to order:%0A${items}%0A%0ATotal: ₹${total}`;
    window.open('https://wa.me/919751208559?text='+msg,'_blank');
  }

  return h('div',null,
    // Header
    h('div',{className:'header'},
      h('div',{className:'header-top'},
        h('div',{className:'header-contact'},
          h('span',null,'📍 Kodegahali Road, Hebbal, Bengaluru'),
          h('a',{href:'tel:9751208559'},'📞 9751208559')
        ),
        h('a',{href:'https://wa.me/919751208559',target:'_blank',style:{color:'#25d366',fontSize:11,fontWeight:600,display:'flex',alignItems:'center',gap:4}},
          '💬 WhatsApp Us'
        )
      ),
      h('div',{className:'header-main'},
        h('div',{className:'logo-area'},
          h('div',{className:'logo-icon'},'🍎'),
          h('div',{className:'logo-text'},
            h('h1',null,'ANBU MURUGAN FRUITY'),
            h('p',null,'Fresh Fruits Daily 🌿')
          )
        ),
        h('div',{className:'header-nav'},
          h('button',{className:'nav-btn ghost',onClick:()=>setPage('home')},'🏠 Home'),
          user?h('button',{className:'nav-btn ghost',style:{fontSize:11}},
            '👤 '+user.name.split(' ')[0]
          ):h('button',{className:'nav-btn ghost',onClick:()=>setShowAuth(true)},'Sign In'),
          h('button',{className:'nav-btn primary',onClick:()=>setShowCart(true)},
            '🛒 Cart',cartCount>0&&h('span',{className:'cart-badge'},cartCount)
          )
        )
      )
    ),

    // Hero
    page==='home'&&h('div',{className:'hero'},
      h('h2',null,'🍎 Fresh Fruits Delivered!'),
      h('p',null,'Farm to table — Handpicked every morning in Bengaluru'),
      h('div',{className:'hero-btns'},
        h('button',{className:'hero-btn main',onClick:()=>document.getElementById('fruits-section').scrollIntoView({behavior:'smooth'})},
          '🛍 Shop Now'
        ),
        h('a',{href:'https://wa.me/919751208559',target:'_blank',className:'hero-btn wa'},
          '💬 WhatsApp Order'
        )
      )
    ),

    // Home Page
    page==='home'&&h('div',{className:'page'},
      h('div',{className:'search-bar'},
        h('input',{className:'search-input',placeholder:'🔍 Search fruits...',value:search,onChange:e=>setSearch(e.target.value)}),
        h('div',{className:'filter-chips'},
          CATS.map(c=>h('button',{key:c,className:'chip'+(cat===c?' active':''),onClick:()=>setCat(c)},c))
        )
      ),
      h('div',{className:'section',id:'fruits-section'},
        h('div',{className:'section-title'},'🌿 Fresh Fruits',h('span',{style:{fontSize:12,fontWeight:400,color:'var(--text3)'}},`${filtered.length} items`)),
        h('div',{className:'products-grid'},
          filtered.map(fruit=>{
            const cartItem=cart.find(i=>i.id===fruit.id);
            return h('div',{key:fruit.id,className:'product-card',onClick:()=>{setSelectedFruit(fruit);setPage('detail')}},
              h('div',{className:'fruit-img'},
                h('span',null,fruit.emoji),
                h('span',{className:'fresh-badge'},fruit.badge),
                fruit.discount&&h('span',{className:'discount-badge'},fruit.discount)
              ),
              h('div',{className:'product-info'},
                h('div',{className:'product-name'},fruit.name),
                h('div',{className:'product-unit'},fruit.unit),
                h('div',{className:'product-price-row'},
                  h('div',null,
                    h('div',{className:'product-price'},'₹'+fruit.price),
                    fruit.oldPrice&&h('div',{className:'old-price'},'₹'+fruit.oldPrice)
                  ),
                  cartItem?h('div',{className:'qty-ctrl'},
                    h('button',{className:'qty-btn',onClick:e=>{e.stopPropagation();updateQty(fruit.id,-1)}},'-'),
                    h('span',{className:'qty-num'},cartItem.qty),
                    h('button',{className:'qty-btn',onClick:e=>{e.stopPropagation();updateQty(fruit.id,1)}},'+')
                  ):h('button',{className:'add-btn',onClick:e=>addToCart(fruit,e)},'Add +')
                )
              )
            );
          })
        )
      )
    ),

    // Product Detail
    page==='detail'&&selectedFruit&&h('div',{className:'page'},
      h('div',{style:{padding:'12px 20px'}},
        h('button',{className:'back-btn',onClick:()=>setPage('home')},'← Back to Shop')
      ),
      h('div',{className:'product-detail'},
        h('div',{className:'detail-img'},selectedFruit.emoji),
        h('div',{style:{padding:'0 4px'}},
          h('div',{style:{display:'flex',gap:8,marginTop:12}},
            h('span',{className:'fresh-badge',style:{position:'static'}},selectedFruit.badge),
            selectedFruit.category&&h('span',{style:{background:'var(--yellow-bg)',color:'#b45309',fontSize:10,fontWeight:700,padding:'2px 8px',borderRadius:10}},selectedFruit.category)
          ),
          h('div',{className:'detail-name'},selectedFruit.emoji+' '+selectedFruit.name),
          h('div',{className:'detail-desc'},selectedFruit.desc),
          h('div',{className:'detail-price'},'₹'+selectedFruit.price+' '+selectedFruit.unit,
            selectedFruit.oldPrice&&h('span',{style:{fontSize:14,color:'var(--text3)',textDecoration:'line-through',marginLeft:8,fontWeight:400}},'₹'+selectedFruit.oldPrice)
          ),
          h('div',{className:'detail-actions'},
            h('button',{className:'detail-add-btn',onClick:()=>{addToCart(selectedFruit);setPage('home')}},'🛒 Add to Cart'),
            h('a',{href:'https://wa.me/919751208559?text=I want to order '+selectedFruit.name,target:'_blank',style:{display:'flex',alignItems:'center',gap:6,background:'#25d366',color:'#fff',border:'none',borderRadius:12,padding:'12px 16px',fontSize:13,fontWeight:700,cursor:'pointer',textDecoration:'none'}},'💬 WhatsApp')
          )
        )
      )
    ),

    // Cart Drawer
    showCart&&h('div',{className:'cart-overlay',onClick:e=>e.target===e.currentTarget&&setShowCart(false)},
      h('div',{className:'cart-drawer'},
        h('div',{className:'cart-header'},
          h('h3',null,'🛒 My Cart',cartCount>0&&h('span',{style:{fontSize:12,fontWeight:400,opacity:.8}},` (${cartCount} items)`)),
          h('button',{className:'close-btn',onClick:()=>setShowCart(false)},'✕')
        ),
        h('div',{className:'cart-body'},
          cart.length===0?h('div',{className:'cart-empty'},
            h('div',{style:{fontSize:40,marginBottom:10}},'🛒'),
            h('div',{style:{fontWeight:600,marginBottom:4}},'Your cart is empty'),
            h('div',{style:{fontSize:12}},'Add fresh fruits to get started!'),
            h('button',{style:{marginTop:14,background:'var(--green)',color:'#fff',border:'none',borderRadius:10,padding:'9px 20px',fontSize:13,fontWeight:600,cursor:'pointer'},onClick:()=>setShowCart(false)},'Browse Fruits')
          ):cart.map(item=>h('div',{key:item.id,className:'cart-item'},
            h('div',{className:'cart-item-img'},item.emoji),
            h('div',{className:'cart-item-info'},
              h('div',{className:'cart-item-name'},item.name),
              h('div',{className:'cart-item-price'},'₹'+(item.price*item.qty).toLocaleString()+' (₹'+item.price+' × '+item.qty+')'),
              h('div',{className:'qty-ctrl',style:{marginTop:6}},
                h('button',{className:'qty-btn',onClick:()=>updateQty(item.id,-1)},'-'),
                h('span',{className:'qty-num'},item.qty),
                h('button',{className:'qty-btn',onClick:()=>updateQty(item.id,1)},'+')
              )
            )
          ))
        ),
        cart.length>0&&h('div',{className:'cart-footer'},
          h('div',{className:'total-row'},h('span',null,'Subtotal'),h('span',null,'₹'+subtotal.toLocaleString())),
          h('div',{className:'total-row'},h('span',null,'Delivery'),h('span',null,delivery===0?'🎉 Free':'₹'+delivery)),
          delivery>0&&h('div',{style:{fontSize:11,color:'var(--text3)',marginBottom:4}},'Free delivery on orders above ₹500'),
          h('div',{className:'total-row grand'},h('span',null,'Total'),h('span',null,'₹'+total.toLocaleString())),
          h('button',{className:'checkout-btn',onClick:handleOrder},'✅ Place Order — ₹'+total.toLocaleString()),
          h('button',{className:'wa-btn',onClick:openWhatsApp},'💬 Order via WhatsApp')
        )
      )
    ),

    // Auth Modal
    showAuth&&h(AuthModal,{mode:authMode,onToggle:()=>setAuthMode(m=>m==='login'?'register':'login'),onSuccess:(u)=>{setUser(u);setShowAuth(false);showT('Welcome, '+u.name+'! 🎉')}}),

    // Order Success
    showOrder&&h('div',{className:'modal-overlay',onClick:e=>e.target===e.currentTarget&&setShowOrder(false)},
      h('div',{className:'modal'},
        h('div',{className:'order-success'},
          h('div',{className:'order-icon'},'🎉'),
          h('div',{className:'order-title'},'Order Placed Successfully!'),
          h('div',{style:{fontSize:13,color:'var(--text2)',marginBottom:8}},'Thank you for shopping with us!'),
          h('div',{className:'order-id'},'Order ID: '+orderId),
          h('div',{style:{fontSize:12,color:'var(--text3)',marginBottom:20,lineHeight:1.7}},'We will contact you at 9751208559 to confirm delivery. Expected delivery: 30–60 mins'),
          h('div',{style:{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap'}},
            h('button',{style:{background:'var(--green)',color:'#fff',border:'none',borderRadius:10,padding:'10px 18px',fontSize:13,fontWeight:700,cursor:'pointer'},onClick:()=>{setShowOrder(false)}},'Continue Shopping'),
            h('a',{href:'https://wa.me/919751208559?text=My Order ID is '+orderId,target:'_blank',style:{background:'#25d366',color:'#fff',border:'none',borderRadius:10,padding:'10px 18px',fontSize:13,fontWeight:700,cursor:'pointer',textDecoration:'none',display:'flex',alignItems:'center',gap:4}},'💬 Track on WhatsApp')
          )
        )
      )
    ),

    // Footer
    h('div',{className:'footer'},
      h('h3',null,'🍎 ANBU MURUGAN FRUITY'),
      h('p',null,'📍 Kodegahali Road, Hebbal, Bengaluru'),
      h('p',null,'📞 ',h('a',{href:'tel:9751208559'},'9751208559')),
      h('p',{style:{marginTop:8}},h('a',{href:'https://wa.me/919751208559',target:'_blank'},'💬 WhatsApp: +91 9751208559')),
      h('p',{style:{marginTop:10,fontSize:11,opacity:.6}},'© 2025 Murugan Fruity. Fresh fruits daily 🌿')
    ),

    toast&&h('div',{className:'toast'},toast)
  );
}

function AuthModal({mode,onToggle,onSuccess}){
  const[name,setName]=useState('');
  const[email,setEmail]=useState('');
  const[pass,setPass]=useState('');
  const[msg,setMsg]=useState('');

  function submit(){
    if(!email||!pass){setMsg('Please fill all fields');return}
    if(mode==='register'&&!name){setMsg('Please enter your name');return}
    const u={name:mode==='register'?name:email.split('@')[0],email};
    onSuccess(u);
  }

  return h('div',{className:'modal-overlay'},
    h('div',{className:'modal'},
      h('div',{className:'modal-header'},
        h('div',{style:{fontSize:30,marginBottom:6}},'🍎'),
        h('h3',null,mode==='login'?'Welcome Back!':'Create Account'),
        h('p',null,mode==='login'?'Sign in to order fresh fruits':'Join ANBU Murugan Fruity today')
      ),
      h('div',{className:'modal-body'},
        mode==='register'&&h('div',{className:'form-group'},
          h('label',{className:'form-label'},'Full Name'),
          h('input',{className:'form-input',placeholder:'Your name',value:name,onChange:e=>setName(e.target.value)})
        ),
        h('div',{className:'form-group'},
          h('label',{className:'form-label'},'Email'),
          h('input',{type:'email',className:'form-input',placeholder:'you@email.com',value:email,onChange:e=>setEmail(e.target.value)})
        ),
        h('div',{className:'form-group'},
          h('label',{className:'form-label'},'Password'),
          h('input',{type:'password',className:'form-input',placeholder:'••••••••',value:pass,onChange:e=>setPass(e.target.value),onKeyDown:e=>e.key==='Enter'&&submit()})
        ),
        msg&&h('div',{style:{fontSize:12,color:'#e24b4a',marginBottom:8}},msg),
        h('button',{className:'submit-btn',onClick:submit},mode==='login'?'Sign In 🔑':'Register 🎉'),
        h('div',{className:'toggle-link'},
          mode==='login'?h('span',null,"New here? ",h('span',{onClick:onToggle},'Create Account')):
          h('span',null,'Already have account? ',h('span',{onClick:onToggle},'Sign In'))
        )
      )
    )
  );
}

ReactDOM.render(h(App,null),document.getElementById('root'));
