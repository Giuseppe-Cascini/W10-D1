import { Badge, Button, ListGroup } from 'react-bootstrap'

const SingleComment = ({ comment, onDelete }) => (
  <ListGroup.Item as="li" className="d-flex align-items-center gap-2">
    <Badge bg="warning" text="dark">{comment.rate}</Badge>
    <span className="me-auto">{comment.comment}</span>
    <Button variant="outline-danger" size="sm" onClick={() => onDelete(comment._id)}>
      Elimina
    </Button>
  </ListGroup.Item>
)

export default SingleComment
