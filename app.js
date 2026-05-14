const PRODUCTS_PER_PAGE = 8;

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryList = document.getElementById('categoryList');
const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');
const resetFilters = document.getElementById('resetFilters');
const resultsInfo = document.getElementById('resultsInfo');
const paginationEl = document.getElementById('pagination');

const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const closeCart = document.getElementById('closeCart');
const clearCart = document.getElementById('clearCart');
const checkoutBtn = document.getElementById('checkoutBtn');

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const shopAll = document.getElementById('shopAll');

let books = [];
let filtered = [];
let currentPage = 1;
let currentCategory = 'all';
let cart = loadCartFromStorage();

// Load dữ liệu
async function loadBooks(){
    try {
        const res = await fetch('books.json');
        if(!res.ok) throw new Error('Fetch failed');
        books = await res.json();
    } catch (e) {
        console.warn('Không thể load books.json, dùng dữ liệu mặc định', e);
        books = fallbackData();
    }
    populateCategories();
    applyFilters();
}

// Fallback data
function fallbackData(){
    return [
        {"id":1,"title":"Người Đàn Ông Mang Tên OVE","author":"Fredrik Backman","category":"Văn học","price":120000,"rating":4.6,"desc":"Người Đàn Ông Mang Tên Ove kể về Ove, một người đàn ông góa vợ khó tính, sống cô độc và mất hết ý nghĩa cuộc đời sau khi vợ qua đời. Ông nhiều lần muốn tự tử để được gặp lại vợ, nhưng luôn bị cuộc sống và những người hàng xóm mới vô tình cản trở. Qua những tình huống hài hước và cảm động, Ove dần mở lòng, kết nối với mọi người và tìm lại lý do để tiếp tục sống. Cuốn sách truyền tải thông điệp ấm áp về tình người, sự cảm thông và khả năng chữa lành của tình yêu thương.","stock":10},
        {"id":2,"title":"Quản Lý Công Nghệ Thông Tin Trong Y Tế - Chiến Lược, Tầm Nhìn Và Kỹ Năng","author":"Susan T. Snedaker","category":"CNTT","price":199000,"rating":4.8,"desc":"Quản Lý Công Nghệ Thông Tin Trong Y Tế - Chiến Lược, Tầm Nhìn Và Kỹ Năng là cuốn sách hướng dẫn quản lý và lãnh đạo công nghệ thông tin trong ngành y tế trong thời đại số hóa. Sách tập trung vào việc xây dựng chiến lược CNTT gắn với mục tiêu tổ chức, quản trị rủi ro, bảo mật thông tin, lãnh đạo đội ngũ và ứng dụng đổi mới, Lean IT để nâng cao hiệu quả chăm sóc sức khỏe. Ngoài lý thuyết, sách còn cung cấp công cụ thực hành và tình huống thực tế giúp nhà quản lý tạo giá trị cho bệnh nhân và hệ thống y tế.","stock":5},
        {"id":3,"title":"The Design Thinking Playbook- Thực Hành Tư Duy Thiết Kế","author":"Michael Patrick Larry, Lewrick Link Leifer","category":"Thiết kế","price":85000,"rating":4.2,"desc":"Thực Hành Tư Duy Thiết Kế là cuốn sách hướng dẫn cách áp dụng tư duy thiết kế (Design Thinking) vào giải quyết vấn đề và đổi mới sáng tạo trong tổ chức. Sách giúp cá nhân và doanh nghiệp hiểu cách lấy khách hàng làm trung tâm, sử dụng các công cụ và phương pháp thiết kế để phát triển sản phẩm, dịch vụ và thúc đẩy chuyển đổi số. Nội dung kết hợp giữa lý thuyết hiện đại từ trường d.school của Stanford University và các ví dụ thực tiễn, đồng thời liên kết tư duy thiết kế với tư duy hệ thống và phân tích dữ liệu lớn.","stock":8},
        {"id":4,"title":"Kinh Tế Học - Khái Lược Những Tư Tưởng Lớn (Tái Bản 2023)","author":"DK","category":"Kinh tế","price":145000,"rating":4.1,"desc":"Kinh Tế Học - Khái Lược Những Tư Tưởng Lớn là cuốn sách giới thiệu những khái niệm và học thuyết kinh tế quan trọng theo cách ngắn gọn, dễ hiểu và trực quan. Sách giải thích các vấn đề như khủng hoảng kinh tế, tiền tệ, thuế và cách kinh tế học ảnh hưởng đến đời sống hằng ngày. Với văn phong đơn giản, biểu đồ minh họa và các trích dẫn nổi bật, cuốn sách giúp người đọc tiếp cận kiến thức kinh tế một cách thú vị và dễ nhớ, phù hợp cho người mới bắt đầu tìm hiểu lĩnh vực này.","stock":3},
        {"id":5,"title":"Ngưng Bắt Nạt","author":"Julie - Andrew Matthews","category":"Thiếu nhi","price":45000,"rating":4.7,"desc":"Ngưng Bắt Nạt là cuốn sách nói về thực trạng bắt nạt và những hậu quả tiêu cực mà nó gây ra đối với tâm lý, cảm xúc và cuộc sống của con người. Tác phẩm xem bắt nạt như một vấn đề xã hội nghiêm trọng có thể dẫn đến bạo lực học đường, bạo lực giới và bạo lực gia đình nếu không được quan tâm đúng mức. Đồng thời, sách cũng đưa ra những giải pháp và phương pháp giúp mỗi người nhận biết, phòng tránh và góp phần xây dựng môi trường sống tích cực, an toàn hơn.","stock":20},
        {"id":6,"title":"Clean Code - Mã Sạch Và Con Đường Trở Thành Lập Trình Viên Giỏi (Tái Bản 2023)","author":"Nguyễn Văn Trung","category":"CNTT","price":129000,"rating":4.5,"desc":"Clean Code là cuốn sách nổi tiếng về lập trình, hướng dẫn cách viết mã nguồn rõ ràng, dễ hiểu, dễ bảo trì và chuyên nghiệp. Tác giả chia sẻ nhiều kinh nghiệm thực tế giúp lập trình viên hiểu các nguyên tắc viết “mã sạch”, cải thiện chất lượng code và tư duy phát triển phần mềm. Sách gồm ba phần: giới thiệu nguyên tắc viết code sạch, các ví dụ refactor mã nguồn thực tế và tập hợp những dấu hiệu nhận biết mã kém chất lượng. Đây được xem là một trong những cuốn sách quan trọng dành cho lập trình viên muốn nâng cao kỹ năng và tư duy nghề nghiệp.","stock":7},
        {"id":7,"title":"100 Ý Tưởng Kinh Doanh Tuyệt Hay (Tái Bản)","author":"Jeremy Kourdi","category":"Kinh doanh","price":99000,"rating":4.0,"desc":"100 Ý Tưởng Kinh Doanh Tuyệt Hay là cuốn sách tổng hợp nhiều ý tưởng kinh doanh sáng tạo và thực tiễn dành cho những người muốn khởi nghiệp hoặc phát triển doanh nghiệp. Sách trình bày các mô hình kinh doanh thành công, cách tạo lợi thế cạnh tranh, thu hút khách hàng và phát triển thương hiệu thông qua những ví dụ dễ hiểu và gần gũi.","stock":6},
        {"id":8,"title":"Sở Hữu Hay Hiện Hữu","author":"Erich Fromm","category":"Nghệ thuật","price":175000,"rating":4.3,"desc":"Sở Hữu Hay Hiện Hữu là tác phẩm triết học - tâm lý học nổi tiếng của Erich Fromm, bàn về hai cách sống của con người: “sở hữu” và “hiện hữu”. Tác giả cho rằng xã hội hiện đại đang quá đề cao việc sở hữu vật chất, địa vị và quyền lực, khiến con người trở nên tham lam, cô đơn và mất đi hạnh phúc thật sự. Ngược lại, lối sống “hiện hữu” tập trung vào trải nghiệm, yêu thương, sáng tạo và sống đúng với bản chất của mình. Thông qua những phân tích sâu sắc về tâm lý, văn hóa và xã hội, cuốn sách khuyến khích con người thay đổi cách nhìn về thành công và ý nghĩa cuộc sống, hướng đến một cuộc sống tự do, nhân văn và hạnh phúc hơn.","stock":4},
        {"id":9,"title":"Xây Dựng Kế Hoạch Kinh Doanh Và Marketing Cho Người Mới Bắt Đầu","author":"Brian Tracy","category":"Kinh doanh","price":89000,"rating":3.9,"desc":"Xây Dựng Kế Hoạch Kinh Doanh Và Marketing Cho Người Mới Bắt Đầu là cuốn sách dành cho những người mới bước vào lĩnh vực kinh doanh, giúp người đọc hiểu cách xây dựng kế hoạch kinh doanh và chiến lược marketing bài bản. Sách hướng dẫn từ việc xác định mục tiêu, phân tích thị trường, khách hàng, đối thủ cạnh tranh đến cách xây dựng thương hiệu, quảng bá sản phẩm và quản lý tài chính cơ bản.","stock":9},
        {"id":10,"title":"Ứng Dụng AI Trong Công Việc","author":"Weilan Wenhua","category":"CNTT","price":159000,"rating":4.6,"desc":"Ứng Dụng AI Trong Công Việc là cuốn sách hướng dẫn cách áp dụng trí tuệ nhân tạo vào công việc văn phòng và sáng tạo nội dung. Sách giới thiệu 38 công cụ AI hỗ trợ viết văn bản, xử lý Excel, tạo PowerPoint, thiết kế hình ảnh, làm âm thanh - video và hỗ trợ lập trình. Nội dung tập trung vào thực hành từng bước, dễ học và dễ áp dụng, phù hợp cả với người chưa có nền tảng AI. Với nhiều ví dụ minh họa và bài thực hành thực tế, sách giúp người đọc nâng cao hiệu suất làm việc và thích nghi với môi trường công nghệ hiện đại.","stock":5}

    ];
}

// Populate danh mục
function populateCategories(){
    const cats = ['all', ...Array.from(new Set(books.map(b => b.category)))];
    categoryList.innerHTML = '';
    cats.forEach(cat => {
        const li = document.createElement('li');
        li.textContent = cat === 'all' ? 'Tất cả' : cat;
        li.dataset.cat = cat;
        if(cat === 'all') li.classList.add('active');
        li.addEventListener('click', () => {
        document.querySelectorAll('#categoryList li').forEach(n=>n.classList.remove('active'));
        li.classList.add('active');
        currentCategory = cat;
        currentPage = 1;
        applyFilters();
        });
        categoryList.appendChild(li);
    });
}

// Tìm kiếm, lọc, sắp xếp
function applyFilters(){
    const q = searchInput.value.trim().toLowerCase();
    const price = priceFilter.value;
    const sort = sortSelect.value;

    filtered = books.filter(b => {
        const matchQ = q === '' || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
        const matchCat = currentCategory === 'all' || b.category === currentCategory;
        let matchPrice = true;
        if(price === 'under50') matchPrice = b.price < 50000;
        if(price === '50-150') matchPrice = b.price >= 50000 && b.price <= 150000;
        if(price === 'over150') matchPrice = b.price > 150000;
        return matchQ && matchCat && matchPrice;
    });

    if(sort === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
    if(sort === 'price-desc') filtered.sort((a,b)=>b.price-a.price);
    if(sort === 'rating-desc') filtered.sort((a,b)=>b.rating-b.rating?b.rating-a.rating:0);

    renderPage(currentPage);
}

// Render trang hiện tại
function renderPage(page){
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / PRODUCTS_PER_PAGE));
    if(page > pages) page = pages;
    currentPage = page;

    const start = (page - 1) * PRODUCTS_PER_PAGE;
    const pageItems = filtered.slice(start, start + PRODUCTS_PER_PAGE);

    productsGrid.innerHTML = '';
    resultsInfo.textContent = `${total} kết quả`;

    if(pageItems.length === 0){
        productsGrid.innerHTML = '<p>Không có sản phẩm phù hợp.</p>';
    } else {
        pageItems.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-cover">${p.cover ? `<img src="${p.cover}" alt="${escapeHtml(p.title)}">` : 'Ảnh'}</div>
            <h3 class="product-title">${escapeHtml(p.title)}</h3>
            <div class="product-author">${escapeHtml(p.author)}</div>
            <div class="product-meta">
            <div>
                <div class="price">${formatCurrency(p.price)}</div>
                <div class="muted"> ${p.rating}</div>
            </div>
            <div>
                <button class="btn small" data-id="${p.id}" data-action="detail">Chi tiết</button>
                <button class="btn small primary" data-id="${p.id}" data-action="add">Thêm</button>
            </div>
            </div>
        `;
        productsGrid.appendChild(card);
        });
    }

    renderPagination(pages);
}

// Pagination
function renderPagination(pages){
    paginationEl.innerHTML = '';
    for(let i=1;i<=pages;i++){
        const btn = document.createElement('button');
        btn.className = 'page-btn' + (i===currentPage ? ' active' : '');
        btn.textContent = i;
        btn.addEventListener('click', ()=> renderPage(i));
        paginationEl.appendChild(btn);
    }
}

// Event delegation cho productsGrid
productsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if(!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    const book = books.find(b => b.id === id);
    if(action === 'add') addToCart(book);
    if(action === 'detail') openModal(book);
});

// Modal
function openModal(book){
    modalContent.innerHTML = `
        <div style="display:flex;gap:16px;align-items:flex-start">
        <div style="width:220px;height:300px;background:#f7f7f7;border-radius:8px;display:flex;align-items:center;justify-content:center">${book.cover ? `<img src="${book.cover}" alt="${escapeHtml(book.title)}">` : 'Ảnh'}</div>
        <div style="flex:1">
            <h2>${escapeHtml(book.title)}</h2>
            <div class="muted">Tác giả: ${escapeHtml(book.author)} • Thể loại: ${escapeHtml(book.category)}</div>
            <p style="margin-top:12px"><strong>Giá:</strong> ${formatCurrency(book.price)}</p>
            <p><strong>Đánh giá:</strong> ${book.rating}</p>
            <p style="margin-top:8px">${escapeHtml(book.desc || 'Không có mô tả')}</p>
            <div style="margin-top:12px">
            <button id="modalAdd" class="btn primary">Thêm vào giỏ</button>
            <button id="modalCloseBtn" class="btn">Đóng</button>
            </div>
        </div>
        </div>
    `;
    modal.classList.remove('hidden');

    document.getElementById('modalAdd').addEventListener('click', () => {
        addToCart(book);
        modal.classList.add('hidden');
    });
    document.getElementById('modalCloseBtn').addEventListener('click', () => modal.classList.add('hidden'));
}

// Giỏ hàng
function loadCartFromStorage(){
    try {
        const raw = localStorage.getItem('bh_cart_v1');
        return raw ? JSON.parse(raw) : {};
    } catch(e){
        return {};
    }
    }
    function saveCartToStorage(){
    localStorage.setItem('bh_cart_v1', JSON.stringify(cart));
}

function addToCart(book){
    if(!book) return;
    if(!cart[book.id]) cart[book.id] = {...book, qty:0};
    if(cart[book.id].qty >= (book.stock || 9999)){
        alert('Vượt quá tồn kho');
        return;
    }
    cart[book.id].qty += 1;
    saveCartToStorage();
    updateCartUI();
}

function removeFromCart(id){
    delete cart[id];
    saveCartToStorage();
    updateCartUI();
}

function changeQty(id, delta){
    if(!cart[id]) return;
    cart[id].qty += delta;
    if(cart[id].qty <= 0) removeFromCart(id);
    saveCartToStorage();
    updateCartUI();
}

function updateCartUI(){
    const items = Object.values(cart);
    const totalQty = items.reduce((s,i)=>s+i.qty,0);
    cartCount.textContent = totalQty;
    cartItemsEl.innerHTML = '';
    let total = 0;
    if(items.length === 0){
        cartItemsEl.innerHTML = '<p>Giỏ hàng trống.</p>';
    } else {
        items.forEach(it => {
        total += it.price * it.qty;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="meta">
            <div><strong>${escapeHtml(it.title)}</strong></div>
            <div class="muted">${escapeHtml(it.author)}</div>
            <div>${formatCurrency(it.price)} x ${it.qty}</div>
            </div>
            <div>
            <button class="btn small" data-id="${it.id}" data-action="dec">-</button>
            <button class="btn small" data-id="${it.id}" data-action="inc">+</button>
            <button class="btn small" data-id="${it.id}" data-action="del">x</button>
            </div>
        `;
        cartItemsEl.appendChild(el);
        });
    }
    cartTotalEl.textContent = formatCurrency(total);
}

// Event delegation cho cart items
cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if(!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    if(action === 'dec') changeQty(id, -1);
    if(action === 'inc') changeQty(id, 1);
    if(action === 'del') removeFromCart(id);
});

// UI events
searchBtn.addEventListener('click', ()=> { currentPage = 1; applyFilters(); });
searchInput.addEventListener('keydown', (e)=> { if(e.key === 'Enter'){ currentPage = 1; applyFilters(); }});
priceFilter.addEventListener('change', ()=> { currentPage = 1; applyFilters(); });
sortSelect.addEventListener('change', ()=> { currentPage = 1; applyFilters(); });
resetFilters.addEventListener('click', ()=> {
    searchInput.value = '';
    priceFilter.value = 'all';
    sortSelect.value = 'default';
    currentCategory = 'all';
    document.querySelectorAll('#categoryList li').forEach(n=>n.classList.remove('active'));
    document.querySelector('#categoryList li[data-cat="all"]').classList.add('active');
    currentPage = 1;
    applyFilters();
});

cartBtn.addEventListener('click', ()=> cartPanel.classList.toggle('hidden'));
closeCart.addEventListener('click', ()=> cartPanel.classList.add('hidden'));
clearCart.addEventListener('click', ()=> { cart = {}; saveCartToStorage(); updateCartUI(); });
checkoutBtn.addEventListener('click', ()=> {
    const items = Object.values(cart);
    if(items.length === 0){ alert('Giỏ hàng trống'); return; }
    alert('Thanh toán thành công. Cảm ơn quý khách đã ủng hộ! ^^');
    cart = {}; saveCartToStorage(); updateCartUI(); cartPanel.classList.add('hidden');
});

modalClose.addEventListener('click', ()=> modal.classList.add('hidden'));
modal.addEventListener('click', (e)=> { if(e.target === modal) modal.classList.add('hidden'); });

shopAll.addEventListener('click', ()=> {
    currentCategory = 'all';
    document.querySelectorAll('#categoryList li').forEach(n=>n.classList.remove('active'));
    document.querySelector('#categoryList li[data-cat="all"]').classList.add('active');
    applyFilters();
});

// Helpers
function formatCurrency(n){
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + ' ₫';
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, (m)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }

// Init
updateCartUI();
loadBooks();


