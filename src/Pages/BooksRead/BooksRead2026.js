import React from "react";
import Helmet from "react-helmet";
import "./BooksRead.css";
import secretLifeOfGroceries from "./the-secret-life-of-groceries.jpg";
import whoMovedMyCheese from "./who-moved-my-cheese.jpg";
import dieWithZero from "./die-with-zero.jpg";
import bigDumbEyes from "./big-dumb-eyes.jpg";
import magicPill from "./magic-pill.jpg";
import greenlights from "./greenlights.jpg";
import aVeryPunchableFace from "./a-very-punchable-face.jpg";
import becoming from "./becoming.jpg";
import indistractable from "./indistractable.jpg";
import freakonomics from "./freakonomics.jpg";

const booksData = [
    {
        title: "The Secret Life of Groceries: The Dark Miracle of the American Supermarket",
        description:
            "Takes you behind the scenes of the American supermarket, from truck drivers and fishermen to the people who stock the shelves, revealing the hidden costs of having everything available all the time.",
        imageUrl: secretLifeOfGroceries
    },
    {
        title: "Who Moved My Cheese?",
        description:
            "A short parable about four characters in a maze looking for cheese, showing how differently people react to change and why adapting quickly beats holding on to the way things used to be.",
        imageUrl: whoMovedMyCheese
    },
    {
        title: "Die with Zero: Getting All You Can from Your Money and Your Life",
        description:
            "Argues that instead of saving as much as possible until the end, you should spend your money on experiences at the right time in your life, since some experiences can only be enjoyed while you are young and healthy.",
        imageUrl: dieWithZero
    },
    {
        title: "Big Dumb Eyes: Stories from a Simpler Mind",
        description:
            "A funny and wholesome collection of stories by comedian Nate Bargatze about growing up in Tennessee, his family, and the everyday situations he somehow always overthinks.",
        imageUrl: bigDumbEyes
    },
    {
        title: "Magic Pill: The Extraordinary Benefits and Disturbing Risks of the New Weight-Loss Drugs",
        description:
            "Johann Hari tries the new weight-loss drugs like Ozempic himself and explores the science behind them, how our food environment got us here, and what we might be giving up in exchange.",
        imageUrl: magicPill
    },
    {
        title: "Greenlights",
        description:
            "A memoir by Matthew McConaughey, built from decades of his journals, sharing stories and lessons from his life and career on how to catch more greenlights and turn the reds into greens. Recommended by @musingintheocean",
        imageUrl: greenlights
    },
    {
        title: "A Very Punchable Face",
        description:
            "A memoir by Colin Jost, the Saturday Night Live head writer and Weekend Update co-anchor, covering his childhood in Staten Island, his years at SNL, and plenty of self-deprecating humor along the way.",
        imageUrl: aVeryPunchableFace
    },
    {
        title: "Becoming",
        description:
            "Michelle Obama’s memoir tracing her journey from the South Side of Chicago to the White House, covering her childhood, career, motherhood, and her time as First Lady.",
        imageUrl: becoming
    },
    {
        title: "Indistractable: How to Control Your Attention and Choose Your Life",
        description:
            "Written by Nir Eyal, the author of Hooked, this book flips the script and explains how to manage distraction by understanding internal triggers, making time for traction, and using pacts to stay on track.",
        imageUrl: indistractable
    },
    {
        title: "Freakonomics: A Rogue Economist Explores the Hidden Side of Everything",
        description:
            "Uses economics and data to answer unusual questions, such as why drug dealers still live with their moms and what schoolteachers and sumo wrestlers have in common, showing how incentives drive human behavior.",
        imageUrl: freakonomics
    }
];

function BooksRead2026() {
    return (
        <section className="books-read">
            <Helmet>
                <title>Books Read</title>
            </Helmet>

            <div className="heading">Books Read in 2026</div>

            <div className="content">
                <div className="books-read-grid">
                    {booksData.map((book, index) => (
                        <div key={index} className="book-grid-item">
                            <img src={book.imageUrl} alt={book.title} className="book-image" />
                            <div className="book-details">
                                <h3 className="book-title">{book.title}</h3>
                                <p className="book-description">{book.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default BooksRead2026;
