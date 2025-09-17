import React from "react";
import "../../styles/pages/home.css"
//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	return (
		<div className="container">
			<div className="row">
				<div className="col-12 col-nd-7" col-lg-6>
					<h1 className="titleName display-1 text-center ">
						Todos
					</h1>
				</div>
			</div>
		</div>
		
	);
};

export default Home;