import { Component } from 'react';
import { Card, Modal } from 'react-bootstrap';
import CommentArea from './CommentArea';

const euro = new Intl.NumberFormat('it-IT', {
	style: 'currency',
	currency: 'EUR',
});

class SingleBook extends Component {
	state = {
		selected: false,
	};

	apri = () => this.setState({ selected: true });
	chiudi = () => this.setState({ selected: false });

	render() {
		const { book } = this.props;
		return (
			<>
				<Card
					className={
						'book-cover' + (this.state.selected ? ' selected' : '')
					}
					onClick={this.apri}
				>
					<Card.Img variant='top' src={book.img} alt={book.title} />
					<Card.Body>
						<Card.Title className='fs-6'>{book.title}</Card.Title>
						<Card.Text>{euro.format(book.price)}</Card.Text>
					</Card.Body>
				</Card>

				{/* La modale è aperta finché selected è true.
            CommentArea viene montata all'apertura (componentDidMount → GET dei commenti)
            e smontata alla chiusura (componentWillUnmount → abort della richiesta). */}
				<Modal
					show={this.state.selected}
					onHide={this.chiudi}
					centered
					scrollable
				>
					<Modal.Header closeButton>
						<Modal.Title className='fs-5'>
							Recensioni · {book.title}
						</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						<CommentArea asin={book.asin} />
					</Modal.Body>
				</Modal>
			</>
		);
	}
}

export default SingleBook;
