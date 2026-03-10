import React from "react";

function Profile() {

    const user = {
        name: "Imran",
        email: "imran@gmail.com",
        favorite: "Avengers"
    };

    return (
        <div className="container mt-5">

            <div className="card1 mx-auto " style={{ width: "350px" }}>

                <div className="card-body text-center">

                    <img
                        src="../public\istockphoto-1550071750-612x612.jpg"
                        alt="profile"
                        width="100"
                        className="mb-3"
                    />

                    <h4>{user.name}</h4>

                    <p className="text-muted">{user.email}</p>

                    <hr />

                    <p><b>Favorite Movie:</b></p>
                    <p>{user.favorite}</p>

                    <button className="btn btn-primary mt-2">
                        Edit Profile
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Profile;