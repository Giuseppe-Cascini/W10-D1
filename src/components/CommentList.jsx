import { ListGroup } from 'react-bootstrap'
import SingleComment from './SingleComment'

const CommentList = ({ comments, onDelete }) => (
  <ListGroup as="ul" className="mt-2">
    {comments.map((comment) => (
      <SingleComment comment={comment} key={comment._id} onDelete={onDelete} />
    ))}
  </ListGroup>
)

export default CommentList
