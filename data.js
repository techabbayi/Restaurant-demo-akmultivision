// data.js — initialize demo data into localStorage under key "akmv"
(function(){
  const KEY = 'akmv';
  function id(){return 'i'+Math.random().toString(36).slice(2,9)}
  function orderId(){return 'ORD'+Math.random().toString(36).slice(2,7).toUpperCase()}
  function resId(){return 'RES'+Math.random().toString(36).slice(2,7).toUpperCase()}
  
  if(!localStorage.getItem(KEY)){
    const initial = {
      info: {
        name: 'Sri Lakshmi Restaurant',
        tagline: 'Fine Dining, Fresh Ingredients, Local Love',
        address: '123 Main Street, Downtown, Bangalore'
      },
      menu: [
        {id:id(),name:'Truffle Pasta',desc:'Creamy handmade pasta topped with black truffle.',price:899,img:'assets/paneertikka.jpg', category: 'Main Course'},
        {id:id(),name:'Grilled Sea Bass',desc:'Perfectly seared with lemon butter sauce.',price:1299,img:'assets/salad.jpg', category: 'Main Course'},
        {id:id(),name:'Classic Tiramisu',desc:'Italian dessert layered with love.',price:499,img:'assets/lavacake.jpg', category: 'Desserts'},
        {id:id(),name:'Bruschetta',desc:'Toasted bread with fresh tomatoes, garlic, and basil.',price:349,img:'assets/Bruschetta.jpg', category: 'Starters'},
        {id:id(),name:'Mojito',desc:'Classic cocktail with rum, mint, and lime.',price:450,img:'assets/spring rool.jpg', category: 'Drinks'},
        {id:id(),name:'Mushroom Risotto',desc:'Creamy risotto with wild mushrooms and parmesan.',price:799,img:'assets/paneertikka.jpg', category: 'Main Course'},
        {id:id(),name:'Caesar Salad',desc:'Crisp romaine lettuce with Caesar dressing and croutons.',price:450,img:'assets/salad.jpg', category: 'Starters'},
        {id:id(),name:'New York Cheesecake',desc:'Rich and creamy cheesecake with a graham cracker crust.',price:550,img:'assets/lavacake.jpg', category: 'Desserts'},
        {id:id(),name:'Espresso Martini',desc:'A cold, coffee-flavored cocktail.',price:500,img:'assets/spring rool.jpg', category: 'Drinks'},
        {id:id(),name:'Garlic Bread',desc:'Buttery garlic bread, toasted to perfection.',price:250,img:'assets/garlic bread.jpg', category: 'Starters'},
        {id:id(),name:'Chicken Alfredo',desc:'Creamy pasta with grilled chicken.',price:850,img:'assets/paneertikka.jpg', category: 'Main Course'},
        {id:id(),name:'Chocolate Fondant',desc:'Warm chocolate cake with a gooey center.',price:520,img:'assets/lavacake.jpg', category: 'Desserts'},
        {id:id(),name:'Iced Tea',desc:'Refreshing iced tea with a hint of lemon.',price:250,img:'assets/salad.jpg', category: 'Drinks'},
        {id:id(),name:'Spring Rolls',desc:'Crispy fried rolls with a vegetable filling.',price:380,img:'assets/spring rool.jpg', category: 'Starters'},
        {id:id(),name:'Lamb Chops',desc:'Grilled lamb chops with a mint glaze.',price:1499,img:'assets/paneertikka.jpg', category: 'Main Course'},
      ],
      gallery:[ 'assets/Bruschetta.jpg','assets/garlic bread.jpg','assets/lavacake.jpg', 'assets/paneertikka.jpg', 'assets/restarant.jpg', 'assets/salad.jpg' ],
      socials: [
        {name:'Facebook',url:'https://facebook.com/akmultivision'},
        {name:'Instagram',url:'https://instagram.com/akmultivision'},
        {name:'Twitter',url:'https://twitter.com/akmultivision'}
      ],
      orders: [
        {
          id: orderId(),
          customer: 'Rajesh Kumar',
          phone: '+91 98765 43210',
          address: '45 MG Road, Bangalore',
          items: [
            {name:'Truffle Pasta', price:899, qty:2},
            {name:'Mojito', price:450, qty:2}
          ],
          status: 'completed',
          created: new Date(Date.now() - 2*24*60*60*1000).toISOString()
        },
        {
          id: orderId(),
          customer: 'Priya Sharma',
          phone: '+91 99887 65432',
          address: '12 HSR Layout, Bangalore',
          items: [
            {name:'Grilled Sea Bass', price:1299, qty:1},
            {name:'Classic Tiramisu', price:499, qty:1},
            {name:'Iced Tea', price:250, qty:2}
          ],
          status: 'pending',
          created: new Date(Date.now() - 3*60*60*1000).toISOString()
        },
        {
          id: orderId(),
          customer: 'Amit Patel',
          phone: '+91 97654 32109',
          address: '78 Indiranagar, Bangalore',
          items: [
            {name:'Mushroom Risotto', price:799, qty:1},
            {name:'Caesar Salad', price:450, qty:1},
            {name:'Espresso Martini', price:500, qty:1}
          ],
          status: 'confirmed',
          created: new Date(Date.now() - 5*60*60*1000).toISOString()
        },
        {
          id: orderId(),
          customer: 'Sneha Reddy',
          phone: '+91 96543 21098',
          address: '23 Koramangala, Bangalore',
          items: [
            {name:'Chicken Alfredo', price:850, qty:2},
            {name:'Garlic Bread', price:250, qty:3},
            {name:'New York Cheesecake', price:550, qty:2}
          ],
          status: 'completed',
          created: new Date(Date.now() - 1*24*60*60*1000).toISOString()
        },
        {
          id: orderId(),
          customer: 'Vikram Singh',
          phone: '+91 95432 10987',
          address: '56 Whitefield, Bangalore',
          items: [
            {name:'Lamb Chops', price:1499, qty:1},
            {name:'Bruschetta', price:349, qty:2},
            {name:'Mojito', price:450, qty:2}
          ],
          status: 'pending',
          created: new Date(Date.now() - 1*60*60*1000).toISOString()
        },
        {
          id: orderId(),
          customer: 'Ananya Iyer',
          phone: '+91 94321 09876',
          address: '89 Jayanagar, Bangalore',
          items: [
            {name:'Spring Rolls', price:380, qty:2},
            {name:'Chocolate Fondant', price:520, qty:1}
          ],
          status: 'completed',
          created: new Date(Date.now() - 4*24*60*60*1000).toISOString()
        }
      ],
      reservations: [
        {
          id: resId(),
          name: 'Arjun Malhotra',
          email: 'arjun.m@example.com',
          phone: '+91 98123 45678',
          date: '2025-11-15',
          time: '19:30',
          guests: 4,
          status: 'confirmed',
          created: new Date(Date.now() - 2*24*60*60*1000).toISOString()
        },
        {
          id: resId(),
          name: 'Divya Menon',
          email: 'divya.menon@example.com',
          phone: '+91 97234 56789',
          date: '2025-11-12',
          time: '20:00',
          guests: 2,
          status: 'pending',
          created: new Date(Date.now() - 6*60*60*1000).toISOString()
        },
        {
          id: resId(),
          name: 'Rohan Kapoor',
          email: 'rohan.k@example.com',
          phone: '+91 96345 67890',
          date: '2025-11-14',
          time: '18:30',
          guests: 6,
          status: 'confirmed',
          created: new Date(Date.now() - 1*24*60*60*1000).toISOString()
        },
        {
          id: resId(),
          name: 'Kavya Nair',
          email: 'kavya.n@example.com',
          phone: '+91 95456 78901',
          date: '2025-11-10',
          time: '21:00',
          guests: 2,
          status: 'cancelled',
          created: new Date(Date.now() - 3*24*60*60*1000).toISOString()
        },
        {
          id: resId(),
          name: 'Siddharth Joshi',
          email: 'sid.joshi@example.com',
          phone: '+91 94567 89012',
          date: '2025-11-16',
          time: '19:00',
          guests: 8,
          status: 'pending',
          created: new Date(Date.now() - 4*60*60*1000).toISOString()
        },
        {
          id: resId(),
          name: 'Meera Desai',
          email: 'meera.d@example.com',
          phone: '+91 93678 90123',
          date: '2025-11-13',
          time: '20:30',
          guests: 3,
          status: 'confirmed',
          created: new Date(Date.now() - 12*60*60*1000).toISOString()
        }
      ]
    };
    localStorage.setItem(KEY, JSON.stringify(initial));
    console.info('AKMV demo data created in localStorage key',KEY);
  }
  // export helper
  window.AKMV = {
    key: 'akmv',
    load(){try{return JSON.parse(localStorage.getItem(this.key)||'null')}catch(e){return null}},
    save(obj){localStorage.setItem(this.key,JSON.stringify(obj));},
    reset(){localStorage.removeItem(this.key); location.reload();}
  }
  
  // Add a note for debugging
  console.log('%c🍴 AKMV Restaurant Demo Data Loaded!', 'color: #FF6B6B; font-size: 16px; font-weight: bold;');
  console.log('%cTo reset data, run: AKMV.reset()', 'color: #667eea; font-size: 12px;');
})();

