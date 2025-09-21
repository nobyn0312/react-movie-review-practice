import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieReview from "./pages/MovieReview";
import TestFirestore from "./components/TestFirestore";

function App() {
	return (
		<div style={{ maxWidth: "1000px", margin: "0 auto" }}>
			<Routes>
				<Route path='/' element={<Home />} />
			</Routes>
		</div>
	);
}

export default App;
