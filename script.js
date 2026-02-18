const menu = {
    beverages: {
        title: "🍹 Beverages",
        image: "images/beverages.jpg",
        sections: [{
            title: "Drinks & Tea",
            items: [
                { name: "Mineral Water", price: "20", type: "veg" },
                { name: "Cold Drink", price: "20", type: "veg" },
                { name: "Real Juice", price: "50", type: "veg" },
                { name: "Milk Tea", price: "20", type: "veg" },
                { name: "Lemon Ginger Tea", price: "40", type: "veg" },
                { name: "Coffee", price: "50", type: "veg" },
                { name: "Lassi (Sweet/Salt)", price: "80", type: "veg", tag: "Recommended" }
            ]
        }]
    },
    shakes: {
        title: "🥤 Shakes & Cold Coffee",
        image: "images/cold.jpg",
        sections: [{
            title: "Cold Bar",
            items: [
                { name: "Vanilla Shake", price: "89", type: "veg" },
                { name: "Strawberry Shake", price: "99", type: "veg" },
                { name: "Chocolate Shake", price: "99", type: "veg" },
                { name: "Oreo Shake", price: "120", type: "veg" },
                { name: "Banana Shake", price: "99", type: "veg" },
                { name: "Mango Shake", price: "99", type: "veg" },
                { name: "Cold Coffee", price: "100", type: "veg" },
                { name: "Cold Coffee with Ice Cream", price: "120", type: "veg" }
            ]
        }]
    },
    breakfast: {
        title: "🍳 Breakfast",
        image: "images/breakfast.jpg",
        sections: [{
            title: "Morning Specials",
            items: [
                { name: "Chole Puri", price: "60", type: "veg" },
                { name: "Chole Bhature", price: "60", type: "veg" },
                { name: "Puri Bhaji", price: "60", type: "veg" },
                { name: "Plain Paratha", price: "50", type: "veg" },
                { name: "Aloo Paratha", price: "60", type: "veg" },
                { name: "Mix Paratha", price: "80", type: "veg" },
                { name: "Gobhi Paratha", price: "80", type: "veg" },
                { name: "Paneer Paratha", price: "100", type: "veg", tag: "Chef's Special" },
                { name: "Masala Omelette", price: "100", type: "non-veg" },
                { name: "Bread Omelette", price: "70", type: "non-veg" },
                { name: "Half Fry Eggs", price: "80", type: "non-veg" },
                { name: "Cheese Omelette", price: "100", type: "non-veg" }
            ]
        }]
    },
    kulcha: {
        title: "🫓 Kulcha / Naan",
        image: "images/tandoor.jpg",
        sections: [{
            title: "Tandoori Breads",
            items: [
                { name: "Amritsari Naan", price: "80", type: "veg" },
                { name: "Aloo Kulcha", price: "60", type: "veg" },
                { name: "Mix Kulcha", price: "100", type: "veg" },
                { name: "Paneer Kulcha", price: "100", type: "veg" },
                { name: "Methi Kulcha", price: "80", type: "veg" },
                { name: "Cheese Naan", price: "140", type: "veg", tag: "Best in Town" },
                { name: "Stuffed Naan", price: "120", type: "veg" },
                { name: "Keema Naan (Chicken)", price: "150", type: "non-veg" },
                { name: "Keema Naan (Mutton)", price: "180", type: "non-veg" },
                { name: "Ginger Garlic Special Kulcha", price: "120", type: "veg", ggSpecial: true }
            ]
        }]
    },
    chinese: {
        title: "🍜 Chinese Fast Food",
        image: "images/noodles.jpg",
        sections: [{
            title: "Momos & Noodles",
            items: [
                { name: "Veg Momos", price: "80", type: "veg" },
                { name: "Paneer Momos", price: "100", type: "veg", tag: "Recommended" },
                { name: "Chicken Momos", price: "160", type: "non-veg" },
                { name: "Mutton Momos", price: "180", type: "non-veg" },
                { name: "Veg Chowmein", price: "100", type: "veg" },
                { name: "Chicken Chowmein", price: "160", type: "non-veg" },
                { name: "Mix Chowmein", price: "150", type: "non-veg" },
                { name: "Veg Fried Rice", price: "120", type: "veg" },
                { name: "Mix Fried Rice", price: "150", type: "non-veg" },
                { name: "Chicken Fried Rice", price: "160", type: "non-veg" },
                { name: "Egg Fried Rice", price: "140", type: "non-veg" }
            ]
        }]
    },
    sandwich: {
        title: "🥪 Sandwich",
        image: "images/sandwich.jpg",
        sections: [{
            title: "Quick Bites",
            items: [
                { name: "Veg Sandwich", price: "100", type: "veg" },
                { name: "Cheese Sandwich", price: "140 / 150", type: "veg" },
                { name: "Chicken Sandwich", price: "160 / 180", type: "non-veg" },
                { name: "Butter Toast", price: "60", type: "veg" }
            ]
        }]
    },
    burgers: {
        title: "🍔 Burgers",
        image: "images/burger.jpg",
        sections: [{
            title: "Burgers",
            items: [
                { name: "Veg Burger", price: "50", type: "veg" },
                { name: "Veg Cheese Burger", price: "80", type: "veg" },
                { name: "Paneer Burger", price: "90", type: "veg" },
                { name: "Double Cheese GG Special", price: "120", type: "veg", ggSpecial: true }
            ]
        }]
    },
    pizza_veg: {
        title: "🍕 Veg Pizza (8 Inch)",
        image: "images/pizza.jpg",
        sections: [{
            title: "Pizzas",
            items: [
                { name: "Cheese Pizza", price: "120", type: "veg" },
                { name: "Cheese Corn", price: "180", type: "veg" },
                { name: "Chilli Paneer", price: "280", type: "veg" },
                { name: "Farm Fresh", price: "280", type: "veg" },
                { name: "Mix Veg Pizza", price: "280", type: "veg" },
                { name: "Mushroom Pizza", price: "280", type: "veg" },
                { name: "Ginger Garlic Special Pizza", price: "300", type: "veg", ggSpecial: true }
            ]
        }]
    },
    pizza_nonveg: {
        title: "🍕 Non-Veg Pizza (8 Inch)",
        image: "images/nonvegpizza.png",
        sections: [{
            title: "Pizzas",
            items: [
                { name: "Chicken Pizza", price: "300", type: "non-veg" },
                { name: "Classic Chicken Pizza", price: "380", type: "non-veg" },
                { name: "Mix Veg Special Pizza", price: "380", type: "non-veg" },
                { name: "Mutton Seekh Kabab Pizza", price: "380", type: "non-veg" },
                { name: "Hakka Chicken Pizza", price: "380", type: "non-veg" },
                { name: "Ginger Garlic Special Pizza (Fully Loaded)", price: "400", type: "non-veg", ggSpecial: true }
            ]
        }]
    },
    rolls: {
        title: "🌯 Rolls / Shawarma",
        image: "images/rolls.jpg",
        sections: [{
            title: "Rolls",
            items: [
                { name: "Veg Shingar", price: "180", type: "veg" },
                { name: "Corn Shingar", price: "200", type: "veg" },
                { name: "Frankie", price: "120", type: "veg" },
                { name: "Paneer Roll", price: "140", type: "veg" },
                { name: "Egg Roll", price: "160", type: "non-veg" },
                { name: "Chicken Roll", price: "170", type: "non-veg" },
                { name: "Mutton Seekh Roll", price: "220", type: "non-veg" },
                { name: "Chicken Seekh Roll", price: "180", type: "non-veg" },
                { name: "Tandoori Chicken Roll", price: "180", type: "non-veg" },
                { name: "Chicken Shawarma", price: "200", type: "non-veg" }
            ]
        }]
    },
    veg_snacks: {
        title: "🥟 Veg Snacks",
        image: "images/vegsnack.jpeg",
        sections: [{
            title: "Tikka & Chilly",
            items: [
                { name: "Paneer Tikka", price: "240", type: "veg" },
                { name: "Paneer Afghani Tikka", price: "250", type: "veg" },
                { name: "Paneer Malai Tikka", price: "260", type: "veg" },
                { name: "Mushroom Tikka", price: "220", type: "veg" },
                { name: "Mushroom Duplex", price: "240", type: "veg" },
                { name: "Spring Roll", price: "140", type: "veg" },
                { name: "Veg Manchurian", price: "180", type: "veg" },
                { name: "French Fries", price: "100", type: "veg" },
                { name: "Masala Fries", price: "130", type: "veg" },
                { name: "Hara Bara Kabab", price: "180", type: "veg" },
                { name: "Cheese Chilly", price: "220", type: "veg" },
                { name: "Mushroom Chilly", price: "200", type: "veg" },
                { name: "Paneer Pakoda", price: "180", type: "veg" },
                { name: "Paneer Pakoda Stuffed", price: "220", type: "veg" },
                { name: "Masala Champ", price: "170", type: "veg" },
                { name: "Malai Champ", price: "180", type: "veg" },
                { name: "Afghani Champ", price: "180", type: "veg" },
                { name: "Tawa Champ", price: "160", type: "veg" },
                { name: "Veg Cutlet", price: "160", type: "veg" },
                { name: "Paneer Cutlet", price: "220", type: "veg" },
                { name: "Chana Masala", price: "150", type: "veg" },
                { name: "Peanut Masala", price: "120", type: "veg" },
                { name: "Corn Salt & Pepper", price: "180", type: "veg" },
                { name: "Crispy Corn", price: "180", type: "veg" },
                { name: "Honey Chilli Potato", price: "180", type: "veg" },
                { name: "Honey Chilli Cauliflower", price: "220", type: "veg" }
            ]
        }]
    },
    nonveg_snacks: {
        title: "🍗 Non-Veg Snacks",
        image: "images/nonvegsnack.jpg",
        sections: [{
            title: "Tandoori & Fried",
            items: [
                { name: "Tandoori Chicken", price: "300 / 580", type: "non-veg" },
                { name: "Afghani Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Chicken Tikka", price: "300", type: "non-veg" },
                { name: "Chicken Malai Tikka", price: "340", type: "non-veg" },
                { name: "Chicken Haryali Tikka", price: "320", type: "non-veg" },
                { name: "Chilly Chicken", price: "300 / 580", type: "non-veg" },
                { name: "Chicken Manchurian", price: "300", type: "non-veg" },
                { name: "Chicken 65", price: "320", type: "non-veg" },
                { name: "Lemon Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Garlic Fried Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Fried Chicken", price: "300 / 580", type: "non-veg" },
                { name: "Garlic Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Shezwan Chicken", price: "340 / 610", type: "non-veg" },
                { name: "Chicken Pakoda", price: "320 / 600", type: "non-veg" },
                { name: "Fried Chicken Wings", price: "220", type: "non-veg" },
                { name: "GG Special Chicken Wings", price: "240", type: "non-veg", ggSpecial: true },
                { name: "Fish Tikka", price: "450", type: "non-veg" },
                { name: "Fish Achari Tikka", price: "450", type: "non-veg" },
                { name: "Fish Amritsari", price: "360", type: "non-veg" },
                { name: "Fish Lahsuni", price: "480", type: "non-veg" },
                { name: "Spicy Wings Fried", price: "200", type: "non-veg" },
                { name: "Spicy Wings Boiled in Sauce", price: "250", type: "non-veg" },
                { name: "Mutton Seekh Kabab", price: "400", type: "non-veg" }
            ]
        }]
    },
    veg_main: {
        title: "🍲 Veg Main Course",
        image: "images/vegmaincourse.jpg",
        sections: [{
            title: "Curries",
            items: [
                { name: "Dal Makhani", price: "180", type: "veg" },
                { name: "Dal Tadka", price: "160", type: "veg" },
                { name: "Rajma Rasila", price: "220", type: "veg" },
                { name: "Mix Veg", price: "180", type: "veg" },
                { name: "Dum Aloo", price: "180", type: "veg" },
                { name: "Shahi Paneer", price: "220", type: "veg" },
                { name: "Kadai Paneer", price: "220", type: "veg" },
                { name: "Paneer Butter Masala", price: "240", type: "veg" },
                { name: "Paneer Do Pyaza", price: "220", type: "veg" },
                { name: "Matar Paneer", price: "220", type: "veg" },
                { name: "Paneer Lababdar", price: "240", type: "veg" },
                { name: "Palak Paneer", price: "220", type: "veg" },
                { name: "Mushroom Masala", price: "240", type: "veg" },
                { name: "Mushroom Matar", price: "220", type: "veg" },
                { name: "Malai Kofta", price: "260", type: "veg" },
                { name: "Cheese Methi Malai", price: "280", type: "veg" }
            ]
        }]
    },
    nonveg_main: {
        title: "🍗 Non-Veg Main Course",
        image: "images/nonvegmaincourse.jpg",
        sections: [{
            title: "Curries",
            items: [
                { name: "Butter Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Kadai Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Masala Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Rara Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Dahi Malai Chicken", price: "330 / 600", type: "non-veg" },
                { name: "Chicken Tikka Butter Masala", price: "360 / 640", type: "non-veg" },
                { name: "Chicken Do Pyaza", price: "330 / 600", type: "non-veg" },
                { name: "Handi Chicken", price: "340 / 600", type: "non-veg" },
                { name: "Chicken Lababdar", price: "340 / 600", type: "non-veg" },
                { name: "Mutton Rara", price: "300 / 600", type: "non-veg" },
                { name: "GG Special Khatta Mutton", price: "360 / 640", type: "non-veg", ggSpecial: true },
                { name: "GG Special Fish Curry", price: "380", type: "non-veg", ggSpecial: true },
                { name: "Egg Curry (3 Eggs)", price: "200", type: "non-veg" }
            ]
        }]
    },
    rice_biryani: {
        title: "🍚 Rice / Biryani",
        image: "images/rice.png",
        sections: [{
            title: "Rice",
            items: [
                { name: "Plain Rice", price: "80", type: "veg" },
                { name: "Jeera Rice", price: "90", type: "veg" },
                { name: "Veg Biryani", price: "280", type: "veg" },
                { name: "Chicken Biryani", price: "360", type: "non-veg" },
                { name: "Mutton Biryani", price: "460", type: "non-veg" },
                { name: "Parda Biryani", price: "580", type: "non-veg" },
                { name: "Egg Biryani", price: "260", type: "non-veg" }
            ]
        }]
    },
    salad_raita: {
        title: "🥗 Salad / Raita",
        image: "images/salad.jpg",
        sections: [{
            title: "Sides",
            items: [
                { name: "Green Salad", price: "60", type: "veg" },
                { name: "Mix Veg Raita", price: "100", type: "veg" },
                { name: "Boondi Raita", price: "100", type: "veg" },
                { name: "Roasted Papad", price: "20", type: "veg" }
            ]
        }]
    },
    dessert: {
        title: "🍨 Dessert",
        image: "images/dessert.jpg",
        sections: [{
            title: "Sweets",
            items: [
                { name: "Gulab Jamun Hot", price: "60", type: "veg" },
                { name: "Ice Cream", price: "60", type: "veg" },
                { name: "Gulab Jamun with Ice Cream", price: "100", type: "veg" }
            ]
        }]
    }
};

const homeView = document.getElementById('home-view');
const categoryView = document.getElementById('category-view');
const categoryGrid = document.getElementById('category-grid');
const itemsContainer = document.getElementById('items-container');
const categoryTitle = document.getElementById('category-title');
const backBtn = document.getElementById('back-btn');
const searchInput = document.getElementById('menu-search');

function init() {
    renderCategories(menu);
    backBtn.onclick = () => history.back();

    searchInput.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = {};
        for (const key in menu) {
            const hasItems = menu[key].sections.some(s => s.items.some(i => i.name.toLowerCase().includes(term)));
            if (hasItems) filtered[key] = menu[key];
        }
        renderCategories(filtered);
    };

    window.onpopstate = (e) => {
        if (e.state && e.state.view === 'category') renderCategoryItems(e.state.key);
        else showHome();
    };
}

function renderCategories(data) {
    categoryGrid.innerHTML = '';
    for (const key in data) {
        const cat = data[key];
        const card = document.createElement('div');
        card.className = 'category-card';
        card.onclick = () => {
            history.pushState({ view: 'category', key: key }, "", `#${key}`);
            renderCategoryItems(key);
        };
        card.innerHTML = `<div class="category-bg" style="background-image: url('${cat.image}')"></div><div class="category-overlay"><span>${cat.title}</span></div>`;
        categoryGrid.appendChild(card);
    }
}

function renderCategoryItems(key) {
    const data = menu[key];
    categoryTitle.textContent = data.title;
    let html = '';
    data.sections.forEach(sec => {
        html += `<div class="menu-section"><h3 class="section-title">${sec.title}</h3>`;
        sec.items.forEach(item => {
            const isGG = item.ggSpecial ? 'gg-special-item' : '';
            const tag = item.tag ? `<span style="background:#e63946;color:#fff;font-size:0.6rem;padding:2px 6px;border-radius:4px;margin-left:5px;">${item.tag}</span>` : '';
            html += `<div class="item-row ${isGG}"><div class="item-left"><div class="indicator ${item.type}"></div><span class="item-name">${item.name} ${tag}</span></div><div class="item-price">₹${item.price}</div></div>`;
        });
        html += `</div>`;
    });
    itemsContainer.innerHTML = html;
    homeView.style.display = 'none';
    categoryView.style.display = 'block';
    setTimeout(() => { categoryView.style.opacity = '1'; }, 50);
}

function showHome() {
    categoryView.style.opacity = '0';
    setTimeout(() => {
        categoryView.style.display = 'none';
        homeView.style.display = 'block';
    }, 300);
}

document.addEventListener('DOMContentLoaded', init);