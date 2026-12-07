import { Component } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../../config'

const EMPTY = { comment: '', rate: '1' }

class AddComment extends Component {
  state = {
    comment: { ...EMPTY },
    esito: null, // null | 'ok' | messaggio di errore
    isSending: false, // true durante la POST: evita invii doppi
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState((prev) => ({ comment: { ...prev.comment, [name]: value } }))
  }

  sendComment = async (e) => {
    e.preventDefault()
    this.setState({ isSending: true, esito: null })
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        // elementId si aggiunge al momento dell'invio: è sempre il libro attuale
        body: JSON.stringify({
          comment: this.state.comment.comment,
          rate: Number(this.state.comment.rate), // la select restituisce una stringa, l'API vuole un numero
          elementId: this.props.asin,
        }),
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      this.setState({ comment: { ...EMPTY }, esito: 'ok' })
      this.props.onCommentAdded()
    } catch (err) {
      this.setState({ esito: `invio non riuscito (${err.message})` })
    } finally {
      this.setState({ isSending: false })
    }
  }

  render() {
    const { comment, esito, isSending } = this.state
    return (
      <Form onSubmit={this.sendComment}>
        <Form.Group className="mb-2" controlId={`comment-${this.props.asin}`}>
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            name="comment"
            placeholder="Inserisci qui il testo"
            value={comment.comment}
            onChange={this.handleChange}
            required
          />
        </Form.Group>
        <Form.Group className="mb-2" controlId={`rate-${this.props.asin}`}>
          <Form.Label>Valutazione</Form.Label>
          <Form.Select name="rate" value={comment.rate} onChange={this.handleChange}>
            {['1', '2', '3', '4', '5'].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Form.Select>
        </Form.Group>
        <Button type="submit" disabled={isSending}>{isSending ? 'Invio…' : 'Invia'}</Button>
        {esito === 'ok' && <Alert variant="success" className="mt-2">Recensione inviata!</Alert>}
        {esito && esito !== 'ok' && <Alert variant="danger" className="mt-2">Errore: {esito}</Alert>}
      </Form>
    )
  }
}

export default AddComment
