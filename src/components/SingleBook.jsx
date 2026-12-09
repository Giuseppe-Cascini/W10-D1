import { Component } from 'react'
import { Card } from 'react-bootstrap'

// Non ha più uno stato: riceve selected e la callback onBookSelect dal padre
class SingleBook extends Component {
  render() {
    const { book, selected, onBookSelect } = this.props
    return (
      <Card
        className={'book-cover' + (selected ? ' selected' : '')}
        onClick={() => onBookSelect(book.asin)}
      >
        <Card.Img variant="top" src={book.img} alt={book.title} />
        <Card.Body>
          <Card.Title className="fs-6">{book.title}</Card.Title>
        </Card.Body>
      </Card>
    )
  }
}

export default SingleBook
