import "./App.css";

function App() {
  // 01
  interface Book {
    title: string;
    author: string;
  }

  const myBook: Book = {
    title: "ABC",
    author: "Xyz",
  };

  // 02
  function printBookInfo(book: Book): void {
    console.log(`Title: ${book.title}, Author: ${book.author}`);
  }
  printBookInfo(myBook);

  // 03
  interface User {
    username: string;
    email: string;
  }

  const currentUser: User = {
    username: "hoiieasroi235",
    email: "eas@gmail.con",
  };

  // 04
  function printUser(user: User): void {
    console.log(`Username: ${user.username}, Email: ${user.email}`);
  }

  printUser(currentUser);

  // 05
  interface Movie {
    title: string;
    director: string;
    releaseYear: number;
    genre: string[];
  }

  // 06
  interface Laptop {
    brand: string;
    model: string;
    price: number;
    specs: {
      ram: string;
      storage: string;
      processor: string;
    };
  }

  // 07
  interface ConcatFunction {
    (str1: string, str2: string): string;
  }

  const concatStrings: ConcatFunction = (str1, str2) => {
    return str1 + str2;
  };

  console.log("Concatenating strings:", concatStrings("abc", "xyz"));

  // 08
  interface BooleanFunction {
    (num: number): boolean;
  }

  const isPositive: BooleanFunction = (num) => {
    if (num > 0) {
      return true;
    } else {
      return false;
    }
  };

  console.log("Is 3 positive:", isPositive(3));
  console.log("Is -1 positive:", isPositive(-1));

  // 09
  interface SubstractFunction {
    (num1: number, num2: number): number;
  }

  const substract: SubstractFunction = (num1, num2) => {
    return num1 - num2;
  };

  console.log("Substraction of 3 and 5 gives:", substract(3, 5));

  // 10
  interface StringCheckFunction {
    (str: string): boolean;
  }

  const isLongString: StringCheckFunction = (str) => {
    if (str.length > 10) {
      return true;
    } else {
      return false;
    }
  };

  console.log("Is aouenro a long string:", isLongString("aouenro"));
  console.log(
    "Is jhoihoiewroiqeor a long string:",
    isLongString("jhoihoiewroiqeor"),
  );

  return (
    <>
      <section id="center"></section>
    </>
  );
}

export default App;
