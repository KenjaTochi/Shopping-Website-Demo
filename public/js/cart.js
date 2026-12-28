const CART_STORAGE_KEY = 'shopping-cart-items';

function parsePrice(price)
{
    if (typeof price === 'number')
    {
        return price;
    }

    const parsed = parseFloat(String(price).replace(/[^0-9.]/g, ''));
    return isNaN(parsed) ? 0 : parsed;
}

function getCartItems()
{
    try
    {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        const items = stored ? JSON.parse(stored) : [];
        return Array.isArray(items) ? items : [];
    }
    catch (error)
    {
        console.error('Failed to read cart:', error);
        return [];
    }
}

function saveCartItems(items)
{
    try
    {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
    catch (error)
    {
        console.error('Failed to save cart:', error);
    }
}

function getCartData()
{
    const items = getCartItems();
    const total = items.reduce((sum, item) =>
    {
        return sum + parsePrice(item.price) * (item.quantity || 1);
    }, 0);

    return { items, total };
}

function renderCart(cartData)
{
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalContainer = document.getElementById('cart-total');

    if (!cartItemsContainer || !cartTotalContainer)
    {
        return;
    }

    cartItemsContainer.innerHTML = '';

    if (!cartData.items || cartData.items.length === 0)
    {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        cartTotalContainer.textContent = '';
        return;
    }

    const ul = document.createElement('ul');
    ul.classList.add('cart-list');

    cartData.items.forEach(item =>
    {
        const li = document.createElement('li');
        li.classList.add('cart-item');

        const nameDiv = document.createElement('div');
        nameDiv.textContent = item.name;
        nameDiv.classList.add('item-name');
        li.appendChild(nameDiv);

        const qtyContainer = document.createElement('div');
        qtyContainer.classList.add('qty-container');

        const minusBtn = document.createElement('button');
        minusBtn.textContent = '-';
        minusBtn.classList.add('qty-btn');
        minusBtn.onclick = () =>
        {
            if (item.quantity > 1)
            {
                updateCartQuantity(item.id, item.quantity - 1);
            }
        };

        const qtyDisplay = document.createElement('span');
        qtyDisplay.textContent = item.quantity;
        qtyDisplay.classList.add('qty-display');

        const plusBtn = document.createElement('button');
        plusBtn.textContent = '+';
        plusBtn.classList.add('qty-btn');
        plusBtn.onclick = () =>
        {
            updateCartQuantity(item.id, item.quantity + 1);
        };

        const priceSpan = document.createElement('span');
        priceSpan.textContent = `$${parsePrice(item.price).toFixed(2)}`;
        priceSpan.classList.add('item-price');

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn');
        removeBtn.onclick = () =>
        {
            removeProductFromCart(item.id);
        };

        qtyContainer.appendChild(minusBtn);
        qtyContainer.appendChild(qtyDisplay);
        qtyContainer.appendChild(plusBtn);
        qtyContainer.appendChild(priceSpan);

        li.appendChild(qtyContainer);

        const removeContainer = document.createElement('div');
        removeContainer.classList.add('remove-container');
        removeContainer.appendChild(removeBtn);
        li.appendChild(removeContainer);

        const lineTotal = document.createElement('div');
        lineTotal.textContent = `Total: $${(parsePrice(item.price) * item.quantity).toFixed(2)}`;
        lineTotal.classList.add('line-total');
        li.appendChild(lineTotal);

        ul.appendChild(li);
    });

    cartItemsContainer.appendChild(ul);

    cartTotalContainer.textContent = `Total: $${cartData.total.toFixed(2)}`;
}

function loadCart()
{
    renderCart(getCartData());
}

function addProductToCart(productId, quantity = 1)
{
    const product = app.pageModel.getProductById(productId);
    if (!product)
    {
        console.error('Product not found:', productId);
        return;
    }

    const items = getCartItems();
    const existing = items.find(item => String(item.id) === String(product.id));

    if (existing)
    {
        existing.quantity += quantity;
    }
    else
    {
        items.push(
        {
            id: product.id,
            name: product.name,
            price: parsePrice(product.price),
            quantity: quantity
        });
    }

    saveCartItems(items);
    renderCart(getCartData());
}

function updateCartQuantity(productId, quantity)
{
    const items = getCartItems();
    const item = items.find(item => String(item.id) === String(productId));

    if (!item || quantity < 1)
    {
        return;
    }

    item.quantity = quantity;
    saveCartItems(items);
    renderCart(getCartData());
}

function removeProductFromCart(productId)
{
    const items = getCartItems().filter(item => String(item.id) !== String(productId));
    saveCartItems(items);
    renderCart(getCartData());
}

loadCart();
