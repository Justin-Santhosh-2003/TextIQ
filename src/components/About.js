import React from "react";

export default function About(props) {
    return (
        <div
            className="container my-5"
            style={{
                color: props.mode === "dark" ? "white" : "black"
            }}
        >

            {/* Hero */}

            <div className="text-center mb-5">
                <h1 className="fw-bold">
                    About <span className="text-primary">TextIQ</span>
                </h1>

                <p className="lead mt-3">
                    A modern text utility and analysis application built with React
                    to simplify everyday text editing, formatting, and document
                    management.
                </p>
            </div>

            {/* What is TextIQ */}

            <div className={`card shadow-sm mb-4 bg-${props.mode} text-${props.mode === "light" ? "dark" : "light"}`}>
                <div className="card-body">

                    <h3 className="mb-3">What is TextIQ?</h3>

                    <p>
                        TextIQ is an all-in-one text processing application that
                        helps users quickly transform, clean, organize, analyze,
                        and export text. Instead of relying on multiple online
                        tools, TextIQ combines commonly used text utilities into
                        a single, fast, and responsive interface.
                    </p>

                    <p className="mb-0">
                        Whether you're editing notes, preparing assignments,
                        formatting documents, or cleaning copied content,
                        TextIQ helps make the process easier and more efficient.
                    </p>

                </div>
            </div>

            {/* Features */}

            <div className={`card shadow-sm mb-4 bg-${props.mode} text-${props.mode === "light" ? "dark" : "light"}`}>
                <div className="card-body">

                    <h3 className="mb-3">Key Features</h3>

                    <div className="row">

                        <div className="col-md-6">
                            <ul>
                                <li>Uppercase, Lowercase & Toggle Case</li>
                                <li>Capitalize & Sentence Case</li>
                                <li>Find & Replace</li>
                                <li>Undo & Redo</li>
                                <li>Remove Extra Spaces</li>
                            </ul>
                        </div>

                        <div className="col-md-6">
                            <ul>
                                <li>Word, Line & Sentence Sorting</li>
                                <li>Text Statistics</li>
                                <li>Text Insights</li>
                                <li>TXT, PDF & DOCX Export</li>
                                <li>Light & Dark Mode</li>
                            </ul>
                        </div>

                    </div>

                </div>
            </div>

            {/* Technology */}

            <div className={`card shadow-sm mb-4 bg-${props.mode} text-${props.mode === "light" ? "dark" : "light"}`}>
                <div className="card-body">

                    <h3 className="mb-3">Built With</h3>

                    <div className="row">

                        <div className="col-md-4">
                            <strong>Frontend</strong>
                            <ul className="mt-2">
                                <li>React.js</li>
                                <li>Bootstrap 5</li>
                                <li>JavaScript (ES6)</li>
                            </ul>
                        </div>

                        <div className="col-md-4">
                            <strong>Libraries</strong>
                            <ul className="mt-2">
                                <li>jsPDF</li>
                                <li>docx</li>
                                <li>FileSaver.js</li>
                            </ul>
                        </div>

                        <div className="col-md-4">
                            <strong>Features</strong>
                            <ul className="mt-2">
                                <li>Responsive Design</li>
                                <li>Real-time Processing</li>
                                <li>Client-side Processing</li>
                            </ul>
                        </div>

                    </div>

                </div>
            </div>

            {/* Mission */}

            <div className={`card shadow-sm mb-4 bg-${props.mode} text-${props.mode === "light" ? "dark" : "light"}`}>
                <div className="card-body">

                    <h3 className="mb-3">Our Goal</h3>

                    <p className="mb-0">
                        The goal of TextIQ is to provide a clean, intuitive,
                        and reliable text utility platform that is useful for
                        students, writers, developers, content creators, and
                        professionals. Every feature is designed to save time
                        while keeping the user experience simple and efficient.
                    </p>

                </div>
            </div>

            {/* Developer */}

            <div className={`card shadow-sm bg-${props.mode} text-${props.mode === "light" ? "dark" : "light"}`}>
                <div className="card-body text-center">

                    <h3 className="mb-3">Developer</h3>

                    <h4 className="fw-bold">Justin Santhosh</h4>

                    <p className="mb-2">
                        Master of Computer Applications (MCA) Student
                    </p>

                    <p className="text-secondary mb-0">
                        TextIQ was independently designed and developed as a
                        React-based project to demonstrate modern frontend
                        development, responsive UI design, state management,
                        and practical text processing capabilities.
                    </p>

                </div>
            </div>

        </div>
    );
}