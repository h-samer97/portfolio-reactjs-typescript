import { DiGithubAlt } from "react-icons/di";
import "./Main.css";
import { useState } from "react";

const Main = () => {
    const [currentActive, setCurrentActive] = useState('all');
    const myProjects = [
        {
            title: "School Management System",
            description: "An academic & finance platform featuring multi-language (MCAMARA) support and polymorphic hierarchy.",
            category: "laravel",
            img: "/assets/school.jpg",
            link: "https://github.com/h-samer97/School-System-Laravel"
        },
        {
            title: "Windows XP Simulator",
            description: "A complex host environment for JS apps built with OOP/DOM/BOM.",
            category: "javascript",
            img: "/assets/winxp.png",
            link: "https://github.com/h-samer97/WinXP-PlaygroundJS"
        },
        {
            title: "Invoices & Billing System",
            description: "Automated invoicing lifecycle with PDF printing and Spatie-based ACL.",
            category: "laravel",
            img: "/assets/invoices.jpg",
            link: "https://github.com/h-samer97"
        },
        {
            title: "PHP Shop Management System – v1.0",
            description: "built with Pure PHP & PDO & MYSQL & FONTAWOSEME",
            category: "php",
            img: "/assets/php.jpg",
            link: "https://github.com/h-samer97/PHP-Shop-System"
        },
        {
            title: "Custom eCommerce CMS",
            description: "A secure MVC framework built from scratch with a Regex-based router.",
            category: "php",
            img: "/assets/legacy-cms.png",
            link: "https://github.com/h-samer97"
        },
        {
            title: "Healthcare System",
            description: "In development — Healthcare platform built with React.js, TypeScript, Inertia, and Laravel 13.",
            category: "laravel",
            img: "/assets/hospital.jpg",
            link: "https://github.com/h-samer97"
        },
        {
            title: "Web Templates 1",
            description: "A series of modern, responsive business and agency templates. Level 1",
            category: "html/css",
            img: "/assets/template1.jpg",
            link: "https://github.com/h-samer97/Leon-Frontend-Template"
        },
        {
            title: "Web Templates 2",
            description: "A series of modern, responsive business and agency templates. Level 2",
            category: "html/css",
            img: "/assets/template2.jpg",
            link: "https://github.com/h-samer97/Agency-Template-FrontEnd"
        },
        {
            title: "Web Templates 3",
            description: "A series of modern, responsive business and agency templates. Level 3",
            category: "html/css",
            img: "/assets/template3.jpg",
            link: "https://github.com/h-samer97/Template-Mega-FrontEnd"
        },
        {
            title: "CCNA .pkt",
            description: "ccna labs applied concepts: routing, switching, security, and troubleshooting using Cisco Packet Tracer.",
            category: "ccna",
            img: "/assets/networking.jpg",
            link: "https://github.com/h-samer97"
        },
        {
            title: "Accounting System",
            description: "desktop accounting system built with C# (WinForms + Crystal Reports). My first C# project",
            category: "desktop c#/c++",
            img: "/assets/acc.png",
            link: "https://github.com/h-samer97/CSharp-Account-System"
        },
        {
            title: "My Portfolio :)",
            description: "Simple portfolio Created by React.js/Typescript",
            category: "javascript",
            img: "/assets/portfolio.jpg",
            link: "https://github.com/h-samer97/Portfolio-ReactJs-TypeScript"
        }
    ];

    const filteredProjects = myProjects.filter((item) => {
        return currentActive === 'all' ? true : item.category === currentActive;
    });

    return (
        <section className="flex">
            <div className="buttons" id="projects">
                <button onClick={() => setCurrentActive('all')} className={currentActive === 'all' ? 'active' : undefined}>all project</button>
                <button onClick={() => setCurrentActive('laravel')} className={currentActive === 'laravel' ? 'active' : undefined}>laravel</button>
                <button onClick={() => setCurrentActive('html/css')} className={currentActive === 'html/css' ? 'active' : undefined}>html/css</button>
                <button onClick={() => setCurrentActive('javascript')} className={currentActive === 'javascript' ? 'active' : undefined}>javascript</button>
                <button onClick={() => setCurrentActive('php')} className={currentActive === 'php' ? 'active' : undefined}>php</button>
                <button onClick={() => setCurrentActive('ccna')} className={currentActive === 'ccna' ? 'active' : undefined}>ccna</button>
                <button onClick={() => setCurrentActive('desktop c#/c++')} className={currentActive === 'desktop c#/c++' ? 'active' : undefined}>desktop c#/c++</button>
            </div>

            <div className="cards-projects">
                {filteredProjects.map((item, index) => {
                    const isDeveloping = item.title === "Healthcare System";
                    return (
                        <div key={index} className={isDeveloping ? "card card-developing" : "card"}>
                            <img src={item.img} alt={item.title} />
                            <div className="card-header">
                                <h4>{item.title}</h4>
                                {isDeveloping && <span className="tag-dev">In development</span>}
                            </div>
                            <p>{item.description}</p>

                            <div className="foot">
                                <a href={item.link} target="_blank" rel="noreferrer">
                                    <DiGithubAlt />
                                </a>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    );
}

export default Main;