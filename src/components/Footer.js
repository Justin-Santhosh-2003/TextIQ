import React from "react";

export default function Footer(props) {

    return (
        <footer
            className="mt-5 py-4"
            style={{
                backgroundColor:
                    props.mode === "dark" ? "#042743" : "#f8f9fa",
                color: props.mode === "dark" ? "white" : "black",
                borderTop:
                    props.mode === "dark"
                        ? "1px solid #0d6efd"
                        : "1px solid #dee2e6"
            }}
        >
            <div className="container text-center">

                <h5 className="fw-bold mb-2">
                    TextIQ
                </h5>

                <p className="mb-2 text-secondary">
                    Advanced Text Utility & Analysis Tool
                </p>

                <p className="mb-2">
                    Built with React • Bootstrap • jsPDF • DOCX
                </p>

                <small className="text-secondary">
                    Made by <strong>Justin Santhosh</strong>
                    <br />
                    © {new Date().getFullYear()} TextIQ. All Rights Reserved.
                </small>

            </div>
        </footer>
    );
}