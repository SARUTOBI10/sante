import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Leaf, Menu, MessageCircle, Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react'

type Category = 'Tous' | 'Nutrition' | 'Santé' | 'Maison'

type Product = {
  name: string
  category: Category
  image: string
  type: string
  format: string
  description: string
  details: string[]
}

type CartItem = Product & { quantity: number }

const WHATSAPP_NUMBER = '2250505614765'
const publicImage = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`

const products: Product[] = [
  { name: 'Tre-en-en', category: 'Nutrition', image: publicImage('tre-en-en.jpg'), type: 'Complément alimentaire', format: '60 capsules', description: 'Concentrés de céréales de blé, de riz et de soja.', details: ['La boîte indique un profil complet de lipides et de stérols provenant du blé, du riz et du soja.', 'Complément alimentaire. Respectez les instructions figurant sur l’emballage.'] },
  { name: 'Pro Vitality', category: 'Nutrition', image: publicImage('pro-vitality.jpg'), type: 'Nutrition quotidienne', format: '30 sachets', description: 'Une formule de nutrition à base d’aliments complets, en sachets individuels.', details: ['Présenté sur l’emballage comme une nutrition quotidienne à base d’aliments complets.', 'Les sachets individuels facilitent le rangement et le transport.', 'Complément alimentaire. Respectez les instructions figurant sur l’emballage.'] },
  { name: 'Omega-3', category: 'Santé', image: publicImage('omega-3.jpg'), type: 'Huile de poisson', format: '60 capsules', description: 'Huile de poisson concentrée contenant des acides gras oméga-3.', details: ['L’étiquette indique 153 mg d’EPA et 160 mg de DHA par portion de 2 capsules.', 'Complément alimentaire. Consultez l’étiquette pour les ingrédients et les conseils d’utilisation.'] },
  { name: 'Omega-3 Plus', category: 'Santé', image: publicImage('omega-3-plus.jpg'), type: 'Huile de poisson', format: '90 capsules', description: 'Huile de poisson concentrée avec des acides gras oméga-3.', details: ['L’étiquette indique 460 mg d’EPA et 480 mg de DHA par portion de 3 capsules.', 'Complément alimentaire. Consultez l’étiquette pour les ingrédients et les conseils d’utilisation.'] },
  { name: 'Carotenoid Complex', category: 'Santé', image: publicImage('carotenoid.jpg'), type: 'Complexe de caroténoïdes', format: '30 capsules', description: 'Complexe liposoluble présenté comme provenant de fruits et de légumes.', details: ['La composition précise et les conseils d’utilisation sont indiqués sur l’emballage.', 'Complément alimentaire. Respectez les instructions figurant sur l’emballage.'] },
  { name: 'Garlic Allium', category: 'Santé', image: publicImage('garlic-allium.jpg'), type: 'Complexe ail & allium', format: '60 comprimés', description: 'Complexe à base d’ail et de plantes du genre Allium.', details: ['Technologie de libération ciblée, selon l’emballage.', 'L’étiquette indique 4 200 µg d’allicine active.', 'Complément alimentaire. Consultez l’étiquette pour les conseils d’utilisation.'] },
  { name: 'LDC', category: 'Maison', image: publicImage('ldc.jpg'), type: 'Nettoyant concentré doux', format: '1 litre', description: 'Nettoyant concentré pour les tâches légères dans la maison, la cuisine et l’atelier.', details: ['Nettoyant polyvalent à diluer, selon les indications du fabricant.', 'Suivez le mode d’emploi et les précautions figurant sur l’étiquette.'] },
  { name: 'Care', category: 'Maison', image: publicImage('care.jpg'), type: 'Désinfectant concentré', format: '1 litre', description: 'Désinfectant concentré parfumé pour les surfaces de la maison.', details: ['L’emballage le décrit comme un désinfectant concentré à parfum frais.', 'Respectez les surfaces compatibles, le dosage et les précautions indiqués sur l’étiquette.'] },
  { name: 'Super 10 Fragranced', category: 'Maison', image: publicImage('super-10-fragranced.jpg'), type: 'Nettoyant multi-usage concentré', format: '1 litre', description: 'Nettoyant parfumé multi-usage pour l’intérieur et l’extérieur.', details: ['Produit concentré pour le nettoyage de différentes surfaces.', 'Suivez les consignes de dilution et de sécurité inscrites sur l’emballage.'] },
  { name: 'Super Gros', category: 'Maison', image: publicImage('super-gros.jpg'), type: 'Adjuvant liquide', format: '1 litre', description: 'Adjuvant liquide présenté comme polyvalent et économique.', details: ['L’étiquette le décrit comme efficace, économique et polyvalent.', 'Consultez l’emballage pour connaître les usages prévus et les instructions.'] },
]

const categories: Category[] = ['Tous', 'Nutrition', 'Santé', 'Maison']

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('Tous')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('namory-sante-cart')
      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'Tous' || product.category === activeCategory
    const matchesSearch = `${product.name} ${product.type}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [activeCategory, search])

  useEffect(() => {
    localStorage.setItem('namory-sante-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    document.body.style.overflow = selected || cartOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected, cartOpen])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.name === product.name)
      if (existing) {
        return current.map((item) => item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const changeQuantity = (productName: string, change: number) => {
    setCart((current) => current
      .map((item) => item.name === productName ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0))
  }

  const removeFromCart = (productName: string) => {
    setCart((current) => current.filter((item) => item.name !== productName))
  }

  const orderMessage = encodeURIComponent(
    `Bonjour Namory Santé,\n\nJe souhaite passer une commande :\n\n${cart.map((item) => `• ${item.name} x ${item.quantity}`).join('\n')}\n\nMerci.`,
  )
  const orderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${orderMessage}`

  const scrollToProducts = () => document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#" aria-label="Namory Santé accueil">
          <span className="brand-mark"><Leaf size={21} /></span>
          <span>NAMORY <b>SANTÉ</b></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navigation principale">
          <a href="#apropos" onClick={() => setMenuOpen(false)}>À propos</a>
          <a href="#produits" onClick={() => setMenuOpen(false)}>Produits</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="header-cta" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={17} /> Panier
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow"><span /> Bien-être & qualité de vie</div>
            <h1>Le meilleur de la nature,<br /><em>pour votre quotidien.</em></h1>
            <p>Découvrez une sélection de produits NeoLife pensée pour accompagner vos habitudes santé et votre mode de vie.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={scrollToProducts}>Découvrir les produits <ArrowRight size={18} /></button>
              <a className="text-button" href="#apropos">Notre approche <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-sun" />
            <img src={publicImage('neolife-selection.jpg')} alt="Sélection de produits NeoLife" />
            <div className="quality-card">
              <span className="quality-icon"><Leaf size={20} /></span>
              <div><strong>Sélection NeoLife</strong><small>Qualité & confiance</small></div>
            </div>
          </div>
        </section>

        <section className="trust-strip" id="apropos">
          <div><strong>10+</strong><span>Produits disponibles</span></div>
          <div><strong>3</strong><span>Univers de produits</span></div>
          <div><strong>1</strong><span>Contact personnalisé</span></div>
        </section>

        <section className="catalog" id="produits">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Notre sélection</span>
              <h2>Nos produits NeoLife</h2>
            </div>
            <div className="search-box">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un produit" />
            </div>
          </div>

          <div className="filters" role="group" aria-label="Filtrer par catégorie">
            {categories.map((category) => (
              <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>
                {category}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <article className="product-card" key={product.name} onClick={() => setSelected(product)}>
                  <div className="product-image">
                    <span className="product-category">{product.category}</span>
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <span>{product.type}</span>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-actions">
                      <button className="discover-button" onClick={(event) => { event.stopPropagation(); setSelected(product) }} aria-label={`Voir ${product.name}`}>
                        Découvrir <ArrowRight size={16} />
                      </button>
                      <button className="add-button" onClick={(event) => { event.stopPropagation(); addToCart(product) }} aria-label={`Ajouter ${product.name} au panier`}>
                        <Plus size={16} /> Ajouter
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">Aucun produit ne correspond à votre recherche.</div>
          )}
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <span>Besoin d’un conseil ?</span>
            <h2>Choisissez vos produits avec<br />un accompagnement personnalisé.</h2>
          </div>
          <a className="whatsapp-button" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            <MessageCircle size={20} /> Nous écrire sur WhatsApp
          </a>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#"><span className="brand-mark"><Leaf size={21} /></span><span>NAMORY <b>SANTÉ</b></span></a>
        <p>Votre partenaire pour une sélection attentive de produits NeoLife.</p>
        <span>© {new Date().getFullYear()} Namory Santé</span>
      </footer>

      {selected && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="product-title">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Fermer"><X /></button>
            <img src={selected.image} alt={selected.name} />
            <div className="modal-content">
              <span className="section-kicker">{selected.category}</span>
              <h2 id="product-title">{selected.name}</h2>
              <span className="product-format">{selected.format}</span>
              <p>{selected.description}</p>
              <ul className="product-details">
                {selected.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              {selected.category !== 'Maison' && (
                <p className="product-notice">Les compléments alimentaires ne remplacent pas une alimentation variée et équilibrée. Lisez l’étiquette avant utilisation.</p>
              )}
              <div className="modal-actions">
                <button className="primary-button" onClick={() => { addToCart(selected); setSelected(null); setCartOpen(true) }}>
                  <ShoppingBag size={18} /> Ajouter au panier
                </button>
                <a className="modal-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} /> Demander des informations
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="cart-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
          <aside className="cart-drawer" aria-label="Panier">
            <div className="cart-header">
              <div>
                <span className="section-kicker">Votre sélection</span>
                <h2>Mon panier <b>{cartCount}</b></h2>
              </div>
              <button onClick={() => setCartOpen(false)} aria-label="Fermer le panier"><X /></button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <ShoppingBag size={38} />
                <h3>Votre panier est vide</h3>
                <p>Ajoutez vos produits préférés pour préparer votre commande.</p>
                <button className="primary-button" onClick={() => { setCartOpen(false); scrollToProducts() }}>
                  Voir les produits
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.name}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>{item.type}</span>
                        <div className="quantity-control">
                          <button onClick={() => changeQuantity(item.name, -1)} aria-label={`Retirer une unité de ${item.name}`}><Minus size={14} /></button>
                          <b>{item.quantity}</b>
                          <button onClick={() => changeQuantity(item.name, 1)} aria-label={`Ajouter une unité de ${item.name}`}><Plus size={14} /></button>
                        </div>
                      </div>
                      <button className="remove-item" onClick={() => removeFromCart(item.name)} aria-label={`Supprimer ${item.name}`}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div><span>Nombre d’articles</span><strong>{cartCount}</strong></div>
                  <a className="order-button" href={orderUrl} target="_blank" rel="noreferrer" onClick={() => setCart([])}>
                    <MessageCircle size={19} /> Passer la commande
                  </a>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {cartCount > 0 && !cartOpen && (
        <button className="floating-cart" onClick={() => setCartOpen(true)} aria-label="Ouvrir le panier">
          <ShoppingBag size={20} />
          <span>{cartCount}</span>
        </button>
      )}
    </div>
  )
}

export default App
