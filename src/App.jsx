import { useState, useEffect } from 'react'

import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Main from './components/Main'
import ModalProduct from './components/ModalProduct'
import FilteredProducts from './components/FilteredProducts'

export default function App() {
  const [products, setProducts] = useState([])// Estado para almacenar la lista de productos
  const [selectedProduct, setSelectedProduct] = useState({})// Estado para almacenar el producto seleccionado para mostrar en el modal

  // Estado para almacenar los productos añadidos al carrito
  const [cartItems, setCartItems] = useState(
    localStorage.getItem('cart-items') //Comprova si hi ha alguna cosa a localStorage
      ? JSON.parse(localStorage.getItem('cart-items')) // si hi ha agafa-la i la parseja
      : [] //si no hi ha res posa un array buit
  );

  //Guardam els criteris de filtre per separat
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [refurbished, setRefurbished] = useState(false)

  useEffect(() => {
    fetch('/data/products.json')//Carrega el fitxer JSON amb les dades dels productes
      .then(response => response.json())
      .then(data => setProducts(data))
  }, [])

  // Cada vegada que cartItems canvia, guarda els productes del carro a localStorage
  useEffect(() => {
    localStorage.setItem('cart-items', JSON.stringify(cartItems))
  }, [cartItems])


  function viewModal(id) {// Funció per mostrar el modal amb els detalls del producte seleccionat
    const product = products.find(product => product.id === id)
    setSelectedProduct(product)
    document.getElementById('modal-detail').showModal()
  }

  function addToCart(product) {
    const existingItem = cartItems.find(item => item.id === product.id);

    if (existingItem) { // Si el producte ja està al carro, incrementam la seva quantitat
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }//Al producte de cartItem se li dona un camp de quantitat que s'incrementa en 1
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    document.getElementById('modal-detail').close();
  }

  function deleteFromCart(id) {
    const existingItem = cartItems.find(item => item.id === id);

    if (existingItem.quantity === 1) {// Si la quantitat és 1, eliminam el producte del carro
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {// Si la quantitat és més gran que 1, decrementam la quantitat del producte
      setCartItems(cartItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ));
    }
  }

  //Cada criteri de filtre té la seva pròpia funció per actualitzar l'estat corresponent
  function handleSearch(search) {
    setSearchTerm(search) // Actualitzam l'estat amb el terme de cerca introduït
  }

  function handleCategory(category) {
    setSelectedCategory(category) // Actualitzam l'estat amb la categoria seleccionada
  }

  function handleRefurbished(refurbished) {
    setRefurbished(refurbished === '1')// Convertim el valor a boolean
  }

  // Determinam si s'està aplicant algun filtre i creem un array de productes filtrats
  const isFiltering = searchTerm.trim() !== '' || selectedCategory !== '' || refurbished //Si algun dels criteris de filtre està actiu, isFiltering serà true

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) // Comprovam si el nom del producte conté el terme de cerca
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory // Comprovam si la categoria seleccionada és buida o coincideix amb la categoria del producte
    const matchesRefurbished = !refurbished || product.refurbished === true // Comprovam si el filtre de reacondicionats està desactivat o si el producte és reacondicionat

    // Debe cumplir AMBAS condiciones para mostrarse
    return matchesSearch && matchesCategory && matchesRefurbished // Només es mostra el producte si compleix totes les condicions
  })

  function resetSearch() {
    window.location.reload() // Recarregar la pàgina buida tots els filtres i la cerca
  }

  function handleOrder(order) {
    let sortedProducts = [...filteredProducts] // Cream una còpia de l'array de productes filtrats

    switch (order) {
      case '1': // Ordenar por precio menor
        sortedProducts.sort((a, b) => a.price - b.price)
        break
      case '2': // Ordenar por precio mayor
        sortedProducts.sort((a, b) => b.price - a.price)
        break
      case '3': // Ordenar por mayor descuento
        sortedProducts.sort((a, b) => b.discount - a.discount)
        break
      default:
        sortedProducts.sort((a, b) => a.id - b.id) // Orden predeterminado por id
        break
    }

    setProducts(sortedProducts) // Actualitzam l'estat amb l'array de productes ordenats
  }

  return (
    <>
      <Header resetSearch={resetSearch} handleSearch={handleSearch} handleCategory={handleCategory} handleRefurbished={handleRefurbished} cartItems={cartItems} deleteFromCart={deleteFromCart} />
      <ModalProduct product={selectedProduct} closeDialog={() => document.getElementById('modal-detail').close()} addToCart={addToCart} />
      {isFiltering
        ? <FilteredProducts products={filteredProducts} viewModal={viewModal} handleOrder={handleOrder} />
        : <Main products={products} viewModal={viewModal} />
      }
      <Footer />
    </>
  )
}