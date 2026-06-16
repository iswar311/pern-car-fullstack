import Car from './component/car.jsx'

const App = () => {
  return (
    <div>
      <h1>welcome to the car store</h1>
      <ul>
        <Car name="Tesla Model S" price="$8,000" description="Electric sedan with long range" />
        <Car name="BMW X5" price="$7,500" description="Luxury SUV with premium comfort" />
        <Car name="Toyota Corolla" price="$2,000" description="Reliable compact car for daily use" />
        <Car name="ev Model S" price="$4,000" description="Electric sedan with long range" />
      </ul>
    </div>
  )
}

export default App
