import Img from "./../../public/images/me.png"
import deutschschnell_Image from "./../../public/images/deutsch-schnell.png"
import bookHavenImage from "./../../public/images/bookhaven.png"
import todoList from "./../../public/images/todo-list.png"
import flowersShop from "./../../public/images/flowers-shop.png"
import essenLieferung from "./../../public/images/essenlieferung.png"
import mathware from "./../../public/images/Mathware.png"

export const MY_PROJECTS = [
    {id: "1", image: deutschschnell_Image, name: "DeutschSchnell", year: 2026, myRating: 5, tag: "web app", status: "Building...",
        skills: ["React", "Typescript", "TailwindCSS", "react-scroll", "Routing", "useContext", "responsive design"], 
        description: "A beautiful designed React based website for learning German, responsive, crafted with TailwindCSS to deliver a clean modern UI and an intuitive, engaging user experience, currently under development, it is ready for backend integration for interactive exercises and lesson progress tracking." },
    {id: "2", image: bookHavenImage, name: "Online Book Store", year: 2025, myRating: 4, tag: "web app", status: "Ready",
        skills: ["React", "Typescript", "TailwindCSS", "Nextjs", "Routing", "useContext", "responsive design"],
         description: "A web platform to buy and rent books, responsive with beautiful user interface, based on React, Typescript, and styled by TailwindCSS. With four languages support." },
    {id: "3", image: mathware, name: "Engineers' Mathematical Guide", year: 2024, myRating: 5, tag: "web app", status: "Ready",
         skills: ["React", "Typescript", "TailwindCSS", "Nodejs", "Expressjs", "MongoDB", "Custom Components", "Routing", "useContext", "responsive design", "mathjax"],
         description: "AI-powered math learning platform for engineers, featuring adaptive assessments, real-world theory links, and intuitive UI to help students master concepts faster. I was a member of the team that develops this platform, we used React, Typescript, TailwindCSS, MongoDB, Nodejs, Express.js, and mathjax library for mathematics." },
    {id: "4", image: essenLieferung, name: "Essenlieferung", year: 2023, myRating: 3, tag: "web app", status: "Ready",
         skills: ["React", "Javascript", "CSS", "Routing", "useContext", "useReducer", "Custom Components"],
         description: "A React-based restaurant website currently under development, helping users discover and order recipes, Typescript project, using ContextAPI, advanced state management using reducer hook." },
    {id: "5", image: flowersShop, name: "Flowers Shop", year: 2022, myRating: 1, tag: "web app", status: "Completed",
         skills: ["Javascript", "HTML", "CSS", ], 
        description: "A web platform i made when i started to learn javascript, it is about buying flowers, According to their types, the web app logic is not complete, the main focus is on styling" },
          {id: "5", image: todoList, name: "Flowers Shop", year: 2022, myRating: 1, tag: "web app", status: "Completed",
         skills: ["Javascript", "HTML", "CSS", ], 
        description: "A simple to-do list web app lets you add tasks (like Buy milk) and mark them as done. It saves your list so you can check it later nothing more, nothing less."}
] 