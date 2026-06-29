import React, { useState } from 'react'
import { jsPDF } from "jspdf";
import { Document, Packer, Paragraph } from "docx";
import { saveAs } from "file-saver";

export default function TextForm(props) {
    const [text, setText] = useState("")
    const [history, setHistory] = useState([""])
    const [historyIndex, setHistoryIndex] = useState(0)
    const [findText, setFindText] = useState("")
    const [replaceText, setReplaceText] = useState("")
    const [matchWholeWord, setMatchWholeWord] = useState(true)
    const [caseSensitive, setCaseSensitive] = useState(false)

    const updateText = (newText) => {

        const currentText = history[historyIndex];

        if (newText === currentText) return;

        const newHistory = history.slice(0, historyIndex + 1);

        newHistory.push(newText);

        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
        setText(newText);
    }
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        updateText(newText);
    }
    const handleLoClick = () => {
        let newText = text.toLowerCase();
        updateText(newText);
    }
    const handleClear = () => {

        const newHistory = [""];

        setHistory(newHistory);
        setHistoryIndex(0);
        setText("");

        setFindText("");
        setReplaceText("");

    }
    const handleExtraSpaces = () => {
        let newText = text.split(/\s+/).join(" ").trim();
        updateText(newText);
    }
    const handleCapitalize = () => {
        let newText = text
            .split(" ")
            .map(word => {
                if (word === "") return "";
                return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            })
            .join(" ");

        updateText(newText);
    }
    const handleToggleCase = () => {

        let newText = "";

        for (let i = 0; i < text.length; i++) {

            if (text[i] === text[i].toUpperCase()) {
                newText += text[i].toLowerCase();
            }
            else {
                newText += text[i].toUpperCase();
            }

        }

        updateText(newText);

    }
    const handleSentenceCase = () => {

        let newText = text
            .toLowerCase()
            .replace(/([.!?]\s*)/g, "$1|")
            .split("|")
            .map(sentence => {
                let trimmed = sentence.trim();
                if (trimmed.length === 0) return "";
                return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
            })
            .join(" ");

        updateText(newText);
    }
    const handleRemoveNumbers = () => {

        let newText = text.replace(/[0-9]/g, "");

        updateText(newText);

    }
    const handleRemoveSymbols = () => {

        let newText = text.replace(/[^a-zA-Z0-9\s]/g, "");

        updateText(newText);

    }
    const handleSortAZ = () => {

        const words = text.trim().split(/\s+/);

        if (caseSensitive) {
            words.sort();
        } else {
            words.sort((a, b) =>
                a.localeCompare(b, undefined, { sensitivity: "base" })
            );
        }

        updateText(words.join(" "));
    }

    const handleSortZA = () => {

        const words = text.trim().split(/\s+/);

        if (caseSensitive) {
            words.sort().reverse();
        } else {
            words.sort((a, b) =>
                b.localeCompare(a, undefined, { sensitivity: "base" })
            );
        }

        updateText(words.join(" "));
    }

    const handleSortLinesAZ = () => {

        const lines = text.split("\n");

        if (caseSensitive) {
            lines.sort();
        } else {
            lines.sort((a, b) =>
                a.localeCompare(b, undefined, { sensitivity: "base" })
            );
        }

        updateText(lines.join("\n"));
    }

    const handleSortLinesZA = () => {

        const lines = text.split("\n");

        if (caseSensitive) {
            lines.sort().reverse();
        } else {
            lines.sort((a, b) =>
                b.localeCompare(a, undefined, { sensitivity: "base" })
            );
        }

        updateText(lines.join("\n"));
    }

    const handleSortShortest = () => {

        const words = text.trim().split(/\s+/);

        words.sort((a, b) => a.length - b.length);

        updateText(words.join(" "));
    }

    const handleSortLongest = () => {

        const words = text.trim().split(/\s+/);

        words.sort((a, b) => b.length - a.length);

        updateText(words.join(" "));
    }

    const handleSortSentencesAZ = () => {

        const sentences = text.match(/[^.!?]+[.!?]*/g);

        if (!sentences) return;

        if (caseSensitive) {
            sentences.sort();
        } else {
            sentences.sort((a, b) =>
                a.localeCompare(b, undefined, { sensitivity: "base" })
            );
        }

        updateText(sentences.map(s => s.trim()).join(" "));
    }

    const handleSortSentencesZA = () => {

        const sentences = text.match(/[^.!?]+[.!?]*/g);

        if (!sentences) return;

        if (caseSensitive) {
            sentences.sort().reverse();
        } else {
            sentences.sort((a, b) =>
                b.localeCompare(a, undefined, { sensitivity: "base" })
            );
        }

        updateText(sentences.map(s => s.trim()).join(" "));
    }


    const handleReverse = () => {
        let newText = text.split("").reverse().join("");
        updateText(newText);
    }
    const handleCopy = async () => {

        if (text.trim().length === 0) {
            props.showAlert("Nothing to copy!", "danger");
            return;
        }

        try {

            await navigator.clipboard.writeText(text);

            props.showAlert("Text copied to clipboard!", "success");

        }
        catch (error) {

            props.showAlert("Failed to copy text.", "danger");

        }

    }
    const handleDownloadTxt = () => {

        if (text.trim().length === 0) {
            props.showAlert("Please enter some text before downloading!", "danger");
            return;
        }

        try {

            const element = document.createElement("a");

            const file = new Blob([text], {
                type: "text/plain"
            });

            element.href = URL.createObjectURL(file);
            element.download = "textutils.txt";

            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);

            URL.revokeObjectURL(element.href);

        }
        catch (error) {

            props.showAlert("Failed to download TXT file.", "danger");

        }

    }
    const handleDownloadPdf = () => {

        if (text.trim().length === 0) {
            props.showAlert("Please enter some text before downloading!", "danger");
            return;
        }

        try {

            const doc = new jsPDF();

            const lines = doc.splitTextToSize(text, 180);

            doc.text(lines, 10, 10);

            doc.save("textutils.pdf");

        }
        catch (error) {

            props.showAlert("Failed to download PDF file.", "danger");

        }

    }
    const handleDownloadWord = async () => {

        if (text.trim().length === 0) {
            props.showAlert("Please enter some text before downloading!", "danger");
            return;
        }

        try {

            const doc = new Document({
                sections: [
                    {
                        children: [
                            new Paragraph(text)
                        ]
                    }
                ]
            });

            const blob = await Packer.toBlob(doc);

            saveAs(blob, "textutils.docx");

        }
        catch (error) {

            props.showAlert("Failed to download Word file.", "danger");

        }

    }
    const escapeRegExp = (string) => {
        return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    const handleFindReplace = () => {

        if (findText.trim() === "") {
            props.showAlert("Please enter text to find!", "danger");
            return;
        }

        const escapedFindText = escapeRegExp(findText);

        const regex = matchWholeWord
            ? new RegExp(`\\b${escapedFindText}\\b`, "g")
            : new RegExp(escapedFindText, "g");

        if (!text.match(regex)) {
            props.showAlert("No matches found!", "danger");
            return;
        }

        const newText = text.replace(regex, replaceText);

        updateText(newText);

        props.showAlert("Text replaced successfully!", "success");
    }
    const handleOnChange = (event) => {

        const newText = event.target.value;

        updateText(newText);

    }
    const handleUndo = () => {

        if (historyIndex <= 0) return;

        const newIndex = historyIndex - 1;

        setHistoryIndex(newIndex);
        setText(history[newIndex]);

    }
    const handleRedo = () => {

        if (historyIndex >= history.length - 1) return;

        const newIndex = historyIndex + 1;

        setHistoryIndex(newIndex);
        setText(history[newIndex]);

    }
    // ---------- Text Insights ----------

    const words = text
        .toLowerCase()
        .match(/\b[a-zA-Z]+\b/g) || [];

    const uniqueWords = [...new Set(words)];

    const averageWordLength =
        words.length === 0
            ? 0
            : (
                words.reduce((sum, word) => sum + word.length, 0) /
                words.length
            ).toFixed(1);

    const longestWord =
        words.length === 0
            ? "-"
            : words.reduce((a, b) => (a.length >= b.length ? a : b));

    const shortestWord =
        words.length === 0
            ? "-"
            : words.reduce((a, b) => (a.length <= b.length ? a : b));

    const frequency = {};

    words.forEach(word => {
        frequency[word] = (frequency[word] || 0) + 1;
    });

    let mostFrequentWord = "-";
    let highestCount = 0;

    for (const word in frequency) {
        if (frequency[word] > highestCount) {
            highestCount = frequency[word];
            mostFrequentWord = word;
        }
    }

    const lexicalDiversity =
        words.length === 0
            ? 0
            : ((uniqueWords.length / words.length) * 100).toFixed(1);

    const averageSentenceLength = (() => {
        const sentences = text
            .split(/[.!?]+/)
            .filter(sentence => sentence.trim() !== "");

        if (sentences.length === 0) return 0;

        return (
            words.length / sentences.length
        ).toFixed(1);
    })();
    const punctuationCount = (text.match(/[.,!?;:'"()[\]{}-]/g) || []).length;
    const stopWords = [
        "a", "an", "the",
        "am", "is", "are", "was", "were", "be", "been", "being",
        "and", "or", "but",
        "if", "then", "else",
        "to", "of", "in", "on", "at", "by", "for", "with", "from",
        "as", "into", "onto", "over", "under", "between", "through",
        "this", "that", "these", "those",
        "it", "its", "he", "she", "they", "them", "we", "you", "i",
        "my", "your", "our", "their", "his", "her"
    ];

    const stopWordCount = words.filter(word =>
        stopWords.includes(word)
    ).length;

    return (
        <>
            <div
                className="container"
                style={{
                    color: props.mode === 'dark' ? 'white' : 'black'
                }}
            >
                <h2>{props.heading}</h2>
                <div className="mb-3">
                    <textarea
                        className="form-control"
                        value={text}
                        onChange={handleOnChange}
                        id="textBox"
                        rows="8"
                        style={{
                            backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
                            color: props.mode === 'dark' ? 'white' : 'black'
                        }}
                    ></textarea>
                </div>

                <div className="row mb-3 align-items-center">

                    <div className="col-md-5 mb-2">
                        <input
                            type="text"
                            className={`form-control ${props.mode === 'dark' ? 'dark-input' : 'light-input'}`}
                            style={{
                                backgroundColor: props.mode === 'dark' ? '#042743' : 'white',
                                color: props.mode === 'dark' ? 'white' : 'black'
                            }}
                            placeholder="Find"
                            value={findText}
                            onChange={(e) => setFindText(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4 mb-2">
                        <input
                            type="text"
                            className={`form-control ${props.mode === 'dark' ? 'dark-input' : 'light-input'}`}
                            style={{
                                backgroundColor: props.mode === 'dark' ? '#042743' : 'white',
                                color: props.mode === 'dark' ? 'white' : 'black'
                            }}
                            placeholder="Replace With"
                            value={replaceText}
                            onChange={(e) => setReplaceText(e.target.value)}
                        />
                    </div>

                    <div className="col-md-1 mb-2">
                        <button
                            className="btn btn-primary w-100"
                            onClick={handleFindReplace}
                            disabled={text.trim().length === 0}
                        >
                            Replace
                        </button>
                    </div>

                    <div className="col-md-2 mb-2">
                        <div className="form-check mt-2">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="matchWholeWord"
                                checked={matchWholeWord}
                                onChange={(e) => setMatchWholeWord(e.target.checked)}
                            />

                            <label
                                className={`form-check-label text-${props.mode === 'light' ? 'dark' : 'light'}`}
                                htmlFor="matchWholeWord"
                            >
                                Exact Word Match
                            </label>
                        </div>
                    </div>

                </div>
                {/* Text Transformations */}

                <h5 className={`mt-3 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                    Text Transformations
                </h5>

                <div className="mb-3">

                    <button
                        className="btn btn-primary mx-1 my-1"
                        onClick={handleUpClick}
                        disabled={text.length === 0}
                    >
                        Uppercase
                    </button>

                    <button
                        className="btn btn-primary mx-1 my-1"
                        onClick={handleLoClick}
                        disabled={text.length === 0}
                    >
                        Lowercase
                    </button>

                    <button
                        className="btn btn-primary mx-1 my-1"
                        onClick={handleCapitalize}
                        disabled={text.length === 0}
                    >
                        Capitalize
                    </button>
                    <button
                        className="btn btn-primary mx-1 my-1"
                        onClick={handleSentenceCase}
                        disabled={text.length === 0}
                    >
                        Sentence Case
                    </button>
                    <button
                        className="btn btn-primary mx-1 my-1"
                        onClick={handleToggleCase}
                        disabled={text.length === 0}
                    >
                        Toggle Case
                    </button>
                    <button
                        className="btn btn-primary mx-1 my-1"
                        onClick={handleReverse}
                        disabled={text.length === 0}
                    >
                        Reverse
                    </button>

                </div>


                {/* Text Cleaning */}

                <h5 className={`mt-4 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                    Text Cleaning
                </h5>

                <div className="mb-3">

                    <button
                        className="btn btn-warning mx-1 my-1"
                        onClick={handleExtraSpaces}
                        disabled={text.length === 0}
                    >
                        Remove Extra Spaces
                    </button>
                    <button
                        className="btn btn-warning mx-1 my-1"
                        onClick={handleRemoveNumbers}
                        disabled={text.length === 0}
                    >
                        Remove Numbers
                    </button>
                    <button
                        className="btn btn-warning mx-1 my-1"
                        onClick={handleRemoveSymbols}
                        disabled={text.length === 0}
                    >
                        Remove Symbols
                    </button>
                    <button
                        className="btn btn-danger mx-1 my-1"
                        onClick={handleClear}
                        disabled={text.length === 0}
                    >
                        Clear
                    </button>

                </div>

                {/* Utilities */}

                <h5 className={`mt-4 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                    Utilities
                </h5>

                <div className="mb-3">
                    <button
                        className="btn btn-info mx-1 my-1"
                        onClick={handleUndo}
                        disabled={historyIndex <= 0}
                    >
                        Undo
                    </button>
                    <button
                        className="btn btn-info mx-1 my-1"
                        onClick={handleRedo}
                        disabled={historyIndex >= history.length - 1}
                    >
                        Redo
                    </button>
                    <button
                        className="btn btn-info mx-1 my-1"
                        onClick={handleCopy}
                        disabled={text.length === 0}
                    >
                        Copy
                    </button>

                </div>

                {/* Sorting */}

                <h5 className={`mt-4 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                    Sorting
                </h5>

                <div className="mb-3">

                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortAZ}
                        disabled={text.length === 0}
                    >
                        Words A → Z
                    </button>

                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortZA}
                        disabled={text.length === 0}
                    >
                        Words Z → A
                    </button>

                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortLinesAZ}
                        disabled={text.length === 0}
                    >
                        Lines A → Z
                    </button>

                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortLinesZA}
                        disabled={text.length === 0}
                    >
                        Lines Z → A
                    </button>
                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortSentencesAZ}
                        disabled={text.length === 0}
                    >
                        Sentences A → Z
                    </button>

                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortSentencesZA}
                        disabled={text.length === 0}
                    >
                        Sentences Z → A
                    </button>
                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortShortest}
                        disabled={text.length === 0}
                    >
                        Shortest First
                    </button>

                    <button
                        className="btn btn-secondary mx-1 my-1"
                        onClick={handleSortLongest}
                        disabled={text.length === 0}
                    >
                        Longest First
                    </button>
                    <div className="form-check mt-2 mx-1">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            id="caseSensitive"
                            checked={caseSensitive}
                            onChange={(e) => setCaseSensitive(e.target.checked)}
                        />

                        <label
                            className={`form-check-label text-${props.mode === 'light' ? 'dark' : 'light'}`}
                            htmlFor="caseSensitive"
                        >
                            Case Sensitive
                        </label>
                    </div>
                </div>
                {/* Download */}

                <h5 className={`mt-4 text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                    Download
                </h5>

                <div className="mb-3">

                    <button
                        className="btn btn-success mx-1 my-1"
                        onClick={handleDownloadTxt}
                        disabled={text.trim().length === 0}
                    >
                        Download TXT
                    </button>

                    <button
                        className="btn btn-success mx-1 my-1"
                        onClick={handleDownloadPdf}
                        disabled={text.trim().length === 0}
                    >
                        Download PDF
                    </button>

                    <button
                        className="btn btn-success mx-1 my-1"
                        onClick={handleDownloadWord}
                        disabled={text.trim().length === 0}
                    >
                        Download Word
                    </button>

                </div>
            </div>


            <div
                className="container my-3"
                style={{
                    color: props.mode === 'dark' ? 'white' : 'black'
                }}
            >
                <div className="my-4">

                    <h2 className={`text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                        Text Statistics
                    </h2>

                    <hr />

                    <div className="row g-3">

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Words</h6>
                                    <h2>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Characters</h6>
                                    <h2>{text.length}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Reading Time</h6>
                                    <h2>
                                        {(
                                            (text.trim() === ""
                                                ? 0
                                                : text.trim().split(/\s+/).length) / 200
                                        ).toFixed(2)}
                                        <small className="fs-6 ms-1">min</small>
                                    </h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Sentences</h6>
                                    <h2>{text.trim() === "" ? 0 : text.split(/[.!?]+/).filter(sentence => sentence.trim() !== "").length}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Paragraphs</h6>
                                    <h2>{text.trim() === "" ? 0 : text.split(/\n\s*\n/).filter(paragraph => paragraph.trim() !== "").length}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Vowels</h6>
                                    <h2>{(text.match(/[aeiouAEIOU]/g) || []).length}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Digits</h6>
                                    <h2>{(text.match(/[0-9]/g) || []).length}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3 d-flex">
                            <div className={`card w-100 text-center shadow-sm bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                                <div className="card-body d-flex flex-column justify-content-center">
                                    <h6 className="text-uppercase text-secondary mb-3">Spaces</h6>
                                    <h2>{(text.match(/ /g) || []).length}</h2>
                                </div>
                            </div>
                        </div>

                    </div>

                    <h2 className={`text-${props.mode === 'light' ? 'dark' : 'light'} mb-3 my-4`}>
                        Text Analysis
                    </h2>
                    <hr />
                    <div className="row g-3">

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Longest Word</h6>
                                    <h5>{longestWord}</h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Shortest Word</h6>
                                    <h5>{shortestWord}</h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Average Word Length</h6>
                                    <h5>{averageWordLength} chars</h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Most Frequent Word</h6>
                                    <h5>
                                        {mostFrequentWord}
                                        {highestCount > 0 && (
                                            <small className="d-block text-secondary">
                                                {highestCount} {highestCount === 1 ? "time" : "times"}
                                            </small>
                                        )}
                                    </h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Unique Words</h6>
                                    <h5>{uniqueWords.length}</h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Lexical Diversity</h6>
                                    <h5>{lexicalDiversity}%</h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">Average Sentence Length</h6>
                                    <h5>{averageSentenceLength} words</h5>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">
                                        Punctuation
                                    </h6>
                                    <h5>{punctuationCount}</h5>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className={`card h-100 bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} shadow-sm`}>
                                <div className="card-body">
                                    <h6 className="text-secondary text-uppercase">
                                        Common Words Count
                                    </h6>
                                    <h5>{stopWordCount}</h5>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </>
    )
}
