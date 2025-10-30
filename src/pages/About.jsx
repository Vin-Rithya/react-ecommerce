import React from "react";

function About() {
  return (
    <div className="flex lg:flex-row flex-col lg:justify-between lg:text-left text-center lg:px-40 px-10 py-20 gap-10">
      <div className="w-full text-center">
        <img
          className="rounded-[10px] w-full"
          src="https://media.istockphoto.com/id/506799337/photo/multiethnic-group-of-people-and-about-us-concept.jpg?s=612x612&w=0&k=20&c=VDjGd0M27TgyHaU4qVDIHhn9kOkBUFDgRT0esRfN93c="
          alt=""
        />
      </div>
      <div className=" w-full">
        <h1 className="font-bold capitalize text-4xl mb-5">our story</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam, ipsa
          molestias. Dignissimos soluta voluptas ipsa nihil, necessitatibus
          deserunt quis molestias eligendi accusantium debitis iusto. Sunt
          quaerat blanditiis culpa quidem consequatur? Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Architecto aliquam ab eum! Natus
          quidem minima quasi, ipsum ab dolorum illo iste, asperiores quas
          laudantium, sint ipsa ex nisi nobis impedit?
        </p>
      </div>
    </div>
  );
}

export default About;
