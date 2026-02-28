type Props = {
  item: any
}

export default function ProductCard({ item }: Props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        width: "200px",
      }}
    >
      <img src={item.image} width="150" height="150" />
      <h4>{item.title}</h4>
      <p>Price: ${item.price}</p>
      <button>Add to cart</button>
    </div>
  )
}