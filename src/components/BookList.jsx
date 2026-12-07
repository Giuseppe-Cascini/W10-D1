import { Component } from 'react';
import { Col, Form, Row, ButtonGroup, Button } from 'react-bootstrap';
import SingleBook from './SingleBook';

const ORDINAMENTI = [
	{ id: 'titolo', etichetta: 'Titolo' },
	{ id: 'prezzo-asc', etichetta: 'Prezzo ↑' },
	{ id: 'prezzo-desc', etichetta: 'Prezzo ↓' },
];

const confronti = {
	titolo: (a, b) => a.title.localeCompare(b.title),
	'prezzo-asc': (a, b) => a.price - b.price,
	'prezzo-desc': (a, b) => b.price - a.price,
};

class BookList extends Component {
	state = {
		searchQuery: '',
		maxPrice: '',
		ordine: 'titolo',
	};

	// Un solo handler per tutti i campi: name = chiave nello stato
	handleChange = (e) => {
		const { name, value } = e.target;
		this.setState({ [name]: value });
	};

	render() {
		const query = this.state.searchQuery.toLowerCase();
		const max = Number(this.state.maxPrice);
		const books = this.props.books.filter(
			(b) =>
				b.title.toLowerCase().includes(query) &&
				(!max || b.price <= max),
		).toSorted(confronti[this.state.ordine]);;

		return (
			<>
				<Form onSubmit={(e) => e.preventDefault()}>
					<Row className='mb-3 g-2'>
						<Col md={8}>
							<Form.Group controlId='searchQuery'>
								<Form.Label>Cerca un libro</Form.Label>
								<Form.Control
									type='search'
									name='searchQuery'
									placeholder='Titolo…'
									value={this.state.searchQuery}
									onChange={this.handleChange}
								/>
							</Form.Group>
						</Col>
						<Col md={4}>
							<Form.Group controlId='maxPrice'>
								<Form.Label>Prezzo massimo</Form.Label>
								<Form.Select
									name='maxPrice'
									value={this.state.maxPrice}
									onChange={this.handleChange}
								>
									<option value=''>Tutti</option>
									<option value='10'>Fino a 10 €</option>
									<option value='15'>Fino a 15 €</option>
									<option value='20'>Fino a 20 €</option>
								</Form.Select>
							</Form.Group>
						</Col>
					</Row>
				</Form>

				<ButtonGroup className='mb-3' aria-label='Ordina i libri'>
					{ORDINAMENTI.map((o) => (
						<Button
							key={o.id}
							variant={
								o.id === this.state.ordine
									? 'dark'
									: 'outline-dark'
							}
							onClick={() => this.setState({ ordine: o.id })}
						>
							{o.etichetta}
						</Button>
					))}
				</ButtonGroup>

				<p className='text-body-secondary'>
					{books.length} libri trovati
				</p>

				<Row className='g-3'>
					{books.map((b) => (
						<Col xs={12} sm={6} md={4} lg={3} key={b.asin}>
							<SingleBook book={b} />
						</Col>
					))}
				</Row>
			</>
		);
	}
}

export default BookList;
