// Write your code here
import './index.css'

const EventItem = props => {
  const {onevery, btn} = props
  const {id, imageUrl, name, location} = onevery
  const imgbutton = () => {
    btn(id)
  }
  return (
    <li className="li">
      <button className="btn" type="button" onClick={imgbutton}>
        <img src={imageUrl} alt="event" className="dance-img" />
        <p>{name}</p>
        <p>{location}</p>
      </button>
    </li>
  )
}

export default EventItem
