const Car = ({ name = 'Car Model', price = 'Contact for price', description = 'Premium car listing' }) => {
  return (
    <li>
      <div>
        <h2>{name}</h2>
        <p>{description}</p>
        <strong>{price}</strong>
      </div>
    </li>
  )
}

export default Car