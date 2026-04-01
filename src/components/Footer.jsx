import React from 'react'
import './Footer.css'
import book from '../assets/Book v4.png'
import logo from '../assets/logo.svg'

export default function Footer(){
	return (
		<>
			<section className="site-footer__promo">
				<div className="container promo-inner">
					<div className="promo-text">
						<h3>Simple скетчбук</h3>
						<p>80 листов, твердая обложка, бумага Fabriano 200 г/м². Подойдет и для графики и для акварели.</p>
						<button className="promo-btn">Купить</button>
					</div>
					<div className="promo-media">
						<img src={book} alt="sketchbook" />
					</div>
				</div>
			</section>

					<footer>
						<div className="footer-dark">
							<div className="container footer-dark__inner">
												<div className="footer-logo">
													<img src={logo} alt="logo" />
												</div>
								<div className="footer-socials">
									<a href="#" className="social-icon">f</a>
									<a href="#" className="social-icon">t</a>
									<a href="#" className="social-icon">i</a>
									<a href="#" className="social-icon">▶</a>
								</div>
							</div>
						</div>

						<div className="footer-small">
							<div className="container">SIMPLE © 2021</div>
						</div>
					</footer>
		</>
	)
}
