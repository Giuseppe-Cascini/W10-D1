import { Component } from 'react'
import { COMMENTS_URL, TOKEN, authHeaders } from '../../config'
import CommentList from './CommentList'
import AddComment from './AddComment'
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false, // lo spinner parte invisibile
    errore: null, // null = nessun errore; altrimenti il messaggio
  }

  componentDidMount() {
    this.fetchComments()
  }

  componentWillUnmount() {
    // il componente sparisce: annulliamo la richiesta ancora in corso
    this.controller?.abort()
  }

  fetchComments = async () => {
    // Senza token l'API risponde 401: lo diciamo subito, con un messaggio chiaro
    if (!TOKEN) {
      this.setState({ errore: 'manca VITE_API_TOKEN nel file .env (poi riavvia npm run dev)' })
      return
    }
    this.controller?.abort()
    const controller = new AbortController()
    this.controller = controller

    this.setState({ isLoading: true, errore: null })
    try {
      const response = await fetch(COMMENTS_URL + this.props.asin, {
        headers: authHeaders(),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const comments = await response.json()
      this.setState({ comments })
    } catch (err) {
      // AbortError non è un errore da mostrare: l'abbiamo chiesto noi
      if (err.name !== 'AbortError') this.setState({ errore: err.message })
    } finally {
      // una sola volta, qualunque sia l'esito (se la richiesta è ancora quella attuale)
      if (!controller.signal.aborted) this.setState({ isLoading: false })
    }
  }

  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      // aggiornamento immediato senza mutare lo stato
      this.setState((prev) => ({ comments: prev.comments.filter((c) => c._id !== id) }))
    } catch (err) {
      this.setState({ errore: `eliminazione non riuscita (${err.message})` })
    }
  }

  render() {
    return (
      <div>
        {this.state.errore && <ErrorAlert message={this.state.errore} />}
        {/* onCommentAdded / onDelete: funzioni passate come props (le riprendiamo in W10-D1) */}
        <AddComment asin={this.props.asin} onCommentAdded={this.fetchComments} />
        <h6 className="mt-3">Recensioni</h6>
        {this.state.isLoading && <Loading />}
        {!this.state.isLoading && !this.state.errore && this.state.comments.length === 0 && (
          <p className="text-body-secondary small">Nessuna recensione: scrivi la prima!</p>
        )}
        <CommentList comments={this.state.comments} onDelete={this.deleteComment} />
      </div>
    )
  }
}

export default CommentArea
