// Write your code here
import './index.css'

const ActiveEventRegistrationDetails = props => {
  const {events} = props
  switch (events) {
    case 'REGISTRATIONS_CLOSED':
      return (
        <div className="close">
          <img
            src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
            alt="registrations closed"
            className="img-close"
          />
          <h1>Registrations Are Closed Now!</h1>
          <p>Stay tuned. We will reopen the registrations soon!</p>
        </div>
      )
    case 'REGISTERED':
      return (
        <div className="container1">
          <img
            src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
            alt="registered"
            className="img-ok"
          />
          <h1>You have already registered for the event</h1>
        </div>
      )
    case 'YET_TO_REGISTER':
      return (
        <div className="middle">
          <img
            src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
            alt="yet to register"
            className="img-reg"
          />
          <p>
            A live performance brings so much to your relationship with dance.
            Seeing dance live can often make you fall totally in love with this
            beautiful art form.
          </p>
          <button type="button">Register Here</button>
        </div>
      )
    default:
      return (
        <div className="initial">
          <p>Click on an event, to view its registration details</p>
        </div>
      )
  }
}

export default ActiveEventRegistrationDetails
