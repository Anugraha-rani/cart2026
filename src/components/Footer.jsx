import { faFacebookF, faTwitter, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faTruck } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'





function Footer() {
  return (
    <div className='bg-primary px-5 py-5'>
      <div className='d-flex justify-content-evenly text-light'>
<div className='w-25'>
  <Link  className='text-light text-decoration-none fw-bold'><FontAwesomeIcon icon={faTruck} />E Cart</Link>
  <p className='text-light'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem dolorum tempora vitae similique perferendis odit facere quas laboriosam aliquam, porro delectus cumque. Aspernatur temporibus voluptatem, sed cupiditate ducimus odit asperiores!</p>
</div>
<div>
<p className='fw-bold '>Links</p>
<div className='d-flex flex-column'>
<Link className='text-light text-decoration-none'>Home</Link>
<Link className='text-light text-decoration-none'>Wishlist</Link>
<Link className='text-light text-decoration-none'>Cart</Link>
</div>
</div>
<div>
  <p className='fw-bold '>Guides</p>
  <div className='d-flex flex-column'>
<Link className='text-light text-decoration-none'>React</Link>
<Link className='text-light text-decoration-none'>React Bootstrap</Link>
<Link className='text-light text-decoration-none'>React Router</Link>
</div>
</div>
<div>
  <p>Contact Us</p>
  <div className='d-flex'>
  <input type="text" className='form-control' placeholder='Email here' />
  <button className='btn text-light fs-3 fw-bold'>&rarr;</button>
  </div>
<div className='d-flex mt-4 justify-content-evenly'>
<Link className='text-light'><FontAwesomeIcon icon={faFacebookF} /></Link>
<Link className='text-light'><FontAwesomeIcon icon={faTwitter} /></Link>
<Link className='text-light'><FontAwesomeIcon icon={faWhatsapp} /></Link>

</div>
</div>

      </div>


    </div>
  )
}

export default Footer