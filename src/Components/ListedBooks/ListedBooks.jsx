import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredReadList, getStoredWishList } from "../../Utility/addToDb";
import Book from "../Book/Book";

const ListedBooks = () => {
    const [readList , setReadList] = useState([]);
    const [wishList , setWishList] = useState([]);
    const allBooks = useLoaderData();

    useEffect(() => {
        const storedReadList = getStoredReadList();
        const storedReadListInt = storedReadList.map(id => parseInt(id));
        const readBookList = allBooks.filter(book => storedReadListInt.includes(book.bookId));
        setReadList(readBookList);
    } , [])


    useEffect(() => {
      const storedWishList = getStoredWishList();
      const storedWishListInt = storedWishList.map(id => parseInt(id));
      const wishBookList = allBooks.filter(book => storedWishListInt.includes(book.bookId));
      setWishList(wishBookList);
    } , [])

  return (
    <div>
      <h2 className="text-4xl my-8">Listed Books</h2>
      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2 className="text-2xl">Books I read: {readList.length}</h2>
          {
            readList.map(book => <Book key={book.bookId} book={book}></Book>)
          }
        </TabPanel>
        <TabPanel>
          <h2 className="text-2xl">My Wish List</h2>
          {
            wishList.map(book => <Book key={book.bookId} book={book}></Book>)
          }
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;
