import { faHeart, faTruck } from '@fortawesome/free-regular-svg-icons'
import { faCartArrowDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Badge, Container, Nav, Navbar } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import {searchProducts} from '../redux/slices/productSlice'





function Header({insideProducts}) {
  const dispatch=useDispatch()
  return (
    <Navbar expand="lg" className="bg-primary fixed-top">
      <Container>
        <Navbar.Brand ><Link to={'/'} className='text-light text-decoration-none fw-bold'><FontAwesomeIcon icon={faTruck} />E Cart</Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
           {
           insideProducts && <Nav.Item> <input type="text" onChange={e=>dispatch(searchProducts(e.target.value))} placeholder='Search products here!!!'  className='form-control' />
           </Nav.Item>}
           <Link to={'/wishlist'} className='text-decoration-none fw-bold text-light'><FontAwesomeIcon icon={faHeart} className='btn text-danger'/>Wishlist <Badge pill bg='secondary'>10</Badge></Link>
            <Link to={'/wishlist'} className='text-decoration-none fw-bold text-light'><FontAwesomeIcon icon={faCartArrowDown}  className='btn text-success'/>Cart <Badge pill bg='secondary'>10</Badge></Link>

            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header