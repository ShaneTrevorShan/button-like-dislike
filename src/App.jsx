import { useState } from 'react';
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';

function App() {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);
  const total = like + dislike;
  const likePercentage = total === 0 ? 50 : (like / total) * 100;
  const dislikePercentage = total === 0 ? 50 : (dislike / total) * 100;

  function handleLike() {
    setLike(previousLike => previousLike + 1);  //setLike(like + 1);
  }
  function handleDislike() {
    setDislike(previousDislike => previousDislike + 1);  //setDislike(dislike + 1);
  }

  return (
    <div>
      <Button variant="primary" className="mx-2 my-2 py-1 px-3" style={{ width: 100 }} onClick={handleLike}>Like {like}</Button>
      <Button variant="danger" className="mx-2 py-1 px-3" style={{ width: 100 }} onClick={handleDislike}>Dislike {dislike}</Button>
      <div className="progress-bar d-flex flex-row">
        <div className="like-bar" style={{ width: `${likePercentage}%` }}></div>
        <div className="dislike-bar" style={{ width: `${dislikePercentage}%` }}></div>
      </div>
    </div>

  )

}

export default App;
