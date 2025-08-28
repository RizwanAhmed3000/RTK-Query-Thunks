import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useAppDispatch, useAppSelector } from "./Redux/hook";
import { fetchUserProfile, selectUser } from "./Redux/Slices/userSlice";
import {
  useAddProductMutation,
  useGetProductsQuery,
} from "./Redux/services/productApi";

function App() {
  const [count, setCount] = useState(0);
  const dispatch = useAppDispatch();
  const { profile, loading, error } = useAppSelector(selectUser);
  // @ts-ignore
  const {
    data: products,
    isLoading,
    error: errorQuery,
  } = useGetProductsQuery();
  // @ts-ignore
  const [addProduct] = useAddProductMutation();

  useEffect(() => {
    dispatch(fetchUserProfile(1)); // fetch user with id=1
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h1>{profile?.name}</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
