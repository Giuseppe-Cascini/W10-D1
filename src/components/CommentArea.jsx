import { Component } from 'react'
import { COMMENTS_URL, authHeaders } from '../../config'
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
    // un libro può essere già selezionato al montaggio
    if (this.props.asin) this.fetchComments()
  }

  componentDidUpdate(prevProps) {
    // si ricarica solo se il libro è cambiato: senza la condizione, loop infinito
    if (prevProps.asin !== this.props.asin && this.props.asin) {
      this.fetchComments() // annulla anche la richiesta precedente, se ancora in corso
    }
  }

  componentWillUnmount() {
    // il componente sparisce: annulliamo la richiesta ancora in corso
    this.controller?.abort()
  }

  fetchComments = async () => {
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
      this.fetchComments()
    } catch (err) {
      this.setState({ errore: `eliminazione non riuscita (${err.message})` })
    }
  }

  render() {
    if (!this.props.asin) {
      return <p className="text-body-secondary">Seleziona un libro per leggerne le recensioni.</p>
    }
    return (
      <div className="mt-2">
        {this.state.isLoading && <Loading />}
        {this.state.errore && <ErrorAlert message={this.state.errore} />}
        {/* key: cambiando libro React ricrea AddComment, quindi il form riparte vuoto */}
        <AddComment key={this.props.asin} asin={this.props.asin} onCommentAdded={this.fetchComments} />
        <CommentList comments={this.state.comments} onDelete={this.deleteComment} />
      </div>
    )
  }
}

export default CommentArea
