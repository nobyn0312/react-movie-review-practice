import { useState } from "react";

const ReviewForm = () => {
  const [review, setReview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("レビュー送信:", review);
    setReview(""); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="レビューを書いてください"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />
      <button type="submit">送信</button>
    </form>
  );
};

export default ReviewForm;
