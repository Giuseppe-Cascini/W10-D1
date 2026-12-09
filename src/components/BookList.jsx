import { Component } from 'react'
import { Col, Form, Row } from 'react-bootstrap'
import SingleBook from './SingleBook'
import CommentArea from './CommentArea'

class BookList extends Component {
  state = {
    searchQuery: '',
    selectedAsin: null, // stato elevato: lo leggono sia SingleBook sia CommentArea
  }

  handleBookSelect = (asin) => this.setState({ selectedAsin: asin })

  render() {
    const query = this.state.searchQuery.toLowerCase()
    return (
      <Row>
        <Col md={8}>
          <Form.Group controlId="searchQuery" className="mb-3">
            <Form.Label>Cerca un libro</Form.Label>
            <Form.Control
              type="search"
              placeholder="Titolo…"
              value={this.state.searchQuery}
              onChange={(e) => this.setState({ searchQuery: e.target.value })}
            />
          </Form.Group>
          <Row className="g-3">
            {this.props.books
              .filter((b) => b.title.toLowerCase().includes(query))
              .map((b) => (
                <Col xs={12} sm={6} lg={4} key={b.asin}>
                  <SingleBook
                    book={b}
                    selected={this.state.selectedAsin === b.asin}
                    onBookSelect={this.handleBookSelect}
                  />
                </Col>
              ))}
          </Row>
        </Col>
        <Col md={4}>
          <div className="sticky-top pt-2">
            <CommentArea asin={this.state.selectedAsin} />
          </div>
        </Col>
      </Row>
    )
  }
}

export default BookList
