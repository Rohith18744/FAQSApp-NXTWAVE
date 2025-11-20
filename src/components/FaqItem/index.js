import './index.css'

const FaqItem = props => {
  const {faqDetails, isActive, toggleFaq} = props
  const {id, questionText, answerText} = faqDetails

  const onClickToggle = () => {
    toggleFaq(id)
  }

  return (
    <li className="faq-item">
      <div className="question-container">
        <h1 className="question">{questionText}</h1>
        <button className="button" type="button" onClick={onClickToggle}>
          <img
            src={
              isActive
                ? 'https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png'
            }
            alt={isActive ? 'minus' : 'plus'}
            className="icon"
          />
        </button>
      </div>
      {isActive && <p className="answer">{answerText}</p>}
      <hr className="line" />
    </li>
  )
}

export default FaqItem
