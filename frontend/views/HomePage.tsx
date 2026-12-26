"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CampusShowcase from "../components/CampusShowcase";

import CourseCard from "../components/CourseCard";
import Image from "next/image";
const heroSlides = [
	{ src: "/images/allen-promo-1.png", alt: "Allen banner" },
	{ src: "/images/allen-promo-2.png", alt: "Allen program" },
];

const trendingSlides = [
	{ src: "/images/allen-promo-3.png", alt: "Allen promotion" },
	{ src: "/images/allen-promo-4.png", alt: "Allen promotion" },
	{ src: "/images/allen-promo-5.png", alt: "Allen promotion" },
	{ src: "/images/allen-promo-6.png", alt: "Allen promotion" },
	{ src: "/images/allen-promo-7.png", alt: "Allen promotion" },
	{ src: "/images/allen-promo-8.png", alt: "Allen promotion" },
];

export default function HomePage() {
	const [activeHeroSlide, setActiveHeroSlide] = useState(0);
	const [activeTrendingSlide, setActiveTrendingSlide] = useState(0);
	useEffect(() => {
		const timer = window.setInterval(() => {
			setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
		}, 4000);
		return () => window.clearInterval(timer);
	}, []);
	useEffect(() => {
		const timer = window.setInterval(() => {
			setActiveTrendingSlide((current) => (current + 1) % trendingSlides.length);
		}, 4000);
		return () => window.clearInterval(timer);
	}, []);
	const showPreviousHero = () => {
		setActiveHeroSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
	};
	const showNextHero = () => {
		setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
	};
	const showPreviousTrending = () => {
		setActiveTrendingSlide((current) => (current - 1 + trendingSlides.length) % trendingSlides.length);
	};
	const showNextTrending = () => {
		setActiveTrendingSlide((current) => (current + 1) % trendingSlides.length);
	};
	return (
		<main className="home-page">
			<section className="page-content">
				<Navbar />
				<div className="carousel" aria-label="Featured images">
					<div className="carousel-viewport">
						<div
							className="carousel-track"
							style={{ transform: `translateX(-${activeHeroSlide * 100}%)` }}
						>
							{heroSlides.map((slide, index) => (
								<div
									className="carousel-item"
									key={slide.src}
									aria-hidden={activeHeroSlide !== index}
								>
									<Image
										src={slide.src}
										className="carousel-image"
										alt={slide.alt}
										width={1400}
										height={400}
										priority={index === 0}
									/>
								</div>
							))}
						</div>
					</div>
					<button
						type="button"
						className="carousel-control carousel-control-prev"
						onClick={showPreviousHero}
						aria-label="Previous image"
					>
						‹
					</button>
					<button
						type="button"
						className="carousel-control carousel-control-next"
						onClick={showNextHero}
						aria-label="Next image"
					>
						›
					</button>
					<div
						className="carousel-dots"
						role="tablist"
						aria-label="Choose image"
					>
						{heroSlides.map((slide, index) => (
							<button
								key={slide.src}
								type="button"
								className={`carousel-dot${activeHeroSlide === index ? " active" : ""}`}
								onClick={() => setActiveHeroSlide(index)}
								aria-label={`Show image ${index + 1}`}
								aria-current={activeHeroSlide === index ? "true" : undefined}
							/>
						))}
					</div>
				</div>
				<p id="first-paragraph">What is Trending</p>
				<div className="carousel trending-carousel" aria-label="Trending promotions">
					<div className="carousel-viewport">
						<div
							className="carousel-track"
							style={{ transform: `translateX(-${activeTrendingSlide * 100}%)` }}
						>
							{trendingSlides.map((slide, index) => (
								<div
									className="carousel-item"
									key={slide.src}
									aria-hidden={activeTrendingSlide !== index}
								>
									<Image
										src={slide.src}
										className="carousel-image"
										alt={slide.alt}
										width={1400}
										height={400}
										priority={index === 0}
									/>
								</div>
							))}
						</div>
					</div>
					<button
						type="button"
						className="carousel-control carousel-control-prev"
						onClick={showPreviousTrending}
						aria-label="Previous trending image"
					>
						‹
					</button>
					<button
						type="button"
						className="carousel-control carousel-control-next"
						onClick={showNextTrending}
						aria-label="Next trending image"
					>
						›
					</button>
					<div
						className="carousel-dots"
						role="tablist"
						aria-label="Choose trending image"
					>
						{trendingSlides.map((slide, index) => (
							<button
								key={slide.src}
								type="button"
								className={`carousel-dot${activeTrendingSlide === index ? " active" : ""}`}
								onClick={() => setActiveTrendingSlide(index)}
								aria-label={`Show trending image ${index + 1}`}
								aria-current={activeTrendingSlide === index ? "true" : undefined}
							/>
						))}
					</div>
				</div>
			</section>
      <p className="second-para" id="second-para">One trusted learning ecosystem</p>
      <p className="second-para" id="third-para">75+ Cities | 300+ Classrooms</p>
      <CampusShowcase city="Ahmedabad" />
      <p className="second-para">Popular centers across India</p>
      <p id="fourth-para">View All Cities</p>
      <p className="main-heading">
        Learn Anywhere. <span>Succeed Everywhere</span>
      </p>
      <CourseCard
        image="/images/"
        title="Class 11 JEE Ultimate Live 2 Year Online Course"
        description="Self paced - best for flexible learners"
        target="2029"
        startingDate="26 Dec, 2026"
        seatsLeft={20}
      />
      <CourseCard
        image="/images/"
        title="Class 11 NEET Ultimate Live 2 Year Online Course"
        description="Self paced- best for flexible learners"
        target="2029"
        startingDate="26 Dec, 2026"
        seatsLeft={15}
      />
      <CourseCard
        image="/images/"
        title="Class 10 JEE-NEET Foundation (NCERT Integrated)"
        description="Self paced- best for flexible learners"
        target="2028"
        startingDate="02 Apr, 2027"
        seatsLeft={25}
      />
		</main>
	);
}
