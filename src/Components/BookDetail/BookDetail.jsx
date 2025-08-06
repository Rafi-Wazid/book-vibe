import { useLoaderData, useParams } from "react-router-dom";
import { addToStoredReadList, addToStoredWishList } from "../../Utility/addToDb";

const BookDetail = () => {
  const { bookId } = useParams();
  const data = useLoaderData();
  const id = parseInt(bookId);

  const book = data.find((book) => book.bookId === id);
  const { bookId: currentBookId , image , bookName , author , category , review , tags , publisher , yearOfPublishing , rating , totalPages } = book;

  const handleMarkAsRead = (id) => {
        addToStoredReadList(id);
  }

const handleWishList = (id) => {
    addToStoredWishList(id);
}
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row">
        <img
          src={image}
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div>
          <h1 className="text-5xl font-bold">{bookName}</h1>
          <h4 className="font-bold py-3">By: {author}</h4>
          <hr />
          <h4 className="py-4 font-semibold">{category}</h4>
          <hr />
          <p className="py-6">
            <span className="font-semibold">Review: </span>{review}
          </p>
          <div className="pb-4">{tags.map((tag , idx) => <button className="mr-3 btn btn-xs bg-green-200 text-green-800 font-semibold" key={idx}>{tag}</button>)}</div>
          <hr />
          <ul className="font-semibold text-shadow-white py-5">
            <li>Number of Pages: {totalPages}</li>
            <li>Publisher: {publisher}</li>
            <li>Year of Publishing: {yearOfPublishing}</li>
            <li>Rating: {rating}</li>
          </ul>
          <button onClick={() => handleMarkAsRead(bookId)} className="btn btn-outline mr-4 btn-accent">Mark As Read</button>
          <button onClick={() => handleWishList(bookId)} className="btn btn-accent">Add to Wish list</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
