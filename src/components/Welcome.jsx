// Il componente Jumbotron è stato rimosso in Bootstrap 5:
// lo stesso effetto si ottiene con le utility di spaziatura e colore.
const Welcome = () => (
  <section className="p-5 mb-4 bg-body-tertiary rounded-3 text-center">
    <h1>Benvenuti in EpiBooks!</h1>
    <p className="lead mb-0">Il catalogo dei libri fantasy</p>
  </section>
)

export default Welcome
