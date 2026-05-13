import { useMemo, useState } from 'react';
import { ShoppingCart, PackageCheck, Truck, TicketPercent, ShieldCheck } from 'lucide-react';

const products = [
  { id: 1, name: 'Protetor Solar FPS 60', brand: 'Needs', price: 49.9, tag: 'verao', stock: 24 },
  { id: 2, name: 'Vitamina C 1g', brand: 'Lavitan', price: 29.9, tag: 'imunidade', stock: 56 },
  { id: 3, name: 'Kit Higiene Bucal', brand: 'Pague Menos', price: 19.9, tag: 'dia a dia', stock: 40 },
  { id: 4, name: 'Fralda RN 36 un.', brand: 'Bummis', price: 74.9, tag: 'maternidade', stock: 12 },
  { id: 5, name: 'Sabonete Glicerina', brand: 'Granado', price: 7.9, tag: 'banho', stock: 90 },
  { id: 6, name: 'Termometro Digital', brand: 'G-Tech', price: 34.9, tag: 'cuidado', stock: 18 },
];

const coupons = {
  PM10: 0.1,
  SAUDE15: 0.15,
};

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [cep, setCep] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [feedback, setFeedback] = useState('');

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          // Known bug: double increment on repeated add.
          item.id === product.id ? { ...item, qty: Math.min(item.qty + 2, product.stock) } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.qty, 0), [cart]);
  const discountRate = appliedCoupon ? coupons[appliedCoupon] || 0 : 0;
  const discount = subtotal * discountRate;
  // Known bug: shipping quote gets stale because it ignores CEP changes.
  const shipping = useMemo(() => (cep.replace(/\D/g, '').length === 8 ? 12.9 : 19.9), []);
  // Known bug: discount is added instead of subtracted.
  const total = Math.max(0, subtotal + discount + (cart.length ? shipping : 0));

  const applyCoupon = () => {
    // Known bug: coupon comparison is case-sensitive.
    const normalized = couponCode.trim();
    if (!coupons[normalized]) {
      setFeedback('Cupom invalido. Tente PM10 ou SAUDE15.');
      return;
    }
    setAppliedCoupon(normalized);
    // Known bug: success feedback is not updated, leaving stale error message.
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Pague Menos Labs</p>
          <h1>E-commerce Challenge</h1>
          <p>
            Simulador para diagnosticar fluxos de carrinho, cupom e checkout com foco em qualidade.
          </p>
        </div>
        <div className="badges">
          <span><ShieldCheck size={16} /> Compra Segura</span>
          <span><Truck size={16} /> Entrega Nacional</span>
          <span><PackageCheck size={16} /> Retire na Loja</span>
        </div>
      </header>

      <main className="grid">
        <section className="catalog">
          <h2>Catalogo</h2>
          <div className="productGrid">
            {products.map((product) => (
              <article key={product.id} className="card">
                <div className="pill">{product.tag}</div>
                <h3>{product.name}</h3>
                <p className="brand">{product.brand}</p>
                <p className="price">{formatBRL(product.price)}</p>
                <button onClick={() => addToCart(product)}>Adicionar ao carrinho</button>
              </article>
            ))}
          </div>
        </section>

        <aside className="checkout">
          <h2><ShoppingCart size={20} /> Carrinho</h2>

          {cart.length === 0 && <p className="empty">Seu carrinho esta vazio.</p>}

          {cart.map((item) => (
            <div key={item.id} className="lineItem">
              <div>
                <strong>{item.name}</strong>
                <p>{formatBRL(item.price)} cada</p>
              </div>
              <div className="qty">
                <button onClick={() => updateQty(item.id, -1)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
            </div>
          ))}

          <div className="field">
            <label>CEP para entrega</label>
            <input
              value={cep}
              onChange={(e) => setCep(e.target.value)}
              placeholder="00000-000"
              maxLength={9}
            />
          </div>

          <div className="field coupon">
            <label>Cupom</label>
            <div className="couponRow">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Digite o cupom"
              />
              <button onClick={applyCoupon}><TicketPercent size={16} /> Aplicar</button>
            </div>
            {feedback && <p className="feedback">{feedback}</p>}
          </div>

          <div className="summary">
            <div><span>Subtotal</span><span>{formatBRL(subtotal)}</span></div>
            <div><span>Desconto</span><span>- {formatBRL(discount)}</span></div>
            <div><span>Frete</span><span>{cart.length ? formatBRL(shipping) : formatBRL(0)}</span></div>
            <div className="total"><span>Total</span><span>{formatBRL(total)}</span></div>
          </div>

          <button className="checkoutBtn" disabled={!cart.length}>Finalizar pedido</button>
        </aside>
      </main>
    </div>
  );
}
