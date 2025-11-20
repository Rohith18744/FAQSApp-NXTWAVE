import {Component} from 'react'
import FaqItem from '../FaqItem'
import './index.css'

class Faqs extends Component {
  state = {activeId: null}

  toggleFaq = id => {
    this.setState(prevState => ({
      activeId: prevState.activeId === id ? null : id,
    }))
  }

  render() {
    const {faqsList} = this.props
    const {activeId} = this.state

    return (
      <div className="faqs-bg-container">
        <div className="faqs-container">
          <h1 className="faqs-heading">FAQs</h1>
          <ul className="faqs-list">
            {faqsList.map(eachFaq => (
              <FaqItem
                key={eachFaq.id}
                faqDetails={eachFaq}
                isActive={activeId === eachFaq.id}
                toggleFaq={this.toggleFaq}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Faqs
