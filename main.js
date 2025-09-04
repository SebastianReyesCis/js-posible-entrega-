const carritoBoton = document.getElementById('cart-btn')
const carritoFisico = document.getElementById('cart')
const cerrarCarrito = document.getElementById('close-cart')
const contenedorCards = document.getElementById('contenedor-cards')
const carritoFisicoInterno = document.getElementById('carrito-fisico-interno')
const total = document.getElementById('total')
const terminarCompra = document.getElementById('terminar-compra')

let carrito = []

carritoBoton.addEventListener('click', () => {
	carritoFisico.classList.toggle('show')
})

cerrarCarrito.addEventListener('click', () => {
	carritoFisico.classList.toggle('show')
})

const productos = [
	{
		id: 1,
		nombre: 'bonzo spyral',
		descripcion: 'guitarra spyral, escala 27, mastil ebano .',
		precio: 1500000,
		imagen: "./img/bonzo.spyral.jpeg"
	},
	{
		id: 2,
		nombre: 'capsula spyral',
		descripcion:
			'capsulas spyral, sonido brillante.',
		precio: 450000,
		imagen: "./img/capsualasspyral.png"
	},
	{
		id: 3,
		nombre: 'dorado spyral',
		descripcion: 'guitarra dorado, mastil de maple y cuerpo de caoba .',
		precio: 2700000,
		imagen: "./img/dorado.spyral.jpeg"
	},
	{
		id: 4,
		nombre: 'polera',
		descripcion: 'polera spyral, algodon.',
		precio: 85000,
		imagen: "./img/polera.jpeg"
	},
	{
		id: 5,
		nombre: 'poleron',
		descripcion:
			'poleron, algodon.',
		precio: 12000,
		imagen:"./img/poleronesspyral.png"
	},
	{
		id: 6,
		nombre: 'mastil',
		descripcion: 'mastil de ebano con bordes de maple.',
		precio: 85000,
		imagen:"./img/spyralcursos.jpeg"
	},
]

const calculadoraTotal = () => {
	let total = carrito.reduce((acc, el) => {
		return (acc += el.precio)
	}, 0)

	return total
}

const agregadoraACarrito = () => {
	carritoFisicoInterno.innerHTML = ''
	carrito.forEach((producto) => {
		carritoFisicoInterno.innerHTML += `<div>
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
        </div>`
	})

	let calculoTotal = calculadoraTotal()

	total.innerHTML = `<p class="total">Total: ${calculoTotal}</p>`
}

const agregadoraDeEventoDeBoton = () => {
	const botones = document.querySelectorAll('.boton-agregar')
	const arrayBoton = Array.from(botones)

	arrayBoton.forEach((boton) => {
		boton.addEventListener('click', (event) => {
			let id = event.target.parentNode.id

			let producto = productos.find((el) => el.id == id)

			carrito.push({ ...producto })
			agregadoraACarrito()
		})
	})
}

const renderizadoraDeCards = () => {
	productos.forEach((producto) => {
		contenedorCards.innerHTML += `<section class="product-card" id=${producto.id}>
				<img
					src=${producto.imagen}
					alt=${producto.nombre}
				/>
				<h2>${producto.nombre}</h2>
				<p>${producto.descripcion}</p>
				<span class="price">$${producto.precio}</span>
				<button class='boton-agregar'>Agregar al carrito</button>
			</section>`
	})
	agregadoraDeEventoDeBoton()
}

terminarCompra.addEventListener('click', () => {
	carrito = []
	agregadoraACarrito()
})

document.addEventListener('DOMContentLoaded', () => {
	renderizadoraDeCards()
	//ACA NO VA TODA LA LOGICA...
})
