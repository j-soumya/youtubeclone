const Button = ({ name }) => {
    return (
        <div>
            <button className="px-5 py-2 m-2 bg-gray-200 rounded-lg">{name}</button>
        </div>
    )
}

const ButtonList = () => {
    const list = ["All", "Podcasts","Gaming", "Songs", "Live", "Soccer", "Cricket", "Cooking", "Valentines", "Bollywood","Comedy", "Education"];
  return (
    <div className="flex">
        {list.map((item) => (
      <Button name={item} key={item} />
      ))} 
    </div>
  );
};

export default ButtonList;
