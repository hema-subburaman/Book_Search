import React from 'react'
import Navbar from '../Navbar/Navbar'
import SearchForm from '../SearchForm/SearchForm'
import "./Header.css"

const Header = () => {
  return (
    <div className='header'>
        <Navbar />
        <div className="header-content flex flex-c text-center text-white">
            <h2 className="header-title text-capitalize">
                Find your book of choice.
            </h2> <br />
            <p className="header-text fs-18 fw-3">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci repellendus ipsum, qui iste, ducimus expedita reiciendis dolorum mollitia quaerat vitae quod praesentium sequi iusto repudiandae quibusdam non quas tenetur atque.
            </p>
            <SearchForm />
        </div>
      
    </div>
  )
}

export default Header
