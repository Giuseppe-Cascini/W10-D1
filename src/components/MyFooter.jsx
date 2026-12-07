// calcolato una volta, fuori dal componente: il render resta "puro"
const ANNO = new Date().getFullYear()

const MyFooter = () => (
  <footer className="bg-dark text-white text-center py-3 mt-4">
    <strong>EPICODE</strong> - Copyright {ANNO}
  </footer>
)

export default MyFooter
