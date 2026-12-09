import { Container } from 'react-bootstrap'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import fantasy from './data/fantasy.json'
import { Component } from 'react'

class App extends Component {
  	state = {
		selected: null,
	};
 selezionaLibro = (libro) => {
  this.setState({selected: libro})
 }
  render() {
    return (
      <>
        <MyNav />
        <Container as="main">
          <Welcome />
          <BookList books={fantasy} onSelectBook = {this.selezionaLibro} />
        </Container>
        <MyFooter />
      </>
    )
  }
}
export default App

